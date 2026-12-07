import { Provider } from 'jotai'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Reshaped } from 'reshaped'
import 'reshaped/themes/slate/theme.css'
import App from './App.tsx'
import { SafeAreaProvider } from './toolbox/safe_area/index.tsx'
import { enableInternalNavigationDetector } from '@gommettesparty/toolbox/routing/utilities/location.js'
import { registerSuperstructParser } from '@gommettesparty/toolbox/parsing/superstruct.js'

registerSuperstructParser()
enableInternalNavigationDetector()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider>
      <Reshaped theme="slate">
        <SafeAreaProvider>
          <App />
        </SafeAreaProvider>
      </Reshaped>
    </Provider>
  </StrictMode>,
)
