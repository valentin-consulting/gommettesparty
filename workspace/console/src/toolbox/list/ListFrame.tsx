import type { PropsWithChildren } from 'react'
import Card from '../card/Card'

export default function ListFrame(props: PropsWithChildren) {
  const { children } = props
  return <Card>{children}</Card>
}
