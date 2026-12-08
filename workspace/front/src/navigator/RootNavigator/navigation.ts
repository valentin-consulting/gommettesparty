import RouteNavigator from '@gommettesparty/toolbox/routing/components/Navigator.js'
import Route from '@gommettesparty/toolbox/routing/components/Route.js'

const rootNavigator = new RouteNavigator()
export const homeRoute = rootNavigator.addRoute(new Route().setPath('/'))
export const gameRoute = rootNavigator.addRoute(
  new Route().setPath('/partie/:game'),
)

export default rootNavigator
