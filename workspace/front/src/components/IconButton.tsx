import { css } from '@emotion/react'
import type { ComponentType, SVGProps } from 'react'

type IconButtonProps = {
  icon: ComponentType<SVGProps<SVGSVGElement>>
  color?: string
  onClick: () => void
}

export default function IconButton(props: IconButtonProps) {
  const { icon: Icon, onClick, color } = props
  const containerCss = css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    width: 60,
    height: 60,
    borderRadius: 100,
    background: color,
  })
  return (
    <div css={containerCss} onClick={onClick}>
      <Icon />
    </div>
  )
}
