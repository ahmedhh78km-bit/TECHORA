import { useCallback, useMemo, useState } from 'react'
import { PRODUCTS, PRICE_BOUNDS } from '../../../data/products.js'

export const SORT_OPTIONS = [
  { value: 'featured', label: 'Featured' },
  { value: 'newest', label: 'Newest' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating', label: 'Highest Rated' },
  { value: 'popular', label: 'Best Selling' },
  { value: 'discount', label: 'Discount: High to Low' },
]

export function discountPct(product) {
  return product.oldPrice && product.oldPrice > product.price
    ? (1 - product.price / product.oldPrice) * 100
    : 0
}

export const DEFAULT_FILTERS = {
  query: '',
  category: 'all',
  brands: [],
  priceMin: PRICE_BOUNDS.min,
  priceMax: PRICE_BOUNDS.max,
  minRating: 0,
  stock: 'all', // 'all' | 'in' | 'out'
  sort: 'featured',
}

const PRODUCT_INDEX = new Map(PRODUCTS.map((p, i) => [p.id, i]))

function applySort(list, sort) {
  const sorted = [...list]
  switch (sort) {
    case 'price-asc':
      return sorted.sort((a, b) => a.price - b.price)
    case 'price-desc':
      return sorted.sort((a, b) => b.price - a.price)
    case 'rating':
      return sorted.sort((a, b) => b.rating - a.rating)
    case 'popular':
      return sorted.sort(
        (a, b) => Number(b.isBestSeller) - Number(a.isBestSeller) || b.popularity - a.popularity
      )
    case 'newest':
      return sorted.sort(
        (a, b) => Number(b.isNew) - Number(a.isNew) || PRODUCT_INDEX.get(b.id) - PRODUCT_INDEX.get(a.id)
      )
    case 'discount':
      return sorted.sort((a, b) => discountPct(b) - discountPct(a))
    case 'featured':
    default:
      return sorted.sort((a, b) => b.popularity - a.popularity)
  }
}

export function useShopFilters(
  initialCategory = 'all',
  { offersOnly = false, lockCategory = false, priceBounds = PRICE_BOUNDS } = {}
) {
  const initialFilters = () => ({
    ...DEFAULT_FILTERS,
    category: initialCategory,
    priceMin: priceBounds.min,
    priceMax: priceBounds.max,
    sort: offersOnly ? 'discount' : DEFAULT_FILTERS.sort,
  })
  const [filters, setFilters] = useState(initialFilters)
  const [view, setView] = useState('grid')
  const [page, setPage] = useState(1)
  const [pageSize, setPageSize] = useState(9)

  const update = useCallback(
    (patch) => {
      setFilters((f) => {
        const next = { ...patch }
        if (lockCategory) delete next.category
        return { ...f, ...next }
      })
      setPage(1)
    },
    [lockCategory]
  )

  const reset = useCallback(() => {
    setFilters(initialFilters())
    setPage(1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialCategory, offersOnly, priceBounds])

  const toggleBrand = useCallback((brand) => {
    setFilters((f) => ({
      ...f,
      brands: f.brands.includes(brand)
        ? f.brands.filter((b) => b !== brand)
        : [...f.brands, brand],
    }))
    setPage(1)
  }, [])

  const filtered = useMemo(() => {
    const q = filters.query.trim().toLowerCase()
    const list = PRODUCTS.filter((product) => {
      if (offersOnly && discountPct(product) <= 0) return false
      if (filters.category !== 'all' && product.category !== filters.category)
        return false
      if (filters.brands.length && !filters.brands.includes(product.brand))
        return false
      if (product.price < filters.priceMin || product.price > filters.priceMax)
        return false
      if (product.rating < filters.minRating) return false
      if (filters.stock === 'in' && product.stock <= 0) return false
      if (filters.stock === 'out' && product.stock > 0) return false
      if (
        q &&
        !`${product.name} ${product.brand} ${product.category}`
          .toLowerCase()
          .includes(q)
      )
        return false
      return true
    })
    return applySort(list, filters.sort)
  }, [filters, offersOnly])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const safePage = Math.min(page, totalPages)
  const pageItems = filtered.slice(
    (safePage - 1) * pageSize,
    safePage * pageSize
  )

  // Active filter chips
  const activeChips = useMemo(() => {
    const chips = []
    if (filters.query.trim())
      chips.push({ key: 'query', label: `“${filters.query.trim()}”` })
    if (!lockCategory && filters.category !== 'all')
      chips.push({
        key: 'category',
        label:
          filters.category === 'headphones'
            ? 'Headphones & Audio'
            : filters.category[0].toUpperCase() + filters.category.slice(1),
      })
    filters.brands.forEach((b) =>
      chips.push({ key: `brand-${b}`, label: b })
    )
    if (
      filters.priceMin > priceBounds.min ||
      filters.priceMax < priceBounds.max
    )
      chips.push({
        key: 'price',
        label: `EGP ${filters.priceMin.toLocaleString('en-US')} – ${filters.priceMax.toLocaleString('en-US')}`,
      })
    if (filters.minRating > 0)
      chips.push({ key: 'rating', label: `${filters.minRating}★ & up` })
    if (filters.stock !== 'all')
      chips.push({
        key: 'stock',
        label: filters.stock === 'in' ? 'In Stock' : 'Out of Stock',
      })
    return chips
  }, [filters, lockCategory, priceBounds])

  const removeChip = useCallback(
    (key) => {
      if (key === 'query') update({ query: '' })
      else if (key === 'category') update({ category: 'all' })
      else if (key === 'price')
        update({ priceMin: priceBounds.min, priceMax: priceBounds.max })
      else if (key === 'rating') update({ minRating: 0 })
      else if (key === 'stock') update({ stock: 'all' })
      else if (key.startsWith('brand-')) toggleBrand(key.slice(6))
      setPage(1)
    },
    [update, toggleBrand, priceBounds]
  )

  const activeCount = activeChips.length

  return {
    filters,
    update,
    reset,
    toggleBrand,
    removeChip,
    activeChips,
    activeCount,
    view,
    setView,
    page: safePage,
    setPage,
    pageSize,
    setPageSize,
    totalPages,
    filtered,
    pageItems,
    totalCount: filtered.length,
  }
}
