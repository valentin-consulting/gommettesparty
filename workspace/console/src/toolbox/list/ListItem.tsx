import { css } from '@emotion/react'
import type { ReactNode } from 'react'

import { getSpaceVariable } from '../space/utilities'
import { WithSpace } from '../space/WithSpace'
import { useTheme } from '../theme/hooks'
import type { IconName } from '@gommettesparty/toolbox/icon/types.js'
import T from '@gommettesparty/toolbox/text/T.js'
import { Asset } from '@gommettesparty/toolbox/asset/Asset.js'
import Icon from '@gommettesparty/toolbox/icon/index.js'
import type { Action } from '@gommettesparty/toolbox/action/Action.js'
import Actionable from '@gommettesparty/toolbox/action/Actionable.js'
import { actionableReset } from '@gommettesparty/toolbox/emotion/styles.js'

const MEDIA_SIZE = getSpaceVariable(8)

const mediaCss = css({
  width: MEDIA_SIZE,
  height: MEDIA_SIZE,
  borderRadius: 'var(--rs-radius-small)',
  overflow: 'hidden',
  flexShrink: 0,
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
})

type ListItemProps = {
  label: string
  help?: ReactNode
  action?: Action
  icon?: IconName
  image?: string
  left?: ReactNode
}

export default function ListItem(props: ListItemProps) {
  const { label, help, action, icon, image, left } = props
  const content = (
    <>
      <T>{label}</T>
      <T>{help}</T>
    </>
  )
  let leading = null
  if (image) {
    leading = <ListItemImage src={image} />
  } else if (icon) {
    leading = <ListItemIcon name={icon} />
  } else if (left) {
    leading = left
  }

  const containerCss = css(actionableReset)

  return (
    <Actionable action={action} css={containerCss}>
      <WithSpace horizontal={4} vertical={2}>
        {leading ? (
          <div
            css={css({
              display: 'flex',
              alignItems: 'center',
              gap: getSpaceVariable(3),
            })}
          >
            {leading}
            <div css={{ flex: 1, minWidth: 0 }}>{content}</div>
          </div>
        ) : (
          content
        )}
      </WithSpace>
    </Actionable>
  )
}

function ListItemImage(props: { src: string }) {
  const { src } = props
  return (
    <div css={mediaCss}>
      <Asset
        src={src}
        alt=""
        css={{
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          display: 'block',
        }}
      />
    </div>
  )
}

function ListItemIcon(props: { name: IconName }) {
  const { name } = props
  const theme = useTheme()
  return (
    <div
      css={[
        mediaCss,
        css({
          backgroundColor: theme.divider,
          padding: getSpaceVariable(1),
          boxSizing: 'border-box',
          '& svg': {
            width: '100%',
            height: '100%',
          },
        }),
      ]}
    >
      <Icon name={name} />
    </div>
  )
}
