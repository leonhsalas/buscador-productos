import { ChedrauiScraper } from '../scrapers/chedraui.js'
import { SorianaScraper } from '../scrapers/soriana.js'
import { HebScraper } from '../scrapers/heb.js'
import { AlsuperScraper } from '../scrapers/alsuper.js'
import { LaComerScraper } from '../scrapers/lacomer.js'

const scrapers = [
  new ChedrauiScraper(),
  new SorianaScraper(),
  new HebScraper(),
  new AlsuperScraper(),
  new LaComerScraper()
]

export async function searchAllStores(query, lat, lng) {
  const results = await Promise.allSettled(
    scrapers.map(s =>
      s.search(query, lat, lng).catch(err => {
        console.error(`[${s.chainName}] scraper error:`, err.message)
        return []
      })
    )
  )

  const allProducts = results.flatMap(r =>
    r.status === 'fulfilled' ? r.value : []
  )

  return groupByProduct(allProducts)
}

function normalizeForMatching(name) {
  return name
    .toLowerCase()
    .normalize('NFD').replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9\s]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function extractSize(name) {
  const match = name.match(/(\d+[\.,]?\d*)\s*(ml|l|lt|lts|litro|litros|g|gr|kg|oz|pz|piezas|pack|un)\b/i)
  if (!match) return null
  let val = parseFloat(match[1].replace(',', '.'))
  const unit = match[2].toLowerCase()
  if (unit === 'l' || unit === 'lt' || unit === 'lts' || unit === 'litro' || unit === 'litros') val *= 1000
  if (unit === 'kg') val *= 1000
  return { val, unit }
}

function groupByProduct(items) {
  const groups = []

  for (const item of items) {
    const normalized = normalizeForMatching(item.name)
    const words = normalized.split(' ')
    const itemSize = extractSize(item.name)

    const alreadyHasChain = (group) =>
      group.prices.some(p => p.chainId === item.chainId)

    let matched = false
    for (const group of groups) {
      if (alreadyHasChain(group)) continue

      const groupNorm = normalizeForMatching(group.name)
      const groupWords = groupNorm.split(' ')

      const commonWords = words.filter(w => w.length > 2 && groupWords.includes(w))
      const similarity = commonWords.length / Math.max(words.length, groupWords.length)

      const sameBrand = item.brand && group.brand &&
        normalizeForMatching(item.brand) === normalizeForMatching(group.brand)

      const groupSize = extractSize(group.name)
      const sameSize = itemSize && groupSize
        ? Math.abs(itemSize.val - groupSize.val) / Math.max(itemSize.val, groupSize.val) < 0.1
        : true

      if (sameSize && (similarity > 0.65 || (sameBrand && similarity > 0.45))) {
        group.prices.push({
          chain: item.chain,
          chainId: item.chainId,
          price: item.price,
          listPrice: item.listPrice,
          store: item.storeName || ''
        })
        if (!group.image && item.image) group.image = item.image
        matched = true
        break
      }
    }

    if (!matched) {
      groups.push({
        id: item.id,
        name: item.name,
        brand: item.brand,
        image: item.image,
        unit: item.unit,
        prices: [{
          chain: item.chain,
          chainId: item.chainId,
          price: item.price,
          listPrice: item.listPrice,
          store: item.storeName || ''
        }]
      })
    }
  }

  for (const group of groups) {
    group.prices.sort((a, b) => a.price - b.price)
  }

  groups.sort((a, b) => a.prices[0].price - b.prices[0].price)

  return groups
}
