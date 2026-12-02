import { css } from '@emotion/react'
import type { PropsWithChildren } from 'react'

type HiddenProps = PropsWithChildren<{
  when: boolean
}>

export default function Hidden(props: HiddenProps) {
  const { children, when } = props
  const containerCss = css({
    opacity: when ? 0 : 1,
    pointerEvents: when ? 'none' : 'auto',
  })
  return <span css={containerCss}>{children}</span>
}
