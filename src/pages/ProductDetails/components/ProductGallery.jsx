import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Expand, X } from 'lucide-react'
import { SHOP_PRODUCT_IMAGES } from '../../../data/shopImages.js'

export default function ProductGallery({ product }) {
  const images = [
    {
      src: SHOP_PRODUCT_IMAGES[product.id] || product.image,
      label: 'Product view',
    },
    { src: product.image.replace('.png', '-detail.png'), label: 'Detail view' },
  ]
  const [active, setActive] = useState(0)
  const [lightbox, setLightbox] = useState(false)

  useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => e.key === 'Escape' && setLightbox(false)
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [lightbox])

  return (
    <div>
      {/* Main image */}
      <div className="relative overflow-hidden rounded-2xl border border-border bg-bg-secondary">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={images[active].src}
            src={images[active].src}
            alt={`${product.name} — ${images[active].label}`}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            onError={(e) => {
              e.currentTarget.src = product.image
            }}
            className="aspect-square w-full cursor-zoom-in object-contain p-5 sm:p-12"
          />
        </AnimatePresence>
        <button
          type="button"
          onClick={() => setLightbox(true)}
          aria-label="Enlarge image"
          className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-border bg-white/90 text-text-secondary backdrop-blur transition-colors hover:text-primary"
        >
          <Expand className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {/* Thumbnails */}
      <div className="mt-4 flex gap-3">
        {images.map((img, i) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActive(i)}
            aria-label={`View ${img.label}`}
            aria-pressed={active === i}
            className={`relative h-20 w-20 overflow-hidden rounded-xl border bg-bg-secondary p-2 transition-all sm:h-24 sm:w-24 ${
              active === i
                ? 'border-primary ring-2 ring-primary/20'
                : 'border-border hover:border-primary/40'
            }`}
          >
            <img
              src={img.src}
              alt=""
              loading="lazy"
              className="h-full w-full object-contain"
              onError={(e) => {
                e.currentTarget.src = product.image
              }}
            />
          </button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[85] flex items-center justify-center bg-navy/80 p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Enlarged product image"
            onClick={() => setLightbox(false)}
          >
            <button
              type="button"
              onClick={() => setLightbox(false)}
              aria-label="Close enlarged image"
              className="absolute right-5 top-5 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
            <motion.img
              src={images[active].src}
              alt={product.name}
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="max-h-[85vh] max-w-full object-contain"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
