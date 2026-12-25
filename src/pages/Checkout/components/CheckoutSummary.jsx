import { motion } from 'framer-motion'
import { Lock } from 'lucide-react'
import { Button } from '../../../components/ui/Button.jsx'
import ShopImage from '../../../components/ui/ShopImage.jsx'
import { formatPrice } from '../../../data/products.js'
import {
  FREE_SHIPPING_THRESHOLD,
  FLAT_SHIPPING_FEE,
  computeCartTotals,
} from '../../../utils/cartTotals.js'

export default function CheckoutSummary({ items, onPlaceOrder, placing }) {
  const { subtotal, discount, shipping, total, itemCount } =
    computeCartTotals(items)

  return (
    <motion.aside
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-border bg-white p-5 shadow-card sm:p-6"
      aria-label="Order summary"
    >
      <h2 className="text-lg font-extrabold tracking-tight text-text">
        Order Summary
      </h2>
      <p className="mt-1 text-xs text-text-secondary">
        {itemCount} item{itemCount !== 1 ? 's' : ''} — totals match your cart
      </p>

      {/* Items */}
      <ul className="mt-5 max-h-72 space-y-3 overflow-y-auto border-t border-border pt-4">
        {items.map(({ product, qty }) => (
          <li key={product.id} className="flex items-center gap-3">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary p-1.5">
              <ShopImage
                product={product}
                alt=""
                className="max-h-full w-auto max-w-full"
                fallback={
                  <span className="text-center text-[9px] font-medium leading-tight text-text-secondary">
                    {product.brand}
                  </span>
                }
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-text">
                {product.name}
              </p>
              <p className="text-xs text-text-secondary">
                {qty} × {formatPrice(product.price)}
              </p>
            </div>
            <span className="shrink-0 text-sm font-bold text-text">
              {formatPrice(product.price * qty)}
            </span>
          </li>
        ))}
      </ul>

      {/* Totals */}
      <dl className="mt-4 space-y-2.5 border-t border-border pt-4 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-text-secondary">Subtotal</dt>
          <dd className="font-semibold text-text">{formatPrice(subtotal)}</dd>
        </div>
        {discount > 0 && (
          <div className="flex items-center justify-between">
            <dt className="text-text-secondary">Discounts</dt>
            <dd className="font-semibold text-emerald-600">
              -{formatPrice(discount)}
            </dd>
          </div>
        )}
        <div className="flex items-center justify-between">
          <dt className="text-text-secondary">Shipping</dt>
          <dd className="font-semibold text-text">
            {shipping === 0 ? (
              <span className="text-emerald-600">Free</span>
            ) : (
              formatPrice(shipping)
            )}
          </dd>
        </div>
        <div className="flex items-center justify-between border-t border-border pt-3">
          <dt className="text-base font-bold text-text">Total</dt>
          <dd className="text-xl font-extrabold text-primary">
            {formatPrice(total)}
          </dd>
        </div>
      </dl>

      <p className="mt-3 text-[11px] leading-relaxed text-text-secondary">
        Free shipping over {formatPrice(FREE_SHIPPING_THRESHOLD)}; otherwise a
        flat {formatPrice(FLAT_SHIPPING_FEE)} fee applies.
      </p>

      <Button
        size="lg"
        className="mt-5 w-full"
        onClick={onPlaceOrder}
        disabled={placing}
      >
        <Lock className="h-4 w-4" aria-hidden="true" />
        {placing ? 'Placing Demo Order…' : 'Place Demo Order'}
      </Button>
      <p className="mt-3 text-center text-[11px] text-text-secondary">
        Demo checkout — no payment is processed and no real order is placed.
      </p>
    </motion.aside>
  )
}
