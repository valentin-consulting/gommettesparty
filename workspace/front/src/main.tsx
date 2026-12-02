import { Global, css } from '@emotion/react'
import 'reset-css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import TextStyle from './components/TextStyle.tsx'
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClient } from './services/api.ts'

const globalStyle = css({
  '*': {
    boxSizing: 'border-box',
  },
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <Global styles={globalStyle} />
      <TextStyle font="normal">
        <App />
      </TextStyle>
    </QueryClientProvider>
  </StrictMode>,
)
