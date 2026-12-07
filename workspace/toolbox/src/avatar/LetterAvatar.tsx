import { css } from '@emotion/react'
import T from '../text/T'
import { readableColor, rgba } from 'polished'

type LetterAvatarProps = {
  letter: string
  color: string
  size: number
}

export default function LetterAvatar(props: LetterAvatarProps) {
  const { letter, color, size } = props
  const readable = readableColor(color)
  return (
    <div
      css={css({
        backgroundColor: color,
        width: size,
        height: size,
        borderRadius: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: rgba(readable, 0.5),
      })}
    >
      <T size={size / 2}>{letter}</T>
    </div>
  )
}
