import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, MailCheck } from 'lucide-react'
import { useToast } from '../../components/ui/Toast.jsx'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function Newsletter() {
  const notify = useToast()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')
  const [done, setDone] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    const value = email.trim()
    if (!EMAIL_RE.test(value)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setDone(true)
    setEmail('')
    notify('You are subscribed — welcome to TECHORA.', 'success')
  }

  return (
    <section className="bg-light-blue py-16 sm:py-20">
      <div className="container-x">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl rounded-3xl border border-primary/10 bg-white px-6 py-12 text-center shadow-soft sm:px-12"
        >
          <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-light-blue text-primary">
            <MailCheck className="h-6 w-6" aria-hidden="true" />
          </span>
          <h2 className="mt-5 text-3xl font-extrabold tracking-tight text-text sm:text-4xl">
            Stay Ahead of What's Next.
          </h2>
          <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-text-secondary">
            Get updates on new arrivals, exclusive offers, and the latest in
            technology.
          </p>

          {done ? (
            <p className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-semibold text-emerald-700">
              You're subscribed. Watch your inbox for what's next.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8" noValidate>
              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex-1">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value)
                      if (error) setError('')
                    }}
                    placeholder="Enter your email address"
                    autoComplete="email"
                    aria-invalid={!!error}
                    className="h-12 w-full rounded-xl border border-border bg-bg px-4 text-sm text-text placeholder:text-text-secondary/70 focus:border-primary/50 focus:outline-none"
                  />
                  {error && (
                    <p className="mt-2 text-left text-xs font-medium text-rose-500" role="alert">
                      {error}
                    </p>
                  )}
                </div>
                <button
                  type="submit"
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-white shadow-lift transition-all hover:bg-primary-hover active:scale-[0.98]"
                >
                  Subscribe
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
              <p className="mt-4 text-xs text-text-secondary">
                Demo only — no emails will actually be sent.
              </p>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  )
}
