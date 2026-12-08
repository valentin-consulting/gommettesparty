import { useState } from 'react'

import type { Sticker } from '../../models/Sticker'
import { SubmitAction } from '@gommettesparty/toolbox/action/Action.js'
import {
  createStickers,
  getStickers,
  reload,
  updateSticker,
  useData,
  useSubmit,
} from '../../toolbox/api'
import Button from '../../toolbox/button/Button'
import EmptyView from '../../toolbox/empty/EmptyView'
import ColorField, { type ColorFieldProps } from '../../toolbox/form/ColorField'
import Form from '../../toolbox/form/Form'
import TextField, { type TextFieldProps } from '../../toolbox/form/TextField'
import useField from '../../toolbox/form/useField'
import { validationFn } from '../../toolbox/form/utilities'
import List from '../../toolbox/list/List'
import ListItem from '../../toolbox/list/ListItem'
import Modal from '../../toolbox/modal/Modal'
import Spacer from '../../toolbox/space/Spacer'
import { WithSpace } from '../../toolbox/space/WithSpace'
import T from '@gommettesparty/toolbox/text/T.js'
import StickerView from '@gommettesparty/toolbox/sticker/StickerView.js'

type GameStickersProps = {
  gameId: string
}

export default function GameStickers(props: GameStickersProps) {
  const { gameId } = props
  const stickers = useData(getStickers(gameId))
  const create = useSubmit(createStickers(gameId))
  const [creating, setCreating] = useState(false)
  const [editing, setEditing] = useState<Sticker | null>(null)
  const openCreation = () => setCreating(true)

  return (
    <>
      <Spacer scale={10} />
      <T>Gommettes</T>
      <Spacer scale={4} />
      <List
        items={stickers}
        keyExtractor={(sticker) => sticker.id}
        onCreate={openCreation}
        empty={
          <EmptyView
            message="Aucune gommette"
            callToAction={
              <Button label="Générer des gommettes" action={openCreation} />
            }
          />
        }
        children={(sticker) => (
          <StickerRow sticker={sticker} onEdit={() => setEditing(sticker)} />
        )}
      />
      <Modal active={creating} onClose={() => setCreating(false)}>
        {creating ? (
          <StickerDraft
            onCreate={async (count, color, points) => {
              await create({ count, color, points })
              reload((keys) => keys[0] === 'games' && keys[2] === 'stickers')
              setCreating(false)
            }}
          />
        ) : null}
      </Modal>
      <Modal active={editing !== null} onClose={() => setEditing(null)}>
        {editing ? (
          <StickerEdition
            gameId={gameId}
            sticker={editing}
            onSaved={() => setEditing(null)}
          />
        ) : null}
      </Modal>
    </>
  )
}

function StickerRow(props: { sticker: Sticker; onEdit: () => void }) {
  const { sticker, onEdit } = props
  const help = sticker.location
    ? `${sticker.color} · ${sticker.points} pts · ${sticker.location}`
    : `${sticker.color} · ${sticker.points} pts`
  return (
    <ListItem
      label={sticker.code}
      help={help}
      action={onEdit}
      left={<StickerView code={sticker.code} color={sticker.color} size={40} />}
    />
  )
}

function StickerEdition(props: {
  gameId: string
  sticker: Sticker
  onSaved: () => void
}) {
  const { gameId, sticker, onSaved } = props
  const update = useSubmit(updateSticker(gameId, sticker.id))
  const codeField = useField<TextFieldProps>({
    id: 'code',
    label: 'Code',
    value: sticker.code,
    required: true,
    validator: validationFn('code', (value) => {
      if (!/^[A-Za-z]{3}$/.test(value.trim())) {
        throw new Error('Trois lettres')
      }
    }),
  })
  const colorField = useField<ColorFieldProps>({
    id: 'color',
    label: 'Couleur',
    value: sticker.color,
    required: true,
  })
  const locationField = useField<TextFieldProps>({
    id: 'location',
    label: 'Emplacement',
    value: sticker.location,
  })

  const onSubmit = () => {
    let code: string
    let color: string
    let location: string | null
    try {
      code = codeField.validate()
      color = colorField.validate()
      location = locationField.validate()
    } catch {
      return
    }
    return update({ code: code.trim().toUpperCase(), color, location }).then(
      () => {
        reload(
          (keys) =>
            keys[0] === 'games' && keys[1] === gameId && keys[2] === 'stickers',
        )
        onSaved()
      },
    )
  }

  return (
    <WithSpace all={10}>
      <Form onSubmit={onSubmit}>
        <TextField {...codeField.props} />
        <Spacer scale={10} />
        <ColorField {...colorField.props} />
        <Spacer scale={10} />
        <TextField {...locationField.props} />
        <Spacer scale={10} />
        <Button label="Enregistrer" action={SubmitAction} />
      </Form>
    </WithSpace>
  )
}

function StickerDraft(props: {
  onCreate: (count: number, color: string, points: number) => unknown
}) {
  const { onCreate } = props
  const countField = useField<TextFieldProps>({
    id: 'count',
    label: 'Nombre',
    value: undefined,
    required: true,
    validator: validationFn('count', (value) => {
      if (!/^[1-9]\d*$/.test(value)) {
        throw new Error('Nombre entier positif')
      }
    }),
  })
  const pointsField = useField<TextFieldProps>({
    id: 'points',
    label: 'Points',
    value: undefined,
    required: true,
    validator: validationFn('points', (value) => {
      if (!/^[1-9]\d*$/.test(value)) {
        throw new Error('Nombre entier positif')
      }
    }),
  })
  const colorField = useField<ColorFieldProps>({
    id: 'color',
    label: 'Couleur',
    value: undefined,
    required: true,
  })

  const onSubmit = () => {
    let count: string
    let points: string
    let color: string
    try {
      count = countField.validate()
      points = pointsField.validate()
      color = colorField.validate()
    } catch {
      return
    }
    return onCreate(Number(count), color, Number(points))
  }

  return (
    <WithSpace all={10}>
      <Form onSubmit={onSubmit}>
        <TextField {...countField.props} />
        <Spacer scale={10} />
        <TextField {...pointsField.props} />
        <Spacer scale={10} />
        <ColorField {...colorField.props} />
        <Spacer scale={10} />
        <Button label="Générer" action={SubmitAction} />
      </Form>
    </WithSpace>
  )
}
