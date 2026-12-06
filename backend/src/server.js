import 'express-async-errors'
import { app } from './app.js'
import { config } from './config.js'
import { connectDatabase } from './db.js'
import { prepareStore } from './store.js'

await prepareStore()
const database = await connectDatabase()
app.listen(config.port, () => console.log(`College Placement API running on http://localhost:${config.port} (${database.mode} database)`))
