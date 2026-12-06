import { useLocationPathname } from './location'
import type RouteNavigator from './Navigator'
import type Route from './Route'
import type { PathParamsBase } from './types'

export function joinPaths(...parts: (string | null)[]): string {
  const segments = parts.flatMap((part) => {
    if (part === null) return []
    return part.split('/').filter((segment) => segment !== '')
  })
  return `/${segments.join('/')}`
}

export function matchPath(
  pattern: string,
  pathname: string,
  mode: 'exact' | 'prefix',
): boolean {
  const patternSegments = pattern.split('/').filter((segment) => segment !== '')
  const pathSegments = pathname.split('/').filter((segment) => segment !== '')

  if (patternSegments.length > pathSegments.length) return false
  if (mode === 'exact' && patternSegments.length !== pathSegments.length)
    return false

  return patternSegments.every((patternSegment, index) => {
    const pathSegment = pathSegments[index]
    if (pathSegment === undefined) return false
    if (patternSegment.startsWith(':')) return true
    return patternSegment === pathSegment
  })
}

function parsePathOrPattern(pathOrPattern: string) {
  return pathOrPattern.split('/').filter((part) => part !== '')
}
export function doesPathMatchPattern(path: string, pattern: string) {
  const patternParts = parsePathOrPattern(pattern)
  const output: Record<string, string> = {}
  const pathParts = parsePathOrPattern(path)
  if (pathParts.length !== patternParts.length) return false
  for (let i = 0; i < pathParts.length; i++) {
    const patternPart = patternParts[i]
    const pathPart = pathParts[i]
    if (patternPart === undefined) return false
    if (pathPart === undefined) return false
    if (patternPart.startsWith(':')) {
      output[patternPart.slice(1)] = pathPart
    } else {
      if (patternPart !== pathPart) return false
    }
  }
  return output
}

export function doesPathStartsWithPattern(path: string, pattern: string) {
  const patternParts = parsePathOrPattern(pattern)
  const output: Record<string, string> = {}
  const pathParts = parsePathOrPattern(path)
  for (let i = 0; i < patternParts.length; i++) {
    const patternPart = patternParts[i]
    const pathPart = pathParts[i]
    if (patternPart === undefined) return false
    if (pathPart === undefined) return false
    if (patternPart.startsWith(':')) {
      output[patternPart.slice(1)] = pathPart
    } else {
      if (patternPart !== pathPart) return false
    }
  }
  return output
}

export function useIsRouteActive(route: Route | RouteNavigator) {
  const pathname = useLocationPathname()
  return route.matches(pathname)
}

export function usePathParams<PathParams extends PathParamsBase>(
  route: Route<PathParams>,
) {
  const pathname = useLocationPathname()
  if (!route.matches(pathname))
    throw new Error(`Route ${route.path} does not match path ${pathname}`)
  return route.getPathParams(pathname)
}
