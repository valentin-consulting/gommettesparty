import { Fragment } from 'react'

import Spacer from '../space/Spacer'
import ListFrame from './ListFrame'
import Divider from '../divider/Divider'
import Centered from '../align/Centered'
import IconButton from '../button/IconButton'
import type { Action } from '@gommettesparty/toolbox/action/Action.js'

type ListProps<Item> = {
  items: Item[]
  keyExtractor: (item: Item) => string
  children: (item: Item) => React.ReactNode
  empty?: React.ReactNode
  onCreate?: Action
}

export default function List<Item>(props: ListProps<Item>) {
  const { items, keyExtractor, children, empty = null, onCreate } = props
  return (
    <ListFrame>
      {items.length === 0
        ? empty
        : items.map((item, i) => (
            <Fragment key={keyExtractor(item)}>
              {i > 0 && <Divider />}
              {children(item)}
            </Fragment>
          ))}
      {onCreate && items.length ? (
        <Fragment>
          <Divider />
          <Spacer scale={2} />
          <Centered>
            <IconButton
              icon="plus"
              action={onCreate}
              feeling="minor"
              role="minor"
            />
          </Centered>
        </Fragment>
      ) : null}
    </ListFrame>
  )
}
