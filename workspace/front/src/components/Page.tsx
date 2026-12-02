import { type PropsWithChildren } from 'react'

type PageProps = PropsWithChildren

export default function Page(props: PageProps) {
  return props.children
}
