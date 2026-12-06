import Button from '../button/Button'
import EmptyView from '../empty/EmptyView'
import { getErrorMessage } from './utilities'

export type ErrorScreenProps = {
  error: unknown
  onRetry: () => void
}

export default function ErrorScreen(props: ErrorScreenProps) {
  const { error, onRetry } = props
  return (
    <EmptyView
      message={getErrorMessage(error)}
      callToAction={<Button label="Réessayer" action={onRetry} />}
    />
  )
}
