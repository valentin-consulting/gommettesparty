import { css } from '@emotion/react'
import { Minus, Plus } from 'iconoir-react'
import { isNumber } from 'lodash-es'
import colors from '../constants/colors'
import { spacing } from '../constants/spacing'
import Hidden from './Hidden'
import IconButton from './IconButton'
import Spacer from './Spacer'
import Text from './Text'

type PlusMinusCounterProps = {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  label: (value: number) => string
  sublabel: (value: number) => string
}

export default function PlusMinusCounter(props: PlusMinusCounterProps) {
  const { value, onChange, label, sublabel, min, max } = props

  const containerCss = css({
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    background: colors.control_background,
    borderRadius: 10000,
    padding: spacing.xs,
  })

  return (
    <div css={containerCss}>
      <Hidden when={isNumber(min) && value <= min}>
        <IconButton
          icon={Minus}
          onClick={() => onChange(value - 1)}
          color={colors.card_background}
        ></IconButton>
      </Hidden>
      <div css={{ flex: 1, gap: spacing.xs }}>
        <Text align="center">{label(value)}</Text>
        <Spacer size="xs" />
        <Text size="small" align="center">
          {sublabel(value)}
        </Text>
      </div>
      <Hidden when={isNumber(max) && value >= max}>
        <IconButton
          icon={Plus}
          onClick={() => onChange(value + 1)}
          color={colors.control_selected}
        ></IconButton>
      </Hidden>
    </div>
  )
}
