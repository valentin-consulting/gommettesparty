import { css } from '@emotion/react'
import { ArrowLeft, LogIn } from 'iconoir-react'
import { useMe } from '../services/auth'
import { logout, useSubmit } from '../services/api'
import LetterAvatar from '@gommettesparty/toolbox/avatar/LetterAvatar.js'

type PageHeaderProps = {
  back?: boolean
}

export default function PageHeader(props: PageHeaderProps) {
  const { back = false } = props
  const me = useMe()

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
      {me ? (
        <div onClick={onLogout}>
          <LetterAvatar letter={me.initial} color={me.color} size={40} />
        </div>
      ) : (
        <LogIn />
      )}
    </div>
  )
}
