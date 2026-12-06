import { QueryClientProvider } from '@tanstack/react-query'
import RootNavigator from './navigators/RootNavigator'
import { WithMainMenu } from './toolbox/main_menu'
import { SafeAreaView } from './toolbox/safe_area'
import { queryClient } from './toolbox/api'

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WithMainMenu>
        <SafeAreaView>
          <RootNavigator />
        </SafeAreaView>
      </WithMainMenu>
    </QueryClientProvider>
  )
}

export default App
