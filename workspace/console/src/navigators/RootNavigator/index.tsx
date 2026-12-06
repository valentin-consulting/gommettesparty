import NavigatorView from '../../toolbox/routing/NavigatorView'
import RouteView from '../../toolbox/routing/RouteView'
import { gamesRoute, newGameRoute, rootNavigator } from './navigation'
import GameCreation from './screens/GameCreation'
import Games from './screens/Games'

export default function RootNavigator() {
  return (
    <NavigatorView navigator={rootNavigator}>
      <RouteView route={gamesRoute} component={Games} />
      <RouteView route={newGameRoute} component={GameCreation} />
    </NavigatorView>
  )
}
