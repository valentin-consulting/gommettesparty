import {
  getGame,
  reload,
  updateGame,
  useData,
  useSubmit,
} from '../../../toolbox/api'
import { navigate } from '../../../toolbox/routing/location'
import { usePathParams } from '../../../toolbox/routing/utilities'
import GameEditor from '../GameEditor'
import { gameRoute, gamesRoute } from '../navigation'

export default function GameEdition() {
  const { game: gameId } = usePathParams(gameRoute)
  const game = useData(getGame(gameId))
  const submit = useSubmit(updateGame(gameId))

  return (
    <GameEditor
      game={game}
      onSubmit={async (draft) => {
        await submit(draft)
        reload((keys) => keys[0] === 'games')
        navigate(gamesRoute.getLocation())
      }}
    />
  )
}
