import { css } from '@emotion/react'
import { spacing } from '../constants/spacing'

type SpacerProps = {
  size?: keyof typeof spacing
}

export default function Spacer(props: SpacerProps) {
  const { size = 'small' } = props
  const containerCss = css({
    height: spacing[size],
    width: spacing[size],
  })
  return <div css={containerCss}></div>
}
