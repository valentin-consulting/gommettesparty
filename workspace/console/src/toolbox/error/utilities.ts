import { Problem } from './Problem'

export function getErrorMessage(error: unknown) {
  if (error instanceof Problem) {
    return error.params.explanation
  }
  if (error instanceof Error) {
    return error.message
  }
  return 'Une erreur est survenue'
}
