import NavigatorView from '@gommettesparty/toolbox/routing/components/NavigatorView.js'
import RouteSwitch from '@gommettesparty/toolbox/routing/components/RouteSwitch.js'
import RouteView from '@gommettesparty/toolbox/routing/components/RouteView.js'
import { gameRoute, gamesRoute, rootNavigator } from './navigation'

import Games from './screens/Games'
import GameEdition from './screens/GameEdition'

export default function RootNavigator() {
  return (
    <NavigatorView navigator={rootNavigator}>
      <RouteSwitch>
        <RouteView route={gamesRoute} component={Games} />
        <RouteView route={gameRoute} component={GameEdition} />
      </RouteSwitch>
    </NavigatorView>
  )
}
