import axios from 'axios'
import {
  QueryClient,
  useMutation,
  useSuspenseQuery,
} from '@tanstack/react-query'

import { getEnvironmentVariable } from '../environment'
import type { Game } from '../../models/Game'
import type { Sticker } from '../../models/Sticker'
import type { Player } from '../../models/Player'
import type { Subplayer } from '../../models/Subplayer'
import type { Manager } from '../../models/Manager'

const apiUrl = getEnvironmentVariable('apiUrl')

export const queryClient = new QueryClient()
export type QueryTags = Array<unknown>

const api = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
})

// api.interceptors.response.use(
//   (response) => {
//     dispatch(httpRequestEnded, undefined)
//     return response
//   },
//   (error) => {
//     dispatch(httpRequestEnded, error)
//     throw error
//   },
// )

async function get<Output>(...params: Parameters<typeof api.get>) {
  const response = await api.get<Output>(...params)
  return response.data
}

async function post<Output>(...params: Parameters<typeof api.post>) {
  const response = await api.post<Output>(...params)
  return response.data
}

async function patch<Output>(...params: Parameters<typeof api.patch>) {
  const response = await api.patch<Output>(...params)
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
  constructor(fn: (params: Params) => Promise<Output>) {
    this.fn = fn
  }
}

export function useData<Output>(apiResource: ApiResource<Output>) {
  const query = useSuspenseQuery({
    queryKey: apiResource.key,
    queryFn: apiResource.fn,
  })
  return query.data as Output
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
  })
  return (params: Params) => mutation.mutateAsync(params)
}

// Routes

export function getGames() {
  return new ApiResource(['games'], () => get<Array<Game>>('/games'))
}

export function createGame() {
  return new ApiMutation((params: { label: string }) =>
    post<Game>('/games', params),
  )
}

export function getGame(id: string) {
  return new ApiResource(['games', id], () => get<Game>(`/games/${id}`))
}

export function updateGame(id: string) {
  return new ApiMutation(
    (params: {
      label?: string
      placesToRummageThrough?: string | null
      placesToAvoid?: string | null
    }) => patch<Game>(`/games/${id}`, params),
  )
}

export function getPlayers(gameId: string) {
  return new ApiResource(['games', gameId, 'players'], () =>
    get<Array<Player>>(`/games/${gameId}/players`),
  )
}

export function createPlayer(gameId: string) {
  return new ApiMutation((params: { name: string }) =>
    post<Player>(`/games/${gameId}/players`, params),
  )
}

export function getSubplayers(gameId: string) {
  return new ApiResource(['games', gameId, 'subplayers'], () =>
    get<Array<Subplayer>>(`/games/${gameId}/subplayers`),
  )
}

export function createSubplayer(gameId: string) {
  return new ApiMutation((params: { name: string }) =>
    post<Subplayer>(`/games/${gameId}/subplayers`, params),
  )
}

export function getManagers(gameId: string) {
  return new ApiResource(['games', gameId, 'managers'], () =>
    get<Array<Manager>>(`/games/${gameId}/managers`),
  )
}

export function createManager(gameId: string) {
  return new ApiMutation((params: { name: string }) =>
    post<Manager>(`/games/${gameId}/managers`, params),
  )
}

export function getStickers(gameId: string) {
  return new ApiResource(['games', gameId, 'stickers'], () =>
    get<Array<Sticker>>(`/games/${gameId}/stickers`),
  )
}

export function createStickers(gameId: string) {
  return new ApiMutation(
    (params: { count: number; color: string; points: number }) =>
      post<Array<Sticker>>(`/games/${gameId}/stickers`, params),
  )
}

export function updateSticker(gameId: string, stickerId: string) {
  return new ApiMutation(
    (params: { code: string; color: string; location: string | null }) =>
      patch<Sticker>(`/games/${gameId}/stickers/${stickerId}`, params),
  )
}
