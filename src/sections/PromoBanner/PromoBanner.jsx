import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { HOME_PROMO_IMAGE } from '../../data/homepageImages.js'

const EASE = [0.22, 1, 0.36, 1]

export default function PromoBanner() {
  const reduceMotion = useReducedMotion()

  const item = reduceMotion
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      }

  return (
    <section className="relative overflow-hidden bg-navy py-20 text-white sm:py-24 lg:py-28">
      {/* lighting */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="absolute -left-24 top-0 h-[420px] w-[420px] rounded-full bg-primary/25 blur-[120px]" />
        <div className="absolute -bottom-40 right-[10%] h-[380px] w-[380px] rounded-full bg-blue-500/15 blur-[110px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.04)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_70%_70%_at_30%_50%,black,transparent)]" />
      </div>

      <div className="container-x relative">
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          <motion.div
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.12 } } }}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-300"
            >
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Limited time offer
            </motion.p>
            <motion.h2
              variants={item}
              className="mt-6 max-w-xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Upgrade Your{' '}
              <span className="bg-gradient-to-r from-sky-300 to-primary bg-clip-text text-transparent">
                Everyday.
              </span>
            </motion.h2>
            <motion.p
              variants={item}
              className="mt-5 max-w-md text-base leading-relaxed text-slate-300/90 sm:text-lg"
            >
              Discover powerful devices and premium accessories designed
              around you.
            </motion.p>
            <motion.div variants={item} className="mt-8">
              <Button to="/offers" variant="on-dark" size="xl">
                Shop Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </motion.div>
          </motion.div>

          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: EASE }}
            className="relative mx-auto hidden w-full max-w-md lg:block"
          >
            <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/25 blur-[90px]" />
            <img
              src={HOME_PROMO_IMAGE}
              alt="Premium wireless headphones"
              loading="lazy"
              decoding="async"
              onError={(e) => {
                e.currentTarget.src =
                  '/images/products/headphones/headphones-01.png'
              }}
              className="relative mx-auto w-full max-w-sm object-contain drop-shadow-[0_30px_60px_rgba(0,0,0,0.5)]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
