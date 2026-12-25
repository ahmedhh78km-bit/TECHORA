import { useState } from 'react'
import { motion } from 'framer-motion'
import { Eye, Heart, ShoppingBag, Star } from 'lucide-react'
import { useShop, addToCart, toggleWishlist } from '../../store/shopStore.js'
import { useToast } from './Toast.jsx'
import { formatPrice } from '../../data/products.js'
import { cn } from '../../utils/cn.js'

export function StarRating({ rating, reviews, dark = false }) {
  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={cn(
              'h-3.5 w-3.5',
              star <= Math.round(rating)
                ? 'fill-amber-400 text-amber-400'
                : dark
                  ? 'fill-slate-700 text-slate-700'
                  : 'fill-slate-200 text-slate-200'
            )}
            aria-hidden="true"
          />
        ))}
      </div>
      <span className={cn('text-xs', dark ? 'text-slate-400' : 'text-text-secondary')}>
        {rating} ({reviews.toLocaleString('en-US')})
      </span>
    </div>
  )
}

const BADGE_STYLES = {
  NEW: 'bg-primary text-white',
  SALE: 'bg-rose-500 text-white',
}

export default function ProductCard({ product, onQuickView, image }) {
  const { wishlist } = useShop()
  const notify = useToast()
  const [imgError, setImgError] = useState(false)
  const [failedSrc, setFailedSrc] = useState(null)
  const saved = wishlist.includes(product.id)
  const displayImage = image && failedSrc !== image ? image : product.image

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
    addToCart(product.id)
    notify(`${product.name} added to your bag.`, 'success')
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-card"
    >
      {/* Image */}
      <div className="relative flex h-56 items-center justify-center bg-bg-secondary p-6 sm:h-60">
        {product.badge && (
          <span
            className={cn(
              'absolute left-3 top-3 z-10 rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-wider',
              BADGE_STYLES[product.badge]
            )}
          >
            {product.badge}
          </span>
        )}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
          className={cn(
            'absolute right-3 top-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border transition-all',
            saved
              ? 'border-rose-200 bg-rose-50 text-rose-500'
              : 'border-border bg-white/80 text-text-secondary backdrop-blur-sm hover:border-rose-200 hover:text-rose-500'
          )}
        >
          <Heart className={cn('h-4 w-4', saved && 'fill-rose-500')} aria-hidden="true" />
        </button>
        <button
          type="button"
          onClick={onQuickView}
          aria-label={`Quick view ${product.name}`}
          className="absolute bottom-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-border bg-white/80 text-text-secondary opacity-0 backdrop-blur-sm transition-all hover:text-primary group-hover:opacity-100 max-lg:opacity-100"
        >
          <Eye className="h-4 w-4" aria-hidden="true" />
        </button>
        {imgError ? (
          <div className="flex h-full w-full items-center justify-center text-sm font-medium text-text-secondary">
            {product.brand} {product.name}
          </div>
        ) : (
          <img
            src={displayImage}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() =>
              displayImage !== product.image
                ? setFailedSrc(displayImage)
                : setImgError(true)
            }
            className="max-h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.04]"
          />
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col gap-1.5 p-5">
        <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-text-secondary">
          {product.brand}
        </p>
        <h3 className="text-[15px] font-bold leading-snug text-text">{product.name}</h3>
        <StarRating rating={product.rating} reviews={product.reviews} />
        <div className="mt-auto flex items-end justify-between gap-3 pt-3">
          <div className="flex flex-col">
            <span className="text-lg font-extrabold text-text">{formatPrice(product.price)}</span>
            {product.oldPrice && (
              <span className="text-xs font-medium text-text-secondary line-through">
                {formatPrice(product.oldPrice)}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={handleAddToCart}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex h-10 items-center gap-1.5 rounded-xl bg-primary px-3.5 text-sm font-semibold text-white shadow-lift transition-all hover:bg-primary-hover active:scale-95"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            <span className="hidden sm:inline">Add</span>
          </button>
        </div>
      </div>
    </motion.article>
  )
}
