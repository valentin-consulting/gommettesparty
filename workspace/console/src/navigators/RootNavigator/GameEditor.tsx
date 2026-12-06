import type { Game } from '../../models/Game'
import { SubmitAction } from '../../toolbox/action/Action'
import Button from '../../toolbox/button/Button'
import Form from '../../toolbox/form/Form'
import type { TextFieldProps } from '../../toolbox/form/TextField'
import TextField from '../../toolbox/form/TextField'
import useField from '../../toolbox/form/useField'
import Spacer from '../../toolbox/space/Spacer'
import { WithSpace } from '../../toolbox/space/WithSpace'
import T from '../../toolbox/text/T'

type GameEditorProps = {
  game: Game | null
  onSubmit: (draft: { label: string }) => unknown
}

export default function GameEditor(props: GameEditorProps) {
  const { game, onSubmit } = props

  const labelField = useField<TextFieldProps>({
    id: 'label',
    label: 'Label',
    value: game ? game.label : null,
    required: true,
  })

  const onFormSubmit = () => {
    let label: string
    try {
      label = labelField.validate()
    } catch {
      return
    }
    return onSubmit({ label })
  }

  return (
    <Form onSubmit={onFormSubmit}>
      <WithSpace all={10}>
        <h1>Game Editor</h1>
        <Spacer scale={10} />
        <TextField {...labelField.props} />
        {game ? (
          <>
            <Spacer scale={10} />
            <T>Code</T>
            <T>{game.playerCode}</T>
          </>
        ) : null}
        <Spacer scale={10} />
        <Button label="Valider" action={SubmitAction} />
      </WithSpace>
    </Form>
  )
}
