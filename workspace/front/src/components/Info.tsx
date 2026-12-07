import { spacing } from '../constants/spacing'
import T from '@gommettesparty/toolbox/text/T.js'
import type { IconName } from '@gommettesparty/toolbox/icon/types.js'
import Icon from '@gommettesparty/toolbox/icon/index.js'

type InfoProps = {
  icon: IconName
  text: string
  color?: string
}

export default function Info(props: InfoProps) {
  const { icon, text, color } = props
  return (
    <div
      css={{
        display: 'flex',
        alignItems: 'center',
        gap: spacing.xs,
      }}
    >
      <Icon name={icon} color={color} />
      <T size="small">{text}</T>
    </div>
  )
}
