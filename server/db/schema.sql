CREATE TABLE IF NOT EXISTS chains (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  logo_url TEXT,
  website TEXT
);

CREATE TABLE IF NOT EXISTS stores (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  chain_id TEXT NOT NULL REFERENCES chains(id),
  name TEXT NOT NULL,
  address TEXT,
  city TEXT,
  state TEXT,
  lat REAL,
  lng REAL
);

CREATE TABLE IF NOT EXISTS products (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT,
  category TEXT,
  image_url TEXT,
  unit TEXT
);

CREATE TABLE IF NOT EXISTS prices (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  product_id TEXT NOT NULL REFERENCES products(id),
  chain_id TEXT NOT NULL REFERENCES chains(id),
  store_name TEXT,
  price REAL NOT NULL,
  currency TEXT DEFAULT 'MXN',
  scraped_at TEXT NOT NULL,
  source TEXT DEFAULT 'scraper'
);

CREATE TABLE IF NOT EXISTS search_cache (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  query TEXT NOT NULL,
  lat REAL,
  lng REAL,
  results_json TEXT NOT NULL,
  cached_at TEXT NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_prices_product ON prices(product_id);
CREATE INDEX IF NOT EXISTS idx_prices_chain ON prices(chain_id);
CREATE INDEX IF NOT EXISTS idx_stores_city ON stores(city);
CREATE INDEX IF NOT EXISTS idx_search_cache_query ON search_cache(query, lat, lng);

INSERT OR IGNORE INTO chains (id, name, website) VALUES
  ('walmart', 'Walmart', 'https://www.walmart.com.mx'),
  ('bodega_aurrera', 'Bodega Aurrerá', 'https://www.bodegaaurrera.com.mx'),
  ('soriana', 'Soriana', 'https://www.soriana.com'),
  ('chedraui', 'Chedraui', 'https://www.chedraui.com.mx'),
  ('heb', 'HEB', 'https://www.heb.com.mx'),
  ('alsuper', 'Alsuper', 'https://www.alsuper.com'),
  ('lacomer', 'La Comer', 'https://www.lacomer.com.mx');
