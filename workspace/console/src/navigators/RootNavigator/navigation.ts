import { object, string } from 'superstruct'
import '../../toolbox/parsing/superstruct'
import RouteNavigator from '../../toolbox/routing/Navigator'
import Route from '../../toolbox/routing/Route'

export const rootNavigator = new RouteNavigator()
export const gamesRoute = rootNavigator.addRoute(new Route().setPath('/games'))
export const newGameRoute = rootNavigator.addRoute(
  new Route().setPath('/games/new'),
)
export const gameRoute = rootNavigator.addRoute(
  new Route().setPath('/games/:game', object({ game: string() })),
)
