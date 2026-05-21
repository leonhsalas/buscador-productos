import { BaseScraper } from './base.js'

const SEARCH_URL = 'https://prod.alsuperapi.com/ms-products/branch'
const STORES_URL = 'https://prod.alsuperapi.com/stores'

export class AlsuperScraper extends BaseScraper {
  constructor() {
    super('alsuper', 'Alsuper')
    this.stores = null
    this.branchId = null
    this.storeName = null
  }

  async loadStores() {
    if (this.stores) return
    const data = await this.fetchJSON(STORES_URL)
    this.stores = (data.data || []).filter(s => s.ecommerce)
  }

  async selectBranch(lat, lng) {
    await this.loadStores()

    let closest = null
    let minDist = Infinity
    for (const s of this.stores) {
      const [sLat, sLng] = (s.geozone || '').split(',').map(Number)
      if (!sLat || !sLng) continue
      const dist = Math.hypot(sLat - lat, sLng - lng)
      if (dist < minDist) { minDist = dist; closest = s }
    }

    if (closest) {
      this.branchId = closest.branch_id
      const titleCase = s => s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())
      const city = titleCase(closest.city?.trim().replace(/\s*,\s*\w+\s*$/, '') || '')
      this.storeName = `${closest.name}, ${city}`
    }
  }

  async search(query, lat, lng) {
    if (lat && lng) {
      await this.selectBranch(lat, lng)
    } else {
      await this.loadStores()
      if (!this.branchId && this.stores.length) {
        const first = this.stores[0]
        this.branchId = first.branch_id
        this.storeName = `${first.name}, ${first.city?.trim()}`
      }
    }

    if (!this.branchId) return []

    const params = new URLSearchParams({
      keyword: query,
      ecommerce: 'true',
      page: '1',
      limit: '20'
    })
    const url = `${SEARCH_URL}/${this.branchId}?${params}`

    const response = await this.fetchJSON(url)
    const products = response.data?.data || []

    return products.map(p => this.normalizeProduct(p)).filter(Boolean)
  }

  normalizeProduct(raw) {
    const price = raw.price
    if (!price || price <= 0) return null

    const image = raw.image_url || `https://cdn.alsuper.com/products/${raw.id}.png`

    return {
      id: `alsuper-${raw.id}`,
      sourceId: String(raw.id),
      name: raw.name,
      brand: raw.brand || '',
      image,
      unit: raw.format || '',
      chain: this.chainName,
      chainId: this.chainId,
      price,
      listPrice: raw.regular_price || price,
      storeName: this.storeName,
      available: raw.stock > 0
    }
  }
}
