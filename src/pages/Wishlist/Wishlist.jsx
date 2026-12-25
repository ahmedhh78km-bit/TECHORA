import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ChevronRight } from 'lucide-react'
import { useShop } from '../../store/shopStore.js'
import WishlistGrid from './components/WishlistGrid.jsx'
import EmptyWishlist from './components/EmptyWishlist.jsx'
import { setPageMeta } from '../../utils/seo.js'

export default function Wishlist() {
  const { wishlist } = useShop()

  useEffect(() => {
    window.scrollTo(0, 0)
    setPageMeta(
      'Wishlist',
      'Your saved TECHORA products — kept safe for later.'
    )
  }, [])

  return (
    <div className="bg-bg">
      <div className="container-x py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex items-center gap-1 text-sm text-text-secondary">
            <li>
              <Link to="/" className="transition-colors hover:text-primary">
                Home
              </Link>
            </li>
            <li className="flex items-center gap-1">
              <ChevronRight className="h-3.5 w-3.5 text-border" aria-hidden="true" />
              <span className="font-medium text-text">Wishlist</span>
            </li>
          </ol>
        </nav>

        {/* Header */}
        <div className="mt-6">
          <h1 className="text-2xl font-extrabold tracking-tight text-text sm:text-3xl">
            Your Wishlist
          </h1>
          <p className="mt-1.5 text-sm text-text-secondary sm:text-base">
            {wishlist.length > 0
              ? `${wishlist.length} saved product${wishlist.length !== 1 ? 's' : ''} — kept safe for later.`
              : 'Save products you love by tapping the heart icon.'}
          </p>
        </div>

        <div className="mt-8">
          {wishlist.length === 0 ? (
            <EmptyWishlist />
          ) : (
            <WishlistGrid wishlistIds={wishlist} />
          )}
        </div>
      </div>
    </div>
  )
}
