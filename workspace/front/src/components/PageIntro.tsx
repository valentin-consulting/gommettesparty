import { css } from '@emotion/react'
import Text from './Text'
import { spacing } from '../constants/spacing'
import Spacer from './Spacer'
import { Fragment } from 'react'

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
          <Text size="large" weight="bold">
            {title}
          </Text>
        )}
        {description && <Text>{description}</Text>}
      </div>
    </Fragment>
  )
}
