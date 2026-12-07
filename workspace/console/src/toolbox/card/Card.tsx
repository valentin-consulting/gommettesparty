import { type PropsWithChildren } from 'react'
import { Card as ReshapedCard } from 'reshaped'

import {
  type Action,
  getActionAnchorProps,
  getActionClickableProps,
} from '../action/Action'
import T from '@gommettesparty/toolbox/text/T.js'

type CardProps = PropsWithChildren<{
  title?: string
  action?: Action
}>

export default function Card(props: CardProps) {
  const { title, action, children } = props

  const anchorProps = action ? getActionAnchorProps(action) : {}
  const clickableProps = action ? getActionClickableProps(action) : {}
  return (
    <ReshapedCard {...anchorProps} {...clickableProps}>
      {title ? <T>{title}</T> : null}
      {children}
    </ReshapedCard>
  )
}
