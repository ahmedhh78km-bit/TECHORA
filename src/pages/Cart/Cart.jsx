import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useShop } from '../../store/shopStore.js'
import { getProduct } from '../../data/products.js'
import { computeCartTotals } from '../../utils/cartTotals.js'
import CartItem from './components/CartItem.jsx'
import CartSummary from './components/CartSummary.jsx'
import EmptyCart from './components/EmptyCart.jsx'
import { setPageMeta } from '../../utils/seo.js'

export default function Cart() {
  const { cart } = useShop()
  const items = Object.entries(cart)
    .map(([id, qty]) => ({ product: getProduct(id), qty }))
    .filter((entry) => entry.product)
  const { itemCount, subtotal, discount } = computeCartTotals(items)

  useEffect(() => {
    window.scrollTo(0, 0)
    setPageMeta(
      'Shopping Cart',
      'Review the items in your TECHORA cart and check out — demo store, no payment processed.'
    )
  }, [])

  return (
    <div className="bg-bg">
      <div className="container-x py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-text-secondary">
            <li>
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-border" aria-hidden="true" />
              <span className="font-medium text-text">Shopping Cart</span>
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight text-text sm:text-3xl">
            Your Shopping Cart
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary sm:text-base">
            {itemCount > 0
              ? `Review ${itemCount} item${itemCount !== 1 ? 's' : ''} and check out when you're ready.`
              : 'Review your items and check out when you are ready.'}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="mt-8">
            <EmptyCart />
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_360px] lg:gap-10">
            {/* Items */}
            <AnimatePresence initial={false}>
              <motion.ul
                layout
                className="flex flex-col gap-3 sm:gap-4"
                aria-label="Cart items"
              >
                {items.map(({ product, qty }) => (
                  <CartItem key={product.id} product={product} qty={qty} />
                ))}
              </motion.ul>
            </AnimatePresence>

            {/* Summary */}
            <div className="lg:sticky lg:top-24 lg:self-start">
              <CartSummary
                subtotal={subtotal}
                discount={discount}
                itemCount={itemCount}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
