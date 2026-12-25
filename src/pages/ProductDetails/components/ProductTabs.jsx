import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { cn } from '../../../utils/cn.js'

const TABS = [
  { id: 'description', label: 'Description' },
  { id: 'specs', label: 'Specifications' },
  { id: 'box', label: "What's in the Box" },
]

export default function ProductTabs({ product, specs, boxContents }) {
  const [active, setActive] = useState('description')
  const specEntries = specs ? Object.entries(specs) : []
  const boxItems = boxContents ?? []

  return (
    <div>
      <div
        role="tablist"
        aria-label="Product details"
        className="flex gap-1 overflow-x-auto border-b border-border"
      >
        {TABS.map((tab) => {
          const disabled =
            (tab.id === 'specs' && specEntries.length === 0) ||
            (tab.id === 'box' && boxItems.length === 0)
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              disabled={disabled}
              onClick={() => setActive(tab.id)}
              className={cn(
                'relative whitespace-nowrap px-4 py-3 text-sm font-semibold transition-colors',
                disabled && 'cursor-not-allowed opacity-40',
                active === tab.id ? 'text-primary' : 'text-text-secondary hover:text-text'
              )}
            >
              {tab.label}
              {active === tab.id && (
                <motion.span
                  layoutId="product-tab-underline"
                  className="absolute inset-x-2 -bottom-px h-0.5 rounded-full bg-primary"
                />
              )}
            </button>
          )
        })}
      </div>

      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={active}
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="py-6"
        >
          {active === 'description' && (
            <div className="max-w-3xl space-y-4">
              <p className="text-[15px] leading-relaxed text-text-secondary">
                {product.description}
              </p>
              <p className="text-[15px] leading-relaxed text-text-secondary">
                Every {product.brand} {product.name} is carefully inspected before it
                reaches your door, backed by our 2-year warranty and 14-day return
                policy. Free express delivery on orders over 5,000 EGP.
              </p>
            </div>
          )}

          {active === 'specs' && specEntries.length > 0 && (
            <dl className="grid max-w-3xl grid-cols-1 gap-x-8 gap-y-0 sm:grid-cols-2">
              {specEntries.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-baseline justify-between gap-4 border-b border-border/60 py-3.5"
                >
                  <dt className="shrink-0 text-sm font-medium text-text-secondary">
                    {label}
                  </dt>
                  <dd className="min-w-0 break-words text-right text-sm font-semibold text-text">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>
          )}

          {active === 'box' && boxItems.length > 0 && (
            <ul className="grid max-w-2xl grid-cols-1 gap-2.5 sm:grid-cols-2">
              {boxItems.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 rounded-xl border border-border bg-bg-secondary/60 px-4 py-3 text-sm font-medium text-text"
                >
                  <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  )
}
