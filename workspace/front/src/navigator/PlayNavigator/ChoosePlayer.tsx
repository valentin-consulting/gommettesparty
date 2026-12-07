import { usePathParams } from '@gommettesparty/toolbox/routing/utilities/hooks.js'
import { joinRoute } from './navigator'
import {
  getGame,
  getPlayers,
  getSubplayers,
  useData,
  useSubmit,
} from '../../services/api'
import Page from '../../components/Page'
import PageHeader from '../../components/PageHeader'
import PageIntro from '../../components/PageIntro'
import WithSpace from '../../components/WithSpace'
import Option from '../../components/Option'
import type { Player } from '../../models/Player'
import { useState } from 'react'
import Spacer from '../../components/Spacer'
import Items from '../../components/Items'
import colors from '../../constants/colors'
import TextButton from '../../components/TextButton'
import { linkPlayer } from '../../services/api'
import Info from '../../components/Info'
import LetterAvatar from '@gommettesparty/toolbox/avatar/LetterAvatar.js'
import { useMergedNames } from '@gommettesparty/toolbox/adaptation/useMergedNames.js'

export default function ChoosePlayer() {
  const { code } = usePathParams(joinRoute)
  const game = useData(getGame(code))
  const players = useData(getPlayers(game.id, code))
  const subplayers = useData(getSubplayers(game.id, code))

  const bookables = players.filter((player) => !player.booking)
  const booked = players.filter((player) => !!player.booking)
  const [selectedPlayer, setSelectedPlayer] = useState<Player | null>(null)

  const linkMutation = useSubmit(linkPlayer())
  const onSubmit = () => {
    if (selectedPlayer) {
      linkMutation({ game: game.id, code: code, player: selectedPlayer.id })
    }
  }

  const bookedNames = useMergedNames(booked.map((b) => b.name))
  const subplayersNames = useMergedNames(subplayers.map((s) => s.name))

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
                  letter={player.initial}
                  color={player.color}
                  size={40}
                />
              }
            />
          ))}
        </Items>
        <Spacer />
        {bookedNames ? (
          <Info
            icon="user-check"
            text={`${bookedNames} a déjà rejoint la partie`}
            color={colors.green}
          />
        ) : null}
        {subplayersNames ? (
          <Info
            icon="game"
            text={`Tu pourras aussi jouer pour ${subplayersNames}`}
            color={colors.green}
          />
        ) : null}
        <Spacer />
        <TextButton label="Continuer" action={onSubmit} color={colors.blue} />
      </WithSpace>
    </Page>
  )
}
