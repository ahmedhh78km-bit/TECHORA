// Central product catalog for TECHORA.
// Field notes: `reviews`/`oldPrice`/`badge` are consumed by the homepage
// ProductCard; `description`/`stock`/`isNew`/`isBestSeller`/`popularity`
// power the Shop page filters and sorting.

const p = (product) => ({
  oldPrice: null,
  rating: 4.5,
  reviews: 500,
  badge: null,
  description: '',
  stock: 10,
  isNew: false,
  isBestSeller: false,
  popularity: 50,
  ...product,
})

export const PRODUCTS = [
  // ---------- Smartphones ----------
  p({
    id: 'iphone-16-pro',
    name: 'iPhone 16 Pro',
    brand: 'Apple',
    category: 'smartphones',
    price: 68999,
    oldPrice: 76999,
    rating: 4.9,
    reviews: 2314,
    badge: 'SALE',
    image: '/images/products/smartphones/smartphones-01.png',
    description:
      'The ultimate iPhone with a powerful A18 Pro chip, pro camera system, and an all-day battery in a durable titanium design.',
    stock: 14,
    popularity: 98,
  }),
  p({
    id: 'galaxy-s25-ultra',
    name: 'Galaxy S25 Ultra',
    brand: 'Samsung',
    category: 'smartphones',
    price: 66999,
    rating: 4.8,
    reviews: 1876,
    image: '/images/products/smartphones/smartphones-04.png',
    description:
      'Samsung flagship with a 200MP camera, S Pen built in, and a stunning Dynamic AMOLED display.',
    stock: 9,
    popularity: 95,
  }),
  p({
    id: 'pixel-10-pro',
    name: 'Pixel 10 Pro',
    brand: 'Google',
    category: 'smartphones',
    price: 52999,
    rating: 4.6,
    reviews: 642,
    badge: 'NEW',
    isNew: true,
    image: '/images/products/smartphones/smartphones-03.png',
    description:
      'Google intelligence at its best — pro cameras, Gemini AI features, and seven years of updates.',
    stock: 22,
    popularity: 80,
  }),
  p({
    id: 'galaxy-a55',
    name: 'Galaxy A55 5G',
    brand: 'Samsung',
    category: 'smartphones',
    price: 18999,
    oldPrice: 21999,
    rating: 4.3,
    reviews: 1104,
    badge: 'SALE',
    image: '/images/products/smartphones/smartphones-02.png',
    description:
      'A premium mid-range smartphone with a 120Hz Super AMOLED display, 50MP camera, and 5G.',
    stock: 31,
    popularity: 62,
  }),

  // ---------- Laptops ----------
  p({
    id: 'macbook-pro-14',
    name: 'MacBook Pro 14″',
    brand: 'Apple',
    category: 'laptops',
    price: 119999,
    oldPrice: 129999,
    rating: 4.9,
    reviews: 1543,
    badge: 'SALE',
    image: '/images/products/laptops/laptops-01.png',
    description:
      'Serious power in a portable package — M4 chip, Liquid Retina XDR display, and all-day battery life.',
    stock: 7,
    popularity: 96,
  }),
  p({
    id: 'thinkpad-x1-carbon',
    name: 'ThinkPad X1 Carbon Gen 13',
    brand: 'Lenovo',
    category: 'laptops',
    price: 89999,
    rating: 4.7,
    reviews: 418,
    badge: 'NEW',
    isNew: true,
    image: '/images/products/laptops/laptops-02.png',
    description:
      'The business-class ultrabook — featherlight carbon chassis, military-grade durability, and all-day endurance.',
    stock: 12,
    popularity: 74,
  }),
  p({
    id: 'dell-xps-14',
    name: 'XPS 14',
    brand: 'Dell',
    category: 'laptops',
    price: 109999,
    rating: 4.6,
    reviews: 764,
    isBestSeller: true,
    image: '/images/products/laptops/laptops-03.png',
    description:
      'InfinityEdge display, premium aluminum build, and Intel Core Ultra performance for creators.',
    stock: 6,
    popularity: 85,
  }),

  // ---------- Headphones & Audio ----------
  p({
    id: 'sony-wh1000xm5',
    name: 'WH-1000XM5',
    brand: 'Sony',
    category: 'headphones',
    price: 17499,
    oldPrice: 19999,
    rating: 4.7,
    reviews: 3208,
    badge: 'SALE',
    isBestSeller: true,
    image: '/images/products/headphones/headphones-01.png',
    description:
      'Industry-leading noise cancellation, 30-hour battery, and crystal-clear call quality in a featherlight design.',
    stock: 18,
    popularity: 97,
  }),
  p({
    id: 'airpods-max',
    name: 'AirPods Max',
    brand: 'Apple',
    category: 'headphones',
    price: 32999,
    rating: 4.5,
    reviews: 1290,
    badge: 'NEW',
    isNew: true,
    image: '/images/products/headphones/headphones-02.png',
    description:
      'Apple spatial audio with dynamic head tracking, premium knit mesh canopy, and exceptional soundstage.',
    stock: 5,
    popularity: 78,
  }),
  p({
    id: 'jbl-tour-one-m2',
    name: 'Tour One M2',
    brand: 'JBL',
    category: 'headphones',
    price: 13999,
    oldPrice: 16999,
    rating: 4.4,
    reviews: 1562,
    badge: 'SALE',
    image: '/images/products/headphones/headphones-03.png',
    description:
      'Adaptive noise cancelling over-ears with smart ambient mode and 50 hours of playtime.',
    stock: 26,
    popularity: 70,
  }),

  // ---------- Smart Watches ----------
  p({
    id: 'apple-watch-ultra-2',
    name: 'Apple Watch Ultra 2',
    brand: 'Apple',
    category: 'smartwatches',
    price: 36999,
    rating: 4.8,
    reviews: 977,
    badge: 'NEW',
    isNew: true,
    image: '/images/products/smartwatches/smartwatches-01.png',
    description:
      'The most rugged Apple Watch ever — titanium case, dual-frequency GPS, and a brighter always-on display.',
    stock: 8,
    popularity: 88,
  }),
  p({
    id: 'apple-watch-se',
    name: 'Apple Watch SE (GPS)',
    brand: 'Apple',
    category: 'smartwatches',
    price: 19999,
    rating: 4.7,
    reviews: 3411,
    isBestSeller: true,
    image: '/images/products/smartwatches/smartwatches-02.png',
    description:
      'Essential health and fitness features, crash detection, and 18-hour battery in a lightweight design.',
    stock: 20,
    popularity: 92,
  }),

  // ---------- Tablets ----------
  p({
    id: 'ipad-pro-13',
    name: 'iPad Pro 13″ M4',
    brand: 'Apple',
    category: 'tablets',
    price: 74999,
    rating: 4.9,
    reviews: 2087,
    isBestSeller: true,
    image: '/images/products/tablets/tablets-01.png',
    description:
      'The thinnest iPad ever with the blazing M4 chip, tandem OLED display, and desktop-class apps.',
    stock: 10,
    popularity: 90,
  }),
  p({
    id: 'galaxy-tab-s10',
    name: 'Galaxy Tab S10 Ultra',
    brand: 'Samsung',
    category: 'tablets',
    price: 54999,
    oldPrice: 59999,
    rating: 4.6,
    reviews: 534,
    badge: 'SALE',
    image: '/images/products/tablets/tablets-02.png',
    description:
      'A massive 14.6″ Dynamic AMOLED screen with S Pen included — made for work and play.',
    stock: 11,
    popularity: 76,
  }),

  // ---------- Accessories ----------
  p({
    id: 'mx-keys-keyboard',
    name: 'MX Keys Keyboard',
    brand: 'Logitech',
    category: 'accessories',
    price: 8999,
    rating: 4.8,
    reviews: 4210,
    isBestSeller: true,
    image: '/images/products/accessories/accessories-02.png',
    description:
      'Perfect-stroke keys, smart backlighting, and multi-device pairing for a flawless typing experience.',
    stock: 40,
    popularity: 94,
  }),
  p({
    id: 'k380-keyboard',
    name: 'K380 Multi-Device Keyboard',
    brand: 'Logitech',
    category: 'accessories',
    price: 4999,
    rating: 4.4,
    reviews: 1893,
    image: '/images/products/accessories/accessories-01.png',
    description:
      'Compact wireless keyboard that switches between three devices instantly — phone, tablet, and laptop.',
    stock: 55,
    popularity: 66,
  }),
  p({
    id: 'sandisk-flash-128',
    name: 'Ultra USB 3.0 Flash Drive 128GB',
    brand: 'SanDisk',
    category: 'accessories',
    price: 1299,
    oldPrice: 1599,
    rating: 4.5,
    reviews: 5620,
    badge: 'SALE',
    image: '/images/products/accessories/accessories-03-usb.png',
    description:
      'Pocket-sized storage with up to 130MB/s read speeds — backed up and ready to go.',
    stock: 120,
    popularity: 71,
  }),
  p({
    id: 'techora-bundle',
    name: 'Tech Essentials Bundle',
    brand: 'TECHORA',
    category: 'accessories',
    price: 39999,
    oldPrice: 44999,
    rating: 4.9,
    reviews: 386,
    badge: 'NEW',
    isNew: true,
    image: '/images/products/accessories/techora-bundle.png',
    description:
      'Our signature bundle: premium smartphone, laptop, headphones, and smartwatch — curated and discounted together.',
    stock: 0,
    popularity: 60,
  }),
]

export const FEATURED_IDS = [
  'iphone-16-pro',
  'galaxy-s25-ultra',
  'macbook-pro-14',
  'sony-wh1000xm5',
]
export const NEW_ARRIVAL_IDS = [
  'pixel-10-pro',
  'thinkpad-x1-carbon',
  'airpods-max',
  'apple-watch-ultra-2',
]
export const BEST_SELLER_IDS = [
  'ipad-pro-13',
  'dell-xps-14',
  'jbl-tour-one-m2',
  'apple-watch-se',
]

export function getProductsByIds(ids) {
  return ids.map((id) => PRODUCTS.find((p) => p.id === id)).filter(Boolean)
}

export function formatPrice(value) {
  return `EGP ${value.toLocaleString('en-US')}`
}

export const CATEGORY_OPTIONS = [
  { value: 'all', label: 'All Categories' },
  { value: 'smartphones', label: 'Smartphones' },
  { value: 'laptops', label: 'Laptops' },
  { value: 'headphones', label: 'Headphones & Audio' },
  { value: 'smartwatches', label: 'Smart Watches' },
  { value: 'tablets', label: 'Tablets' },
  { value: 'accessories', label: 'Accessories' },
]

export const BRAND_OPTIONS = [...new Set(PRODUCTS.map((p) => p.brand))].sort()

export const PRICE_BOUNDS = (() => {
  const prices = PRODUCTS.map((p) => p.price)
  return { min: Math.min(...prices), max: Math.max(...prices) }
})()

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id)
}
