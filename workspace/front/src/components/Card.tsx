import { css } from '@emotion/react'
import colors from '../constants/colors'
import type { PropsWithChildren } from 'react'
import WithSpace from './WithSpace'

export default function Card(props: PropsWithChildren) {
  const containerCss = css({
    background: colors.card_background,
    borderRadius: 16,
    boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
  })
  return (
    <div css={containerCss}>
      <WithSpace sides ends>
        {props.children}
      </WithSpace>
    </div>
  )
}
