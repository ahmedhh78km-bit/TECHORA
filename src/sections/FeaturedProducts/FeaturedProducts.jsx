import ProductSection from '../../components/products/ProductSection.jsx'
import { getProductsByIds, FEATURED_IDS } from '../../data/products.js'
import { HOME_PRODUCT_IMAGES } from '../../data/homepageImages.js'

export default function FeaturedProducts() {
  return (
    <ProductSection
      eyebrow="Featured"
      title="Featured Products"
      subtitle="Handpicked technology worth experiencing."
      products={getProductsByIds(FEATURED_IDS)}
      viewAllTo="/shop"
      className="bg-bg-secondary"
      imageOverrides={HOME_PRODUCT_IMAGES}
    />
  )
}
