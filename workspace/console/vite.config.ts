import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react({ jsxImportSource: '@emotion/react' })],
  server: {
    host: '192.168.1.28',
    port: 55540,
    strictPort: true,
  },
  preview: {
    host: '192.168.1.28',
    port: 55540,
    strictPort: true,
  },
})
