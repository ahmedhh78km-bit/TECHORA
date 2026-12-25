import { motion } from 'framer-motion'
import { Check, Truck } from 'lucide-react'
import { Button } from '../../../components/ui/Button.jsx'
import { formatPrice } from '../../../data/products.js'
import {
  FREE_SHIPPING_THRESHOLD,
  FLAT_SHIPPING_FEE,
} from '../../../utils/cartTotals.js'

export default function CartSummary({ subtotal, discount, itemCount }) {
  const shipping = subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : FLAT_SHIPPING_FEE
  const total = subtotal - discount + shipping
  const remaining = FREE_SHIPPING_THRESHOLD - subtotal

  return (
    <motion.aside
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="rounded-2xl border border-border bg-white p-6 shadow-card"
      aria-label="Order summary"
    >
      <h2 className="text-lg font-extrabold tracking-tight text-text">
        Order Summary
      </h2>
      <p className="mt-1 text-xs text-text-secondary">
        {itemCount} item{itemCount !== 1 ? 's' : ''} in your cart
      </p>

      {/* Free shipping progress */}
      <div className="mt-5">
        {shipping === 0 ? (
          <p className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
            You unlocked free shipping!
          </p>
        ) : (
          <>
            <p className="flex items-center gap-1.5 text-xs font-medium text-text-secondary">
              <Truck className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Add {formatPrice(remaining)} more for free shipping
            </p>
            <div
              className="mt-2 h-1.5 overflow-hidden rounded-full bg-bg-secondary"
              role="progressbar"
              aria-valuenow={Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100))}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Progress toward free shipping"
            >
              <div
                className="h-full rounded-full bg-primary transition-all duration-500"
                style={{
                  width: `${Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100)}%`,
                }}
              />
            </div>
          </>
        )}
      </div>

      {/* Totals */}
      <dl className="mt-6 space-y-3 border-t border-border pt-5 text-sm">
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
          <dd className="text-xl font-extrabold text-text">
            {formatPrice(total)}
          </dd>
        </div>
      </dl>

      <p className="mt-3 text-[11px] leading-relaxed text-text-secondary">
        Free standard shipping on orders over {formatPrice(FREE_SHIPPING_THRESHOLD)}.
        Otherwise a flat {formatPrice(FLAT_SHIPPING_FEE)} fee applies.
      </p>

      <div className="mt-6 flex flex-col gap-2.5">
        <Button to="/checkout" size="lg">
          Checkout
        </Button>
        <Button to="/shop" variant="outline" size="lg">
          Continue Shopping
        </Button>
      </div>

      <p className="mt-4 text-center text-[11px] text-text-secondary">
        Demo store — no payment is processed.
      </p>
    </motion.aside>
  )
}
