import type { Property } from 'csstype'
import { css } from '@emotion/react'
import { createContext, useContext } from 'react'
import { isNumber } from 'lodash'

// Fonts
type TextFont = 'normal'
const textFonts: Record<TextFont, string> = {
  normal: 'Outfit',
}

// Sizes
type TextSizes = 'small' | 'medium' | 'large' | number
const textSizes: Record<TextSizes, number> = {
  small: 12,
  medium: 16,
  large: 30,
}

// Weights
type TextWeights = 'regular' | 'medium' | 'bold'
const textWeights: Record<TextWeights, number> = {
  regular: 400,
  medium: 500,
  bold: 700,
}

// Alignments
type TextAlignments = 'left' | 'center' | 'right'
const textAlignments: Record<TextAlignments, Property.TextAlign> = {
  left: 'left',
  center: 'center',
  right: 'right',
}

export type TextInfos = {
  font?: TextFont
  size?: TextSizes
  weight?: TextWeights
  align?: TextAlignments
  color?: string
}

export function getTextInfosCss(infos: TextInfos) {
  const { font, size, weight, align, color } = infos
  return css({
    fontFamily: font ? textFonts[font] : undefined,
    fontSize: isNumber(size) ? size : size ? textSizes[size] : undefined,
    fontWeight: weight ? textWeights[weight] : undefined,
    textAlign: align ? textAlignments[align] : undefined,
    color: color ? color : undefined,
    lineHeight: 1.5,
  })
}

export const TextContext = createContext<TextInfos>({})

export function useTextContext() {
  return useContext(TextContext)
}

export function mergeTextInfos(infos1: TextInfos, infos2: TextInfos) {
  return {
    ...infos1,
    ...infos2,
  }
}
