import { Link } from 'react-router-dom'
import { ArrowUp, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import { Logo } from '../ui/Logo.jsx'
import { FacebookIcon, InstagramIcon, LinkedInIcon } from '../ui/socialIcons.jsx'

const YEAR = new Date().getFullYear()

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Smartphones', to: '/smartphones' },
  { label: 'Laptops', to: '/laptops' },
  { label: 'Accessories', to: '/accessories' },
  { label: 'Offers', to: '/offers' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

const CONTACT_ITEMS = [
  {
    icon: Mail,
    label: 'ahmedhh.78km@gmail.com',
    href: 'mailto:ahmedhh.78km@gmail.com',
  },
  {
    icon: Phone,
    label: '+20 114 523 8131',
    href: 'tel:+201145238131',
  },
  {
    icon: MessageCircle,
    label: 'Chat on WhatsApp',
    href: 'https://wa.me/201145238131',
    external: true,
    accent: true,
  },
]

const SOCIALS = [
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

function FooterColumn({ title, children }) {
  return (
    <div>
      <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
        {title}
      </h3>
      <ul className="mt-5 space-y-3">{children}</ul>
    </div>
  )
}

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      <div className="container-x py-16 sm:py-20">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_0.8fr]">
          {/* Brand */}
          <div>
            <Logo onDark textOnly />
            <p className="mt-4 text-sm font-semibold text-slate-300">
              Technology, beautifully simplified.
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              TECHORA is a curated showcase of premium devices and
              accessories — thoughtfully selected for performance, design,
              and everyday life.
            </p>
          </div>

          {/* Quick links — all verified working routes */}
          <FooterColumn title="Quick Links">
            {QUICK_LINKS.map(({ label, to }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="text-sm text-slate-400 transition-colors hover:text-white"
                >
                  {label}
                </Link>
              </li>
            ))}
          </FooterColumn>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
              Contact
            </h3>
            <ul className="mt-5 space-y-3.5">
              {CONTACT_ITEMS.map(({ icon: Icon, label, href, external, accent }) => (
                <li key={label}>
                  <a
                    href={href}
                    {...(external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    className="group flex items-center gap-3 text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 transition-colors group-hover:border-primary/50 ${
                        accent ? 'text-[#25D366]' : 'text-sky-400'
                      }`}
                    >
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    {label}
                  </a>
                </li>
              ))}
              <li className="flex items-center gap-3 text-sm text-slate-400">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-sky-400">
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                </span>
                Cairo, Egypt
              </li>
            </ul>
          </div>

          {/* Follow us */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-[0.14em] text-white">
              Follow Us
            </h3>
            <div className="mt-5 flex items-center gap-2.5">
              {SOCIALS.map(({ label, href, icon: Icon }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-slate-300 transition-all hover:border-primary/50 hover:text-white"
                >
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom row */}
      <div className="border-t border-white/10">
        <div className="container-x flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {YEAR} TECHORA. All rights reserved.
          </p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 transition-colors hover:text-white"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Top
          </button>
        </div>
      </div>
    </footer>
  )
}
