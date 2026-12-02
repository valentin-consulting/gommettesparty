import { Fragment, useState } from 'react'
import Background from './components/Background'
import Page from './components/Page'
import PageHeader from './components/PageHeader'
import PageIntro from './components/PageIntro'
import TextInput from './components/TextInput'
import WithSpace from './components/WithSpace'
import Card from './components/Card'
import Text from './components/Text'
import Spacer from './components/Spacer'
import TextButton from './components/TextButton'
import colors from './constants/colors'
import { login, useSubmit, verifyCode } from './services/api'

function App() {
  return (
    <Fragment>
      <Background />
      <BookingLogin />
    </Fragment>
  )
}

function BookingLogin() {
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
          <Text>Saisissez votre adresse email</Text>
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
              <Text>Saisissez le code saisi par email</Text>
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

export default App
