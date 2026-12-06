import { Icon as ReshapedIcon } from 'reshaped'
import type { IconName } from './types'
import { iconsComponents } from './constants'

type IconProps = {
  name: IconName
}

export default function Icon(props: IconProps) {
  const { name } = props
  return <ReshapedIcon svg={iconsComponents[name]} />
}
