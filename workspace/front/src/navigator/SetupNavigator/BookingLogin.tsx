import { Fragment, useState } from 'react'
import Page from '../../components/Page'
import WithSpace from '../../components/WithSpace'
import Spacer from '../../components/Spacer'
import Card from '../../components/Card'
import TextButton from '../../components/TextButton'
import TextInput from '../../components/TextInput'
import PageHeader from '../../components/PageHeader'
import PageIntro from '../../components/PageIntro'
import { login, useSubmit, verifyCode } from '../../services/api'
import colors from '../../constants/colors'
import T from '@gommettesparty/toolbox/text/T.js'

export default function BookingLogin() {
  const [email, setEmail] = useState<string | null>(null)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [code, setCode] = useState<string | null>(null)

  const onLogin = useSubmit(login())
  const onVerifyCode = useSubmit(verifyCode())

  const onSubmitEmail = async () => {
    if (!email) return
    const result = await onLogin(email)
    setEmail(result.email)
    setSessionId(result.id)
  }

  const onSubmitCode = async () => {
    if (!sessionId) return
    if (!code) return
    await onVerifyCode({ sessionId, code })
  }

  return (
    <Page>
      <WithSpace>
        <PageHeader back />
        <PageIntro
          title="Retrouvez votre partie"
          description="Entrez votre adresse email pour retrouver votre partie plus tard. Un code vous sera envoyé par email."
        />
        <Spacer />
        <Card>
          <T>Saisissez votre adresse email</T>
          <Spacer size="xs" />
          <TextInput value={email} onChange={setEmail} />
          <Spacer size="xs" />
          <TextButton
            label="Envoyer le code"
            color={colors.green}
            action={onSubmitEmail}
          />
        </Card>
        {sessionId ? (
          <Fragment>
            <Spacer />
            <Card>
              <T>Saisissez le code saisi par email</T>
              <Spacer size="xs" />
              <TextInput value={code} onChange={setCode} />
              <Spacer size="xs" />
              <TextButton
                label="Valider"
                color={colors.green}
                action={onSubmitCode}
              />
            </Card>
          </Fragment>
        ) : null}
      </WithSpace>
    </Page>
  )
}
