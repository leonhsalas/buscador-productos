import Database from 'better-sqlite3'
import { readFileSync, mkdirSync } from 'fs'
import { join, dirname } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const DB_PATH = join(__dirname, '..', '..', 'data', 'buscador.db')

let db

export function getDb() {
  if (db) return db

  mkdirSync(join(__dirname, '..', '..', 'data'), { recursive: true })

  db = new Database(DB_PATH)
  db.pragma('journal_mode = WAL')
  db.pragma('foreign_keys = ON')

  const schema = readFileSync(join(__dirname, 'schema.sql'), 'utf-8')
  db.exec(schema)

  return db
}

const CACHE_MAX_AGE_MS = 2 * 60 * 60 * 1000

export function getCachedSearch(query, lat, lng) {
  const d = getDb()
  const cutoff = new Date(Date.now() - CACHE_MAX_AGE_MS).toISOString()

  const row = d.prepare(
    `SELECT results_json FROM search_cache
     WHERE query = ? AND cached_at > ?
     ORDER BY cached_at DESC LIMIT 1`
  ).get(query.toLowerCase(), cutoff)

  return row ? JSON.parse(row.results_json) : null
}

export function setCachedSearch(query, lat, lng, results) {
  const d = getDb()
  d.prepare(
    `INSERT INTO search_cache (query, lat, lng, results_json, cached_at) VALUES (?, ?, ?, ?, ?)`
  ).run(query.toLowerCase(), lat, lng, JSON.stringify(results), new Date().toISOString())
}
