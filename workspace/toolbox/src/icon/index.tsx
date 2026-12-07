import type { IconName } from './types'
import { iconsComponents } from './constants'

type IconProps = {
  name: IconName
  size?: number
  color?: string
}

export default function Icon(props: IconProps) {
  const { name, size = 24, color } = props
  const Component = iconsComponents[name]
  return <Component width={size} height={size} color={color} />
}
