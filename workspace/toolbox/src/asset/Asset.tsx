import { css } from '@emotion/react'

type AssetProps = Omit<
  React.DetailedHTMLProps<
    React.ImgHTMLAttributes<HTMLImageElement>,
    HTMLImageElement
  >,
  'src'
> & { src: string; ratio?: number }

export function Asset(props: AssetProps) {
  const { ratio } = props
  const imgCss = css({
    aspectRatio: ratio,
    width: '100%',
    height: 'auto',
  })
  return <img {...props} css={imgCss} />
}
