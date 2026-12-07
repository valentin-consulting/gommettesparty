import { css } from '@emotion/react'
import type { PropsWithChildren } from 'react'

type ColumnsProps = PropsWithChildren<{
  nb: number
}>

export default function Columns(props: ColumnsProps) {
  const { nb, children } = props
  const columnsCss = css({
    display: 'grid',
    gridTemplateColumns: `repeat(${nb}, 1fr)`,
    gap: 16,
  })
  return <div css={columnsCss}>{children}</div>
}
