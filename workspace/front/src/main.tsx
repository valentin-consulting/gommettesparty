import { Global, css } from '@emotion/react'
import 'reset-css/reset.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { QueryClientProvider } from '@tanstack/react-query'
import { Provider } from 'jotai'
import { queryClient } from './services/api.ts'
import { store } from './services/auth.ts'
import TextStyle from '@gommettesparty/toolbox/text/TextStyle.js'
import { registerSuperstructParser } from '@gommettesparty/toolbox/parsing/superstruct.js'
registerSuperstructParser()

const globalStyle = css({
  '*': {
    boxSizing: 'border-box',
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <Global styles={globalStyle} />
        <TextStyle font="normal">
          <App />
        </TextStyle>
      </Provider>
    </QueryClientProvider>
  </StrictMode>,
)
