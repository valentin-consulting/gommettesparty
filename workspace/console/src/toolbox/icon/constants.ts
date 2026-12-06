import type { ComponentType } from 'react'
import type { IconName } from './types'
import { Arcade, Menu, Plus } from 'iconoir-react'

export const iconsComponents: Record<IconName, ComponentType> = {
  game: Arcade,
  menu: Menu,
  plus: Plus,
}
