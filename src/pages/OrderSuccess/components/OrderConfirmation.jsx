import { motion } from 'framer-motion'
import { CheckCircle2, Home, Store, Truck } from 'lucide-react'
import { Button } from '../../../components/ui/Button.jsx'
import ShopImage from '../../../components/ui/ShopImage.jsx'
import { formatPrice } from '../../../data/products.js'
import { computeCartTotals } from '../../../utils/cartTotals.js'

const PAYMENT_LABELS = {
  cod: 'Cash on Delivery',
  'demo-card': 'Demo Card Payment',
}

export default function OrderConfirmation({ order }) {
  const items = order.items.map((item) => ({
    product: { ...item, stock: item.qty },
    qty: item.qty,
  }))
  const totals = computeCartTotals(items)
  const ship = order.shipping

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto max-w-3xl"
    >
      {/* Success hero */}
      <div className="flex flex-col items-center rounded-3xl border border-border bg-white px-6 py-12 text-center sm:py-14">
        <motion.div
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15, type: 'spring', stiffness: 260, damping: 18 }}
          className="flex h-20 w-20 items-center justify-center rounded-full bg-light-blue"
        >
          <CheckCircle2 className="h-10 w-10 text-primary" aria-hidden="true" />
        </motion.div>
        <h1 className="mt-6 text-2xl font-extrabold tracking-tight text-text sm:text-3xl">
          Your Demo Order Is Confirmed!
        </h1>
        <p className="mt-2 max-w-md text-sm leading-relaxed text-text-secondary">
          This is a portfolio demonstration — no real purchase was made and no
          payment was processed.
        </p>
        <div className="mt-5 rounded-xl border border-dashed border-primary/40 bg-light-blue/60 px-5 py-3">
          <p className="text-xs font-semibold uppercase tracking-widest text-primary">
            Order reference
          </p>
          <p className="mt-0.5 font-mono text-lg font-extrabold tracking-wide text-text">
            {order.ref}
          </p>
        </div>
      </div>

      {/* Order details */}
      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
        {/* Items + totals */}
        <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
          <h2 className="text-base font-extrabold text-text">Order Summary</h2>
          <ul className="mt-4 space-y-3">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-border bg-bg-secondary p-1.5">
                  <ShopImage
                    product={item}
                    alt=""
                    className="max-h-full w-auto max-w-full"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-text">
                    {item.name}
                  </p>
                  <p className="text-xs text-text-secondary">
                    {item.qty} × {formatPrice(item.price)}
                  </p>
                </div>
                <span className="shrink-0 text-sm font-bold text-text">
                  {formatPrice(item.price * item.qty)}
                </span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-text-secondary">Subtotal</dt>
              <dd className="font-semibold text-text">
                {formatPrice(totals.subtotal)}
              </dd>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between">
                <dt className="text-text-secondary">Discounts</dt>
                <dd className="font-semibold text-emerald-600">
                  -{formatPrice(totals.discount)}
                </dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-text-secondary">Shipping</dt>
              <dd className="font-semibold text-text">
                {totals.shipping === 0 ? 'Free' : formatPrice(totals.shipping)}
              </dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2">
              <dt className="font-bold text-text">Total</dt>
              <dd className="font-extrabold text-text">
                {formatPrice(totals.total)}
              </dd>
            </div>
          </dl>
        </section>

        {/* Delivery + payment */}
        <div className="flex flex-col gap-6">
          <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <h2 className="text-base font-extrabold text-text">Delivery</h2>
            <address className="mt-3 space-y-1 text-sm not-italic leading-relaxed text-text-secondary">
              <p className="font-semibold text-text">{ship.name}</p>
              {ship.phone && <p>{ship.phone}</p>}
              <p>
                {ship.street}
                {ship.building ? `, Bldg ${ship.building}` : ''}
                {ship.apartment ? `, ${ship.apartment}` : ''}
              </p>
              <p>
                {ship.area}, {ship.city}
                {ship.country ? `, ${ship.country}` : ''}
              </p>
            </address>
            <p className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-light-blue px-3 py-1.5 text-xs font-semibold text-primary">
              <Truck className="h-3.5 w-3.5" aria-hidden="true" />
              Estimated delivery: 3–5 business days
              <span className="font-normal text-text-secondary">
                (illustrative — not a real promise)
              </span>
            </p>
          </section>

          <section className="rounded-2xl border border-border bg-white p-5 sm:p-6">
            <h2 className="text-base font-extrabold text-text">Payment</h2>
            <p className="mt-2 text-sm font-semibold text-text">
              {PAYMENT_LABELS[order.payment] ?? order.payment}
            </p>
            <p className="mt-1 text-xs text-text-secondary">
              Demo payment method — no card or banking details were collected.
            </p>
          </section>
        </div>
      </div>

      {/* Actions */}
      <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
        <Button to="/shop" size="lg" className="flex-1">
          <Store className="h-4 w-4" aria-hidden="true" />
          Continue Shopping
        </Button>
        <Button to="/" variant="outline" size="lg" className="flex-1">
          <Home className="h-4 w-4" aria-hidden="true" />
          Back to Home
        </Button>
      </div>
    </motion.div>
  )
}
