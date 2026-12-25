import { Suspense, lazy } from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import Header from './components/layout/Header.jsx'
import Footer from './components/layout/Footer.jsx'
import MobileBottomNav from './components/layout/MobileBottomNav.jsx'
import WhatsAppFloat from './components/layout/WhatsAppFloat.jsx'
import { ToastProvider } from './components/ui/Toast.jsx'
import Home from './pages/Home.jsx'

// Route-level code splitting — non-home pages load on demand
const Shop = lazy(() => import('./pages/Shop/Shop.jsx'))
const ProductDetails = lazy(() => import('./pages/ProductDetails/ProductDetails.jsx'))
const Cart = lazy(() => import('./pages/Cart/Cart.jsx'))
const Wishlist = lazy(() => import('./pages/Wishlist/Wishlist.jsx'))
const Checkout = lazy(() => import('./pages/Checkout/Checkout.jsx'))
const OrderSuccess = lazy(() => import('./pages/OrderSuccess/OrderSuccess.jsx'))
const Search = lazy(() => import('./pages/Search/Search.jsx'))
const About = lazy(() => import('./pages/About/About.jsx'))
const Contact = lazy(() => import('./pages/Contact/Contact.jsx'))
const NotFound = lazy(() => import('./pages/NotFound.jsx'))
import { PAGE_HERO_IMAGES } from './data/pageHeroes.js'
import { CATEGORIES } from './data/categories.js'

// Dedicated landing experiences for primary navbar categories
const CATEGORY_PAGES = {
  smartphones: {
    pageTitle: 'Smartphones — TECHORA',
    hero: {
      eyebrow: 'Smartphones',
      title: 'Find Your Perfect',
      accent: 'Smartphone.',
      subtitle:
        'Discover premium smartphones engineered for speed, camera excellence, and all-day reliability — curated by TECHORA.',
      countNoun: 'smartphones',
      countSingular: 'smartphone',
      image: PAGE_HERO_IMAGES.smartphones,
      imageAlt: 'Premium smartphone',
    },
  },
  laptops: {
    pageTitle: 'Laptops — TECHORA',
    hero: {
      eyebrow: 'Laptops',
      title: 'Power Your',
      accent: 'Productivity.',
      subtitle:
        'From featherlight ultrabooks to creator powerhouses — find the laptop that keeps pace with your ambition.',
      countNoun: 'laptops',
      countSingular: 'laptop',
      image: PAGE_HERO_IMAGES.laptops,
      imageAlt: 'Premium laptop',
    },
  },
  accessories: {
    pageTitle: 'Accessories — TECHORA',
    hero: {
      eyebrow: 'Accessories',
      title: 'The Perfect',
      accent: 'Tech Essentials.',
      subtitle:
        'Keyboards, storage, and everyday carry — the thoughtful details that complete your setup.',
      countNoun: 'accessories',
      countSingular: 'accessory',
      image: PAGE_HERO_IMAGES.accessories,
      imageAlt: 'Tech accessories',
    },
  },
}

const GENERIC_CATEGORY_ROUTES = [
  'headphones',
  'smartwatches',
  'tablets',
]

export default function App() {
  return (
    <ToastProvider>
      <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <div className="flex min-h-screen flex-col bg-bg">
          <Header />
          <main className="flex-1 pb-16 lg:pb-0">
            <Suspense
              fallback={
                <div className="flex min-h-[50vh] items-center justify-center">
                  <div className="h-10 w-10 animate-spin rounded-full border-4 border-border border-t-primary" />
                </div>
              }
            >
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop key="shop" />} />
              <Route path="/product/:id" element={<ProductDetails />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/wishlist" element={<Wishlist />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/order-success" element={<OrderSuccess />} />
              <Route path="/search" element={<Search />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              {Object.entries(CATEGORY_PAGES).map(([slug, config]) => (
                <Route
                  key={slug}
                  path={`/${slug}`}
                  element={
                    <Shop
                      key={`category-${slug}`}
                      initialCategory={slug}
                      pageTitle={config.pageTitle}
                      hero={config.hero}
                    />
                  }
                />
              ))}
              {GENERIC_CATEGORY_ROUTES.map((category) => {
                const cat = CATEGORIES.find((c) => c.id === category)
                return (
                  <Route
                    key={category}
                    path={`/${category}`}
                    element={
                      <Shop
                        key={`category-${category}`}
                        initialCategory={category}
                        pageTitle={`${cat?.name ?? category} — TECHORA`}
                      />
                    }
                  />
                )
              })}
              <Route
                path="/offers"
                element={
                  <Shop
                    key="offers"
                    offersOnly
                    pageTitle="Offers — TECHORA"
                    hero={{
                      eyebrow: 'Offers',
                      title: 'Exclusive Deals.',
                      accent: 'Exceptional Technology.',
                      subtitle:
                        'Genuine discounts on premium tech — every deal verified against our catalog. Real savings, no gimmicks.',
                      countNoun: 'deals',
                      countSingular: 'deal',
                      image: PAGE_HERO_IMAGES.offers,
                      imageAlt: 'TECHORA exclusive offers',
                    }}
                  />
                }
              />
              <Route path="*" element={<NotFound />} />
            </Routes>
            </Suspense>
          </main>
          <Footer />
          <MobileBottomNav />
          <WhatsAppFloat />
        </div>
      </BrowserRouter>
      </MotionConfig>
    </ToastProvider>
  )
}
