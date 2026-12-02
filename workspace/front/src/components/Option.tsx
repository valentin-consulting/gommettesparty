import { css } from '@emotion/react'
import colors from '../constants/colors'
import { spacing } from '../constants/spacing'
import Text from './Text'

type OptionProps = {
  title: string
  description: string
  selected: boolean
  onSelect: () => void
}

export default function Option(props: OptionProps) {
  const { title, description, selected, onSelect } = props
  const containerCss = css({
    display: 'flex',
    flexDirection: 'column',
    padding: spacing.small,
    background: selected ? colors.control_selected : colors.control_background,
    borderRadius: 16,
    gap: spacing.xs,
  })
  return (
    <div css={containerCss} onClick={onSelect}>
      <Text>{title}</Text>
      <Text size="small">{description}</Text>
    </div>
  )
}
