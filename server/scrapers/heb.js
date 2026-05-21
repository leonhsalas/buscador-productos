import { BaseScraper } from './base.js'

const SEARCH_URL = 'https://www.heb.com.mx/api/io/_v/api/intelligent-search/product_search'

export class HebScraper extends BaseScraper {
  constructor() {
    super('heb', 'HEB')
  }

  async search(query) {
    const url = `${SEARCH_URL}/${encodeURIComponent(query)}?page=1&count=20&locale=es-MX`

    const data = await this.fetchJSON(url)
    const products = data.products || []

    return products.map(p => this.normalizeProduct(p)).filter(Boolean)
  }

  normalizeProduct(raw) {
    const item = raw.items?.[0]
    if (!item) return null

    const seller = item.sellers?.[0]?.commertialOffer
    const price = seller?.Price || raw.priceRange?.sellingPrice?.lowPrice
    if (!price || price <= 0) return null

    const image = item.images?.[0]?.imageUrl || ''

    return {
      id: `heb-${raw.productId}`,
      sourceId: raw.productId,
      name: raw.productName,
      brand: raw.brand || '',
      image,
      unit: '',
      chain: this.chainName,
      chainId: this.chainId,
      price,
      listPrice: seller?.ListPrice || raw.priceRange?.listPrice?.lowPrice || price,
      storeName: 'HEB',
      available: seller?.IsAvailable !== false
    }
  }
}
