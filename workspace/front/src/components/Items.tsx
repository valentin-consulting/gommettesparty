import { css } from '@emotion/react'
import { spacing } from '../constants/spacing'
import type { PropsWithChildren } from 'react'

export default function Items(props: PropsWithChildren) {
  const { children } = props
  return (
    <div
      css={css({
        display: 'flex',
        flexDirection: 'column',
        gap: spacing.xs,
      })}
    >
      {children}
    </div>
  )
}
