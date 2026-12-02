import { css } from '@emotion/react'
import Text from './Text'
import { spacing } from '../constants/spacing'

type TextButtonProps = {
  label: string
  color?: string
  action: () => void
}

export default function TextButton(props: TextButtonProps) {
  const { label, action, color } = props

  const containerCss = css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 100,
    background: color,
    padding: spacing.small,
  })
  return (
    <div css={containerCss} onClick={action}>
      <Text align="center">{label}</Text>
    </div>
  )
}
