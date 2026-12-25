import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { LayoutGrid, List, Search, SlidersHorizontal, X } from 'lucide-react'
import FilterSidebar from './FilterSidebar.jsx'
import { SORT_OPTIONS } from '../hooks/useShopFilters.js'
import { CATEGORY_OPTIONS } from '../../../data/products.js'
import { cn } from '../../../utils/cn.js'

export default function ShopToolbar({
  filters,
  update,
  toggleBrand,
  reset,
  activeChips,
  removeChip,
  activeCount,
  view,
  setView,
  resultCount,
  lockCategory = false,
  brands,
  bounds,
}) {
  const [drawerOpen, setDrawerOpen] = useState(false)

  const selectClass =
    'h-10 rounded-xl border border-border bg-white px-3 text-sm font-medium text-text focus:border-primary/50 focus:outline-none'

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2.5">
        {/* Search */}
        <div className="relative min-w-[180px] flex-1 sm:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
            aria-hidden="true"
          />
          <input
            type="search"
            value={filters.query}
            onChange={(e) => update({ query: e.target.value })}
            placeholder="Search products…"
            aria-label="Search products"
            className="h-10 w-full rounded-xl border border-border bg-white pl-10 pr-9 text-sm text-text placeholder:text-text-secondary/70 focus:border-primary/50 focus:outline-none"
          />
          {filters.query && (
            <button
              type="button"
              onClick={() => update({ query: '' })}
              aria-label="Clear search"
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-md p-1 text-text-secondary hover:text-text"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Category quick select (mobile/tablet) */}
        {!lockCategory && (
          <select
            value={filters.category}
            onChange={(e) => update({ category: e.target.value })}
            aria-label="Filter by category"
            className={cn(selectClass, 'lg:hidden')}
          >
            {CATEGORY_OPTIONS.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        )}

        {/* Sort */}
        <select
          value={filters.sort}
          onChange={(e) => update({ sort: e.target.value })}
          aria-label="Sort products"
          className={selectClass}
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>

        {/* View toggle */}
        <div
          className="flex items-center rounded-xl border border-border bg-white p-1"
          role="group"
          aria-label="View mode"
        >
          {[
            { value: 'grid', icon: LayoutGrid, label: 'Grid view' },
            { value: 'list', icon: List, label: 'List view' },
          ].map(({ value, icon: Icon, label }) => (
            <button
              key={value}
              type="button"
              onClick={() => setView(value)}
              aria-label={label}
              aria-pressed={view === value}
              className={cn(
                'flex h-8 w-9 items-center justify-center rounded-lg transition-colors',
                view === value
                  ? 'bg-primary text-white'
                  : 'text-text-secondary hover:text-text'
              )}
            >
              <Icon className="h-4 w-4" aria-hidden="true" />
            </button>
          ))}
        </div>

        {/* Mobile filter button */}
        <button
          type="button"
          onClick={() => setDrawerOpen(true)}
          className="inline-flex h-10 items-center gap-2 rounded-xl border border-border bg-white px-4 text-sm font-semibold text-text transition-colors hover:border-primary/40 hover:text-primary lg:hidden"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          Filters
        </button>

        <p
          className="ml-auto text-sm font-medium text-text-secondary"
          aria-live="polite"
        >
          {resultCount} {resultCount === 1 ? 'product' : 'products'}
        </p>
      </div>

      {/* Active filter chips */}
      {activeCount > 0 && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {activeChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => removeChip(chip.key)}
              aria-label={`Remove filter: ${chip.label}`}
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-light-blue px-3 py-1 text-xs font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
            >
              {chip.label}
              <X className="h-3 w-3" aria-hidden="true" />
            </button>
          ))}
          <button
            type="button"
            onClick={reset}
            className="text-xs font-bold text-text-secondary underline-offset-2 transition-colors hover:text-primary hover:underline"
          >
            Clear all
          </button>
        </div>
      )}

      {/* Mobile filter drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 z-[60] bg-navy/50 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="fixed inset-y-0 left-0 z-[70] w-[86%] max-w-sm bg-white shadow-2xl lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Filters"
            >
              <FilterSidebar
                filters={filters}
                update={update}
                toggleBrand={toggleBrand}
                reset={reset}
                lockCategory={lockCategory}
                brands={brands}
                bounds={bounds}
                onClose={() => setDrawerOpen(false)}
              />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
