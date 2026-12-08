import { css } from '@emotion/react'

import { spacing } from '../constants/spacing'
import T from '@gommettesparty/toolbox/text/T.js'
import type { Action } from '@gommettesparty/toolbox/action/Action.js'
import Actionable from '@gommettesparty/toolbox/action/Actionable.js'

type TextButtonProps = {
  label: string
  color?: string
  action: Action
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
    textDecoration: 'none',
    color: 'black',
  })
  return (
    <Actionable css={containerCss} action={action}>
      <T align="center">{label}</T>
    </Actionable>
  )
}
