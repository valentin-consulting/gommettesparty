import { css } from '@emotion/react'

import { spacing } from '../constants/spacing'
import T from '@gommettesparty/toolbox/text/T.js'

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
      <T align="center">{label}</T>
    </div>
  )
}
