import type { CSSObject } from '@emotion/react'

export type PropsWithCSS<P = {}> = P & {
  css?: CSSObject
  className?: string
}
