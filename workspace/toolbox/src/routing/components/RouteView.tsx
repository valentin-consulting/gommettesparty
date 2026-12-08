import { Fragment, useId } from 'react'

import { useLocationPathname } from '../utilities/location'
import type { PathParamsBase, QueryParamsBase } from '../types'
import type Route from './Route'
import { routeViewConfig } from '../routeViewConfig'
import { useRouteSwitch } from '../RouteSwitchContext'

type RouteViewProps<
  PathParams extends PathParamsBase,
  QueryParams extends QueryParamsBase,
> = {
  route?: Route<PathParams, QueryParams>
  component: React.ComponentType
}

export default function RouteView<
  PathParams extends PathParamsBase,
  QueryParams extends QueryParamsBase,
>(props: RouteViewProps<PathParams, QueryParams>) {
  const Component = props.component
  const pathname = useLocationPathname()
  const routeSwitch = useRouteSwitch()
  const routeSwitchId = useId()
  if (props.route && !props.route.matches(pathname)) return null
  if (routeSwitch && !routeSwitch.register(routeSwitchId)) return null
  const Wrapper = routeViewConfig.wrapper ?? Fragment
  return (
    <Wrapper>
      <Component />
    </Wrapper>
  )
}
