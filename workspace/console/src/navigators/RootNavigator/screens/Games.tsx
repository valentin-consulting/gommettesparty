import { useState } from 'react'

import { SubmitAction } from '@gommettesparty/toolbox/action/Action.js'
import {
  createGame,
  getGames,
  reload,
  useData,
  useSubmit,
} from '../../../toolbox/api'
import Button from '../../../toolbox/button/Button'
import EmptyView from '../../../toolbox/empty/EmptyView'
import Form from '../../../toolbox/form/Form'
import TextField, { type TextFieldProps } from '../../../toolbox/form/TextField'
import useField from '../../../toolbox/form/useField'
import List from '../../../toolbox/list/List'
import ListItem from '../../../toolbox/list/ListItem'
import Modal from '../../../toolbox/modal/Modal'
import Spacer from '../../../toolbox/space/Spacer'
import { WithSpace } from '../../../toolbox/space/WithSpace'
import { gameRoute } from '../navigation'

export default function Games() {
  const games = useData(getGames())
  const submit = useSubmit(createGame())
  const [creating, setCreating] = useState(false)
  const openCreation = () => setCreating(true)

  return (
    <div>
      <WithSpace horizontal={10}>
        <Spacer scale={10} />
        <h1>Parties</h1>
        <Spacer scale={10} />
        <List
          items={games}
          keyExtractor={(game) => game.id}
          children={(g) => (
            <ListItem
              label={g.label}
              action={gameRoute.getLocation({ pathParams: { game: g.id } })}
            />
          )}
          onCreate={openCreation}
          empty={
            <EmptyView
              message="Aucune partie pour le moment"
              callToAction={
                <Button label="Créer une partie" action={openCreation} />
              }
            />
          }
        />
      </WithSpace>
      <Modal active={creating} onClose={() => setCreating(false)}>
        {creating ? (
          <GameCreationForm
            onCreate={async (label) => {
              await submit({ label })
              reload((keys) => keys[0] === 'games')
              setCreating(false)
            }}
          />
        ) : null}
      </Modal>
    </div>
  )
}

function GameCreationForm(props: { onCreate: (label: string) => unknown }) {
  const { onCreate } = props
  const labelField = useField<TextFieldProps>({
    id: 'label',
    label: 'Label',
    value: undefined,
    required: true,
  })

  const onSubmit = () => {
    let label: string
    try {
      label = labelField.validate()
    } catch {
      return
    }
    return onCreate(label)
  }

  return (
    <WithSpace all={10}>
      <Form onSubmit={onSubmit}>
        <TextField {...labelField.props} />
        <Spacer scale={10} />
        <Button label="Valider" action={SubmitAction} />
      </Form>
    </WithSpace>
  )
}
