import NavigatorView from '@gommettesparty/toolbox/routing/components/NavigatorView.js'
import { setupNavigator } from './navigator'

export default function SetupNavigator() {
  return <NavigatorView navigator={setupNavigator}></NavigatorView>
}
