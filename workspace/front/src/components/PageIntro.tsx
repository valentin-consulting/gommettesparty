import { css } from '@emotion/react'
import { spacing } from '../constants/spacing'
import Spacer from './Spacer'
import { Fragment } from 'react'
import T from '@gommettesparty/toolbox/text/T.js'

type PageIntroProps = {
  title: string
  description?: string
}

export default function PageIntro(props: PageIntroProps) {
  const { title, description } = props
  const containerCss = css({
    display: 'flex',
    flexDirection: 'column',
    gap: spacing.small,
  })

  return (
    <Fragment>
      <Spacer />
      <div css={containerCss}>
        {title && (
          <T size="large" weight="bold">
            {title}
          </T>
        )}
        {description && <T>{description}</T>}
      </div>
    </Fragment>
  )
}
