import type { Game } from '../../models/Game'
import type { TextFieldProps } from '../../toolbox/form/TextField'
import TextField from '../../toolbox/form/TextField'
import useField from '../../toolbox/form/useField'
import Spacer from '../../toolbox/space/Spacer'
import { WithSpace } from '../../toolbox/space/WithSpace'

type GameEditorProps = {
  game: Game | null
}

export default function GameEditor(props: GameEditorProps) {
  const { game } = props

  const labelField = useField<TextFieldProps>({
    id: 'label',
    label: 'Label',
    value: game ? game.name : null,
  })

  return (
    <WithSpace all={10}>
      <h1>Game Editor</h1>
      <Spacer scale={10} />
      <TextField {...labelField.props} />
    </WithSpace>
  )
}
