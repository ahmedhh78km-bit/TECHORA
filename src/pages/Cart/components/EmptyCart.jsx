import { motion } from 'framer-motion'
import { ShoppingBag } from 'lucide-react'
import { Button } from '../../../components/ui/Button.jsx'

export default function EmptyCart() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center rounded-3xl border border-border bg-white px-6 py-16 text-center sm:py-20"
    >
      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-light-blue">
        <ShoppingBag className="h-9 w-9 text-primary" aria-hidden="true" />
      </div>
      <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-text">
        Your cart is waiting for something great.
      </h2>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-text-secondary">
        Looks like you haven't added anything yet. Explore the collection and
        find the tech that fits your lifestyle.
      </p>
      <Button to="/shop" size="lg" className="mt-8">
        Explore Collection
      </Button>
    </motion.div>
  )
}
