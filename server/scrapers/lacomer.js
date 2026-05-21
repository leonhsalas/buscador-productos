import { BaseScraper } from './base.js'

const SEARCH_URL = 'https://lacomer-vector-test.buscador.amarello.com.mx/searchArtPrior'
const STORES_URL = 'https://www.lacomer.com.mx/lacomer-api/api/v1/public/sucursal/obtenersucursales'

export class LaComerScraper extends BaseScraper {
  constructor() {
    super('lacomer', 'La Comer')
    this.stores = null
    this.storeId = null
    this.storeName = null
  }

  async loadStores() {
    if (this.stores) return
    const data = await this.fetchJSON(STORES_URL)
    this.stores = data || []
  }

  async selectStore(lat, lng) {
    await this.loadStores()
    if (!this.stores.length) return

    if (!lat || !lng) {
      const first = this.stores[0]
      this.storeId = first.succId
      this.storeName = first.succDes
      return
    }

    // La Comer store list doesn't include coordinates, so use the first store
    // (they don't have stores in all cities)
    if (!this.storeId) {
      const first = this.stores[0]
      this.storeId = first.succId
      this.storeName = first.succDes
    }
  }

  async search(query, lat, lng) {
    await this.selectStore(lat, lng)
    if (!this.storeId) return []

    const params = new URLSearchParams({
      s: query,
      succId: String(this.storeId),
      col: 'lacomer_2',
      p: '0',
      npagel: '20',
      orden: '0'
    })
    const url = `${SEARCH_URL}?${params}`

    const data = await this.fetchJSON(url)
    const products = data.res || []

    return products.map(p => this.normalizeProduct(p)).filter(Boolean)
  }

  normalizeProduct(raw) {
    const price = raw.artProfe > 0 ? raw.artProfe : raw.artPrven
    if (!price || price <= 0) return null

    const image = raw.artImg ? `https://www.lacomer.com.mx/superc/img_art/${raw.artEan}_1.jpg` : ''

    const unit = raw.artUco && raw.artTun
      ? `${raw.artUco} ${raw.artTun}`
      : ''

    return {
      id: `lacomer-${raw.artEan}`,
      sourceId: raw.artEan,
      name: raw.artDesCom || raw.artDes,
      brand: raw.marDes || '',
      image,
      unit,
      chain: this.chainName,
      chainId: this.chainId,
      price,
      listPrice: raw.artPrlin || price,
      storeName: this.storeName,
      available: (raw.inveCant || 0) > 0
    }
  }
}
