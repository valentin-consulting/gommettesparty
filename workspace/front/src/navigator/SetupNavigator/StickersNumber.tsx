import { useState } from 'react'
import Page from '../../components/Page'
import PageHeader from '../../components/PageHeader'
import WithSpace from '../../components/WithSpace'
import PageIntro from '../../components/PageIntro'
import Spacer from '../../components/Spacer'
import Card from '../../components/Card'
import { spacing } from '../../constants/spacing'
import Option from '../../components/Option'
import PlusMinusCounter from '../../components/PlusMinusCounter'

export default function StickersNumber() {
  const [value, setValue] = useState(25)

  return (
    <Page>
      <PageHeader back={true} />
      <WithSpace>
        <PageIntro
          title="Combien de surprises voulez-vous cacher ?"
          description="Chaque gommette correspond à une attention délicate dissimulée chez les joueurs. Une chasse au trésor d'amour qu'ils déballeront jour après jour !"
        />
        <Spacer />
        <Card>
          <div
            css={{
              display: 'flex',
              flexDirection: 'column',
              gap: spacing.xs,
            }}
          >
            <Option
              title="10 gommettes"
              description="Idéal pour un studio, petit appartement"
              selected={value === 10}
              onSelect={() => setValue(10)}
            />
            <Option
              title="25 gommettes"
              description="Appartement, petite maison"
              selected={value === 25}
              onSelect={() => setValue(25)}
            />
            <Option
              title="50 gommettes"
              description="Grande maison"
              selected={value === 50}
              onSelect={() => setValue(50)}
            />
          </div>
          <Spacer />
          <PlusMinusCounter
            value={value}
            onChange={setValue}
            min={5}
            max={70}
            label={(n) => `${n} gommettes`}
            sublabel={(n) => `${n} moments de joie`}
          />
        </Card>
      </WithSpace>
    </Page>
  )
}
