import { css } from '@emotion/react'
import colors from '../constants/colors'
import { spacing } from '../constants/spacing'
import T from '@gommettesparty/toolbox/text/T.js'
import type { ReactNode } from 'react'

type OptionProps = {
  title: string
  description?: string
  selected: boolean
  onSelect: () => void
  left?: ReactNode
}

export default function Option(props: OptionProps) {
  const { title, description, selected, onSelect, left } = props

  const containerCss = css({
    display: 'flex',
    flexDirection: 'row',
    gap: spacing.small,
    padding: spacing.small,
    background: selected ? colors.control_selected : colors.control_background,
    borderRadius: 16,
  })
  const textsCss = css({
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.xs,
  })
  return (
    <div css={containerCss} onClick={onSelect}>
      {left ? <div>{left}</div> : null}
      <div css={textsCss}>
        <T>{title}</T>
        {description ? <T size="small">{description}</T> : null}
      </div>
    </div>
  )
}
