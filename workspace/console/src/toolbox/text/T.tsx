import type { PropsWithChildren } from 'react'
import {
  getTextInfosCss,
  mergeTextInfos,
  useTextContext,
  type TextInfos,
} from './utilities'

type TProps = PropsWithChildren<TextInfos>

export default function T(props: TProps) {
  const { children } = props
  const inContext = useTextContext()
  const mergedInfos = mergeTextInfos(inContext, props)
  const textCss = getTextInfosCss(mergedInfos)
  return <div css={textCss}>{children}</div>
}
