import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Eye, Heart, ShoppingBag } from 'lucide-react'
import { StarRating } from '../../../components/ui/ProductCard.jsx'
import ShopImage from '../../../components/ui/ShopImage.jsx'
import { useShop, addToCart, toggleWishlist } from '../../../store/shopStore.js'
import { useToast } from '../../../components/ui/Toast.jsx'
import { formatPrice } from '../../../data/products.js'
import { cn } from '../../../utils/cn.js'

function Badge({ children, className }) {
  return (
    <span
      className={cn(
        'rounded-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider',
        className
      )}
    >
      {children}
    </span>
  )
}

export default function ShopProductCard({ product, view = 'grid', onQuickView }) {
  const { wishlist } = useShop()
  const notify = useToast()
  const saved = wishlist.includes(product.id)
  const inStock = product.stock > 0
  const discount = product.oldPrice
    ? Math.round((1 - product.price / product.oldPrice) * 100)
    : 0

  const handleWishlist = () => {
    toggleWishlist(product.id)
    notify(
      saved
        ? `${product.name} removed from your wishlist.`
        : `${product.name} saved to your wishlist.`,
      'success'
    )
  }

  const handleAddToCart = () => {
    if (!inStock) {
      notify(`${product.name} is currently out of stock.`)
      return
    }
    addToCart(product.id)
    notify(`${product.name} added to your bag.`, 'success')
  }

  const badges = (
    <>
      {discount > 0 && (
        <Badge className="bg-rose-500 text-white">-{discount}%</Badge>
      )}
      {product.isNew && <Badge className="bg-primary text-white">New</Badge>}
      {product.isBestSeller && (
        <Badge className="bg-navy text-white">Best Seller</Badge>
      )}
      {!inStock && <Badge className="bg-slate-500 text-white">Sold Out</Badge>}
    </>
  )

  const wishlistBtn = (
    <button
      type="button"
      onClick={handleWishlist}
      aria-label={
        saved
          ? `Remove ${product.name} from wishlist`
          : `Add ${product.name} to wishlist`
      }
      aria-pressed={saved}
      className={cn(
        'inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all',
        saved
          ? 'border-rose-200 bg-rose-50 text-rose-500'
          : 'border-border bg-white text-text-secondary hover:border-rose-200 hover:text-rose-500'
      )}
    >
      <Heart className={cn('h-4 w-4', saved && 'fill-rose-500')} aria-hidden="true" />
    </button>
  )

  const addBtn = (
    <button
      type="button"
      onClick={handleAddToCart}
      disabled={!inStock}
      aria-label={`Add ${product.name} to cart`}
      className="inline-flex h-10 flex-1 items-center justify-center gap-1.5 rounded-xl bg-primary px-3 text-sm font-semibold text-white shadow-lift transition-all hover:bg-primary-hover active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:flex-none sm:px-4"
    >
      <ShoppingBag className="h-4 w-4" aria-hidden="true" />
      {inStock ? 'Add' : 'Sold Out'}
    </button>
  )

  const info = (
    <>
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-secondary">
            {product.brand}
          </p>
          <Link
            to={`/product/${product.id}`}
            className="mt-0.5 block text-[15px] font-bold leading-snug text-text transition-colors hover:text-primary"
          >
            {product.name}
          </Link>
        </div>
        {view === 'grid' && wishlistBtn}
      </div>
      <StarRating rating={product.rating} reviews={product.reviews} />
      <div className="mt-auto flex items-end justify-between gap-3 pt-2">
        <div className="flex flex-col">
          <span className="text-lg font-extrabold text-text">
            {formatPrice(product.price)}
          </span>
          {product.oldPrice && (
            <span className="text-xs font-medium text-text-secondary line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </div>
        {view === 'grid' ? (
          addBtn
        ) : (
          <div className="flex items-center gap-2">
            {wishlistBtn}
            {addBtn}
          </div>
        )}
      </div>
      <p className="text-[11px] font-semibold">
        {inStock ? (
          <span className="text-emerald-600">In Stock</span>
        ) : (
          <span className="text-rose-500">Out of Stock</span>
        )}
      </p>
    </>
  )

  if (view === 'list') {
    return (
      <motion.article
        layout
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="flex flex-col gap-4 rounded-2xl border border-primary bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-card sm:flex-row sm:items-center sm:p-5"
      >
        <div className="relative flex h-40 w-full shrink-0 items-center justify-center rounded-xl bg-bg-secondary p-4 sm:h-36 sm:w-48">
          <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">{badges}</div>
          <ShopImage
            product={product}
            alt={product.name}
            className="max-h-full w-auto max-w-full"
            fallback={
              <span className="text-sm font-medium text-text-secondary">
                {product.brand} {product.name}
              </span>
            }
          />
          <button
            type="button"
            onClick={onQuickView}
            aria-label={`Quick view ${product.name}`}
            className="absolute bottom-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white/90 text-text-secondary transition-colors hover:text-primary"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
        <div className="flex min-w-0 flex-1 flex-col gap-1.5">{info}</div>
      </motion.article>
    )
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-primary bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-card"
    >
      <div className="relative flex h-56 items-center justify-center bg-bg-secondary p-5 sm:h-60">
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">{badges}</div>
        <button
          type="button"
          onClick={onQuickView}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3 right-3 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white/80 text-text-secondary opacity-0 backdrop-blur-sm transition-all hover:text-primary group-hover:opacity-100 max-lg:opacity-100"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
        </button>
        <ShopImage
          product={product}
          alt={product.name}
          className="max-h-full w-auto max-w-full transition-transform duration-500 group-hover:scale-[1.05]"
          fallback={
            <span className="px-4 text-center text-sm font-medium text-text-secondary">
              {product.brand} {product.name}
            </span>
          }
        />
      </div>
      <div className="flex flex-1 flex-col gap-1.5 p-4">{info}</div>
    </motion.article>
  )
}
