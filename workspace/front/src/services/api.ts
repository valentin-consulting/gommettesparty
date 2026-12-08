import axios from 'axios'
import { getEnvironmentVariable } from './environment'
import {
  QueryClient,
  useMutation,
  useSuspenseQuery,
} from '@tanstack/react-query'
import type { User } from '../models/User'
import dispatcher, { httpRequestEnded } from './dispatcher'
import type { Game } from '../models/Game'
import type { Sticker } from '../models/Sticker'
import type { JoiningCode } from '../models/JoiningCode'

const apiUrl = getEnvironmentVariable('apiUrl')

export const queryClient = new QueryClient()
export type QueryTags = Array<unknown>

const api = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
})

api.interceptors.response.use(
  (response) => {
    dispatcher.dispatch(httpRequestEnded, undefined)
    return response
  },
  (error) => {
    dispatcher.dispatch(httpRequestEnded, error)
    throw error
  },
)

async function get<Output>(...params: Parameters<typeof api.get>) {
  const response = await api.get<Output>(...params)
  return response.data
}

async function post<Output>(...params: Parameters<typeof api.post>) {
  const response = await api.post<Output>(...params)
  return response.data
}

class ApiResource<Output> {
  readonly key: QueryTags
  readonly fn: () => Promise<Output>
  constructor(key: QueryTags, fn: () => Promise<Output>) {
    this.key = key
    this.fn = fn
  }
}

class ApiMutation<Params, Output> {
  readonly fn: (params: Params) => Promise<Output>
  private successCallback: (() => void) | null = null
  constructor(fn: (params: Params) => Promise<Output>) {
    this.fn = fn
  }
  onSuccess(callback: () => void) {
    this.successCallback = callback
    return this
  }
  callSuccessCallback() {
    if (this.successCallback) {
      this.successCallback()
    }
  }
}

export function useData<Output>(apiResource: ApiResource<Output>) {
  const query = useSuspenseQuery({
    queryKey: apiResource.key,
    queryFn: apiResource.fn,
  })
  return query.data
}

export function reload(filter: (keys: QueryTags) => boolean) {
  queryClient.invalidateQueries({
    predicate: (q) => {
      if (!q.queryKey) return false
      return filter([...q.queryKey])
    },
  })
}

export function useSubmit<Params, Output>(
  apiMutation: ApiMutation<Params, Output>,
) {
  const mutation = useMutation({
    mutationFn: apiMutation.fn,
    onSuccess: () => apiMutation.callSuccessCallback(),
  })
  return (params: Params) => mutation.mutateAsync(params)
}

// Routes

export function getMe() {
  return new ApiResource(['me'], () => get<User | null>('/me'))
}

export function login() {
  return new ApiMutation((email: string) =>
    post<{ id: string; email: string }>('/login', { email }),
  ).onSuccess(() => reload((keys) => keys.includes('me')))
}

export function logout() {
  return new ApiMutation(() => post<void>('/logout')).onSuccess(() =>
    reload((keys) => keys.includes('me')),
  )
}

export function verifyCode() {
  return new ApiMutation((params: { sessionId: string; code: string }) =>
    post<void>('/verify-code', params),
  )
}

// Onboarding

export function getJoiningCode(code: string) {
  return new ApiResource(['joining-codes', code], () =>
    get<JoiningCode>(`/joining-codes/${code}`),
  )
}

export function linkPlayer() {
  return new ApiMutation(
    (params: { game: string; code: string; player: string }) =>
      post<void>(`/games/${params.game}/players/${params.player}/link`, null, {
        params: { code: params.code },
      }),
  ).onSuccess(() => reload((keys) => keys.includes('joining-codes')))
}

export function markInstructionsRead() {
  return new ApiMutation((params: { game: string; code: string }) =>
    post<void>(`/games/${params.game}/players/mine/instructions_read`, null, {
      params: { code: params.code },
    }),
  ).onSuccess(() => reload((keys) => keys.includes('joining-codes')))
}

// Playing

export function getGame(game: string) {
  return new ApiResource(['games', game], () => get<Game>(`/games/${game}`))
}

export function getStickers(game: string) {
  return new ApiResource(['games', game, 'stickers'], () =>
    get<Array<Sticker>>(`/games/${game}/stickers`),
  )
}
