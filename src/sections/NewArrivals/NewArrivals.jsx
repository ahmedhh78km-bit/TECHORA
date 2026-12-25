import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Eye, Heart, Plus, ShoppingBag } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import QuickViewModal from '../../components/ui/QuickViewModal.jsx'
import { useShop, addToCart, toggleWishlist } from '../../store/shopStore.js'
import { useToast } from '../../components/ui/Toast.jsx'
import { getProductsByIds, NEW_ARRIVAL_IDS, formatPrice } from '../../data/products.js'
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

function IconActions({ product, onQuickView, saved, onWishlist, dark = false, className }) {
  const base = dark
    ? 'border-white/15 bg-white/10 text-slate-200 hover:border-white/40 hover:text-white'
    : 'border-border bg-white text-text-secondary hover:border-primary/40 hover:text-primary'
  return (
    <div className={cn('flex items-center gap-2', className)}>
      <button
        type="button"
        onClick={onQuickView}
        aria-label={`Quick view ${product.name}`}
        className={cn(
          'inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all',
          base
        )}
      >
        <Eye className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={onWishlist}
        aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
        aria-pressed={saved}
        className={cn(
          'inline-flex h-9 w-9 items-center justify-center rounded-full border backdrop-blur-sm transition-all',
          saved
            ? 'border-rose-200 bg-rose-50 text-rose-500'
            : base
        )}
      >
        <Heart className={cn('h-4 w-4', saved && 'fill-rose-500')} aria-hidden="true" />
      </button>
    </div>
  )
}

function NewTag({ dark = false }) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em]',
        dark ? 'bg-white/10 text-sky-300' : 'bg-primary/10 text-primary'
      )}
    >
      <Plus className="h-3 w-3" aria-hidden="true" />
      New Arrival
    </span>
  )
}

function ProductImage({ product, image, className }) {
  const [failedSrc, setFailedSrc] = useState(null)
  const displayImage = image && failedSrc !== image ? image : product.image
  return (
    <img
      src={displayImage}
      alt={product.name}
      loading="lazy"
      decoding="async"
      onError={() =>
        setFailedSrc(displayImage !== product.image ? displayImage : product.image)
      }
      className={className}
    />
  )
}

/* ---------- Feature tile: large editorial block ---------- */
function FeatureTile({ product, image, index, onQuickView }) {
  const { saved, toggleWishlist, addToCart } = useProductActions(product)
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-primary bg-light-blue">
      {/* dot-grid texture */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35] [background-image:radial-gradient(rgba(11,18,32,0.10)_1px,transparent_1px)] [background-size:22px_22px]"
        aria-hidden="true"
      />
      {/* index numeral */}
      <span className="absolute right-6 top-6 text-5xl font-extrabold text-navy/[0.07] transition-colors duration-500 group-hover:text-navy/[0.12]">
        0{index + 1}
      </span>
      <IconActions
        product={product}
        onQuickView={onQuickView}
        saved={saved}
        onWishlist={toggleWishlist}
        className="absolute left-6 top-6 z-10"
      />

      {/* image zone */}
      <div className="relative flex flex-1 items-center justify-center px-10 pt-14">
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="flex items-center justify-center"
        >
          <ProductImage
            product={product}
            image={image}
            className="max-h-[240px] w-auto max-w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.05] sm:max-h-[290px]"
          />
        </motion.div>
      </div>

      {/* navy info band */}
      <div className="relative mt-4 border-t border-white/10 bg-navy px-7 py-5 sm:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <NewTag dark />
            <h3 className="mt-2 text-lg font-extrabold tracking-tight text-white sm:text-xl">
              {product.brand} {product.name}
            </h3>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="text-lg font-extrabold text-white">{formatPrice(product.price)}</span>
              {product.oldPrice && (
                <span className="text-sm font-medium text-slate-400 line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={addToCart}
            className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-white px-4 text-sm font-bold text-navy transition-all hover:bg-sky-100 active:scale-95"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
            Add to Bag
          </button>
        </div>
      </div>
    </div>
  )
}

/* ---------- Supporting tile variants ---------- */
function SupportTileA({ product, image, index, onQuickView }) {
  const { saved, toggleWishlist, addToCart } = useProductActions(product)
  return (
    <div className="group flex h-full items-center gap-4 overflow-hidden rounded-3xl border-2 border-primary bg-white p-4 sm:gap-5 sm:p-5">
      <div className="flex w-[36%] shrink-0 items-center justify-center">
        <ProductImage
          product={product}
          image={image}
          className="max-h-28 w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-105 sm:max-h-32"
        />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <NewTag />
            <h3 className="mt-2 truncate text-[15px] font-bold text-navy">{product.name}</h3>
            <p className="mt-1 text-sm font-extrabold text-text">{formatPrice(product.price)}</p>
          </div>
          <IconActions product={product} onQuickView={onQuickView} saved={saved} onWishlist={toggleWishlist} />
        </div>
        <button
          type="button"
          onClick={addToCart}
          className="mt-3 inline-flex h-9 items-center gap-1.5 rounded-lg bg-navy px-3.5 text-xs font-bold text-white transition-colors hover:bg-primary"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          Add
        </button>
      </div>
      <span className="hidden text-3xl font-extrabold text-navy/[0.06] sm:block" aria-hidden="true">
        0{index + 1}
      </span>
    </div>
  )
}

function SupportTileB({ product, image, index, onQuickView }) {
  const { saved, toggleWishlist, addToCart } = useProductActions(product)
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-3xl border-2 border-primary bg-white p-5">
      <div className="flex items-start justify-between">
        <NewTag />
        <IconActions product={product} onQuickView={onQuickView} saved={saved} onWishlist={toggleWishlist} />
      </div>
      <div className="flex flex-1 items-center justify-center py-3">
        <ProductImage
          product={product}
          image={image}
          className="max-h-32 w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-105 sm:max-h-36"
        />
      </div>
      <div className="border-t border-border/70 pt-3">
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h3 className="truncate text-[15px] font-bold text-navy">{product.name}</h3>
            <p className="mt-0.5 text-sm font-extrabold text-text">{formatPrice(product.price)}</p>
          </div>
          <button
            type="button"
            onClick={addToCart}
            aria-label={`Add ${product.name} to cart`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary text-white transition-all hover:bg-primary-hover active:scale-95"
          >
            <ShoppingBag className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
      <span className="absolute bottom-5 right-6 text-sm font-bold tracking-widest text-primary/40" aria-hidden="true">
        N·0{index + 1}
      </span>
    </div>
  )
}

function SupportTileC({ product, image, index, onQuickView }) {
  const { saved, toggleWishlist, addToCart } = useProductActions(product)
  return (
    <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border-2 border-primary bg-navy p-5">
      {/* fine technical lines */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-sky-400/50 to-transparent" aria-hidden="true" />
      <div className="flex items-start justify-between">
        <NewTag dark />
        <span className="text-xs font-bold tracking-[0.2em] text-slate-500">0{index + 1}</span>
      </div>
      <div className="flex items-center justify-between gap-4 py-3">
        <div className="min-w-0">
          <h3 className="text-base font-extrabold tracking-tight text-white">{product.name}</h3>
          <p className="mt-1 text-xs font-semibold text-slate-400">{product.brand}</p>
          <p className="mt-1.5 text-sm font-extrabold text-sky-300">{formatPrice(product.price)}</p>
        </div>
        <ProductImage
          product={product}
          image={image}
          className="h-20 w-20 shrink-0 object-contain transition-transform duration-500 group-hover:scale-105 sm:h-24 sm:w-24"
        />
      </div>
      <div className="flex items-center justify-between border-t border-white/10 pt-3">
        <IconActions product={product} onQuickView={onQuickView} saved={saved} onWishlist={toggleWishlist} dark />
        <button
          type="button"
          onClick={addToCart}
          className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-white px-3.5 text-xs font-bold text-navy transition-colors hover:bg-sky-100"
        >
          <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
          Add
        </button>
      </div>
    </div>
  )
}

export default function NewArrivals() {
  const products = getProductsByIds(NEW_ARRIVAL_IDS)
  const [quickView, setQuickView] = useState(null)
  const [feature, ...supporting] = products

  const fadeUp = {
    initial: { opacity: 0, y: 28 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  }

  return (
    <section className="bg-bg-secondary py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Just Landed"
            title="New Arrivals"
            subtitle="Discover the latest additions to our collection."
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

        {/* Asymmetric exhibition composition */}
        <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:gap-8">
          {/* Feature product — large editorial block */}
          <motion.div {...fadeUp} className="lg:w-[54%] lg:shrink-0">
            <FeatureTile
              product={feature}
              image={HOME_PRODUCT_IMAGES[feature.id]}
              index={0}
              onQuickView={() => setQuickView(feature)}
            />
          </motion.div>

          {/* Supporting products — varied sizes & alignments */}
          <div className="flex flex-col gap-6 lg:w-[46%] lg:gap-7">
            {supporting.map((product, i) => {
              const Tile = [SupportTileA, SupportTileB, SupportTileC][i]
              return (
                <motion.div
                  key={product.id}
                  {...fadeUp}
                  transition={{ ...fadeUp.transition, delay: 0.1 + i * 0.08 }}
                  className={cn(
                    'transition-transform duration-500 ease-out hover:-translate-y-1',
                    i === 2 && 'lg:translate-y-4 lg:hover:translate-y-3'
                  )}
                >
                  <Tile
                    product={product}
                    image={HOME_PRODUCT_IMAGES[product.id]}
                    index={i + 1}
                    onQuickView={() => setQuickView(product)}
                  />
                </motion.div>
              )
            })}
          </div>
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
