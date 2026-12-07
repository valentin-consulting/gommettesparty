import RouteNavigator from '@gommettesparty/toolbox/routing/components/Navigator.js'
import Route from '@gommettesparty/toolbox/routing/components/Route.js'
import { object, string } from 'superstruct'

export const playNavigator = new RouteNavigator()
export const joinRoute = playNavigator.addRoute(
  new Route().setPath('/jouer/:code', object({ code: string() })),
)
