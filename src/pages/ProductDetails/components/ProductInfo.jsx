import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Heart, Minus, Plus, ShieldCheck, ShoppingBag, Truck, RotateCcw } from 'lucide-react'
import { Button } from '../../../components/ui/Button.jsx'
import { StarRating } from '../../../components/ui/ProductCard.jsx'
import { useShop, addToCart, toggleWishlist } from '../../../store/shopStore.js'
import { useToast } from '../../../components/ui/Toast.jsx'
import { formatPrice } from '../../../data/products.js'
import { CATEGORIES } from '../../../data/categories.js'

export default function ProductInfo({ product }) {
  const { cart, wishlist } = useShop()
  const notify = useToast()
  const [qty, setQty] = useState(1)
  const stock = product.stock ?? 0
  const inCart = (cart[product.id] ?? 0) > 0
  const wished = wishlist.includes(product.id)

  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  const changeQty = (delta) =>
    setQty((q) => Math.min(stock, Math.max(1, q + delta)))

  const handleAddToCart = () => {
    addToCart(product.id, qty)
    notify(`${qty} × ${product.name} added to your bag.`, 'success')
  }

  const handleWishlist = () => {
    toggleWishlist(product.id)
    notify(
      wished
        ? `${product.name} removed from your wishlist.`
        : `${product.name} saved to your wishlist.`,
      'success'
    )
  }

  const cat = CATEGORIES.find((c) => c.id === product.category)

  return (
    <div>
      {/* Brand + name */}
      <p className="text-sm font-semibold uppercase tracking-widest text-primary">
        {product.brand}
      </p>
      <h1 className="mt-2 text-2xl font-extrabold tracking-tight text-text sm:text-3xl lg:text-4xl">
        {product.name}
      </h1>

      {/* Rating */}
      <div className="mt-3">
        <StarRating rating={product.rating} reviews={product.reviews} />
      </div>

      {/* Price */}
      <div className="mt-5 flex flex-wrap items-end gap-3">
        <span className="text-3xl font-extrabold tracking-tight text-text">
          {formatPrice(product.price)}
        </span>
        {product.oldPrice && (
          <>
            <span className="text-lg font-medium text-text-secondary line-through">
              {formatPrice(product.oldPrice)}
            </span>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 text-xs font-bold text-primary">
              -{discount}%
            </span>
          </>
        )}
      </div>

      {/* Badges + stock */}
      <div className="mt-4 flex flex-wrap items-center gap-2">
        {product.isNew && (
          <span className="rounded-full bg-primary px-3 py-1 text-xs font-bold text-white">
            New Arrival
          </span>
        )}
        {product.isBestSeller && (
          <span className="rounded-full bg-navy px-3 py-1 text-xs font-bold text-white">
            Best Seller
          </span>
        )}
        {stock > 0 ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
            <Check className="h-3.5 w-3.5" aria-hidden="true" /> In Stock ({stock})
          </span>
        ) : (
          <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
            Out of Stock
          </span>
        )}
      </div>

      <p className="mt-5 text-sm leading-relaxed text-text-secondary sm:text-base">
        {product.description}
      </p>

      {/* Qty + actions */}
      <div className="mt-7 flex flex-wrap items-center gap-3">
        <div
          className="inline-flex items-center"
          role="group"
          aria-label="Quantity"
        >
          <button
            type="button"
            onClick={() => changeQty(-1)}
            disabled={qty <= 1 || stock === 0}
            aria-label="Decrease quantity"
            className="flex h-12 w-11 items-center justify-center text-text-secondary transition-colors hover:text-primary disabled:opacity-40"
          >
            <Minus className="h-4 w-4" aria-hidden="true" />
          </button>
          <span className="w-10 text-center text-sm font-bold text-text" aria-live="polite">
            {qty}
          </span>
          <button
            type="button"
            onClick={() => changeQty(1)}
            disabled={qty >= stock || stock === 0}
            aria-label="Increase quantity"
            className="flex h-12 w-11 items-center justify-center text-text-secondary transition-colors hover:text-primary disabled:opacity-40"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <Button
          size="lg"
          className="order-first w-full sm:order-none sm:w-auto sm:flex-1"
          disabled={stock === 0}
          onClick={handleAddToCart}
        >
          <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          {inCart ? 'Add More to Cart' : 'Add to Cart'}
        </Button>

        <button
          type="button"
          onClick={handleWishlist}
          aria-pressed={wished}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
          className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border transition-all ${
            wished
              ? 'border-rose-200 bg-rose-50 text-rose-500'
              : 'border-border bg-white text-text-secondary hover:border-rose-200 hover:text-rose-500'
          }`}
        >
          <Heart className={`h-5 w-5 ${wished ? 'fill-rose-500' : ''}`} aria-hidden="true" />
        </button>
      </div>

      {stock === 0 && (
        <p className="mt-3 text-sm font-medium text-rose-500">
          This item is currently out of stock.
        </p>
      )}

      {/* Perks */}
      <ul className="mt-8 grid grid-cols-1 gap-3 border-t border-border pt-6 sm:grid-cols-3">
        {[
          { icon: Truck, label: 'Free delivery over 5,000 EGP' },
          { icon: ShieldCheck, label: '2-year warranty' },
          { icon: RotateCcw, label: '14-day returns' },
        ].map(({ icon: Icon, label }) => (
          <li key={label} className="flex items-center gap-2.5 text-sm text-text-secondary">
            <Icon className="h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>

      {/* Category link */}
      {cat && (
        <p className="mt-6 text-sm text-text-secondary">
          Browse more in{' '}
          <Link
            to={`/shop?category=${cat.id}`}
            className="font-semibold text-primary hover:underline"
          >
            {cat.name}
          </Link>
        </p>
      )}
    </div>
  )
}
