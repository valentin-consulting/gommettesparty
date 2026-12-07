import { css } from '@emotion/react'
import Icon from '@gommettesparty/toolbox/icon/index.js'
import type { IconName } from '@gommettesparty/toolbox/icon/types.js'

type IconButtonProps = {
  icon: IconName
  color?: string
  onClick: () => void
}

export default function IconButton(props: IconButtonProps) {
  const { icon, onClick, color } = props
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
      <Icon name={icon} color={color} />
    </div>
  )
}
