import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ShoppingBag, X } from 'lucide-react'
import { StarRating } from './ProductCard.jsx'
import { addToCart } from '../../store/shopStore.js'
import { useToast } from './Toast.jsx'
import { formatPrice } from '../../data/products.js'

export default function QuickViewModal({ product, onClose, image }) {
  const notify = useToast()
  const [failedSrc, setFailedSrc] = useState(null)

  const displayImage =
    product && image && failedSrc !== image ? image : product?.image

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

  return (
    <AnimatePresence>
      {product && (
        <div className="fixed inset-0 z-[80] flex items-end justify-center p-0 sm:items-center sm:p-6">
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
              <div className="flex items-center justify-center bg-bg-secondary p-8">
                <img
                  src={displayImage}
                  alt={product.name}
                  onError={() =>
                    displayImage !== product.image
                      ? setFailedSrc(displayImage)
                      : undefined
                  }
                  className="max-h-64 w-auto max-w-full object-contain sm:max-h-80"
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
                <button
                  type="button"
                  onClick={() => {
                    addToCart(product.id)
                    notify(`${product.name} added to your bag.`, 'success')
                  }}
                  className="mt-auto inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white shadow-lift transition-all hover:bg-primary-hover active:scale-[0.98]"
                >
                  <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
