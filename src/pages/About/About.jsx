import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  Compass,
  Gem,
  Lightbulb,
  MonitorSmartphone,
  ShieldCheck,
  Sparkles,
} from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { CATEGORIES } from '../../data/categories.js'
import { PAGE_HERO_IMAGES } from '../../data/pageHeroes.js'
import { ABOUT_OFFER_IMAGES } from '../../data/aboutOfferImages.js'
import { setPageMeta } from '../../utils/seo.js'

const VALUES = [
  {
    icon: Compass,
    title: 'Simplicity',
    text: 'Making technology easier to explore — no noise, no clutter, just what matters.',
  },
  {
    icon: Gem,
    title: 'Quality',
    text: 'Presenting products with clear information so every choice feels confident.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation',
    text: 'Embracing modern technology and digital experiences in everything we design.',
  },
  {
    icon: Sparkles,
    title: 'Experience',
    text: 'Designing a smooth and intuitive shopping journey from first click to checkout.',
  },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
}

export default function About() {
  useEffect(() => {
    setPageMeta(
      'About',
      'Learn about TECHORA — a curated electronics brand concept focused on making modern technology easier to discover.'
    )
  }, [])

  return (
    <div className="bg-bg">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pb-16 pt-16 text-white sm:pb-24 sm:pt-24">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-[15%] h-[380px] w-[380px] rounded-full bg-primary/25 blur-[120px]" />
          <div className="absolute -bottom-32 right-[10%] h-[320px] w-[320px] rounded-full bg-blue-500/15 blur-[110px]" />
        </div>
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
              About TECHORA
            </p>
            <h1 className="mt-4 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Technology,{' '}
              <span className="bg-gradient-to-r from-sky-300 to-primary bg-clip-text text-transparent">
                beautifully simplified.
              </span>
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              At TECHORA, we believe technology should make everyday life
              smarter, simpler, and more inspiring.
            </p>
            <Button to="/shop" size="lg" className="mt-8">
              Explore the Collection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="hidden justify-center lg:flex"
          >
            <img
              src={PAGE_HERO_IMAGES.about}
              alt="Premium TECHORA device collection"
              onError={(e) => {
                e.currentTarget.style.display = 'none'
              }}
              className="w-full max-w-md object-contain drop-shadow-[0_30px_60px_rgba(2,6,23,0.55)]"
            />
          </motion.div>
        </div>
      </section>

      {/* Brand story */}
      <section className="bg-bg py-16 sm:py-24">
        <div className="container-x">
          <motion.div {...fadeUp} className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              Our Story
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
              A cleaner way to discover technology
            </h2>
            <p className="mt-5 text-base leading-relaxed text-text-secondary sm:text-lg">
              TECHORA is a curated electronics brand concept focused on making
              modern technology easier to discover through a clean shopping
              experience, carefully presented products, and a modern digital
              identity.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-text-secondary">
              TECHORA is a frontend portfolio demonstration — a design and
              engineering showcase, not a live retailer.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-bg-secondary py-16 sm:py-24">
        <div className="container-x">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              What We Stand For
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
              Values behind the brand
            </h2>
          </motion.div>
          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map(({ icon: Icon, title, text }, i) => (
              <motion.div
                key={title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.08 }}
                className="rounded-2xl border border-border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-card"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-light-blue">
                  <Icon className="h-5 w-5 text-primary" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-extrabold text-text">{title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">
                  {text}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* What we offer */}
      <section className="bg-bg py-16 sm:py-24">
        <div className="container-x">
          <motion.div {...fadeUp} className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary">
              The Collection
            </p>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
              What we offer
            </h2>
            <p className="mt-3 text-base text-text-secondary">
              Every category, curated with care.
            </p>
          </motion.div>
          <div className="mt-12 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-3">
            {CATEGORIES.map(({ id, name, image }, i) => (
              <motion.div
                key={id}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: i * 0.06 }}
              >
                <Link
                  to={`/${id}`}
                  className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white transition-all duration-300 hover:-translate-y-1 hover:border-primary/25 hover:shadow-card"
                >
                  <div className="flex h-40 items-center justify-center bg-bg-secondary p-6 sm:h-48">
                    <img
                      src={ABOUT_OFFER_IMAGES[id] || image}
                      alt={name}
                      loading="lazy"
                      onError={(e) => {
                        if (e.currentTarget.getAttribute('src') !== image) {
                          e.currentTarget.src = image
                        }
                      }}
                      className="max-h-full w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-[1.05]"
                    />
                  </div>
                  <div className="flex items-center justify-between p-5">
                    <h3 className="text-base font-extrabold text-text">{name}</h3>
                    <ArrowRight className="h-4 w-4 text-text-secondary transition-all group-hover:translate-x-1 group-hover:text-primary" aria-hidden="true" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-bg-secondary pb-20">
        <div className="container-x">
          <motion.div
            {...fadeUp}
            className="relative overflow-hidden rounded-3xl bg-navy px-6 py-14 text-center text-white sm:px-12 sm:py-20"
          >
            <div aria-hidden="true" className="pointer-events-none absolute inset-0">
              <div className="absolute -top-24 left-1/2 h-[280px] w-[420px] -translate-x-1/2 rounded-full bg-primary/25 blur-[100px]" />
            </div>
            <div className="relative">
              <ShieldCheck className="mx-auto h-9 w-9 text-sky-400" aria-hidden="true" />
              <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-4xl">
                Ready to discover what's next?
              </h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-slate-300/90 sm:text-base">
                Explore the collection and find the technology that fits your
                life.
              </p>
              <Button to="/shop" size="lg" className="mt-8">
                <MonitorSmartphone className="h-4 w-4" aria-hidden="true" />
                Explore Collection
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
