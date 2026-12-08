import NavigatorView from '@gommettesparty/toolbox/routing/components/NavigatorView.js'
import rootNavigator, { gameRoute } from './navigation'
import PlayNavigator from '../PlayNavigator'
import RouteSwitch from '@gommettesparty/toolbox/routing/components/RouteSwitch.js'
import RouteView from '@gommettesparty/toolbox/routing/components/RouteView.js'
import GameNavigator from '../GameNavigator'

export default function RootNavigator() {
  return (
    <NavigatorView navigator={rootNavigator}>
      <RouteSwitch>
        <RouteView route={gameRoute} component={GameNavigator} />
        <RouteView component={PlayNavigator} />
      </RouteSwitch>
    </NavigatorView>
  )
}
