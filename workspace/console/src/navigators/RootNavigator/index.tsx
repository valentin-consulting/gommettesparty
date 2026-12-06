import NavigatorView from '../../toolbox/routing/NavigatorView'
import RouteSwitch from '../../toolbox/routing/RouteSwitch'
import RouteView from '../../toolbox/routing/RouteView'
import {
  gameRoute,
  gamesRoute,
  newGameRoute,
  rootNavigator,
} from './navigation'
import GameCreation from './screens/GameCreation'
import GameEdition from './screens/GameEdition'
import Games from './screens/Games'

export default function RootNavigator() {
  return (
    <NavigatorView navigator={rootNavigator}>
      <RouteSwitch>
        <RouteView route={gamesRoute} component={Games} />
        <RouteView route={newGameRoute} component={GameCreation} />
        <RouteView route={gameRoute} component={GameEdition} />
      </RouteSwitch>
    </NavigatorView>
  )
}
