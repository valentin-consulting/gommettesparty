import { css } from '@emotion/react'
import { isNumber } from 'lodash-es'
import colors from '../constants/colors'
import { spacing } from '../constants/spacing'
import Hidden from './Hidden'
import IconButton from './IconButton'
import Spacer from './Spacer'
import T from '@gommettesparty/toolbox/text/T.js'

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
          icon="minus"
          onClick={() => onChange(value - 1)}
          color={colors.card_background}
        ></IconButton>
      </Hidden>
      <div css={{ flex: 1, gap: spacing.xs }}>
        <T align="center">{label(value)}</T>
        <Spacer size="xs" />
        <T size="small" align="center">
          {sublabel(value)}
        </T>
      </div>
      <Hidden when={isNumber(max) && value >= max}>
        <IconButton
          icon="plus"
          onClick={() => onChange(value + 1)}
          color={colors.control_selected}
        ></IconButton>
      </Hidden>
    </div>
  )
}
