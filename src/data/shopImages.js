// Centralized image mapping for Shop product photography.
// Images are stored locally under /images/shop/<category>/<product-id>.<ext>.
// Products without a manually supplied image fall back to product.image.

export const SHOP_PRODUCT_IMAGES = {
  // Smartphones
  'iphone-16-pro': '/images/shop/smartphones/iphone-16-pro.webp',
  'galaxy-s25-ultra': '/images/shop/smartphones/galaxy-s25-ultra.webp',
  'pixel-10-pro': '/images/shop/smartphones/pixel-10-pro.webp',
  'galaxy-a55': '/images/shop/smartphones/galaxy-a55.webp',

  // Laptops
  'macbook-pro-14': '/images/shop/laptops/macbook-pro-14.webp',
  'thinkpad-x1-carbon': '/images/shop/laptops/thinkpad-x1-carbon.webp',
  'dell-xps-14': '/images/shop/laptops/dell-xps-14.webp',

  // Headphones
  'sony-wh1000xm5': '/images/shop/headphones/sony-wh1000xm5.webp',
  'airpods-max': '/images/shop/headphones/airpods-max.webp',
  'jbl-tour-one-m2': '/images/shop/headphones/jbl-tour-one-m2.webp',

  // Smartwatches
  'apple-watch-ultra-2': '/images/shop/smartwatches/apple-watch-ultra-2.webp',
  'apple-watch-se': '/images/shop/smartwatches/apple-watch-se.webp',

  // Tablets
  'ipad-pro-13': '/images/shop/tablets/ipad-pro-13.webp',
  'galaxy-tab-s10': '/images/shop/tablets/galaxy-tab-s10.webp',

  // Accessories
  'mx-keys-keyboard': '/images/shop/accessories/mx-keys-keyboard.webp',
  'k380-keyboard': '/images/shop/accessories/k380-keyboard.webp',
  'sandisk-flash-128': '/images/shop/accessories/sandisk-flash-128.webp',
  'techora-bundle': '/images/shop/accessories/techora-bundle.webp',
}

// Primary shop image for a product: the manually supplied shop asset when
// mapped, otherwise the product's existing neutral image.
export function shopImageSrc(product) {
  return SHOP_PRODUCT_IMAGES[product?.id] || product?.image || ''
}
