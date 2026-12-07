import { usePathParams } from '@gommettesparty/toolbox/routing/utilities/hooks.js'
import { joinRoute } from './navigator'
import { getPlayers, useData, useSubmit } from '../../services/api'
import Page from '../../components/Page'
import PageHeader from '../../components/PageHeader'
import PageIntro from '../../components/PageIntro'
import WithSpace from '../../components/WithSpace'
import Option from '../../components/Option'
import type { Player } from '../../models/Player'
import { useState } from 'react'
import Spacer from '../../components/Spacer'
import Items from '../../components/Items'
import { css } from '@emotion/react'
import colors from '../../constants/colors'
import { readableColor, rgba } from 'polished'
import T from '@gommettesparty/toolbox/text/T.js'
import TextButton from '../../components/TextButton'
import { linkPlayer } from '../../services/api'
import Info from '../../components/Info'

export default function ChoosePlayer() {
  const { code } = usePathParams(joinRoute)
  const players = useData(getPlayers(code))

  const bookables = players.filter((player) => player.isBookable)
  const booked = players.filter((player) => !player.isBookable)
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null)

  const linkMutation = useSubmit(linkPlayer())
  const onSubmit = () => {
    if (selectedPlayer) {
      linkMutation({ code: code, player: selectedPlayer.id })
    }
  }

  return (
    <Page>
      <WithSpace>
        <PageHeader back />
        <PageIntro
          title="Qui est tu ?"
          description="Choisis ton prénom pour commencer l'aventure."
        />
        <Spacer />
        <Items>
          {bookables.map((player) => (
            <Option
              title={player.name}
              description={
                selectedPlayer === player
                  ? 'Prêt.e à jouer !'
                  : 'Appuie pour sélectionner'
              }
              selected={selectedPlayer === player}
              onSelect={() => setSelectedPlayer(player)}
              left={
                <LetterAvatar
                  letter={player.name[0]}
                  color={colors.green}
                  size={40}
                />
              }
            />
          ))}
        </Items>
        <Spacer />
        {booked.length === 1 ? (
          <Info
            icon="info"
            text={`${booked[0].name} a déjà rejoint la partie`}
            color={colors.green}
          />
        ) : null}
        {booked.length > 1 ? (
          <Info
            icon="info"
            text={`${booked.map((b) => b.name).join(', ')} ont déjà rejoint la partie`}
            color={colors.green}
          />
        ) : null}
        <Spacer />
        <TextButton label="Continuer" action={onSubmit} color={colors.blue} />
      </WithSpace>
    </Page>
  )
}

type LetterAvatarProps = {
  letter: string
  color: string
  size: number
}

function LetterAvatar(props: LetterAvatarProps) {
  const { letter, color, size } = props
  const readable = readableColor(color)
  return (
    <div
      css={css({
        backgroundColor: color,
        width: size,
        height: size,
        borderRadius: size,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: rgba(readable, 0.5),
      })}
    >
      <T size={size / 2}>{letter}</T>
    </div>
  )
}
