import NavigatorView from '@gommettesparty/toolbox/routing/components/NavigatorView.js'
import { gameNavigator, gameRoute } from './navigation'
import RouteSwitch from '@gommettesparty/toolbox/routing/components/RouteSwitch.js'
import RouteView from '@gommettesparty/toolbox/routing/components/RouteView.js'
import GameHome from './GameHome'

export default function GameNavigator() {
  return (
    <NavigatorView navigator={gameNavigator}>
      <RouteSwitch>
        <RouteView route={gameRoute} component={GameHome} />
      </RouteSwitch>
    </NavigatorView>
  )
}
