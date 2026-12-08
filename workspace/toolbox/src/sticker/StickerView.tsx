import { css } from '@emotion/react'
import { verticalFullCenter } from '../emotion/styles'
import T from '../text/T'

type StickerViewProps = {
  code?: string
  color?: string
  size: number
}

export default function StickerView(props: StickerViewProps) {
  const { code, color, size } = props
  const containerCss = css(
    {
      width: size,
      height: size,
      backgroundColor: color,
      borderRadius: size / 2,
    },
    verticalFullCenter,
  )
  return (
    <div css={containerCss}>{code ? <T size={size / 3}>{code}</T> : null}</div>
  )
}
