import { mergeParsers, type Parser } from '../parsing/index.js'
import type Route from './Route.js'
import type {
  AnyPathParams,
  AnyQueryParams,
  Inherit,
  NoPathParams,
  NoQueryParams,
  PathParamsBase,
  QueryParamsBase,
} from './types.js'
import { doesPathStartsWithPattern, joinPaths } from './utilities.js'

export default class RouteNavigator<
  PathParams extends PathParamsBase | NoPathParams = NoPathParams,
  QueryParams extends QueryParamsBase | NoQueryParams = NoQueryParams,
> {
  path: string | null = null
  pathParamsSchema: Parser<PathParams> | null = null
  queryParamsSchema: Parser<QueryParams> | null = null
  parent: RouteNavigator<AnyPathParams, AnyQueryParams> | undefined

  // Definitions methods

  setPath(path: string): RouteNavigator<NoQueryParams, QueryParams>
  setPath<S extends PathParamsBase>(
    path: string,
    schema: Parser<S>,
  ): RouteNavigator<S, QueryParams>
  setPath<S extends PathParamsBase>(path: string, schema?: Parser<S>) {
    if (!schema) {
      const nav = this.clone<NoQueryParams, QueryParams>()
      nav.path = path
      nav.pathParamsSchema = null
      return nav
    } else {
      const nav = this.clone<S, QueryParams>()
      nav.path = path
      nav.pathParamsSchema = schema
      return nav
    }
  }

  setQueryParamsSchema<S extends QueryParamsBase>(schema: Parser<S>) {
    const route = this.clone<PathParams, S>()
    route.queryParamsSchema = schema
    return route
  }

  setNavigator<
    ParentPathParams extends PathParamsBase | never,
    ParentQueryParams extends QueryParamsBase | never,
  >(
    navigator: RouteNavigator<ParentPathParams, ParentQueryParams>,
  ): RouteNavigator<
    Inherit<ParentPathParams, PathParams>,
    Inherit<ParentQueryParams, QueryParams>
  > {
    const route = this.clone<
      Inherit<ParentPathParams, PathParams>,
      Inherit<ParentQueryParams, QueryParams>
    >()
    route.path = joinPaths(navigator.path, this.path)
    route.pathParamsSchema = mergeParsers(
      navigator.pathParamsSchema,
      this.pathParamsSchema,
    ) as Parser<Inherit<ParentPathParams, PathParams>>
    route.queryParamsSchema = mergeParsers(
      navigator.queryParamsSchema,
      this.queryParamsSchema,
    ) as Parser<Inherit<ParentQueryParams, QueryParams>>
    route.parent = navigator
    return route
  }

  private clone<
    NewPathParams extends PathParamsBase | never,
    NewQueryParams extends QueryParamsBase | never,
  >(): RouteNavigator<NewPathParams, NewQueryParams> {
    const route = new RouteNavigator<NewPathParams, NewQueryParams>()
    route.path = this.path
    route.pathParamsSchema = this.pathParamsSchema as RouteNavigator<
      NewPathParams,
      NewQueryParams
    >['pathParamsSchema']
    route.queryParamsSchema = this.queryParamsSchema as RouteNavigator<
      NewPathParams,
      NewQueryParams
    >['queryParamsSchema']
    route.parent = this.parent
    return route
  }

  // Attaching

  addRoute<
    RoutePathParams extends PathParamsBase,
    RouteQueryParams extends QueryParamsBase,
  >(route: Route<RoutePathParams, RouteQueryParams>) {
    return route.setNavigator(this) as Route<
      Inherit<PathParams, RoutePathParams>,
      Inherit<QueryParams, RouteQueryParams>
    >
  }

  addNavigator<
    NavigatorPathParams extends PathParamsBase,
    NavigatorQueryParams extends QueryParamsBase,
  >(navigator: RouteNavigator<NavigatorPathParams, NavigatorQueryParams>) {
    return navigator.setNavigator(this) as RouteNavigator<
      Inherit<PathParams, NavigatorPathParams>,
      Inherit<QueryParams, NavigatorQueryParams>
    >
  }

  // Reading

  private getPathPattern() {
    if (!this.path) {
      return '/'
    } else {
      return this.path
    }
  }

  matches(pathname: string): boolean {
    const matching = doesPathStartsWithPattern(pathname, this.getPathPattern())
    return matching !== false
  }
}
