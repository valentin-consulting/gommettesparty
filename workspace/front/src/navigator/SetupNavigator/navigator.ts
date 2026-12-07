import RouteNavigator from '@gommettesparty/toolbox/routing/components/Navigator.js'
import rootNavigator from '../RootNavigator/navigation'
import Route from '@gommettesparty/toolbox/routing/components/Route.js'

export const setupNavigator = rootNavigator.addNavigator(new RouteNavigator())
export const setupRoute = setupNavigator.addRoute(new Route().setPath('/'))
