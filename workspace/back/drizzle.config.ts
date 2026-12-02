import { defineConfig } from 'drizzle-kit'
import { Environment } from './src/toolbox/environment/Environement.js'

const environment = new Environment()
environment.loadFile('.env')

export default defineConfig({
  dialect: 'postgresql',
  schema: 'src/database/schema.ts',
  out: 'drizzle',
  dbCredentials: {
    url: environment.findString('DATABASE_URL'),
  },
})
