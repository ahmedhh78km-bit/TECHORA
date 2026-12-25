import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Headset, ShieldCheck, Truck } from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { HOME_HERO_IMAGE } from '../../data/homepageImages.js'

const EASE = [0.22, 1, 0.36, 1]

const PERKS = [
  { icon: Truck, label: 'Free express shipping' },
  { icon: ShieldCheck, label: '2-year warranty' },
  { icon: Headset, label: '24/7 expert support' },
]

const FALLBACK_IMAGE = '/images/home/hero/techora-hero-centered.png'

/* Top padding clears the glass navbar while preserving the original
   content position; bottom padding matches the original hero. */
const SLIDE_PAD = 'pb-14 pt-28 sm:pt-32 lg:pb-20 lg:pt-[10.5rem]'

function AmbientBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0">
      <div className="absolute -top-40 left-[8%] h-[480px] w-[480px] rounded-full bg-primary/25 blur-[130px]" />
      <div className="absolute -bottom-32 right-[4%] h-[420px] w-[420px] rounded-full bg-blue-500/15 blur-[120px]" />
      <div className="absolute left-1/2 top-1/3 h-[380px] w-[380px] -translate-x-1/2 rounded-full bg-sky-400/10 blur-[110px]" />
      <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.055)_1px,transparent_1px)] [background-size:26px_26px] [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,black,transparent)]" />
    </div>
  )
}

/* Tries each source in order; renders a neutral placeholder when all are
   missing so the layout never breaks or shifts. */
function HeroImage({ sources, alt, className, placeholderClassName, ...imgProps }) {
  const [stage, setStage] = useState(0)
  if (stage >= sources.length) {
    return <div aria-hidden="true" className={placeholderClassName} />
  }
  return (
    <img
      src={sources[stage]}
      alt={alt}
      onError={() => setStage((s) => s + 1)}
      className={className}
      {...imgProps}
    />
  )
}

export default function Hero() {
  const reduceMotion = useReducedMotion()

  const container = {
    hidden: {},
    show: {
      transition: reduceMotion
        ? { duration: 0 }
        : { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  }

  const item = reduceMotion
    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
    : {
        hidden: { opacity: 0, y: 28 },
        show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
      }

  return (
    <section
      className="-mt-16 relative overflow-hidden bg-navy text-white lg:-mt-[72px]"
      aria-label="Featured collection"
    >
      <AmbientBackground />

      <div className="container-x relative">
        <div className="flex flex-col">
          <div className={`grid flex-1 items-center gap-10 ${SLIDE_PAD} lg:grid-cols-[0.85fr_1.3fr] lg:gap-4`}>
            {/* Copy */}
            <motion.div
              variants={container}
              initial="hidden"
              animate="show"
              className="max-w-xl"
            >
              <motion.div variants={item}>
                <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold tracking-wide text-sky-300 backdrop-blur-sm">
                  <span
                    className="h-1.5 w-1.5 rounded-full bg-sky-400"
                    aria-hidden="true"
                  />
                  New season collection
                </span>
              </motion.div>

              <motion.h1
                variants={item}
                className="mt-6 text-[2.6rem] font-extrabold leading-[1.06] tracking-tight sm:text-6xl lg:text-[4.2rem]"
              >
                Experience the{' '}
                <span className="bg-gradient-to-r from-sky-300 via-blue-400 to-primary bg-clip-text text-transparent">
                  next level
                </span>{' '}
                of technology.
              </motion.h1>

              <motion.p
                variants={item}
                className="mt-5 max-w-md text-base leading-relaxed text-slate-300/90 sm:text-lg"
              >
                Discover premium devices designed to elevate your everyday life.
              </motion.p>

              <motion.div
                variants={item}
                className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center"
              >
                <Button to="/shop" variant="on-dark" size="xl">
                  Explore Collection
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
                <Button to="/offers" variant="ghost-dark" size="xl">
                  Discover More
                </Button>
              </motion.div>
            </motion.div>

            {/* Campaign image — aspect-locked box keeps hero height constant */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 32, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { duration: 0.9, delay: 0.25, ease: EASE }
              }
              className="relative mx-auto w-full max-w-[420px] sm:max-w-[520px] lg:max-w-none"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-1/2 h-[85%] w-[85%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/20 blur-[110px]"
              />
              <HeroImage
                sources={[HOME_HERO_IMAGE, FALLBACK_IMAGE]}
                alt="Premium devices — laptop, smartphone, wireless headphones and smartwatch"
                width="1343"
                height="755"
                fetchPriority="high"
                className="relative aspect-[1343/755] w-full object-contain"
                placeholderClassName="relative aspect-[1343/755] w-full rounded-2xl border border-white/10 bg-gradient-to-br from-white/[0.07] via-transparent to-primary/10"
              />
            </motion.div>
          </div>

          {/* Perks strip */}
          <motion.ul
            variants={{
              hidden: {},
              show: {
                transition: reduceMotion ? { duration: 0 } : { staggerChildren: 0.12 },
              },
            }}
            initial="hidden"
            animate="show"
            className="grid grid-cols-1 gap-4 border-t border-white/10 py-8 md:grid-cols-3"
          >
            {PERKS.map(({ icon: Icon, label }) => (
              <motion.li
                key={label}
                variants={
                  reduceMotion
                    ? { hidden: { opacity: 1, y: 0 }, show: { opacity: 1, y: 0 } }
                    : {
                        hidden: { opacity: 0, y: 28 },
                        show: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.7, ease: EASE },
                        },
                      }
                }
                className="flex items-center justify-center gap-3 whitespace-nowrap text-sm font-medium text-slate-300 md:justify-start"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5">
                  <Icon className="h-4.5 w-4.5 text-sky-400" aria-hidden="true" />
                </span>
                <span className="w-44 text-center md:w-auto md:text-left">{label}</span>
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  )
}
