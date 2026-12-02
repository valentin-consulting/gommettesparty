import type { PropsWithChildren } from 'react'
import {
  getTextInfosCss,
  mergeTextInfos,
  useTextContext,
  type TextInfos,
} from '../utilities/text'

type TextProps = PropsWithChildren<TextInfos>

export default function Text(props: TextProps) {
  const { children } = props
  const inContext = useTextContext()
  const mergedInfos = mergeTextInfos(inContext, props)
  const textCss = getTextInfosCss(mergedInfos)
  return <div css={textCss}>{children}</div>
}
