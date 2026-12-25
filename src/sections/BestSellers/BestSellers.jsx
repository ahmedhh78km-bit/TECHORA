import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Eye, Heart, ShoppingBag } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import QuickViewModal from '../../components/ui/QuickViewModal.jsx'
import { LogoMark } from '../../components/ui/Logo.jsx'
import { useShop, addToCart, toggleWishlist } from '../../store/shopStore.js'
import { useToast } from '../../components/ui/Toast.jsx'
import { getProductsByIds, BEST_SELLER_IDS, formatPrice } from '../../data/products.js'
import { HOME_PRODUCT_IMAGES } from '../../data/homepageImages.js'
import { cn } from '../../utils/cn.js'

function useProductActions(product) {
  const { wishlist } = useShop()
  const notify = useToast()
  const saved = wishlist.includes(product.id)

  return {
    saved,
    toggleWishlist: () => {
      toggleWishlist(product.id)
      notify(
        saved
          ? `${product.name} removed from your wishlist.`
          : `${product.name} saved to your wishlist.`,
        'success'
      )
    },
    addToCart: () => {
      addToCart(product.id)
      notify(`${product.name} added to your bag.`, 'success')
    },
  }
}

function OrbitPod({ product, image, onQuickView, className, style }) {
  const { saved, toggleWishlist, addToCart } = useProductActions(product)
  const [failedSrc, setFailedSrc] = useState(null)
  const displayImage = image && failedSrc !== image ? image : product.image

  return (
    <div className={cn('flex flex-col items-center', className)} style={style}>
      {/* Pod */}
      <div className="group relative">
        <Link
          to={`/product/${product.id}`}
          aria-label={`View ${product.name} details`}
          className="relative flex h-28 w-28 items-center justify-center rounded-full border border-primary/25 bg-white shadow-[0_16px_40px_-16px_rgba(2,6,23,0.35)] transition-all duration-300 hover:scale-105 hover:border-primary/60 hover:shadow-[0_24px_50px_-16px_rgba(37,99,235,0.4)] sm:h-32 sm:w-32 lg:h-36 lg:w-36"
        >
          {/* orbit ring accent */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-[-5px] rounded-full border border-dashed border-primary/20 transition-colors duration-300 group-hover:border-primary/50"
          />
          <img
            src={displayImage}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() =>
              setFailedSrc(displayImage !== product.image ? displayImage : product.image)
            }
            className="max-h-[70%] w-auto max-w-[78%] object-contain transition-transform duration-500 group-hover:scale-110"
          />
        </Link>
        {/* wishlist */}
        <button
          type="button"
          onClick={toggleWishlist}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          aria-pressed={saved}
          className={cn(
            'absolute -right-1.5 -top-1.5 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border shadow-sm transition-all',
            saved
              ? 'border-rose-200 bg-rose-50 text-rose-500'
              : 'border-border bg-white text-text-secondary hover:border-rose-200 hover:text-rose-500'
          )}
        >
          <Heart className={cn('h-4 w-4', saved && 'fill-rose-500')} aria-hidden="true" />
        </button>
      </div>

      {/* Info */}
      <div className="mt-4 flex flex-col items-center gap-1.5 px-1 text-center">
        <Link
          to={`/product/${product.id}`}
          className="text-sm font-bold text-navy transition-colors hover:text-primary"
        >
          {product.name}
        </Link>
        <span className="text-xs font-extrabold text-primary">
          {formatPrice(product.price)}
        </span>
        <div className="mt-1.5 flex items-center gap-2">
          <button
            type="button"
            onClick={onQuickView}
            aria-label={`Quick view ${product.name}`}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-border bg-white text-text-secondary transition-all hover:border-primary/50 hover:text-primary"
          >
            <Eye className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={addToCart}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3 text-xs font-bold text-white transition-all hover:bg-primary-hover active:scale-95"
          >
            <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
            Add
          </button>
        </div>
      </div>
    </div>
  )
}

/* Orbit positions on desktop (percentages of the square stage) */
const ORBIT_POSITIONS = [
  { top: '18%', left: '50%' },   // top
  { top: '50%', left: '85%' },   // right
  { top: '82%', left: '50%' },   // bottom
  { top: '50%', left: '15%' },   // left
]

export default function BestSellers() {
  const products = getProductsByIds(BEST_SELLER_IDS)
  const [quickView, setQuickView] = useState(null)
  const reduceMotion = useReducedMotion()

  const bob = (delay) =>
    reduceMotion
      ? {}
      : {
          animate: { y: [0, -7, 0] },
          transition: { duration: 5 + delay, repeat: Infinity, ease: 'easeInOut', delay },
        }

  return (
    <section className="bg-bg-secondary py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Most Loved"
            title="Best Sellers"
            subtitle="Technology loved by our customers."
            align="left"
          />
          <Link
            to="/shop"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-primary transition-colors hover:text-primary-hover"
          >
            View All
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        {/* ---------- Desktop / tablet orbit ---------- */}
        <div className="relative mx-auto mt-12 hidden max-w-[720px] md:block">
          <div className="relative aspect-square">
            {/* orbital paths */}
            <div className="absolute inset-[6%] rounded-full border border-primary/15" aria-hidden="true" />
            <div className="absolute inset-[18%] rounded-full border border-dashed border-primary/25" aria-hidden="true" />
            <div className="absolute inset-[30%] rounded-full border border-primary/10" aria-hidden="true" />

            {/* central TECHORA core */}
            <div className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center">
              <motion.div
                animate={reduceMotion ? {} : { rotate: 360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-5 rounded-full border border-dashed border-primary/30"
                aria-hidden="true"
              />
              <div
                aria-hidden="true"
                className="absolute h-32 w-32 rounded-full bg-primary/25 blur-2xl"
              />
              <div className="relative flex h-28 w-28 items-center justify-center rounded-full bg-navy shadow-[0_20px_50px_-16px_rgba(11,18,32,0.55)] ring-1 ring-white/20">
                <LogoMark className="scale-150" />
              </div>
              <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.28em] text-navy/50">
                TECHORA
              </p>
            </div>

            {/* products on orbit */}
            {products.map((product, i) => {
              const pos = ORBIT_POSITIONS[i % ORBIT_POSITIONS.length]
              return (
                <motion.div
                  key={product.id}
                  {...bob(i * 0.9)}
                  className="absolute -translate-x-1/2 -translate-y-1/2"
                  style={{ top: pos.top, left: pos.left }}
                >
                  <OrbitPod
                    product={product}
                    image={HOME_PRODUCT_IMAGES[product.id]}
                    onQuickView={() => setQuickView(product)}
                  />
                </motion.div>
              )
            })}
          </div>
        </div>

        {/* ---------- Mobile: compact 2×2 grid ---------- */}
        <div className="mx-auto mt-12 grid max-w-md grid-cols-2 gap-x-4 gap-y-12 md:hidden">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <OrbitPod
                product={product}
                image={HOME_PRODUCT_IMAGES[product.id]}
                onQuickView={() => setQuickView(product)}
              />
            </motion.div>
          ))}
        </div>
      </div>

      <QuickViewModal
        product={quickView}
        image={quickView ? HOME_PRODUCT_IMAGES[quickView.id] : undefined}
        onClose={() => setQuickView(null)}
      />
    </section>
  )
}
