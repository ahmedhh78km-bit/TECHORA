import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { removeFromCart } from '../../store/shopStore.js'
import { ORDER_STORAGE_KEY } from '../Checkout/orderUtils.js'
import OrderConfirmation from './components/OrderConfirmation.jsx'
import { setPageMeta } from '../../utils/seo.js'

export default function OrderSuccess() {
  const [order] = useState(() => {
    try {
      const raw = sessionStorage.getItem(ORDER_STORAGE_KEY)
      return raw ? JSON.parse(raw) : null
    } catch {
      return null
    }
  })

  // Clear purchased cart items once the confirmation is shown. The flag in
  // sessionStorage makes this idempotent across refreshes and prevents it from
  // touching items added to the cart after the order was placed.
  useEffect(() => {
    if (!order || order.cartCleared) return
    order.items.forEach((item) => removeFromCart(item.id))
    try {
      sessionStorage.setItem(
        ORDER_STORAGE_KEY,
        JSON.stringify({ ...order, cartCleared: true })
      )
    } catch {
      // storage unavailable — cart still cleared in-memory
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    window.scrollTo(0, 0)
    setPageMeta(
      order ? `Order ${order.ref}` : 'Order',
      'Your TECHORA demo order confirmation.'
    )
  }, [order])

  return (
    <div className="bg-bg">
      <div className="container-x py-6 sm:py-8">
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-text-secondary">
            <li>
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-border" aria-hidden="true" />
              <Link to="/cart" className="transition-colors hover:text-primary">
                Cart
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-border" aria-hidden="true" />
              <span className="font-medium text-text">Order Confirmed</span>
            </li>
          </ol>
        </nav>

        <div className="mt-8">
          {order ? (
            <OrderConfirmation order={order} />
          ) : (
            <div className="mx-auto max-w-lg rounded-3xl border border-border bg-white px-6 py-16 text-center">
              <h1 className="text-2xl font-extrabold tracking-tight text-text">
                No demo order found
              </h1>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                This confirmation page only appears right after placing a demo
                order in this browser session.
              </p>
              <Button to="/shop" size="lg" className="mt-8">
                Explore the Collection
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
