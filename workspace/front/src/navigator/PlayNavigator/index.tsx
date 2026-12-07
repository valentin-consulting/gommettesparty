import NavigatorView from '@gommettesparty/toolbox/routing/components/NavigatorView.js'
import { joinRoute, playNavigator } from './navigator'
import ChoosePlayer from './ChoosePlayer'
import { usePathParams } from '@gommettesparty/toolbox/routing/utilities/hooks.js'
import {
  getGame,
  getMe,
  getPlayers,
  getSubplayers,
  useData,
} from '../../services/api'
import PlayingInstructions from './PlayingInstructions'

type ScreenToShow = 'ChoosePlayer' | 'Instructions'

export default function PlayNavigator() {
  const { code } = usePathParams(joinRoute)
  const me = useData(getMe())
  const game = useData(getGame(code))
  const players = useData(getPlayers(game.id, code))
  useData(getSubplayers(game.id, code))

  let screenToShow: ScreenToShow | null = null

  if (!me) {
    screenToShow = 'ChoosePlayer'
  } else {
    const myPlayer = players.find((player) => player.booking === 'me')
    if (myPlayer) {
      if (!myPlayer.hasSeenInstructions) {
        screenToShow = 'Instructions'
      } else {
        // Should navigate
      }
    } else {
      screenToShow = 'ChoosePlayer'
    }
  }

  return (
    <NavigatorView navigator={playNavigator}>
      {screenToShow === 'ChoosePlayer' && <ChoosePlayer />}
      {screenToShow === 'Instructions' && <PlayingInstructions />}
    </NavigatorView>
  )
}
