import { Button as ReshapedButton } from 'reshaped'

import type { ButtonFeeling, ButtonRole, ButtonSize } from './types'

import { buttonSize, feelingColor, roleVariant } from './constants'
import {
  ActionClass,
  type Action,
} from '@gommettesparty/toolbox/action/Action.js'

type ButtonProps = {
  label: string
  action: Action
  feeling?: ButtonFeeling
  role?: ButtonRole
  size?: ButtonSize
}

export default function Button(props: ButtonProps) {
  const { feeling = 'normal', role = 'main', label, size = 'normal' } = props
  const action = ActionClass.create(props.action)
  const actionRender = action.getTagAndProps()
  const color = feelingColor[feeling]
  const variant = roleVariant[role]
  const r_size = buttonSize[size]
  return (
    <ReshapedButton
      as={actionRender.tag}
      {...actionRender.props}
      color={color}
      variant={variant}
      size={r_size}
    >
      {label}
    </ReshapedButton>
  )
}
