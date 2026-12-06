import { MenuItem as ReshapedMenuItem } from 'reshaped'

import { iconsComponents } from '../icon/constants'
import type { IconName } from '../icon/types'
import {
  getActionAnchorProps,
  getActionClickableProps,
  type Action,
} from '../action/Action'

type MenuItemProps = {
  label: string
  icon?: IconName
  action: Action
  selected?: boolean
}

export default function MenuItem(props: MenuItemProps) {
  const { label, icon, action, selected = false } = props
  const hrefProps = getActionAnchorProps(action)
  const onClickProps = getActionClickableProps(action)
  return (
    <ReshapedMenuItem
      {...hrefProps}
      {...onClickProps}
      icon={icon ? iconsComponents[icon] : null}
      highlighted={selected}
    >
      {label}
    </ReshapedMenuItem>
  )
}
