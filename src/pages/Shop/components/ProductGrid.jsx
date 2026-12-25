import { motion } from 'framer-motion'
import { PackageSearch, RotateCcw } from 'lucide-react'
import ShopProductCard from './ShopProductCard.jsx'
import { cn } from '../../../utils/cn.js'

export default function ProductGrid({ items, view, onQuickView, onReset }) {
  if (items.length === 0) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white px-6 py-20 text-center"
      >
        <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-light-blue text-primary">
          <PackageSearch className="h-7 w-7" aria-hidden="true" />
        </span>
        <h3 className="mt-5 text-lg font-bold text-text">No products found</h3>
        <p className="mt-2 max-w-sm text-sm text-text-secondary">
          Try adjusting your search or filters to find what you're looking for.
        </p>
        <button
          type="button"
          onClick={onReset}
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-sm font-semibold text-white shadow-lift transition-colors hover:bg-primary-hover"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset Filters
        </button>
      </motion.div>
    )
  }

  return (
    <div
      className={cn(
        view === 'grid'
          ? 'grid grid-cols-1 gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          : 'flex flex-col gap-6'
      )}
    >
      {items.map((product) => (
        <ShopProductCard
          key={product.id}
          product={product}
          view={view}
          onQuickView={() => onQuickView(product)}
        />
      ))}
    </div>
  )
}
