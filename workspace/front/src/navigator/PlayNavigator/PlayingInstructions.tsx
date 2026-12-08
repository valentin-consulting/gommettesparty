import { usePathParams } from '@gommettesparty/toolbox/routing/utilities/hooks.js'
import { joinRoute } from './navigator'
import {
  getJoiningCode,
  markInstructionsRead,
  useData,
  useSubmit,
} from '../../services/api'
import Page from '../../components/Page'
import WithSpace from '../../components/WithSpace'
import colors from '../../constants/colors'
import TextButton from '../../components/TextButton'
import PageHeader from '../../components/PageHeader'
import { Asset } from '@gommettesparty/toolbox/asset/Asset.js'
import logoRectangle from '../../assets/logo_rectangle.png'
import Spacer from '../../components/Spacer'
import Card from '../../components/Card'
import T from '@gommettesparty/toolbox/text/T.js'
import Items from '../../components/Items'
import { Fragment } from 'react'
import { verticalFullCenter } from '@gommettesparty/toolbox/emotion/styles.js'
import Columns from '@gommettesparty/toolbox/layout/Columns.js'

export default function PlayingInstructions() {
  const { code } = usePathParams(joinRoute)
  const { game, players } = useData(getJoiningCode(code))
  const myPlayer = players.find((p) => p.booking === 'me')

  if (!myPlayer) throw new Error('My player not found')

  const markRead = useSubmit(markInstructionsRead())
  const onSubmit = () => {
    markRead({ game: game.id, code })
  }

  return (
    <Page>
      <WithSpace>
        <PageHeader />
        <Asset src={logoRectangle} ratio={600 / 300} />
        <Spacer />
        <Card>
          <Spacer />
          <WithSpace>
            <Items>
              <T align="center" size="large">
                Bienvenue dans Gommettes Party !
              </T>
              <Spacer />
              <T align="center" size="medium">
                Le principe est simple : des petites gommettes colorées sont
                cachées un peu partout dans la maison. À toi de les retrouver !
              </T>
              <T align="center" size="medium">
                Chaque gommette porte un code unique à 3 lettres. Dès que tu en
                trouves une, saisis son code dans l'application pour la valider.
              </T>
              <T align="center" size="medium">
                Et à quoi ça sert ? Plus tu retrouves de gommettes, plus tu
                gagnes de points, plus tu débloques de surprises et de cadeaux
                préparés par tes proches !
              </T>
              <T align="center" size="medium">
                Alors, ouvre bien les yeux, fouille partout et amuse-toi : la
                chasse aux gommettes est lancée !
              </T>
            </Items>
            <Spacer />
          </WithSpace>
        </Card>
        <Spacer />
        <Columns nb={2}>
          <Card ratio={1} background={colors.blue} css={verticalFullCenter}>
            <T align="center" size="large">
              {game.nbOfStickers}
            </T>
            <Spacer />
            <T align="center" size="medium">
              gommettes à retrouver
            </T>
          </Card>
          <Card ratio={1} background={colors.purple} css={verticalFullCenter}>
            <T align="center" size="large">
              {game.nbOfPoints}
            </T>
            <Spacer />
            <T align="center" size="medium">
              points à gagner
            </T>
          </Card>
        </Columns>
        <Spacer />
        {game.placesToRummageThrough ? (
          <Fragment>
            <Card css={{ border: `3px solid ${colors.green}` }}>
              <T size="medium" color={colors.green}>
                Ou chercher les gommettes ?
              </T>
              <Spacer />
              <T size="small">{game.placesToRummageThrough}</T>
            </Card>
            <Spacer />
          </Fragment>
        ) : null}
        {game.placesToAvoid ? (
          <Fragment>
            <Card css={{ border: `3px solid ${colors.red}` }}>
              <T size="medium" color={colors.red}>
                Les lieux interdits
              </T>
              <Spacer />
              <T size="small">{game.placesToAvoid}</T>
            </Card>
            <Spacer />
          </Fragment>
        ) : null}
        <TextButton
          label="C'est parti !"
          action={onSubmit}
          color={colors.blue}
        />
      </WithSpace>
      <Spacer />
    </Page>
  )
}
