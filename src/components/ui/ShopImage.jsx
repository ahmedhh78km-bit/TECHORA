import { useState } from 'react'
import { SHOP_PRODUCT_IMAGES } from '../../data/shopImages.js'
import { cn } from '../../utils/cn.js'

/**
 * Product image that prefers the manually supplied shop asset
 * (/images/shop/...) and falls back to the product's existing image,
 * then to `fallback` content if both fail to load.
 */
export default function ShopImage({ product, className, alt = '', fallback = null }) {
  const shopSrc = SHOP_PRODUCT_IMAGES[product?.id]
  const [failedShop, setFailedShop] = useState(false)
  const [failedBase, setFailedBase] = useState(false)
  const [lastId, setLastId] = useState(product?.id)

  // Reset failure state when a different product is rendered
  if (product?.id !== lastId) {
    setLastId(product?.id)
    setFailedShop(false)
    setFailedBase(false)
  }

  if (failedBase) return fallback

  const src = shopSrc && !failedShop ? shopSrc : product?.image
  if (!src) return fallback

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => (src === shopSrc ? setFailedShop(true) : setFailedBase(true))}
      className={cn('object-contain', className)}
    />
  )
}
