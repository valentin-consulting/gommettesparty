import { object, string } from 'superstruct'
import '@gommettesparty/toolbox/parsing/superstruct.js'
import RouteNavigator from '@gommettesparty/toolbox/routing/components/Navigator.js'
import Route from '@gommettesparty/toolbox/routing/components/Route.js'

export const rootNavigator = new RouteNavigator()
export const gamesRoute = rootNavigator.addRoute(new Route().setPath('/games'))
export const gameRoute = rootNavigator.addRoute(
  new Route().setPath('/games/:game', object({ game: string() })),
)
