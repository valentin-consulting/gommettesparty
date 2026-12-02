import { InfoCircle } from 'iconoir-react'
import { useState } from 'react'
import Card from '../components/Card'
import Info from '../components/Info'
import Option from '../components/Option'
import Page from '../components/Page'
import PageHeader from '../components/PageHeader'
import PageIntro from '../components/PageIntro'
import Spacer from '../components/Spacer'
import Text from '../components/Text'
import TextInput from '../components/TextInput'
import WithSpace from '../components/WithSpace'
import colors from '../constants/colors'
import { spacing } from '../constants/spacing'

type Occasion =
  'PreWedding' | 'Wedding' | 'Brithday' | 'NewHouseParty' | 'Other'

const OCCASIONS_LABELS: Record<Occasion, string> = {
  PreWedding: 'EVJF / EVG',
  Wedding: 'Mariage',
  Brithday: 'Anniversaire',
  NewHouseParty: 'Crémaillère',
  Other: 'Autre belle occasion',
}

const OCCASIONS_DESCRIPTIONS: Record<Occasion, string> = {
  PreWedding: 'Préparez les futurs mariés dans les semaines avant le mariage',
  Wedding: 'Poursuivez la fête avec une dernière animation après le mariage',
  Brithday: 'Fêter une nouvelle bougie avec une chasse surprise',
  NewHouseParty: "Une bonne façon d'explorer son nouveau chez-soi !",
  Other: "Pas besoin d'une bonne raison pour s'amuser !",
}

export default function OccasionPicker() {
  const [selectedOccasion, setOccasion] = useState<Occasion | null>(null)
  const occasions = Object.keys(OCCASIONS_LABELS) as Occasion[]
  const [players, setPlayers] = useState<string | null>(null)
  return (
    <Page>
      <PageHeader back={true} />
      <WithSpace>
        <PageIntro title="Pour quelle occasion préparez-vous cette animation ?" />
        <Spacer />
        <Card>
          <div
            css={{
              display: 'flex',
              flexDirection: 'column',
              gap: spacing.xs,
            }}
          >
            {occasions.map((occasion) => (
              <Option
                key={occasion}
                title={OCCASIONS_LABELS[occasion]}
                description={OCCASIONS_DESCRIPTIONS[occasion]}
                selected={occasion === selectedOccasion}
                onSelect={() => setOccasion(occasion)}
              />
            ))}
          </div>
        </Card>
        <Spacer />
        <Card>
          <Text weight="bold">Qui sont les joueurs ?</Text>
          <Spacer size="xs" />
          <Text size="small">
            Entrez les prénom des joueurs qui chercheront les gommettes
          </Text>
          <Spacer size="xs" />
          <TextInput value={players} onChange={setPlayers} />
          <Spacer size="xs" />
          <Info
            icon={InfoCircle}
            text="Ces prénoms apparaîtront sur l'application des joueurs et sur les supports que vous leur remettrez"
            color={colors.green}
          />
        </Card>
      </WithSpace>
    </Page>
  )
}
