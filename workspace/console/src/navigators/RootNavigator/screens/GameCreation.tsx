import { createGame, reload, useSubmit } from '../../../toolbox/api'
import { navigate } from '../../../toolbox/routing/location'
import GameEditor from '../GameEditor'
import { gamesRoute } from '../navigation'

export default function GameCreation() {
  const submit = useSubmit(createGame())

  return (
    <GameEditor
      game={null}
      onSubmit={async (draft) => {
        await submit(draft)
        reload((keys) => keys[0] === 'games')
        navigate(gamesRoute.getLocation())
      }}
    />
  )
}
