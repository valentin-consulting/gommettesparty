import { type PropsWithChildren } from 'react'
import { Card as ReshapedCard } from 'reshaped'

import T from '@gommettesparty/toolbox/text/T.js'
import {
  ActionClass,
  type Action,
} from '@gommettesparty/toolbox/action/Action.js'

type CardProps = PropsWithChildren<{
  title?: string
  action?: Action
}>

export default function Card(props: CardProps) {
  const { title, children } = props
  const action = ActionClass.create(props.action)
  const actionRender = action.getTagAndProps()

  return (
    <ReshapedCard as={actionRender.tag} {...actionRender.props}>
      {title ? <T>{title}</T> : null}
      {children}
    </ReshapedCard>
  )
}
