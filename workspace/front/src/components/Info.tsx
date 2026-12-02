import type { ComponentType, SVGProps } from 'react'
import { spacing } from '../constants/spacing'
import Text from './Text'

type InfoProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  text: string
  color?: string
}

export default function Info(props: InfoProps) {
  const { icon: Icon, text, color } = props
  return (
    <div
      css={{
        display: 'flex',
        alignItems: 'center',
        gap: spacing.xs,
      }}
    >
      <Icon width={20} color={color} />
      <Text size="small">{text}</Text>
    </div>
  )
}
