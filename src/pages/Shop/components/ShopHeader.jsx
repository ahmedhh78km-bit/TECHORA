import { useState } from 'react'
import { motion } from 'framer-motion'

export default function ShopHeader({
  eyebrow = 'The Collection',
  title = 'Discover Your',
  accent = 'Next Favorite.',
  subtitle = 'Explore premium technology designed to elevate your everyday life.',
  count,
  countNoun = 'products',
  countSingular,
  image,
  imageAlt = '',
}) {
  const [imgError, setImgError] = useState(false)
  return (
    <div className="relative overflow-hidden bg-navy pb-12 pt-12 text-white sm:pb-14 sm:pt-14">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 left-[10%] h-[360px] w-[360px] rounded-full bg-primary/25 blur-[110px]" />
        <div className="absolute -bottom-24 right-[5%] h-[300px] w-[300px] rounded-full bg-blue-500/15 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_80%_at_50%_0%,black,transparent)]" />
      </div>

      <div className="container-x relative">
        <div className="flex items-center gap-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="min-w-0 flex-1"
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
              {eyebrow}
            </p>
            <h1 className="mt-3 max-w-2xl text-4xl font-extrabold tracking-tight sm:text-5xl">
              {title}{' '}
              <span className="bg-gradient-to-r from-sky-300 to-primary bg-clip-text text-transparent">
                {accent}
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {subtitle}
            </p>
            <p className="mt-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm font-semibold text-slate-200">
              <span className="h-1.5 w-1.5 rounded-full bg-sky-400" aria-hidden="true" />
              {count}{' '}
              {count === 1
                ? (countSingular ??
                  (countNoun.endsWith('ies')
                    ? `${countNoun.slice(0, -3)}y`
                    : countNoun.replace(/s$/, '')))
                : countNoun}{' '}
              available
            </p>
          </motion.div>

          {image && !imgError && (
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="hidden w-56 shrink-0 sm:block lg:w-72"
            >
              <img
                src={image}
                alt={imageAlt}
                onError={() => setImgError(true)}
                className="w-full object-contain drop-shadow-[0_20px_40px_rgba(2,6,23,0.5)]"
              />
            </motion.div>
          )}
        </div>
      </div>
    </div>
  )
}
