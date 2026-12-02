import { css } from '@emotion/react'
import { spacing } from '../constants/spacing'
import type { PropsWithChildren } from 'react'

type WithSpaceProps = PropsWithChildren & {
  ends?: boolean
  sides?: boolean
}

export default function WithSpace(props: WithSpaceProps) {
  const { children, ends = false, sides = true } = props
  const containerCss = css({
    paddingLeft: sides ? spacing.small : 0,
    paddingRight: sides ? spacing.small : 0,
    paddingTop: ends ? spacing.small : 0,
    paddingBottom: ends ? spacing.small : 0,
  })
  return <div css={containerCss}>{children}</div>
}
