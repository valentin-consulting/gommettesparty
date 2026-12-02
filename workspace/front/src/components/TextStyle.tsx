import { type PropsWithChildren } from 'react'
import {
  mergeTextInfos,
  TextContext,
  useTextContext,
  type TextInfos,
} from '../utilities/text'

export default function TextStyle(props: PropsWithChildren<TextInfos>) {
  const { children, ...infos } = props
  const inContext = useTextContext()
  const mergedInfos = mergeTextInfos(inContext, infos)
  return (
    <TextContext.Provider value={mergedInfos}>{children}</TextContext.Provider>
  )
}
