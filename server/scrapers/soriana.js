import { BaseScraper } from './base.js'

const SEARCH_URL = 'https://www.soriana.com/s/Soriana/dw/shop/v24_5/product_search'
const STORES_URL = 'https://www.soriana.com/s/Soriana/dw/shop/v24_5/stores'
const CLIENT_ID = '728a228e-2e77-436e-aedc-a454b8a7c2d3'

export class SorianaScraper extends BaseScraper {
  constructor() {
    super('soriana', 'Soriana')
    this.storeNameCache = {}
  }

  async resolveStoreName(storeId) {
    if (this.storeNameCache[storeId]) return this.storeNameCache[storeId]

    try {
      const data = await this.fetchJSON(
        `${STORES_URL}/${storeId}?client_id=${CLIENT_ID}`
      )
      const titleCase = s => s.toLowerCase().replace(/\b\w/g, c => c.toUpperCase())
      const name = `Soriana ${titleCase(data.name)}, ${titleCase(data.city)}`
      this.storeNameCache[storeId] = name
      return name
    } catch {
      return `Soriana (tienda ${storeId})`
    }
  }

  async search(query) {
    const url = `${SEARCH_URL}?q=${encodeURIComponent(query)}&count=20&start=0&client_id=${CLIENT_ID}&expand=images,prices,availability`

    const data = await this.fetchJSON(url)
    const hits = data.hits || []

    const storeId = hits[0]?.c_data?.c_storeId
    const storeName = storeId ? await this.resolveStoreName(storeId) : 'Soriana'

    return hits.map(p => this.normalizeProduct(p, storeName)).filter(Boolean)
  }

  normalizeProduct(raw, storeName) {
    const salesPrice = raw.prices?.salesPrice
    const listPrice = raw.prices?.listPrice
    const price = (salesPrice && salesPrice > 0) ? salesPrice : (listPrice && listPrice > 0) ? listPrice : null
    if (!price) return null

    const image = raw.image?.link || ''

    return {
      id: `soriana-${raw.product_id}`,
      sourceId: raw.product_id,
      name: raw.product_name,
      brand: raw.c_data?.c_brand || raw.brand || '',
      image,
      unit: raw.c_data?.c_salesUnit || '',
      chain: this.chainName,
      chainId: this.chainId,
      price,
      listPrice: raw.prices?.listPrice || price,
      storeName,
      available: raw.orderable !== false
    }
  }
}
