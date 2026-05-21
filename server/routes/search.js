import { Router } from 'express'
import { searchAllStores } from '../services/priceAggregator.js'
import { getCachedSearch, setCachedSearch } from '../db/database.js'

const router = Router()

router.get('/', async (req, res) => {
  const { q, lat, lng } = req.query

  if (!q || q.trim().length < 2) {
    return res.status(400).json({ error: 'Query must be at least 2 characters' })
  }

  const query = q.trim()
  const latitude = lat ? parseFloat(lat) : null
  const longitude = lng ? parseFloat(lng) : null

  try {
    const cached = getCachedSearch(query, latitude, longitude)
    if (cached) {
      return res.json(cached)
    }

    const products = await searchAllStores(query, latitude, longitude)
    const result = { products, query, timestamp: new Date().toISOString() }

    setCachedSearch(query, latitude, longitude, result)

    res.json(result)
  } catch (err) {
    console.error('[search] error:', err)
    res.status(500).json({ error: 'Error al buscar productos' })
  }
})

export default router
