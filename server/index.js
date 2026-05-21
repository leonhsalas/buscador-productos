import express from 'express'
import cors from 'cors'
import searchRouter from './routes/search.js'
import storesRouter from './routes/stores.js'
import productsRouter from './routes/products.js'
import { getDb } from './db/database.js'

const app = express()
const PORT = process.env.PORT || 3001

app.use(cors())
app.use(express.json())

getDb()
console.log('[db] SQLite initialized')

app.use('/api/search', searchRouter)
app.use('/api/stores', storesRouter)
app.use('/api/products', productsRouter)

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() })
})

app.listen(PORT, () => {
  console.log(`[server] Running on http://localhost:${PORT}`)
})
