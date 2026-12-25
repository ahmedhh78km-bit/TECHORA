import { PRODUCTS } from '../data/products.js'

const RECENTS_KEY = 'techora-recent-searches'
const MAX_RECENTS = 5

/** Case-insensitive partial match across name, brand, and category. */
export function searchProducts(query, limit = 8) {
  const q = query.trim().toLowerCase()
  if (!q) return []
  return PRODUCTS.filter((p) =>
    `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(q)
  )
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit)
}

export function loadRecentSearches() {
  try {
    const raw = localStorage.getItem(RECENTS_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed)
      ? parsed.filter((t) => typeof t === 'string').slice(0, MAX_RECENTS)
      : []
  } catch {
    return []
  }
}

export function saveRecentSearch(term) {
  const q = term.trim()
  if (!q) return
  try {
    const next = [q, ...loadRecentSearches().filter((t) => t !== q)].slice(
      0,
      MAX_RECENTS
    )
    localStorage.setItem(RECENTS_KEY, JSON.stringify(next))
  } catch {
    // storage unavailable
  }
}

export function removeRecentSearch(term) {
  try {
    localStorage.setItem(
      RECENTS_KEY,
      JSON.stringify(loadRecentSearches().filter((t) => t !== term))
    )
  } catch {
    // storage unavailable
  }
}

export function clearRecentSearches() {
  try {
    localStorage.removeItem(RECENTS_KEY)
  } catch {
    // storage unavailable
  }
}

// Real catalog-derived popular terms — no invented products or brands
export const POPULAR_SEARCHES = [
  'iPhone',
  'MacBook',
  'Sony',
  'Headphones',
  'Smartphones',
  'Samsung',
]
