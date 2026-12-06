import { getGames, useData } from '../../../toolbox/api'
import Button from '../../../toolbox/button/Button'
import EmptyView from '../../../toolbox/empty/EmptyView'
import List from '../../../toolbox/list/List'
import Spacer from '../../../toolbox/space/Spacer'
import { WithSpace } from '../../../toolbox/space/WithSpace'
import { gameRoute, newGameRoute } from '../navigation'
import ListItem from '../../../toolbox/list/ListItem'

export default function Games() {
  const games = useData(getGames())
  console.log(games)

  return (
    <div>
      <WithSpace horizontal={10}>
        <Spacer scale={10} />
        <h1>Games</h1>
        <Spacer scale={10} />
        <List
          items={games}
          keyExtractor={(game) => game.id}
          children={(g) => (
            <ListItem
              label={g.label}
              action={gameRoute.getLocation({ pathParams: { game: g.id } })}
            />
          )}
          onCreate={newGameRoute.getLocation()}
          empty={
            <EmptyView
              message="Aucune partie pour le moment"
              callToAction={
                <Button
                  label="Créer une partie"
                  action={newGameRoute.getLocation()}
                />
              }
            />
          }
        />
      </WithSpace>
    </div>
  )
}
