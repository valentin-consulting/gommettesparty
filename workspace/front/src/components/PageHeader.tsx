import { css } from '@emotion/react'
import { ArrowLeft, LogIn, User } from 'iconoir-react'
import { useIsLoggedIn } from '../services/auth'
import { logout, useSubmit } from '../services/api'

type PageHeaderProps = {
  back: boolean
}

export default function PageHeader(props: PageHeaderProps) {
  const { back } = props
  const [loggedIn] = useIsLoggedIn()

  const onLogout = useSubmit(logout())

  const pageHeaderCss = css({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 10,
  })

  return (
    <div css={pageHeaderCss}>
      {back ? <ArrowLeft /> : null}
      <div css={css({ flex: 1 })}></div>
      {loggedIn ? (
        <div onClick={onLogout}>
          <User />
        </div>
      ) : (
        <LogIn />
      )}
    </div>
  )
}
