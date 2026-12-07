import { useRef } from 'react'
import { CirclePicker } from 'react-color'

import { Field } from './Field'
import {
  type AnyFieldProps,
  useFieldDirtyness,
  useFieldImperativeHandle,
  useValidity,
} from './utilities'

const COLORS = ['#65D2A9', '#FEC431', '#FE6252', '#4D8AF3', '#BD6ADF']

export type ColorFieldProps = AnyFieldProps<string>

export default function ColorField(props: ColorFieldProps) {
  const { onChange, value } = props
  const inputRef = useRef<HTMLInputElement>(null)
  const { isDirty, setDirty } = useFieldDirtyness(props)
  const validity = useValidity(props)

  useFieldImperativeHandle(props, { validity, setDirty, inputRef })

  return (
    <Field {...props} isDirty={isDirty} validity={validity}>
      <CirclePicker
        colors={COLORS}
        color={value ?? undefined}
        onChange={(color) => {
          setDirty()
          onChange(color.hex)
        }}
      />
    </Field>
  )
}
