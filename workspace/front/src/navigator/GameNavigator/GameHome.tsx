import { usePathParams } from '@gommettesparty/toolbox/routing/utilities/hooks.js'
import Page from '../../components/Page'
import PageHeader from '../../components/PageHeader'
import WithSpace from '../../components/WithSpace'
import { gameRoute, stickerFoundRoute } from './navigation'
import { getGame, getStickers, useData } from '../../services/api'
import Card from '../../components/Card'
import { css } from '@emotion/react'
import StickerView from '@gommettesparty/toolbox/sticker/StickerView.js'
import T from '@gommettesparty/toolbox/text/T.js'
import Spacer from '../../components/Spacer'
import TextButton from '../../components/TextButton'
import colors from '../../constants/colors'
import PageIntro from '../../components/PageIntro'

export default function GameHome() {
  const { game: gameId } = usePathParams(gameRoute)
  const game = useData(getGame(gameId))

  return (
    <Page>
      <PageHeader />
      <PageIntro title={game.label} />
      <WithSpace>
        <StickersGrid />
      </WithSpace>
    </Page>
  )
}

function StickersGrid() {
  const { game: gameId } = usePathParams(gameRoute)
  const stickers = useData(getStickers(gameId))
  const containerCss = css({
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: 10,
    '& > *': { flexShrink: 0 },
  })
  const discoverdCount = stickers.filter((sticker) => sticker.discovered).length
  return (
    <Card>
      <Spacer />
      <T size={'medium'} align="center">
        {discoverdCount} gommettes trouvées sur {stickers.length}
      </T>
      <Spacer />
      <div css={containerCss}>
        {stickers.map((sticker) => (
          <StickerView
            key={sticker.id}
            code={sticker.discovered ? sticker.code : undefined}
            color={sticker.color}
            size={40}
          />
        ))}
      </div>
      <Spacer />
      <TextButton
        label="J'ai trouvé une gommette !"
        action={stickerFoundRoute.getLocation({ pathParams: { game: gameId } })}
        color={colors.blue}
      />
    </Card>
  )
}
