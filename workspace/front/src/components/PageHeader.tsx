import { css } from '@emotion/react'
import { ArrowLeft, LogIn, User } from 'iconoir-react'
import { getMe, useData } from '../services/api'

type PageHeaderProps = {
  back: boolean
}

export default function PageHeader(props: PageHeaderProps) {
  const me = useData(getMe())

  const pageHeaderCss = css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  })

  return (
    <div css={pageHeaderCss}>
      <ArrowLeft />
      <div css={css({ flex: 1 })}></div>
      {me ? <User /> : <LogIn />}
    </div>
  )
}
