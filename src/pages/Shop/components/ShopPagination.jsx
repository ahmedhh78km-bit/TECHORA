import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '../../../utils/cn.js'

export default function ShopPagination({ page, totalPages, onPage }) {
  if (totalPages <= 1) return null

  const pages = []
  const windowSize = 5
  let start = Math.max(1, page - Math.floor(windowSize / 2))
  const end = Math.min(totalPages, start + windowSize - 1)
  start = Math.max(1, end - windowSize + 1)
  for (let i = start; i <= end; i++) pages.push(i)

  const btn =
    'inline-flex h-10 min-w-10 items-center justify-center rounded-xl border text-sm font-semibold transition-colors'

  return (
    <nav aria-label="Product pagination" className="mt-10 flex items-center justify-center gap-1.5">
      <button
        type="button"
        onClick={() => onPage(page - 1)}
        disabled={page === 1}
        aria-label="Previous page"
        className={cn(btn, 'border-border bg-white text-text-secondary hover:text-primary disabled:opacity-40')}
      >
        <ChevronLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      {start > 1 && (
        <>
          <button
            type="button"
            onClick={() => onPage(1)}
            className={cn(btn, 'border-border bg-white text-text-secondary hover:text-primary')}
          >
            1
          </button>
          {start > 2 && <span className="px-1 text-text-secondary">…</span>}
        </>
      )}
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPage(p)}
          aria-label={`Page ${p}`}
          aria-current={p === page ? 'page' : undefined}
          className={cn(
            btn,
            p === page
              ? 'border-primary bg-primary text-white'
              : 'border-border bg-white text-text-secondary hover:border-primary/40 hover:text-primary'
          )}
        >
          {p}
        </button>
      ))}
      {end < totalPages && (
        <>
          {end < totalPages - 1 && <span className="px-1 text-text-secondary">…</span>}
          <button
            type="button"
            onClick={() => onPage(totalPages)}
            className={cn(btn, 'border-border bg-white text-text-secondary hover:text-primary')}
          >
            {totalPages}
          </button>
        </>
      )}
      <button
        type="button"
        onClick={() => onPage(page + 1)}
        disabled={page === totalPages}
        aria-label="Next page"
        className={cn(btn, 'border-border bg-white text-text-secondary hover:text-primary disabled:opacity-40')}
      >
        <ChevronRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </nav>
  )
}
