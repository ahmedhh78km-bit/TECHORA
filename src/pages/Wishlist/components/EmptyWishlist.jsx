import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { Button } from '../../../components/ui/Button.jsx'

export default function EmptyWishlist() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center rounded-3xl border border-border bg-white px-6 py-16 text-center sm:py-20"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-light-blue">
        <Heart className="h-9 w-9 text-primary" aria-hidden="true" />
      </div>
      <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-text">
        Your wishlist is looking a little empty.
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
        Save products you love by tapping the heart icon — they'll wait for you
        right here.
      </p>
      <Button to="/shop" size="lg" className="mt-8">
        Discover Products
      </Button>
    </motion.div>
  )
}
