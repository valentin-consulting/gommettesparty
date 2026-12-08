import {
  ActionClass,
  type Action,
} from '@gommettesparty/toolbox/action/Action.js'
import type { PropsWithCSS } from '@gommettesparty/toolbox/emotion/PropsWithCss.js'
import type { PropsWithChildren } from 'react'

type ActionableProps = PropsWithCSS<
  PropsWithChildren<{
    action: Action
  }>
>

export default function Actionable(props: ActionableProps) {
  const { action, children, className } = props
  const actionRender = ActionClass.create(action).getTagAndProps()
  const Component = actionRender.tag
  return (
    <Component {...actionRender.props} className={className}>
      {children}
    </Component>
  )
}
