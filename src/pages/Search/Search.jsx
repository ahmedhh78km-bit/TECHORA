import { useEffect, useRef, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { ChevronRight, SearchX } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import ShopToolbar from '../Shop/components/ShopToolbar.jsx'
import FilterSidebar from '../Shop/components/FilterSidebar.jsx'
import ProductGrid from '../Shop/components/ProductGrid.jsx'
import ShopPagination from '../Shop/components/ShopPagination.jsx'
import ShopQuickView from '../Shop/components/ShopQuickView.jsx'
import { useShopFilters } from '../Shop/hooks/useShopFilters.js'
import { BRAND_OPTIONS, PRICE_BOUNDS } from '../../data/products.js'
import { POPULAR_SEARCHES, saveRecentSearch } from '../../utils/search.js'
import { setPageMeta } from '../../utils/seo.js'

const PAGE_SIZES = [9, 12, 24]

export default function Search() {
  const [params, setParams] = useSearchParams()
  const query = params.get('q') ?? ''

  const shop = useShopFilters('all')
  const [quickView, setQuickView] = useState(null)
  const prevFilterQuery = useRef(shop.filters.query)

  // URL → filters: direct navigation, refresh, back/forward
  useEffect(() => {
    if (shop.filters.query !== query) shop.update({ query })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query])

  // filters → URL: keeps ?q= in sync while typing (replace, no history spam).
  // Change-detection (not mount-gating) so StrictMode's double effects and
  // fresh ?q= params are never wiped.
  useEffect(() => {
    const prev = prevFilterQuery.current
    prevFilterQuery.current = shop.filters.query
    if (shop.filters.query === prev) return
    if (shop.filters.query === query) return
    const next = shop.filters.query.trim()
    setParams(next ? { q: next } : {}, { replace: true })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shop.filters.query, query])

  // Persist settled search terms as recent searches (debounced)
  useEffect(() => {
    const q = query.trim()
    if (q.length < 2) return
    const t = setTimeout(() => saveRecentSearch(q), 800)
    return () => clearTimeout(t)
  }, [query])

  useEffect(() => {
    setPageMeta(
      query ? `Search: ${query}` : 'Search',
      query
        ? `Search results for "${query}" on TECHORA — premium electronics, thoughtfully curated.`
        : 'Search the TECHORA catalog by product name, brand, or category.'
    )
  }, [query])

  const hasQuery = query.trim().length > 0

  return (
    <div className="bg-bg-secondary pb-20">
      <div className="bg-navy pb-10 pt-10 text-white sm:pb-12 sm:pt-12">
        <div className="container-x">
          <nav aria-label="Breadcrumb">
            <ol className="flex items-center gap-1 text-sm text-slate-400">
              <li>
                <Link to="/" className="transition-colors hover:text-white">
                  Home
                </Link>
              </li>
              <li className="flex items-center gap-1">
                <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="font-medium text-white">Search</span>
              </li>
            </ol>
          </nav>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
            {hasQuery ? (
              <>
                Results for{' '}
                <span className="bg-gradient-to-r from-sky-300 to-primary bg-clip-text text-transparent">
                  “{query.trim()}”
                </span>
              </>
            ) : (
              'Search TECHORA'
            )}
          </h1>
          <p className="mt-2 text-sm text-slate-300/90 sm:text-base">
            {hasQuery
              ? `${shop.totalCount} ${shop.totalCount === 1 ? 'product' : 'products'} across the full catalog.`
              : 'Search by product name, brand, or category.'}
          </p>
        </div>
      </div>

      <div className="container-x pt-8">
        {!hasQuery ? (
          <div className="rounded-2xl border border-border bg-white p-8 text-center sm:p-12">
            <SearchX className="mx-auto h-10 w-10 text-primary" aria-hidden="true" />
            <h2 className="mt-4 text-xl font-extrabold text-text">
              What are you looking for?
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary">
              Try a product name, brand, or category.
            </p>
            <div className="mx-auto mt-6 flex max-w-lg flex-wrap justify-center gap-2">
              {POPULAR_SEARCHES.map((term) => (
                <Link
                  key={term}
                  to={`/search?q=${encodeURIComponent(term)}`}
                  className="rounded-full border border-border bg-bg-secondary px-4 py-2 text-sm font-medium text-text transition-colors hover:border-primary/40 hover:text-primary"
                >
                  {term}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <div className="flex gap-8">
            <aside className="hidden w-64 shrink-0 lg:block">
              <div className="sticky top-32 rounded-2xl border border-border bg-white">
                <FilterSidebar
                  filters={shop.filters}
                  update={shop.update}
                  toggleBrand={shop.toggleBrand}
                  reset={shop.reset}
                  brands={BRAND_OPTIONS}
                  bounds={PRICE_BOUNDS}
                />
              </div>
            </aside>

            <div className="min-w-0 flex-1">
              <div className="rounded-2xl border border-border bg-white p-4 sm:p-5">
                <ShopToolbar
                  filters={shop.filters}
                  update={shop.update}
                  toggleBrand={shop.toggleBrand}
                  reset={shop.reset}
                  activeChips={shop.activeChips}
                  removeChip={shop.removeChip}
                  activeCount={shop.activeCount}
                  view={shop.view}
                  setView={shop.setView}
                  resultCount={shop.totalCount}
                  brands={BRAND_OPTIONS}
                  bounds={PRICE_BOUNDS}
                />

                <div className="mt-6">
                  {shop.totalCount === 0 ? (
                    <div className="flex flex-col items-center py-16 text-center">
                      <SearchX className="h-12 w-12 text-text-secondary/50" aria-hidden="true" />
                      <h2 className="mt-4 text-lg font-extrabold text-text">
                        No products found
                      </h2>
                      <p className="mt-1 text-sm text-text-secondary">
                        Nothing matched “{query.trim()}”. Try a different term.
                      </p>
                      <div className="mt-6 flex flex-wrap justify-center gap-3">
                        <Button
                          variant="outline"
                          onClick={() => shop.update({ query: '' })}
                        >
                          Clear Search
                        </Button>
                        <Button to="/shop">Explore All Products</Button>
                      </div>
                    </div>
                  ) : (
                    <ProductGrid
                      items={shop.pageItems}
                      view={shop.view}
                      onQuickView={setQuickView}
                      onReset={shop.reset}
                    />
                  )}
                </div>

                {shop.totalCount > 0 && (
                  <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-border pt-6 sm:flex-row">
                    <label className="flex items-center gap-2 text-sm text-text-secondary">
                      Show
                      <select
                        value={shop.pageSize}
                        onChange={(e) => {
                          shop.setPageSize(+e.target.value)
                          shop.setPage(1)
                        }}
                        aria-label="Products per page"
                        className="h-9 rounded-lg border border-border bg-white px-2 text-sm font-medium text-text focus:border-primary/50 focus:outline-none"
                      >
                        {PAGE_SIZES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                      per page
                    </label>
                    <ShopPagination
                      page={shop.page}
                      totalPages={shop.totalPages}
                      onPage={shop.setPage}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>

      <ShopQuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  )
}
