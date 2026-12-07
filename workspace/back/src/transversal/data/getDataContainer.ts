import { Pool } from 'pg'
import Container from '../../toolbox/container/Container.js'
import { drizzle } from 'drizzle-orm/node-postgres'
import * as schema from '../../database/schema.js'
import { Environment } from '../../toolbox/environment/Environement.js'
import Data from './Data.js'

export default function getDataContainer() {
  return new Container()
    .needs<'Environment', Environment>()
    .register('Data', async (c) => {
      const environment = await c.get('Environment')
      const databaseUrl = environment.findString('DATABASE_URL')
      const db = createDatabase(databaseUrl)
      const data = new Data(db, schema)
      return data
    })
}

function createDatabase(url: string) {
  const pool = new Pool({ connectionString: url })
  const db = drizzle({ client: pool, schema })
  return db
}

export type Database = ReturnType<typeof createDatabase>
