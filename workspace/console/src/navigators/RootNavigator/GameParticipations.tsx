import { css } from '@emotion/react'
import { useState } from 'react'
import { Select } from 'reshaped'

import {
  participationRoles,
  type Participation,
  type ParticipationRole,
} from '../../models/Participation'
import { SubmitAction } from '../../toolbox/action/Action'
import {
  createParticipation,
  getParticipations,
  reload,
  updateParticipation,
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

type GameParticipationsProps = {
  gameId: string
}

export default function GameParticipations(props: GameParticipationsProps) {
  const { gameId } = props
  const participations = useData(getParticipations(gameId))
  const create = useSubmit(createParticipation(gameId))
  const [creating, setCreating] = useState(false)
  const openCreation = () => setCreating(true)

  return (
    <>
      <Spacer scale={10} />
      <T>Participants</T>
      <Spacer scale={4} />
      <List
        items={participations}
        keyExtractor={(participation) => participation.id}
        onCreate={openCreation}
        empty={
          <EmptyView
            message="Aucun participant"
            callToAction={
              <Button label="Ajouter un participant" action={openCreation} />
            }
          />
        }
        children={(participation) => (
          <ParticipationRow gameId={gameId} participation={participation} />
        )}
      />
      <Modal active={creating} onClose={() => setCreating(false)}>
        {creating ? (
          <ParticipantDraft
            onCreate={async (draft) => {
              await create(draft)
              reload(
                (keys) => keys[0] === 'games' && keys[2] === 'participations',
              )
              setCreating(false)
            }}
          />
        ) : null}
      </Modal>
    </>
  )
}

function ParticipationRow(props: {
  gameId: string
  participation: Participation
}) {
  const { gameId, participation } = props
  const update = useSubmit(updateParticipation(gameId, participation.id))

  return (
    <div css={css({ display: 'flex', alignItems: 'center' })}>
      <div css={{ flex: 1, minWidth: 0 }}>
        <ListItem label={participation.name} />
      </div>
      <WithSpace right={4}>
        <div css={{ width: 140 }}>
          <Select
            name={`role-${participation.id}`}
            size="small"
            value={participation.role}
            onChange={({ value }) => {
              if (!isParticipationRole(value) || value === participation.role) {
                return
              }
              return update({ role: value }).then(() =>
                reload(
                  (keys) => keys[0] === 'games' && keys[2] === 'participations',
                ),
              )
            }}
          >
            {participationRoles.map((role) => (
              <Select.Option key={role} value={role}>
                {role}
              </Select.Option>
            ))}
          </Select>
        </div>
      </WithSpace>
    </div>
  )
}

function ParticipantDraft(props: {
  onCreate: (draft: { name: string; role: ParticipationRole }) => unknown
}) {
  const { onCreate } = props
  const nameField = useField<TextFieldProps>({
    id: 'name',
    label: 'Prénom',
    value: undefined,
    required: true,
  })
  const [role, setRole] = useState<ParticipationRole>('Player')

  const onSubmit = () => {
    let name: string
    try {
      name = nameField.validate()
    } catch {
      return
    }
    return onCreate({ name, role })
  }

  return (
    <WithSpace all={10}>
      <Form onSubmit={onSubmit}>
        <TextField {...nameField.props} />
        <Spacer scale={10} />
        <T>Rôle</T>
        <Spacer scale={2} />
        <Select
          name="role"
          value={role}
          onChange={({ value }) => {
            if (isParticipationRole(value)) setRole(value)
          }}
        >
          {participationRoles.map((option) => (
            <Select.Option key={option} value={option}>
              {option}
            </Select.Option>
          ))}
        </Select>
        <Spacer scale={10} />
        <Button label="Ajouter" action={SubmitAction} />
      </Form>
    </WithSpace>
  )
}

function isParticipationRole(value: string): value is ParticipationRole {
  return participationRoles.some((role) => role === value)
}
