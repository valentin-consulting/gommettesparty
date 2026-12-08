import RouteNavigator from '@gommettesparty/toolbox/routing/components/Navigator.js'
import Route from '@gommettesparty/toolbox/routing/components/Route.js'
import { object, string } from 'superstruct'

export const gameNavigator = new RouteNavigator().setPath(
  '/partie/:game',
  object({ game: string() }),
)

export const gameRoute = gameNavigator.addRoute(new Route().setPath('/'))
export const stickerFoundRoute = gameNavigator.addRoute(
  new Route().setPath('/gommette-trouvee'),
)
