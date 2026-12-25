import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { CATEGORIES } from '../../data/categories.js'
import { HOME_CATEGORY_IMAGES } from '../../data/homepageImages.js'
import { cn } from '../../utils/cn.js'

// Alternating tilts — small on mobile (avoids clipping), stronger on sm+.
const TILTS = [
  ['-rotate-1', 'sm:-rotate-3'],
  ['rotate-1', 'sm:rotate-2'],
  ['-rotate-1', 'sm:-rotate-2'],
  ['rotate-1', 'sm:rotate-3'],
  ['-rotate-1', 'sm:-rotate-3'],
  ['rotate-1', 'sm:rotate-2'],
]

export default function Categories() {
  return (
    <section className="bg-bg-secondary py-16 sm:py-20 lg:py-24">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary">
            Categories
          </p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
            Explore Our Categories
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">
            Find the right technology for every part of your life.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 lg:grid-cols-6 lg:gap-5">
          {CATEGORIES.map((category, i) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.5,
                delay: i * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group/card relative group-hover/card:z-20"
            >
              <Link
                to={`/${category.id}`}
                className={cn(
                  'group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 ease-out',
                  TILTS[i % TILTS.length][0],
                  TILTS[i % TILTS.length][1],
                  'hover:z-20 hover:rotate-0 hover:scale-[1.04] hover:border-primary/30 hover:shadow-[0_24px_48px_-16px_rgba(2,6,23,0.35)]',
                  'shadow-[0_10px_30px_-18px_rgba(2,6,23,0.22)]'
                )}
              >
                <div className="flex h-44 items-center justify-center p-5">
                  <img
                    src={HOME_CATEGORY_IMAGES[category.id] ?? category.image}
                    alt={category.name}
                    loading="lazy"
                    decoding="async"
                    onError={(e) => {
                      e.currentTarget.src = category.image
                    }}
                    className="h-auto w-[70%] max-w-[70%] max-h-[80%] object-contain transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between gap-2 border-t border-border/60 px-4 py-3.5">
                  <span className="truncate text-sm font-bold text-navy transition-colors duration-300 group-hover:text-primary">
                    {category.name}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-light-blue text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
