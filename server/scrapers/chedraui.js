import { BaseScraper } from './base.js'

const SEARCH_URL = 'https://www.chedraui.com.mx/api/io/_v/api/intelligent-search/product_search/trade-policy/1'

export class ChedrauiScraper extends BaseScraper {
  constructor() {
    super('chedraui', 'Chedraui')
  }

  async search(query) {
    const url = `${SEARCH_URL}?query=${encodeURIComponent(query)}&count=20&page=1&locale=es-MX&hideUnavailableItems=true`

    const data = await this.fetchJSON(url)
    const products = data.products || []

    return products.map(p => this.normalizeProduct(p)).filter(Boolean)
  }

  normalizeProduct(raw) {
    const item = raw.items?.[0]
    if (!item) return null

    const seller = item.sellers?.[0]?.commertialOffer
    const price = seller?.Price
    if (!price || price <= 0) return null

    const image = item.images?.[0]?.imageUrl || ''

    return {
      id: `chedraui-${raw.productId}`,
      sourceId: raw.productId,
      name: raw.productName,
      brand: raw.brand || '',
      image,
      unit: item.measurementUnit || item.unitMultiplier ? `${item.unitMultiplier || 1} ${item.measurementUnit || 'un'}` : '',
      chain: this.chainName,
      chainId: this.chainId,
      price,
      listPrice: seller?.ListPrice || price,
      storeName: 'Chedraui',
      available: (seller?.AvailableQuantity || 0) > 0
    }
  }
}
