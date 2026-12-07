import { useRef } from 'react'
import { TextArea } from 'reshaped'

import { Field } from './Field'
import {
  type AnyFieldProps,
  useFieldDirtyness,
  useFieldId,
  useFieldImperativeHandle,
  useValidity,
} from './utilities'

export type LongTextFieldProps = AnyFieldProps<string>

export default function LongTextField(props: LongTextFieldProps) {
  const { onChange } = props
  const id = useFieldId(props)
  const value = props.value || ''
  const inputRef = useRef<HTMLTextAreaElement>(null)

  const { isDirty, setDirty } = useFieldDirtyness(props)
  const validity = useValidity(props)

  const onFieldChange = (event: { value: string }) => {
    onChange(event.value ? event.value : null)
  }

  useFieldImperativeHandle(props, { validity, setDirty, inputRef })

  return (
    <Field {...props} isDirty={isDirty} validity={validity}>
      <TextArea
        name={id}
        value={value}
        onChange={onFieldChange}
        inputAttributes={{ onBlur: setDirty, ref: inputRef }}
      />
    </Field>
  )
}
