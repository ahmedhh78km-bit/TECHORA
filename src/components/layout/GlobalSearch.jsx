import { useEffect, useMemo, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Clock, Search, X } from 'lucide-react'
import {
  POPULAR_SEARCHES,
  clearRecentSearches,
  loadRecentSearches,
  removeRecentSearch,
  saveRecentSearch,
  searchProducts,
} from '../../utils/search.js'
import { formatPrice } from '../../data/products.js'
import ShopImage from '../ui/ShopImage.jsx'
import { cn } from '../../utils/cn.js'

const SUGGESTION_LIMIT = 6

export default function GlobalSearch({ onClose, autoFocus = false }) {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [recents, setRecents] = useState(loadRecentSearches)
  const [activeIndex, setActiveIndex] = useState(-1)
  const boxRef = useRef(null)
  const inputRef = useRef(null)

  const trimmed = query.trim()
  const results = useMemo(
    () => (trimmed ? searchProducts(trimmed, SUGGESTION_LIMIT) : []),
    [trimmed]
  )
  const showSuggestions = trimmed.length > 0

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus()
  }, [autoFocus])

  // Close on outside click
  useEffect(() => {
    const onDown = (e) => {
      if (boxRef.current && !boxRef.current.contains(e.target)) onClose?.()
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [onClose])

  const goToProduct = (product) => {
    if (trimmed) saveRecentSearch(trimmed)
    setRecents(loadRecentSearches())
    onClose?.()
    navigate(`/product/${product.id}`)
  }

  const goToResults = (term = trimmed) => {
    const q = term.trim()
    if (!q) return
    saveRecentSearch(q)
    setRecents(loadRecentSearches())
    onClose?.()
    navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      onClose?.()
      return
    }
    if (!showSuggestions || results.length === 0) {
      if (e.key === 'Enter' && trimmed) {
        e.preventDefault()
        goToResults()
      }
      return
    }
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setActiveIndex((i) => (i + 1) % results.length)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setActiveIndex((i) => (i <= 0 ? results.length - 1 : i - 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (activeIndex >= 0 && results[activeIndex]) {
        goToProduct(results[activeIndex])
      } else {
        goToResults()
      }
    }
  }

  const removeRecent = (term) => {
    removeRecentSearch(term)
    setRecents(loadRecentSearches())
  }

  const clearRecents = () => {
    clearRecentSearches()
    setRecents([])
  }

  return (
    <div ref={boxRef} className="relative">
      {/* Input row */}
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 h-4.5 w-4.5 -translate-y-1/2 text-text-secondary"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          role="combobox"
          aria-expanded={showSuggestions}
          aria-controls="global-search-results"
          aria-activedescendant={
            activeIndex >= 0 ? `search-suggestion-${activeIndex}` : undefined
          }
          aria-label="Search products"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActiveIndex(-1)
          }}
          onKeyDown={handleKeyDown}
          placeholder="Search devices, brands, categories…"
          className="h-12 w-full rounded-xl border border-border bg-bg-secondary pl-11 pr-24 text-[15px] text-text placeholder:text-text-secondary/70 focus:border-primary/50 focus:bg-white focus:outline-none"
        />
        <div className="absolute right-2 top-1/2 flex -translate-y-1/2 items-center gap-1">
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery('')
                setActiveIndex(-1)
                inputRef.current?.focus()
              }}
              aria-label="Clear search"
              className="rounded-md p-1.5 text-text-secondary hover:text-text"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            onClick={() => goToResults()}
            disabled={!trimmed}
            className="rounded-lg bg-primary px-3.5 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-primary-hover disabled:opacity-40"
          >
            Search
          </button>
        </div>
      </div>

      {/* Suggestions / recents panel */}
      <AnimatePresence initial={false}>
        {(showSuggestions || recents.length > 0 || !trimmed) && (
          <motion.div
            id="global-search-results"
            role="listbox"
            initial={{ opacity: 0, y: -6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="absolute inset-x-0 top-full z-50 mt-2 overflow-hidden rounded-2xl border border-border bg-white shadow-2xl"
          >
            {showSuggestions ? (
              results.length === 0 ? (
                <div className="px-5 py-6 text-center">
                  <p className="text-sm font-semibold text-text">
                    No products found for “{trimmed}”
                  </p>
                  <button
                    type="button"
                    onClick={() => goToResults()}
                    className="mt-2 text-sm font-semibold text-primary hover:underline"
                  >
                    View all results anyway
                  </button>
                </div>
              ) : (
                <>
                  <ul className="max-h-[380px] overflow-y-auto py-2">
                    {results.map((product, i) => (
                      <li key={product.id} role="option" aria-selected={i === activeIndex}>
                        <button
                          type="button"
                          id={`search-suggestion-${i}`}
                          onMouseEnter={() => setActiveIndex(i)}
                          onClick={() => goToProduct(product)}
                          className={cn(
                            'flex w-full items-center gap-3 px-4 py-2.5 text-left transition-colors',
                            i === activeIndex ? 'bg-light-blue' : 'hover:bg-bg-secondary'
                          )}
                        >
                          <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary p-1">
                            <ShopImage
                              product={product}
                              alt=""
                              className="max-h-full w-auto max-w-full"
                            />
                          </span>
                          <span className="min-w-0 flex-1">
                            <span className="block truncate text-sm font-semibold text-text">
                              {product.name}
                            </span>
                            <span className="block text-xs text-text-secondary">
                              {product.brand}
                            </span>
                          </span>
                          <span className="shrink-0 text-right">
                            <span className="block text-sm font-bold text-text">
                              {formatPrice(product.price)}
                            </span>
                            {product.oldPrice && (
                              <span className="block text-xs text-text-secondary line-through">
                                {formatPrice(product.oldPrice)}
                              </span>
                            )}
                          </span>
                        </button>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => goToResults()}
                    className="flex w-full items-center justify-between border-t border-border bg-bg-secondary/60 px-4 py-3 text-sm font-bold text-primary transition-colors hover:bg-light-blue"
                  >
                    View all results for “{trimmed}”
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </>
              )
            ) : (
              <div className="p-4">
                {recents.length > 0 ? (
                  <>
                    <div className="flex items-center justify-between">
                      <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-text-secondary">
                        <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                        Recent searches
                      </p>
                      <button
                        type="button"
                        onClick={clearRecents}
                        className="text-xs font-semibold text-text-secondary transition-colors hover:text-primary"
                      >
                        Clear all
                      </button>
                    </div>
                    <ul className="mt-2">
                      {recents.map((term) => (
                        <li key={term} className="flex items-center">
                          <button
                            type="button"
                            onClick={() => goToResults(term)}
                            className="flex flex-1 items-center gap-2.5 rounded-lg px-2.5 py-2 text-left text-sm font-medium text-text transition-colors hover:bg-bg-secondary"
                          >
                            <Clock className="h-3.5 w-3.5 shrink-0 text-text-secondary" aria-hidden="true" />
                            {term}
                          </button>
                          <button
                            type="button"
                            onClick={() => removeRecent(term)}
                            aria-label={`Remove recent search ${term}`}
                            className="rounded-md p-1.5 text-text-secondary transition-colors hover:text-red-500"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <>
                    <p className="text-xs font-bold uppercase tracking-wider text-text-secondary">
                      Popular searches
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {POPULAR_SEARCHES.map((term) => (
                        <button
                          key={term}
                          type="button"
                          onClick={() => goToResults(term)}
                          className="rounded-full border border-border bg-bg-secondary px-3.5 py-1.5 text-sm font-medium text-text transition-colors hover:border-primary/40 hover:text-primary"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
