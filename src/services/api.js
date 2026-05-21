const BASE = '/api'

async function request(path, params = {}) {
  const url = new URL(path, window.location.origin)
  for (const [key, val] of Object.entries(params)) {
    if (val != null) url.searchParams.set(key, val)
  }

  const res = await fetch(url)
  if (!res.ok) {
    const body = await res.json().catch(() => ({}))
    throw new Error(body.error || `Error ${res.status}`)
  }
  return res.json()
}

export function searchProducts(query, lat, lng) {
  return request(`${BASE}/search`, { q: query, lat, lng })
}

export function getNearbyStores(lat, lng) {
  return request(`${BASE}/stores`, { lat, lng })
}

export function getProduct(id) {
  return request(`${BASE}/products/${id}`)
}
