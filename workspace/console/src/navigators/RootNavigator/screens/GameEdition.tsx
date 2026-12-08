import { SubmitAction } from '@gommettesparty/toolbox/action/Action.js'
import {
  getGame,
  reload,
  updateGame,
  useData,
  useSubmit,
} from '../../../toolbox/api'
import Button from '../../../toolbox/button/Button'
import Form from '../../../toolbox/form/Form'
import LongTextField, {
  type LongTextFieldProps,
} from '../../../toolbox/form/LongTextField'
import useField from '../../../toolbox/form/useField'
import { usePathParams } from '@gommettesparty/toolbox/routing/utilities/hooks.js'
import Spacer from '../../../toolbox/space/Spacer'
import { WithSpace } from '../../../toolbox/space/WithSpace'
import T from '@gommettesparty/toolbox/text/T.js'
import type { Game } from '../../../models/Game'
import { GameManagers, GamePlayers, GameSubplayers } from '../GameMembers'
import GameStickers from '../GameStickers'
import { gameRoute } from '../navigation'
import Columns from '@gommettesparty/toolbox/layout/Columns.js'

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
      <Spacer scale={10} />
      <GamePlaces game={game} />
      <Columns nb={3}>
        <GamePlayers gameId={game.id} />
        <GameSubplayers gameId={game.id} />
        <GameManagers gameId={game.id} />
      </Columns>
      <GameStickers gameId={game.id} />
    </WithSpace>
  )
}

function GamePlaces(props: { game: Game }) {
  const { game } = props
  const update = useSubmit(updateGame(game.id))
  const rummageField = useField<LongTextFieldProps>({
    id: 'placesToRummageThrough',
    label: 'Endroits à fouiller',
    value: game.placesToRummageThrough,
  })
  const avoidField = useField<LongTextFieldProps>({
    id: 'placesToAvoid',
    label: 'Endroits à éviter',
    value: game.placesToAvoid,
  })

  const onSubmit = () => {
    let placesToRummageThrough: string | null
    let placesToAvoid: string | null
    try {
      placesToRummageThrough = rummageField.validate()
      placesToAvoid = avoidField.validate()
    } catch {
      return
    }
    return update({ placesToRummageThrough, placesToAvoid }).then(() =>
      reload((keys) => keys[0] === 'games' && keys[1] === game.id),
    )
  }

  return (
    <Form onSubmit={onSubmit}>
      <LongTextField {...rummageField.props} />
      <Spacer scale={10} />
      <LongTextField {...avoidField.props} />
      <Spacer scale={10} />
      <Button label="Enregistrer" action={SubmitAction} />
    </Form>
  )
}
