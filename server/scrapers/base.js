export class BaseScraper {
  constructor(chainId, chainName) {
    this.chainId = chainId
    this.chainName = chainName
  }

  async search(query, lat, lng) {
    throw new Error('search() must be implemented')
  }

  normalizeProduct(raw) {
    throw new Error('normalizeProduct() must be implemented')
  }

  async fetchJSON(url, options = {}) {
    const res = await fetch(url, {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/125.0.0.0 Mobile Safari/537.36',
        'Accept': 'application/json',
        ...options.headers
      },
      ...options
    })

    if (!res.ok) {
      throw new Error(`${this.chainName} API returned ${res.status}`)
    }

    return res.json()
  }

  delay(ms = 500) {
    return new Promise(resolve => setTimeout(resolve, ms))
  }
}
