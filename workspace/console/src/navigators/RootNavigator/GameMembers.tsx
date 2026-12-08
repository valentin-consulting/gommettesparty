import { useState } from 'react'

import { SubmitAction } from '@gommettesparty/toolbox/action/Action.js'
import {
  createManager,
  createPlayer,
  createSubplayer,
  getManagers,
  getPlayers,
  getSubplayers,
  reload,
  useData,
  useSubmit,
} from '../../toolbox/api'
import Button from '../../toolbox/button/Button'
import EmptyView from '../../toolbox/empty/EmptyView'
import Form from '../../toolbox/form/Form'
import TextField, { type TextFieldProps } from '../../toolbox/form/TextField'
import useField from '../../toolbox/form/useField'
import List from '../../toolbox/list/List'
import ListItem from '../../toolbox/list/ListItem'
import Modal from '../../toolbox/modal/Modal'
import Spacer from '../../toolbox/space/Spacer'
import { WithSpace } from '../../toolbox/space/WithSpace'
import T from '@gommettesparty/toolbox/text/T.js'
import LetterAvatar from '@gommettesparty/toolbox/avatar/LetterAvatar.js'

type SectionProps = {
  gameId: string
}

export function GamePlayers(props: SectionProps) {
  const { gameId } = props
  const players = useData(getPlayers(gameId))
  const create = useSubmit(createPlayer(gameId))
  const [creating, setCreating] = useState(false)
  const openCreation = () => setCreating(true)

  return (
    <div>
      <Spacer scale={10} />
      <T>Joueurs</T>
      <Spacer scale={4} />
      <List
        items={players}
        keyExtractor={(player) => player.id}
        onCreate={openCreation}
        empty={
          <EmptyView
            message="Aucun joueur"
            callToAction={
              <Button label="Ajouter un joueur" action={openCreation} />
            }
          />
        }
        children={(player) => (
          <ListItem
            left={
              <LetterAvatar
                letter={player.initial}
                color={player.color}
                size={40}
              />
            }
            label={player.name}
          />
        )}
      />
      <Modal active={creating} onClose={() => setCreating(false)}>
        {creating ? (
          <PlayerDraft
            onCreate={async (name) => {
              await create({ name })
              reload((keys) => keys[0] === 'games' && keys[2] === 'players')
              setCreating(false)
            }}
          />
        ) : null}
      </Modal>
    </div>
  )
}

function PlayerDraft(props: { onCreate: (name: string) => unknown }) {
  const { onCreate } = props
  const nameField = useField<TextFieldProps>({
    id: 'name',
    label: 'Prénom',
    value: undefined,
    required: true,
  })

  const onSubmit = () => {
    let name: string
    try {
      name = nameField.validate()
    } catch {
      return
    }
    return onCreate(name)
  }

  return (
    <WithSpace all={10}>
      <Form onSubmit={onSubmit}>
        <TextField {...nameField.props} />
        <Spacer scale={10} />
        <Button label="Ajouter" action={SubmitAction} />
      </Form>
    </WithSpace>
  )
}

export function GameSubplayers(props: SectionProps) {
  const { gameId } = props
  const subplayers = useData(getSubplayers(gameId))
  const create = useSubmit(createSubplayer(gameId))
  const [creating, setCreating] = useState(false)
  const openCreation = () => setCreating(true)

  return (
    <div>
      <Spacer scale={10} />
      <T>Sous-joueurs</T>
      <Spacer scale={4} />
      <List
        items={subplayers}
        keyExtractor={(subplayer) => subplayer.id}
        onCreate={openCreation}
        empty={
          <EmptyView
            message="Aucun sous-joueur"
            callToAction={
              <Button label="Ajouter un sous-joueur" action={openCreation} />
            }
          />
        }
        children={(subplayer) => (
          <ListItem
            left={
              <LetterAvatar
                letter={subplayer.initial}
                color={subplayer.color}
                size={40}
              />
            }
            label={subplayer.name}
          />
        )}
      />
      <Modal active={creating} onClose={() => setCreating(false)}>
        {creating ? (
          <SubplayerDraft
            onCreate={async (name) => {
              await create({ name })
              reload((keys) => keys[0] === 'games' && keys[2] === 'subplayers')
              setCreating(false)
            }}
          />
        ) : null}
      </Modal>
    </div>
  )
}

function SubplayerDraft(props: { onCreate: (name: string) => unknown }) {
  const { onCreate } = props
  const nameField = useField<TextFieldProps>({
    id: 'name',
    label: 'Prénom',
    value: undefined,
    required: true,
  })

  const onSubmit = () => {
    let name: string
    try {
      name = nameField.validate()
    } catch {
      return
    }
    return onCreate(name)
  }

  return (
    <WithSpace all={10}>
      <Form onSubmit={onSubmit}>
        <TextField {...nameField.props} />
        <Spacer scale={10} />
        <Button label="Ajouter" action={SubmitAction} />
      </Form>
    </WithSpace>
  )
}

export function GameManagers(props: SectionProps) {
  const { gameId } = props
  const managers = useData(getManagers(gameId))
  const create = useSubmit(createManager(gameId))
  const [creating, setCreating] = useState(false)
  const openCreation = () => setCreating(true)

  return (
    <div>
      <Spacer scale={10} />
      <T>Organisateurs</T>
      <Spacer scale={4} />
      <List
        items={managers}
        keyExtractor={(manager) => manager.id}
        onCreate={openCreation}
        empty={
          <EmptyView
            message="Aucun organisateur"
            callToAction={
              <Button label="Ajouter un organisateur" action={openCreation} />
            }
          />
        }
        children={(manager) => (
          <ListItem
            left={
              <LetterAvatar
                letter={manager.initial}
                color={manager.color}
                size={40}
              />
            }
            label={manager.name}
          />
        )}
      />
      <Modal active={creating} onClose={() => setCreating(false)}>
        {creating ? (
          <ManagerDraft
            onCreate={async (name) => {
              await create({ name })
              reload((keys) => keys[0] === 'games' && keys[2] === 'managers')
              setCreating(false)
            }}
          />
        ) : null}
      </Modal>
    </div>
  )
}

function ManagerDraft(props: { onCreate: (name: string) => unknown }) {
  const { onCreate } = props
  const nameField = useField<TextFieldProps>({
    id: 'name',
    label: 'Prénom',
    value: undefined,
    required: true,
  })

  const onSubmit = () => {
    let name: string
    try {
      name = nameField.validate()
    } catch {
      return
    }
    return onCreate(name)
  }

  return (
    <WithSpace all={10}>
      <Form onSubmit={onSubmit}>
        <TextField {...nameField.props} />
        <Spacer scale={10} />
        <Button label="Ajouter" action={SubmitAction} />
      </Form>
    </WithSpace>
  )
}
