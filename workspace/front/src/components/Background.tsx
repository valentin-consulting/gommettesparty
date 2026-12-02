import { css } from '@emotion/react'
import { rgba } from 'polished'
import colors from '../constants/colors'

export default function Background() {
  const containerCss = css({
    position: 'fixed',
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    background: colors.page_background,
    zIndex: -1,
  })
  const sticker1Css = css({
    position: 'absolute',
    top: 10,
    left: 10,
    width: 350,
    aspectRatio: 1,
    borderRadius: 1000000,
    transform: 'translate(-50%, -50%)',
    background: rgba(colors.green, 0.2),
  })

  const sticker2Css = css({
    position: 'absolute',
    top: 200,
    left: '70%',
    width: 100,
    aspectRatio: 1,
    borderRadius: 1000000,
    transform: 'translate(-50%, -50%)',
    background: rgba(colors.orange, 0.2),
  })

  const sticker3Css = css({
    position: 'absolute',
    left: '95%',
    top: 500,
    width: 200,
    aspectRatio: 1,
    transform: 'translate(-50%, -50%)',
    borderRadius: 1000000,
    background: rgba(colors.red, 0.2),
  })
  return (
    <div css={containerCss}>
      <div css={sticker1Css}></div>
      <div css={sticker2Css}></div>
      <div css={sticker3Css}></div>
    </div>
  )
}
