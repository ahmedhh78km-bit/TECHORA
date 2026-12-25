import { NavLink } from 'react-router-dom'
import { Heart, Home, ShoppingBag, Store } from 'lucide-react'
import { useShop, cartItemCount } from '../../store/shopStore.js'
import { cn } from '../../utils/cn.js'

export default function MobileBottomNav() {
  const { cart, wishlist } = useShop()
  const cartCount = cartItemCount(cart)

  const ITEMS = [
    { label: 'Home', to: '/', icon: Home },
    { label: 'Shop', to: '/shop', icon: Store },
    {
      label: 'Wishlist',
      to: '/wishlist',
      icon: Heart,
      hasItems: wishlist.length > 0,
      badge: wishlist.length,
    },
    {
      label: 'Cart',
      to: '/cart',
      icon: ShoppingBag,
      badge: cartCount,
    },
  ]

  return (
    <nav
      aria-label="Quick navigation"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-border bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur-md lg:hidden"
    >
      <ul className="grid grid-cols-4">
        {ITEMS.map(({ label, to, icon: Icon, hasItems, badge }) => (
          <li key={label}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                cn(
                  'relative flex h-16 flex-col items-center justify-center gap-1 text-[11px] font-semibold transition-colors',
                  isActive || hasItems ? 'text-primary' : 'text-text-secondary'
                )
              }
            >
              {({ isActive }) => (
                <>
                  <span
                    className={cn(
                      'relative flex h-8 w-12 items-center justify-center rounded-full transition-colors',
                      (isActive || hasItems) && 'bg-light-blue'
                    )}
                  >
                    <Icon
                      className={cn(
                        'h-5 w-5',
                        (isActive || hasItems) && 'fill-primary/15'
                      )}
                      aria-hidden="true"
                    />
                    {badge > 0 && (
                      <span className="absolute -right-2 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary px-1 text-[9px] font-bold text-white">
                        {badge}
                      </span>
                    )}
                  </span>
                  {label}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
