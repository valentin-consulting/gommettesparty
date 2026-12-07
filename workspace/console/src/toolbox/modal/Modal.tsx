import type { PropsWithChildren } from 'react'
import { Modal as ReshapedModal } from 'reshaped'

type ModalProps = PropsWithChildren<{
  active: boolean
  onClose: () => void
}>

export default function Modal(props: ModalProps) {
  const { active, onClose, children } = props
  return (
    <ReshapedModal active={active} onClose={onClose}>
      {children}
    </ReshapedModal>
  )
}
