import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { getProduct, PRODUCTS } from '../../data/products.js'
import { CATEGORIES } from '../../data/categories.js'
import { PRODUCT_SPECS, BOX_CONTENTS } from './productSpecs.js'
import ProductGallery from './components/ProductGallery.jsx'
import ProductInfo from './components/ProductInfo.jsx'
import ProductTabs from './components/ProductTabs.jsx'
import ShopProductCard from '../Shop/components/ShopProductCard.jsx'
import ShopQuickView from '../Shop/components/ShopQuickView.jsx'
import SectionHeading from '../../components/ui/SectionHeading.jsx'
import NotFound from '../NotFound.jsx'
import { setPageMeta } from '../../utils/seo.js'

export default function ProductDetails() {
  const { id } = useParams()
  const product = getProduct(id)
  const [quickView, setQuickView] = useState(null)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  useEffect(() => {
    if (product) {
      setPageMeta(product.name, product.description)
    }
  }, [product])

  if (!product) {
    return <NotFound />
  }

  const category = CATEGORIES.find((c) => c.id === product.category)
  const related = PRODUCTS.filter(
    (p) => p.id !== product.id && p.category === product.category
  ).slice(0, 4)
  const specs = PRODUCT_SPECS[product.id]
  const boxContents = BOX_CONTENTS[product.id]

  const crumbs = [
    { label: 'Home', to: '/' },
    { label: 'Shop', to: '/shop' },
    ...(category
      ? [{ label: category.name, to: `/shop?category=${category.id}` }]
      : []),
    { label: product.name, to: null },
  ]

  return (
    <div className="bg-bg">
      <div className="container-x py-6 sm:py-8">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb">
          <ol className="flex flex-wrap items-center gap-1 text-sm text-text-secondary">
            {crumbs.map((crumb, i) => (
              <li key={crumb.label} className="flex items-center gap-1">
                {i > 0 && (
                  <ChevronRight className="h-3.5 w-3.5 text-border" aria-hidden="true" />
                )}
                {crumb.to ? (
                  <Link to={crumb.to} className="transition-colors hover:text-primary">
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="max-w-[200px] truncate font-medium text-text sm:max-w-xs">
                    {crumb.label}
                  </span>
                )}
              </li>
            ))}
          </ol>
        </nav>

        {/* Main layout */}
        <div className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductGallery product={product} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          >
            <ProductInfo product={product} />
          </motion.div>
        </div>

        {/* Tabs */}
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 border-t border-border pt-8"
        >
          <ProductTabs product={product} specs={specs} boxContents={boxContents} />
        </motion.section>

        {/* Related products */}
        {related.length > 0 && (
          <section className="mt-10 pb-4">
            <SectionHeading
              eyebrow="You may also like"
              title="Related Products"
              subtitle={`More ${category?.name.toLowerCase() ?? 'products'} from TECHORA.`}
            />
            <div className="mt-8 grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 sm:gap-5 lg:grid-cols-4">
              {related.map((p) => (
                <ShopProductCard
                  key={p.id}
                  product={p}
                  onQuickView={() => setQuickView(p)}
                />
              ))}
            </div>
          </section>
        )}
      </div>

      <ShopQuickView product={quickView} onClose={() => setQuickView(null)} />
    </div>
  )
}
