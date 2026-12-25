import { cloneElement, useEffect, useId, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ChevronDown,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react'
import { Button } from '../../components/ui/Button.jsx'
import { useToast } from '../../components/ui/Toast.jsx'
import {
  FacebookIcon,
  InstagramIcon,
  LinkedInIcon,
} from '../../components/ui/socialIcons.jsx'
import { cn } from '../../utils/cn.js'
import { setPageMeta } from '../../utils/seo.js'

const FAQS = [
  {
    q: 'Is TECHORA a real online store?',
    a: 'No. TECHORA is a frontend portfolio demonstration — a design and engineering showcase, not a live retailer.',
  },
  {
    q: 'Can I place a real order?',
    a: 'No. Checkout is simulated and no real purchases, payments, or orders are made.',
  },
  {
    q: 'How can I explore available products?',
    a: 'Visit the Shop page to browse the full product collection, or use the search to find specific items.',
  },
  {
    q: 'Are product prices and offers real?',
    a: 'Product information is demonstration data created for the portfolio project. Prices and discounts are illustrative.',
  },
]

const CONTACT_METHODS = [
  {
    icon: Phone,
    title: 'Phone',
    value: '+20 114 523 8131',
    note: 'Tap to call',
    href: 'tel:+201145238131',
  },
  {
    icon: MessageCircle,
    title: 'WhatsApp',
    value: '+20 114 523 8131',
    note: 'Chat with us directly',
    href: 'https://wa.me/201145238131',
    external: true,
    accent: true,
  },
  {
    icon: Mail,
    title: 'Email',
    value: 'ahmedhh.78km@gmail.com',
    note: 'We reply by email',
    href: 'mailto:ahmedhh.78km@gmail.com',
  },
  {
    icon: MapPin,
    title: 'Location',
    value: 'Cairo, Egypt',
    note: 'Where TECHORA is based',
  },
]

const SOCIAL_LINKS = [
  {
    label: 'Facebook',
    href: 'https://www.facebook.com/share/1CCwheesHU/',
    icon: FacebookIcon,
  },
  {
    label: 'Instagram',
    href: 'https://www.instagram.com/a7med_1kh?igsh=bGw4bDBoYmxhd3g1',
    icon: InstagramIcon,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/ahmed-khairy-344950365',
    icon: LinkedInIcon,
  },
]

const INITIAL_FORM = { name: '', email: '', subject: '', message: '', botcheck: '' }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit'
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY

function validate(values) {
  const errors = {}
  if (!values.name.trim()) errors.name = 'Name is required.'
  if (!values.email.trim()) errors.email = 'Email is required.'
  else if (!EMAIL_RE.test(values.email.trim()))
    errors.email = 'Enter a valid email address.'
  if (!values.subject.trim()) errors.subject = 'Subject is required.'
  if (!values.message.trim()) errors.message = 'Message is required.'
  else if (values.message.trim().length < 10)
    errors.message = 'Please write at least 10 characters.'
  return errors
}

function Field({ label, error, children }) {
  const id = useId()
  const inputId = `${id}-input`
  const errorId = `${id}-error`
  return (
    <div>
      <label
        htmlFor={inputId}
        className="mb-1.5 block text-sm font-semibold text-text"
      >
        {label} <span className="text-primary" aria-hidden="true">*</span>
      </label>
      {cloneElement(children, {
        id: inputId,
        'aria-describedby': error ? errorId : undefined,
      })}
      {error && (
        <p id={errorId} className="mt-1 text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

const inputClass = (hasError) =>
  cn(
    'h-11 w-full rounded-xl border bg-white px-3.5 text-sm text-text transition-colors placeholder:text-text-secondary/60 focus:outline-none focus:ring-2',
    hasError
      ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
      : 'border-border focus:border-primary/50 focus:ring-primary/15'
  )

function FaqItem({ q, a, open, onToggle, id }) {
  return (
    <div className="border-b border-border last:border-b-0">
      <h3>
        <button
          type="button"
          id={`${id}-button`}
          aria-expanded={open}
          aria-controls={`${id}-panel`}
          onClick={onToggle}
          className="flex w-full items-center justify-between gap-4 py-4 text-left text-[15px] font-bold text-text transition-colors hover:text-primary"
        >
          {q}
          <ChevronDown
            className={cn(
              'h-4 w-4 shrink-0 text-text-secondary transition-transform duration-300',
              open && 'rotate-180 text-primary'
            )}
            aria-hidden="true"
          />
        </button>
      </h3>
      <motion.div
        id={`${id}-panel`}
        role="region"
        aria-labelledby={`${id}-button`}
        initial={false}
        animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="overflow-hidden"
      >
        <p className="pb-4 text-sm leading-relaxed text-text-secondary">{a}</p>
      </motion.div>
    </div>
  )
}

function ContactCard({ icon: Icon, title, value, note, href, external, accent }, i) {
  const inner = (
    <>
      <div
        className={cn(
          'mx-auto flex h-11 w-11 items-center justify-center rounded-xl',
          accent ? 'bg-emerald-50' : 'bg-light-blue'
        )}
      >
        <Icon
          className={cn('h-5 w-5', accent ? 'text-emerald-600' : 'text-primary')}
          aria-hidden="true"
        />
      </div>
      <h2 className="mt-3 text-sm font-bold uppercase tracking-wider text-text-secondary">
        {title}
      </h2>
      <p className="mt-1.5 break-words text-base font-extrabold text-text">{value}</p>
      <p className="mt-1 text-xs text-text-secondary">{note}</p>
      {href && (
        <span className="mt-2 inline-flex items-center gap-1 text-xs font-bold text-primary">
          {external ? 'Open chat' : 'Get in touch'}
        </span>
      )}
    </>
  )

  const className = cn(
    'block rounded-2xl border border-border bg-white p-6 text-center transition-all duration-300',
    href && 'hover:-translate-y-1 hover:border-primary/40 hover:shadow-card'
  )

  const motionProps = {
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-40px' },
    transition: { duration: 0.5, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }

  if (!href) {
    return (
      <motion.div {...motionProps} className={className}>
        {inner}
      </motion.div>
    )
  }

  return (
    <motion.a
      {...motionProps}
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={className}
      aria-label={`${title}: ${value}`}
    >
      {inner}
    </motion.a>
  )
}

export default function Contact() {
  const notify = useToast()

  useEffect(() => {
    setPageMeta(
      'Contact',
      'Get in touch with TECHORA — call, WhatsApp, or email us in Cairo, Egypt.'
    )
  }, [])

  const [form, setForm] = useState(INITIAL_FORM)
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [openFaq, setOpenFaq] = useState(0)

  const update = (field, value) => {
    setForm((f) => ({ ...f, [field]: value }))
    setErrors((e) => (e[field] ? { ...e, [field]: undefined } : e))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (submitting) return
    const validationErrors = validate(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      notify('Please fix the highlighted fields.')
      return
    }
    setSubmitting(true)
    setSubmitError('')
    try {
      const data = new FormData()
      data.append('access_key', WEB3FORMS_ACCESS_KEY)
      data.append('name', form.name.trim())
      data.append('email', form.email.trim())
      data.append('subject', form.subject.trim())
      data.append('message', form.message.trim())
      data.append('from_name', 'TECHORA Contact Form')
      if (form.botcheck) data.append('botcheck', form.botcheck)

      const res = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        body: data,
      })
      const result = await res.json()
      if (!res.ok || !result.success) {
        throw new Error(result.message || 'Submission failed')
      }
      setSent(true)
      setForm(INITIAL_FORM)
      notify('Message sent — we\'ll get back to you soon.', 'success')
    } catch {
      setSubmitError(
        'Your message could not be sent right now. Please try again, or reach us on WhatsApp or email.'
      )
      notify('Message failed to send. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-bg">
      {/* Hero */}
      <section className="relative overflow-hidden bg-navy pb-14 pt-14 text-white sm:pb-20 sm:pt-20">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0">
          <div className="absolute -top-32 left-[10%] h-[360px] w-[360px] rounded-full bg-primary/25 blur-[120px]" />
          <div className="absolute -bottom-24 right-[5%] h-[300px] w-[300px] rounded-full bg-blue-500/15 blur-[100px]" />
        </div>
        <div className="container-x relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-sky-400">
              Contact
            </p>
            <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">
              Let's Talk{' '}
              <span className="bg-gradient-to-r from-sky-300 to-primary bg-clip-text text-transparent">
                Technology.
              </span>
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              Questions, feedback, or just want to say hello? Reach us by
              phone, WhatsApp, or email — we respond to every message.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="container-x py-14 sm:py-20">
        {/* Contact method cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {CONTACT_METHODS.map((method, i) => (
            <ContactCard key={method.title} {...method} i={i} />
          ))}
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-border bg-white px-5 py-4"
        >
          <span className="text-sm font-bold text-text">Follow TECHORA</span>
          <div className="flex items-center gap-2">
            {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`TECHORA on ${label}`}
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-border text-text-secondary transition-all duration-200 hover:border-primary/40 hover:bg-light-blue hover:text-primary"
              >
                <Icon />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Form + FAQ */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          {/* Contact form */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            aria-labelledby="contact-form-heading"
          >
            <h2
              id="contact-form-heading"
              className="text-2xl font-extrabold tracking-tight text-text"
            >
              Send us a message
            </h2>
            <p className="mt-1.5 text-sm text-text-secondary">
              Prefer a quick reply? WhatsApp is usually the fastest way to
              reach us.
            </p>

            {sent && (
              <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
                Message sent! We'll get back to you as soon as possible.
              </div>
            )}
            {submitError && (
              <div className="mt-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700" role="alert">
                {submitError}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <Field label="Full Name" error={errors.name}>
                  <input
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.name}
                    onChange={(e) => update('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    className={inputClass(errors.name)}
                  />
                </Field>
                <Field label="Email Address" error={errors.email}>
                  <input
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    className={inputClass(errors.email)}
                  />
                </Field>
              </div>
              <Field label="Subject" error={errors.subject}>
                <input
                  type="text"
                  placeholder="What's this about?"
                  value={form.subject}
                  onChange={(e) => update('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  className={inputClass(errors.subject)}
                />
              </Field>
              <Field label="Message" error={errors.message}>
                <textarea
                  rows={5}
                  placeholder="Tell us what's on your mind…"
                  value={form.message}
                  onChange={(e) => update('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  className={cn(inputClass(errors.message), 'h-auto py-3 resize-y')}
                />
              </Field>
              {/* Honeypot — hidden from humans, bots fill it in */}
              <input
                type="text"
                name="botcheck"
                value={form.botcheck}
                onChange={(e) => update('botcheck', e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="absolute left-[-9999px] h-0 w-0 opacity-0"
              />
              <Button type="submit" size="lg" disabled={submitting}>
                <Send className="h-4 w-4" aria-hidden="true" />
                {submitting ? 'Sending…' : 'Send Message'}
              </Button>
            </form>
          </motion.section>

          {/* FAQ */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            aria-labelledby="faq-heading"
          >
            <h2
              id="faq-heading"
              className="text-2xl font-extrabold tracking-tight text-text"
            >
              Frequently Asked Questions
            </h2>
            <div className="mt-6 rounded-2xl border border-border bg-white px-5">
              {FAQS.map((faq, i) => (
                <FaqItem
                  key={faq.q}
                  id={`faq-${i}`}
                  q={faq.q}
                  a={faq.a}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? -1 : i)}
                />
              ))}
            </div>
            <p className="mt-4 flex items-center gap-2 text-xs text-text-secondary">
              <MapPin className="h-3.5 w-3.5 text-primary" aria-hidden="true" />
              Based in Cairo, Egypt — reachable online worldwide.
            </p>
          </motion.section>
        </div>
      </div>
    </div>
  )
}
