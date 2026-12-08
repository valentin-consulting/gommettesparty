import { MenuItem as ReshapedMenuItem } from 'reshaped'

import { iconsComponents } from '@gommettesparty/toolbox/icon/constants.js'
import type { IconName } from '@gommettesparty/toolbox/icon/types.js'
import {
  ActionClass,
  type Action,
} from '@gommettesparty/toolbox/action/Action.js'

type MenuItemProps = {
  label: string
  icon?: IconName
  action: Action
  selected?: boolean
}

export default function MenuItem(props: MenuItemProps) {
  const { label, icon, selected = false } = props
  const action = ActionClass.create(props.action)
  const actionRender = action.getTagAndProps()
  return (
    <ReshapedMenuItem
      as={actionRender.tag}
      {...actionRender.props}
      icon={icon ? iconsComponents[icon] : null}
      highlighted={selected}
    >
      {label}
    </ReshapedMenuItem>
  )
}
