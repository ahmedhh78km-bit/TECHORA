import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Minus, Plus, ShoppingBag, X } from 'lucide-react'
import { StarRating } from '../../../components/ui/ProductCard.jsx'
import ShopImage from '../../../components/ui/ShopImage.jsx'
import { addToCart } from '../../../store/shopStore.js'
import { useToast } from '../../../components/ui/Toast.jsx'
import { formatPrice } from '../../../data/products.js'

export default function ShopQuickView({ product, onClose }) {
  const notify = useToast()
  const [qty, setQty] = useState(1)
  const [lastProductId, setLastProductId] = useState(null)

  // Reset quantity whenever a different product is opened
  if (product && product.id !== lastProductId) {
    setLastProductId(product.id)
    setQty(1)
  }

  useEffect(() => {
    if (!product) return
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [product, onClose])

  const inStock = product ? product.stock > 0 : false

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center sm:items-center sm:p-6">
          <motion.button
            type="button"
            aria-label="Close quick view"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-navy/60 backdrop-blur-sm"
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Quick view: ${product.name}`}
            initial={{ opacity: 0, y: 40, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.97 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex max-h-[92vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl sm:rounded-3xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/90 text-text-secondary backdrop-blur transition-colors hover:text-text"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid overflow-y-auto sm:grid-cols-2">
              <div className="relative flex items-center justify-center bg-bg-secondary p-8">
                {(product.isNew || product.isBestSeller || product.oldPrice) && (
                  <div className="absolute left-4 top-4 flex flex-col gap-1.5">
                    {product.oldPrice && (
                      <span className="w-fit rounded-md bg-rose-500 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        Sale
                      </span>
                    )}
                    {product.isNew && (
                      <span className="w-fit rounded-md bg-primary px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        New
                      </span>
                    )}
                    {product.isBestSeller && (
                      <span className="w-fit rounded-md bg-navy px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                        Best Seller
                      </span>
                    )}
                  </div>
                )}
                <ShopImage
                  product={product}
                  alt={product.name}
                  className="max-h-64 w-auto max-w-full sm:max-h-80"
                />
              </div>

              <div className="flex flex-col gap-4 p-6 sm:p-8">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                    {product.brand}
                  </p>
                  <h3 className="mt-1 text-2xl font-extrabold tracking-tight text-text">
                    {product.name}
                  </h3>
                </div>
                <StarRating rating={product.rating} reviews={product.reviews} />
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-extrabold text-text">
                    {formatPrice(product.price)}
                  </span>
                  {product.oldPrice && (
                    <span className="text-sm font-medium text-text-secondary line-through">
                      {formatPrice(product.oldPrice)}
                    </span>
                  )}
                </div>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {product.description}
                </p>
                <p className="text-xs font-semibold">
                  {inStock ? (
                    <span className="text-emerald-600">
                      In Stock — {product.stock} available
                    </span>
                  ) : (
                    <span className="text-rose-500">Currently out of stock</span>
                  )}
                </p>

                {/* Quantity */}
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-text">Qty</span>
                  <div className="flex items-center rounded-xl border border-border">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      disabled={qty <= 1}
                      aria-label="Decrease quantity"
                      className="flex h-10 w-10 items-center justify-center text-text-secondary transition-colors hover:text-primary disabled:opacity-40"
                    >
                      <Minus className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="w-10 text-center text-sm font-bold text-text" aria-live="polite">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(product.stock || 99, q + 1))}
                      disabled={!inStock || qty >= product.stock}
                      aria-label="Increase quantity"
                      className="flex h-10 w-10 items-center justify-center text-text-secondary transition-colors hover:text-primary disabled:opacity-40"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <div className="mt-auto flex flex-col gap-2.5 pt-2">
                  <button
                    type="button"
                    disabled={!inStock}
                    onClick={() => {
                      addToCart(product.id, qty)
                      notify(
                        `${qty} × ${product.name} added to your bag.`,
                        'success'
                      )
                      onClose()
                    }}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white shadow-lift transition-all hover:bg-primary-hover active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    Add to Cart — {formatPrice(product.price * qty)}
                  </button>
                  <Link
                    to={`/product/${product.id}`}
                    className="inline-flex h-11 items-center justify-center rounded-xl border border-border px-6 text-sm font-semibold text-text transition-colors hover:border-primary/40 hover:text-primary"
                  >
                    View Full Details
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
