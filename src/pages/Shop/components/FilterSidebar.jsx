import { RotateCcw } from 'lucide-react'
import { CATEGORY_OPTIONS, BRAND_OPTIONS, PRICE_BOUNDS } from '../../../data/products.js'

const DEFAULT_BOUNDS = PRICE_BOUNDS

const STOCK_OPTIONS = [
  { value: 'all', label: 'All Items' },
  { value: 'in', label: 'In Stock' },
  { value: 'out', label: 'Out of Stock' },
]

const RATING_OPTIONS = [
  { value: 0, label: 'All Ratings' },
  { value: 4, label: '4★ & up' },
  { value: 3, label: '3★ & up' },
  { value: 2, label: '2★ & up' },
]

function Section({ title, children }) {
  return (
    <fieldset className="border-b border-border pb-6">
      <legend className="mb-4 text-xs font-bold uppercase tracking-[0.14em] text-text">
        {title}
      </legend>
      <div className="space-y-2.5">{children}</div>
    </fieldset>
  )
}

function CheckRow({ checked, onChange, label, count }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-text-secondary transition-colors hover:text-text">
      <input
        type="checkbox"
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 rounded border-border accent-primary"
      />
      <span className="flex-1">{label}</span>
      {count != null && (
        <span className="text-xs text-text-secondary/70">{count}</span>
      )}
    </label>
  )
}

function RadioRow({ name, checked, onChange, label }) {
  return (
    <label className="flex cursor-pointer items-center gap-2.5 text-sm text-text-secondary transition-colors hover:text-text">
      <input
        type="radio"
        name={name}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 border-border accent-primary"
      />
      {label}
    </label>
  )
}

function PriceSlider({ valueMin, valueMax, onChange, bounds = DEFAULT_BOUNDS }) {
  const span = bounds.max - bounds.min || 1
  const left = ((valueMin - bounds.min) / span) * 100
  const right = 100 - ((valueMax - bounds.min) / span) * 100

  return (
    <div>
      <div className="relative h-5">
        <div className="absolute inset-x-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-border" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-primary"
          style={{ left: `${left}%`, right: `${right}%` }}
        />
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          step={500}
          value={valueMin}
          aria-label="Minimum price"
          onChange={(e) =>
            onChange(Math.min(+e.target.value, valueMax - 500), valueMax)
          }
          className="shop-range pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent"
        />
        <input
          type="range"
          min={bounds.min}
          max={bounds.max}
          step={500}
          value={valueMax}
          aria-label="Maximum price"
          onChange={(e) =>
            onChange(valueMin, Math.max(+e.target.value, valueMin + 500))
          }
          className="shop-range pointer-events-none absolute inset-0 h-full w-full appearance-none bg-transparent"
        />
      </div>
      <div className="mt-3 flex items-center gap-2">
        <label className="flex-1">
          <span className="mb-1 block text-[11px] font-semibold text-text-secondary">
            Min
          </span>
          <input
            type="number"
            min={bounds.min}
            max={bounds.max}
            value={valueMin}
            onChange={(e) =>
              onChange(
                Math.max(bounds.min, Math.min(+e.target.value || 0, valueMax - 500)),
                valueMax
              )
            }
            className="h-9 w-full rounded-lg border border-border bg-white px-2.5 text-sm text-text focus:border-primary/50 focus:outline-none"
          />
        </label>
        <span className="mt-5 text-text-secondary">–</span>
        <label className="flex-1">
          <span className="mb-1 block text-[11px] font-semibold text-text-secondary">
            Max
          </span>
          <input
            type="number"
            min={bounds.min}
            max={bounds.max}
            value={valueMax}
            onChange={(e) =>
              onChange(
                valueMin,
                Math.min(bounds.max, Math.max(+e.target.value || 0, valueMin + 500))
              )
            }
            className="h-9 w-full rounded-lg border border-border bg-white px-2.5 text-sm text-text focus:border-primary/50 focus:outline-none"
          />
        </label>
      </div>
      <p className="mt-2 text-xs text-text-secondary">
        EGP {valueMin.toLocaleString('en-US')} – EGP{' '}
        {valueMax.toLocaleString('en-US')}
      </p>
    </div>
  )
}

export default function FilterSidebar({
  filters,
  update,
  toggleBrand,
  reset,
  onClose,
  lockCategory = false,
  brands = BRAND_OPTIONS,
  bounds = DEFAULT_BOUNDS,
}) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between border-b border-border px-5 py-4 lg:hidden">
        <h2 className="text-base font-bold text-text">Filters</h2>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            className="text-sm font-semibold text-primary hover:text-primary-hover"
          >
            Done
          </button>
        )}
      </div>

      <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5">
        {!lockCategory && (
          <Section title="Category">
            {CATEGORY_OPTIONS.map((opt) => (
              <RadioRow
                key={opt.value}
                name="shop-category"
                checked={filters.category === opt.value}
                onChange={() => update({ category: opt.value })}
                label={opt.label}
              />
            ))}
          </Section>
        )}

        <Section title="Price Range (EGP)">
          <PriceSlider
            valueMin={filters.priceMin}
            valueMax={filters.priceMax}
            bounds={bounds}
            onChange={(priceMin, priceMax) => update({ priceMin, priceMax })}
          />
        </Section>

        <Section title="Brand">
          {brands.map((brand) => (
            <CheckRow
              key={brand}
              checked={filters.brands.includes(brand)}
              onChange={() => toggleBrand(brand)}
              label={brand}
            />
          ))}
        </Section>

        <Section title="Customer Rating">
          {RATING_OPTIONS.map((opt) => (
            <RadioRow
              key={opt.value}
              name="shop-rating"
              checked={filters.minRating === opt.value}
              onChange={() => update({ minRating: opt.value })}
              label={opt.label}
            />
          ))}
        </Section>

        <Section title="Availability">
          {STOCK_OPTIONS.map((opt) => (
            <RadioRow
              key={opt.value}
              name="shop-stock"
              checked={filters.stock === opt.value}
              onChange={() => update({ stock: opt.value })}
              label={opt.label}
            />
          ))}
        </Section>
      </div>

      <div className="border-t border-border p-5">
        <button
          type="button"
          onClick={reset}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-border bg-white px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:border-primary/40 hover:text-primary"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          Reset Filters
        </button>
      </div>
    </div>
  )
}
