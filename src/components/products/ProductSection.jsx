import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import SectionHeading from '../ui/SectionHeading.jsx'
import ProductCard from '../ui/ProductCard.jsx'
import QuickViewModal from '../ui/QuickViewModal.jsx'
import { cn } from '../../utils/cn.js'

export default function ProductSection({
  eyebrow,
  title,
  subtitle,
  products,
  viewAllTo = '/shop',
  dark = false,
  className,
  imageOverrides,
}) {
  const [quickView, setQuickView] = useState(null)

  return (
    <section className={cn('py-16 sm:py-20 lg:py-24', className)}>
      <div className="container-x">
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow={eyebrow}
            title={title}
            subtitle={subtitle}
            align="left"
            dark={dark}
          />
          <Link
            to={viewAllTo}
            className={cn(
              'group inline-flex shrink-0 items-center gap-1.5 text-sm font-bold transition-colors',
              dark
                ? 'text-sky-400 hover:text-sky-300'
                : 'text-primary hover:text-primary-hover'
            )}
          >
            View All
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              image={imageOverrides?.[product.id]}
              onQuickView={() => setQuickView(product)}
            />
          ))}
        </div>
      </div>

      <QuickViewModal
        product={quickView}
        image={quickView ? imageOverrides?.[quickView.id] : undefined}
        onClose={() => setQuickView(null)}
      />
    </section>
  )
}
