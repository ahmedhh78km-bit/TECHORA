import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Minus, Plus, Trash2 } from 'lucide-react'
import { setCartQty, removeFromCart } from '../../../store/shopStore.js'
import { useToast } from '../../../components/ui/Toast.jsx'
import ShopImage from '../../../components/ui/ShopImage.jsx'
import { formatPrice } from '../../../data/products.js'

export default function CartItem({ product, qty }) {
  const notify = useToast()
  const stock = product.stock ?? 0
  const lineTotal = product.price * qty
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  const changeQty = (delta) => {
    const next = qty + delta
    if (next < 1 || next > stock) return
    setCartQty(product.id, next)
  }

  const handleRemove = () => {
    removeFromCart(product.id)
    notify(`${product.name} removed from your cart.`)
  }

  return (
    <motion.li
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -24, transition: { duration: 0.25 } }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex gap-4 rounded-2xl border border-border bg-white p-4 sm:gap-5 sm:p-5"
    >
      {/* Image */}
      <Link
        to={`/product/${product.id}`}
        className="flex h-24 w-24 shrink-0 items-center justify-center rounded-xl bg-bg-secondary p-2.5 sm:h-28 sm:w-28"
        aria-label={`View ${product.name}`}
      >
        <ShopImage
          product={product}
          alt={product.name}
          className="max-h-full w-auto max-w-full"
          fallback={
            <span className="px-1 text-center text-[11px] font-medium text-text-secondary">
              {product.brand} {product.name}
            </span>
          }
        />
      </Link>

      {/* Details */}
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-secondary">
              {product.brand}
            </p>
            <Link
              to={`/product/${product.id}`}
              className="mt-0.5 block truncate text-[15px] font-bold text-text transition-colors hover:text-primary"
            >
              {product.name}
            </Link>
          </div>
          <button
            type="button"
            onClick={handleRemove}
            aria-label={`Remove ${product.name} from cart`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-text-secondary transition-colors hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
          <span className="text-sm font-bold text-text">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <>
              <span className="text-xs text-text-secondary line-through">
                {formatPrice(product.oldPrice)}
              </span>
              {discount > 0 && (
                <span className="rounded bg-rose-50 px-1.5 py-0.5 text-[10px] font-bold text-rose-500">
                  -{discount}%
                </span>
              )}
            </>
          )}
          {stock <= qty && stock > 0 && (
            <span className="text-[11px] font-semibold text-amber-600">
              Max available: {stock}
            </span>
          )}
        </div>

        <div className="mt-auto flex items-center justify-between gap-3 pt-3">
          {/* Qty stepper */}
          <div
            className="inline-flex items-center rounded-xl border border-border"
            role="group"
            aria-label={`Quantity for ${product.name}`}
          >
            <button
              type="button"
              onClick={() => changeQty(-1)}
              disabled={qty <= 1}
              aria-label="Decrease quantity"
              className="flex h-9 w-9 items-center justify-center text-text-secondary transition-colors hover:text-primary disabled:opacity-40"
            >
              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span className="w-8 text-center text-sm font-bold text-text" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => changeQty(1)}
              disabled={qty >= stock}
              aria-label="Increase quantity"
              className="flex h-9 w-9 items-center justify-center text-text-secondary transition-colors hover:text-primary disabled:opacity-40"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <span className="text-base font-extrabold text-text">
            {formatPrice(lineTotal)}
          </span>
        </div>
      </div>
    </motion.li>
  )
}
