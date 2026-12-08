import NavigatorView from '@gommettesparty/toolbox/routing/components/NavigatorView.js'
import { joinRoute, playNavigator } from './navigator'
import ChoosePlayer from './ChoosePlayer'
import { usePathParams } from '@gommettesparty/toolbox/routing/utilities/hooks.js'
import { getJoiningCode, useData } from '../../services/api'
import PlayingInstructions from './PlayingInstructions'
import { navigate } from '@gommettesparty/toolbox/routing/utilities/location.js'
import { gameRoute } from '../GameNavigator/navigation'

type ScreenToShow = 'ChoosePlayer' | 'Instructions'

export default function PlayNavigator() {
  const { code } = usePathParams(joinRoute)
  const { game, players } = useData(getJoiningCode(code))

  let screenToShow: ScreenToShow | null = null
  const myPlayer = players.find((player) => player.booking === 'me')

  if (!myPlayer) {
    screenToShow = 'ChoosePlayer'
  } else if (!myPlayer.hasSeenInstructions) {
    screenToShow = 'Instructions'
  } else {
    navigate(gameRoute.getLocation({ pathParams: { game: game.id } }))
  }

  return (
    <NavigatorView navigator={playNavigator}>
      {screenToShow === 'ChoosePlayer' && <ChoosePlayer />}
      {screenToShow === 'Instructions' && <PlayingInstructions />}
    </NavigatorView>
  )
}
