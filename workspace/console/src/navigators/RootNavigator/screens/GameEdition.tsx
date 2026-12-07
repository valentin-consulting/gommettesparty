import { getGame, useData } from '../../../toolbox/api'
import { usePathParams } from '@gommettesparty/toolbox/routing/utilities/hooks.js'
import Spacer from '../../../toolbox/space/Spacer'
import { WithSpace } from '../../../toolbox/space/WithSpace'
import T from '@gommettesparty/toolbox/text/T.js'
import GameParticipations from '../GameParticipations'
import GameStickers from '../GameStickers'
import { gameRoute } from '../navigation'

export default function GameEdition() {
  const { game: gameId } = usePathParams(gameRoute)
  const game = useData(getGame(gameId))

  return (
    <WithSpace all={10}>
      <h1>{game.label}</h1>
      <Spacer scale={10} />
      <T>Lien</T>
      <T>
        <a href={game.url} target="_blank" rel="noreferrer">
          {game.url}
        </a>
      </T>
      <GameParticipations gameId={game.id} />
      <GameStickers gameId={game.id} />
    </WithSpace>
  )
}
