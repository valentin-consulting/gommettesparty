import { css } from '@emotion/react'
import colors from '../constants/colors'
import type { PropsWithChildren } from 'react'
import WithSpace from './WithSpace'
import type { PropsWithCSS } from '@gommettesparty/toolbox/emotion/PropsWithCss.js'

type CardProps = PropsWithCSS<
  PropsWithChildren<{
    ratio?: number
    background?: string
  }>
>

export default function Card(props: CardProps) {
  const { ratio, background = colors.card_background, className } = props
  const containerCss = css({
    background: background,
    aspectRatio: ratio,
    borderRadius: 16,
    boxShadow: '0px 4px 4px 0px rgba(0, 0, 0, 0.25)',
  })
  return (
    <div css={containerCss} className={className}>
      <WithSpace sides ends>
        {props.children}
      </WithSpace>
    </div>
  )
}
