import type { IconName } from './types'
import { Arcade, Menu, Plus, InfoCircle, Minus } from 'iconoir-react'

export const iconsComponents: Record<IconName, typeof Arcade> = {
  game: Arcade,
  menu: Menu,
  plus: Plus,
  info: InfoCircle,
  minus: Minus,
}
