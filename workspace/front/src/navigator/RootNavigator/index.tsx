import NavigatorView from '@gommettesparty/toolbox/routing/components/NavigatorView.js'
import rootNavigator from './navigation'
import SetupNavigator from '../SetupNavigator'
import PlayNavigator from '../PlayNavigator'

export default function RootNavigator() {
  return (
    <NavigatorView navigator={rootNavigator}>
      <SetupNavigator />
      <PlayNavigator />
    </NavigatorView>
  )
}
