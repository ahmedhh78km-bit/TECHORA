import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpDown } from 'lucide-react'
import { PRODUCTS } from '../../../data/products.js'
import ShopProductCard from '../../Shop/components/ShopProductCard.jsx'
import ShopQuickView from '../../Shop/components/ShopQuickView.jsx'

const SORT_OPTIONS = [
  { value: 'recent', label: 'Recently Added' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
]

export default function WishlistGrid({ wishlistIds }) {
  const [sort, setSort] = useState('recent')
  const [quickView, setQuickView] = useState(null)

  // wishlistIds preserves insertion order — newest entries are last
  const products = useMemo(() => {
    const items = wishlistIds
      .map((id) => PRODUCTS.find((p) => p.id === id))
      .filter(Boolean)
    if (sort === 'recent') return items.reverse()
    return [...items].sort((a, b) =>
      sort === 'price-asc' ? a.price - b.price : b.price - a.price
    )
  }, [wishlistIds, sort])

  return (
    <div>
      {/* Sort control */}
      <div className="flex items-center justify-between gap-4">
        <p className="text-sm text-text-secondary" aria-live="polite">
          {products.length} saved item{products.length !== 1 ? 's' : ''}
        </p>
        <label className="relative inline-flex items-center">
          <ArrowUpDown
            className="pointer-events-none absolute left-3 h-4 w-4 text-text-secondary"
            aria-hidden="true"
          />
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            aria-label="Sort wishlist"
            className="h-10 cursor-pointer appearance-none rounded-xl border border-border bg-white pl-9 pr-8 text-sm font-semibold text-text transition-colors hover:border-primary/40 focus-visible:outline-2 focus-visible:outline-primary"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      {/* Grid */}
      <motion.div
        layout
        className="mt-6 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"
      >
        <AnimatePresence mode="popLayout">
          {products.map((product) => (
            <ShopProductCard
              key={product.id}
              product={product}
              onQuickView={() => setQuickView(product)}
            />
          ))}
        </AnimatePresence>
      </motion.div>

      <ShopQuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  )
}
