import { useEffect, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import GlobalSearch from './GlobalSearch.jsx'
import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react'
import { Logo } from '../ui/Logo.jsx'
import { Button } from '../ui/Button.jsx'
import { useShop, cartItemCount } from '../../store/shopStore.js'
import { cn } from '../../utils/cn.js'

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Smartphones', to: '/smartphones' },
  { label: 'Laptops', to: '/laptops' },
  { label: 'Accessories', to: '/accessories' },
  { label: 'Offers', to: '/offers' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
]

function SearchField({ onSubmit, autoFocus = false, className }) {
  const [value, setValue] = useState('')
  const navigate = useNavigate()

  const handleSubmit = (e) => {
    e.preventDefault()
    const q = value.trim()
    setValue('')
    onSubmit?.()
    if (q) navigate(`/search?q=${encodeURIComponent(q)}`)
  }

  return (
    <form onSubmit={handleSubmit} role="search" className={cn('w-full', className)}>
      <div className="relative">
        <Search
          className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-text-secondary"
          aria-hidden="true"
        />
        <input
          type="search"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Search devices, accessories…"
          aria-label="Search products"
          autoFocus={autoFocus}
          className="h-10 w-full rounded-xl border border-border bg-bg-secondary pl-10 pr-10 text-sm text-text placeholder:text-text-secondary/70 focus:border-primary/50 focus:bg-white focus:outline-none"
        />
        {value && (
          <button
            type="button"
            onClick={() => setValue('')}
            aria-label="Clear search"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-text-secondary hover:text-text"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </form>
  )
}

function IconButton({ label, onClick, children, className }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        'relative inline-flex h-10 w-10 items-center justify-center rounded-xl text-navy/70 transition-colors duration-300 hover:bg-primary/10 hover:text-primary',
        className
      )}
    >
      {children}
    </button>
  )
}

export default function Header() {
  const navigate = useNavigate()
  const location = useLocation()
  const [searchOpen, setSearchOpen] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const { cart, wishlist } = useShop()
  const cartCount = cartItemCount(cart)
  const wishlistCount = wishlist.length

  useEffect(() => {
    setMenuOpen(false)
    setSearchOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false)
        setSearchOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleWishlist = () => navigate('/wishlist')
  const handleCart = () => navigate('/cart')

  const navLinkClass = ({ isActive }) =>
    cn(
      'relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors duration-300',
      isActive ? 'text-navy' : 'text-navy/60 hover:text-primary'
    )

  return (
    <header className="sticky top-0 z-50">
      <div className="border-b border-border bg-white">
        <div className="container-x">
          {/* Mobile top bar */}
          <div className="flex h-16 items-center justify-between lg:hidden">
            <button
              type="button"
              aria-label="Open menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-navy transition-colors duration-300 hover:bg-primary/10 hover:text-primary"
            >
              <Menu className="h-5 w-5" />
            </button>
            <Logo navy textOnly />
            <div className="flex items-center">
              <IconButton
                label="Search"
                onClick={() => setSearchOpen((v) => !v)}
                className={searchOpen ? 'bg-primary/10 text-primary' : ''}
              >
                <Search className="h-5 w-5" />
              </IconButton>
              <IconButton label="Shopping bag" onClick={handleCart}>
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-navy px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </IconButton>
            </div>
          </div>

          {/* Desktop bar */}
          <div className="hidden h-[72px] grid-cols-[1fr_auto_1fr] items-center lg:grid">
            <Logo navy textOnly className="justify-self-start" />
            <nav
              aria-label="Primary"
              className="flex items-center justify-center gap-1 justify-self-center"
            >
              {NAV_ITEMS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={navLinkClass}
                >
                  {({ isActive }) => (
                    <>
                      {item.label}
                      <span
                        className={cn(
                          'absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-primary transition-all duration-300',
                          isActive
                            ? 'opacity-100 scale-x-100'
                            : 'opacity-0 scale-x-50'
                        )}
                      />
                    </>
                  )}
                </NavLink>
              ))}
            </nav>
            <div className="flex items-center justify-end gap-1.5 justify-self-end">
              <IconButton
                label="Search"
                onClick={() => setSearchOpen((v) => !v)}
                className={searchOpen ? 'bg-primary/10 text-primary' : ''}
              >
                <Search className="h-5 w-5" />
              </IconButton>
              <IconButton label="Wishlist" onClick={handleWishlist}>
                <Heart
                  className={cn(
                    'h-5 w-5 transition-colors duration-300',
                    wishlistCount > 0 && 'fill-navy text-navy'
                  )}
                  aria-hidden="true"
                />
              </IconButton>
              <IconButton label="Shopping bag" onClick={handleCart}>
                <ShoppingBag className="h-5 w-5" />
                {cartCount > 0 && (
                  <span className="absolute right-1 top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-navy px-1 text-[10px] font-bold text-white">
                    {cartCount}
                  </span>
                )}
              </IconButton>
            </div>
          </div>

          {/* Search overlay panel — positioned below the navbar, out of flow,
              so opening it never resizes the header or overlaps its elements */}
          <AnimatePresence initial={false}>
            {searchOpen && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="pointer-events-none absolute inset-x-0 top-full z-40"
              >
                <div className="container-x pb-4 pt-3">
                  <div className="pointer-events-auto mx-auto flex max-w-3xl items-center gap-2">
                    <div className="min-w-0 flex-1 rounded-2xl border border-border bg-white p-2 shadow-2xl">
                      <GlobalSearch
                        autoFocus
                        onClose={() => setSearchOpen(false)}
                      />
                    </div>
                    <button
                      type="button"
                      onClick={() => setSearchOpen(false)}
                      aria-label="Close search"
                      className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-white text-navy/60 shadow-sm transition-colors duration-300 hover:bg-primary/10 hover:text-primary"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 z-[60] bg-navy/50 backdrop-blur-sm lg:hidden"
              aria-hidden="true"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3, ease: [0.32, 0.72, 0, 1] }}
              className="fixed inset-y-0 left-0 z-[70] flex w-[86%] max-w-sm flex-col bg-white shadow-2xl lg:hidden"
              role="dialog"
              aria-modal="true"
              aria-label="Menu"
            >
              <div className="flex h-16 items-center justify-between border-b border-border px-5">
                <Logo navy textOnly />
                <button
                  type="button"
                  aria-label="Close menu"
                  onClick={() => setMenuOpen(false)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-navy/60 transition-colors duration-300 hover:bg-primary/10 hover:text-primary"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="border-b border-border px-5 py-4">
                <SearchField autoFocus={false} />
              </div>

              <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-3 py-4">
                <ul className="space-y-1">
                  {NAV_ITEMS.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        className={({ isActive }) =>
                          cn(
                            'flex items-center justify-between rounded-xl px-4 py-3 text-[15px] font-semibold transition-colors',
                            isActive
                              ? 'bg-light-blue text-primary'
                              : 'text-text hover:bg-bg-secondary'
                          )
                        }
                      >
                        {item.label}
                        <ArrowRight className="h-4 w-4 opacity-40" aria-hidden="true" />
                      </NavLink>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 space-y-3 px-2">
                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full"
                    to="/cart"
                  >
                    <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                    View Bag
                  </Button>
                  <Button
                    variant="outline"
                    size="lg"
                    className="w-full"
                    to="/wishlist"
                  >
                    <Heart className="h-4 w-4" aria-hidden="true" />
                    Wishlist
                  </Button>
                </div>
              </nav>

              <p className="border-t border-border px-5 py-4 text-xs text-text-secondary">
                Technology, beautifully simplified.
              </p>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </header>
  )
}
