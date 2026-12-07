import { Fragment } from 'react'
import Background from './components/Background'
import RootNavigator from './navigator/RootNavigator'

function App() {
  return (
    <Fragment>
      <Background />
      <RootNavigator />
    </Fragment>
  )
}

export default App
