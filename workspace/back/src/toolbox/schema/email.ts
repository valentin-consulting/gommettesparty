import { coerce, refine, string } from 'superstruct'
import validator from 'validator'

export const emailSchema = coerce(
  refine(string(), 'Email', (value) => validator.isEmail(value)),
  string(),
  (value) => value.trim().toLowerCase(),
)
