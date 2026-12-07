import { css } from '@emotion/react'
import colors from '../constants/colors'
import {
  getTextInfosCss,
  useTextContext,
} from '@gommettesparty/toolbox/text/utilities.js'

type TextInputProps = {
  value: string | null
  onChange: (value: string | null) => void
}

export default function TextInput(props: TextInputProps) {
  const { value, onChange } = props

  const text = useTextContext()

  const inputCss = css(getTextInfosCss(text), {
    borderRadius: '4px',
    padding: '8px',
    width: '100%',
    backgroundColor: colors.control_background,
    border: `3px solid ${colors.control_background}`,
    outline: 'none',
    '&:focus': {
      border: `3px solid ${colors.control_selected}`,
      outline: 'none',
    },
  })

  return (
    <input
      type="text"
      css={inputCss}
      value={value || ''}
      onChange={(e) => onChange(e.target.value || null)}
    />
  )
}
