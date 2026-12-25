import { useEffect, useMemo, useState } from 'react'
import ShopHeader from './components/ShopHeader.jsx'
import ShopToolbar from './components/ShopToolbar.jsx'
import FilterSidebar from './components/FilterSidebar.jsx'
import ProductGrid from './components/ProductGrid.jsx'
import ShopPagination from './components/ShopPagination.jsx'
import ShopQuickView from './components/ShopQuickView.jsx'
import { useShopFilters, discountPct } from './hooks/useShopFilters.js'
import { PRODUCTS } from '../../data/products.js'
import { setPageMeta } from '../../utils/seo.js'

const PAGE_SIZES = [9, 12, 24]

export default function Shop({
  initialCategory = 'all',
  offersOnly = false,
  pageTitle = 'Shop — TECHORA',
  hero,
}) {
  // The page's base catalog — category pages are locked to their category,
  // offers shows only genuinely discounted products across categories.
  const catalogProducts = useMemo(() => {
    if (offersOnly) return PRODUCTS.filter((p) => discountPct(p) > 0)
    if (initialCategory === 'all') return PRODUCTS
    return PRODUCTS.filter((p) => p.category === initialCategory)
  }, [initialCategory, offersOnly])

  const catalogBrands = useMemo(
    () => [...new Set(catalogProducts.map((p) => p.brand))].sort(),
    [catalogProducts]
  )
  const catalogPriceBounds = useMemo(() => {
    const prices = catalogProducts.map((p) => p.price)
    return prices.length
      ? { min: Math.min(...prices), max: Math.max(...prices) }
      : { min: 0, max: 0 }
  }, [catalogProducts])

  const lockCategory = !offersOnly && initialCategory !== 'all'
  const shop = useShopFilters(initialCategory, {
    offersOnly,
    lockCategory,
    priceBounds: catalogPriceBounds,
  })
  const [quickView, setQuickView] = useState(null)

  useEffect(() => {
    setPageMeta(
      pageTitle.replace(/ — TECHORA$/, ''),
      hero?.subtitle ??
        'Browse the full TECHORA collection — smartphones, laptops, audio, wearables, tablets, and accessories with filters, sorting, and genuine deals.'
    )
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pageTitle])

  const catalogCount = catalogProducts.length

  return (
    <div className="bg-bg-secondary pb-20">
      <ShopHeader count={catalogCount} {...hero} />

      <div className="container-x pt-8">
        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden w-64 shrink-0 lg:block">
            <div className="sticky top-32 rounded-2xl border border-border bg-white">
              <FilterSidebar
                filters={shop.filters}
                update={shop.update}
                toggleBrand={shop.toggleBrand}
                reset={shop.reset}
                lockCategory={lockCategory}
                brands={catalogBrands}
                bounds={catalogPriceBounds}
              />
            </div>
          </aside>

          {/* Products column */}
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
                lockCategory={lockCategory}
                brands={catalogBrands}
                bounds={catalogPriceBounds}
              />

              <div className="mt-6">
                <ProductGrid
                  items={shop.pageItems}
                  view={shop.view}
                  onQuickView={setQuickView}
                  onReset={shop.reset}
                />
              </div>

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
            </div>
          </div>
        </div>
      </div>

      <ShopQuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  )
}
