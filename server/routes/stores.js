import { Router } from 'express'

const router = Router()

router.get('/', async (req, res) => {
  const { lat, lng } = req.query

  if (!lat || !lng) {
    return res.status(400).json({ error: 'lat and lng are required' })
  }

  try {
    const stores = await fetchNearbyStores(parseFloat(lat), parseFloat(lng))
    res.json({ stores })
  } catch (err) {
    console.error('[stores] error:', err)
    res.status(500).json({ error: 'Error al buscar tiendas' })
  }
})

async function fetchNearbyStores(lat, lng) {
  const radius = 5000
  const query = `
    [out:json][timeout:10];
    (
      node["shop"="supermarket"](around:${radius},${lat},${lng});
      way["shop"="supermarket"](around:${radius},${lat},${lng});
    );
    out center tags;
  `

  const res = await fetch('https://overpass-api.de/api/interpreter', {
    method: 'POST',
    body: `data=${encodeURIComponent(query)}`,
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
  })

  if (!res.ok) return []

  const data = await res.json()

  return (data.elements || []).map(el => ({
    id: el.id,
    name: el.tags?.name || 'Tienda',
    brand: el.tags?.brand || '',
    address: [el.tags?.['addr:street'], el.tags?.['addr:housenumber']].filter(Boolean).join(' ') || '',
    lat: el.lat || el.center?.lat,
    lng: el.lon || el.center?.lon
  })).filter(s => s.name)
}

export default router
