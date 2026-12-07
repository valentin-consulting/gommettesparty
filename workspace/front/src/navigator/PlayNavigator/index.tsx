import NavigatorView from '@gommettesparty/toolbox/routing/components/NavigatorView.js'
import { joinRoute, playNavigator } from './navigator'
import RouteView from '@gommettesparty/toolbox/routing/components/RouteView.js'
import ChoosePlayer from './ChoosePlayer'

export default function PlayNavigator() {
  return (
    <NavigatorView navigator={playNavigator}>
      <RouteView route={joinRoute} component={ChoosePlayer} />
    </NavigatorView>
  )
}
