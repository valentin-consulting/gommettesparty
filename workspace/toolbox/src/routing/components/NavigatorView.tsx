import { type PropsWithChildren } from 'react'

import { useLocationPathname } from '../utilities/location'
import type { PathParamsBase, QueryParamsBase } from '../types'
import type RouteNavigator from './Navigator'

type NavigatorViewProps<
  PathParams extends PathParamsBase,
  QueryParams extends QueryParamsBase,
> = PropsWithChildren<{
  navigator: RouteNavigator<PathParams, QueryParams>
}>

export default function NavigatorView<
  PathParams extends PathParamsBase,
  QueryParams extends QueryParamsBase,
>(props: NavigatorViewProps<PathParams, QueryParams>) {
  const pathname = useLocationPathname()
  if (!props.navigator.matches(pathname)) return null
  return props.children
}
