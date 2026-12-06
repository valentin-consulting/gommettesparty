import axios from 'axios'
import { getEnvironmentVariable } from './environment'
import { QueryClient, useMutation, useQuery } from '@tanstack/react-query'
import type { User } from '../models/User'
import { dispatch } from './events'
import { httpRequestEnded } from '../constants/events'

const apiUrl = getEnvironmentVariable('apiUrl')

export const queryClient = new QueryClient()
export type QueryTags = Array<unknown>

const api = axios.create({
  baseURL: apiUrl,
  withCredentials: true,
})

api.interceptors.response.use(
  (response) => {
    dispatch(httpRequestEnded, undefined)
    return response
  },
  (error) => {
    dispatch(httpRequestEnded, error)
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
  constructor(fn: (params: Params) => Promise<Output>) {
    this.fn = fn
  }
}

export function useData<Output>(apiResource: ApiResource<Output>) {
  const query = useQuery({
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
  })
  return (params: Params) => mutation.mutateAsync(params)
}

// Routes

export function getMe() {
  return new ApiResource(['me'], () => get<User>('/me'))
}

export function login() {
  return new ApiMutation((email: string) =>
    post<{ id: string; email: string }>('/login', { email }),
  )
}

export function logout() {
  return new ApiMutation(() => post<void>('/logout'))
}

export function verifyCode() {
  return new ApiMutation((params: { sessionId: string; code: string }) =>
    post<void>('/verify-code', params),
  )
}
