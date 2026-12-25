# TECHORA

> Technology, beautifully simplified.

TECHORA is a **frontend-only React e-commerce portfolio project** — a polished,
responsive storefront showcase built with modern tooling. It is a design and
engineering demonstration, **not a live retailer**: all product data is mock,
the cart/wishlist persist in `localStorage`, checkout is simulated, and the
contact form is the only feature wired to a real external service
(Web3Forms).

## Purpose & positioning

- Portfolio piece demonstrating: responsive layout engineering, React state
  architecture, client-side routing, filtering/sorting systems, form
  validation, SEO, and performance practices (route-level code splitting,
  lazy images, graceful asset fallbacks).
- All copy is honest about its demo nature — checkout, orders, newsletter,
  and product data are explicitly labeled as demonstrations.

## Main features

- Homepage with hero, categories, featured/new-arrival/best-seller product
  sections, promo banner, brand section, and newsletter UI
- Full shop experience: text search, category pages, brand filters, dual
  price-range slider, rating & stock filters, 7 sort modes, grid/list views,
  pagination, page-size selector, active-filter chips, mobile filter drawer
- Product quick view modal and full product details page (gallery, lightbox,
  quantity selector, tabs for description/specs/box contents, related products)
- Cart with quantity steppers, stock caps, free-shipping progress, and
  shared totals calculation
- Wishlist with sorting and quick view
- Simulated checkout: grouped shipping form with validation, payment method
  selection (COD / demo card), order summary, order confirmation page
- Global search overlay in the navbar with suggestions, recent & popular
  searches, keyboard navigation
- Contact page with real contact channels and a working Web3Forms form
- About page, offers page, 404 page, floating WhatsApp button, toast system

## Tech stack

| Layer | Technology |
|---|---|
| Framework | React 19 |
| Build tool | Vite 8 (`@vitejs/plugin-react`, Rolldown) |
| Styling | Tailwind CSS v4 (`@tailwindcss/vite`, CSS-first `@theme` tokens) |
| Routing | React Router 7 (`BrowserRouter`) |
| Animation | Framer Motion 15 (`MotionConfig reducedMotion="user"`) |
| Icons | lucide-react + inline SVG brand icons |
| Linting | oxlint |
| Image pipeline (dev-only) | `sharp` + helper scripts in `scripts/` |

## Installation

Requirements: Node.js 20+ and npm.

```bash
npm install
```

## Local development

```bash
npm run dev        # start Vite dev server (default http://localhost:5173)
npm run build      # production build → dist/
npm run preview    # serve the production build locally
npm run lint       # oxlint
```

## Routes

| Route | Page |
|---|---|
| `/` | Home |
| `/shop` | Shop (all products) |
| `/smartphones` `/laptops` `/accessories` | Dedicated category landing pages (custom heroes) |
| `/headphones` `/smartwatches` `/tablets` | Category pages (shared Shop layout) |
| `/offers` | Discounted products only |
| `/product/:id` | Product details |
| `/cart` | Shopping cart |
| `/wishlist` | Wishlist |
| `/checkout` | Checkout (redirects to `/cart` when empty) |
| `/order-success` | Order confirmation (sessionStorage-backed) |
| `/search?q=…` | Search results |
| `/about` | About |
| `/contact` | Contact |
| `*` | 404 Not Found |

All routes are client-side; direct navigation and refresh work in dev. For
static hosting, configure SPA fallback (serve `index.html` for unknown paths).

## Project structure

```
TECHORA/
├── index.html                  # SEO/meta shell
├── vite.config.js
├── public/
│   ├── favicon.svg
│   ├── robots.txt
│   ├── sitemap.xml             # ⚠ placeholder domain — update before deploy
│   └── images/                 # all local imagery (see "Image organization")
├── scripts/                    # dev-only asset helpers (image fetch/compose)
└── src/
    ├── main.jsx                # React entry
    ├── App.jsx                 # routes, layout shell, lazy page imports
    ├── index.css               # Tailwind v4 @theme tokens + utilities
    ├── components/
    │   ├── layout/             # Header, Footer, MobileBottomNav,
    │   │                       # GlobalSearch, WhatsAppFloat
    │   ├── products/           # ProductSection (homepage sections)
    │   └── ui/                 # Button, Logo, ProductCard, ShopImage,
    │                           # QuickViewModal, SectionHeading, Toast,
    │                           # socialIcons
    ├── data/                   # products, categories, image maps, heroes
    ├── pages/                  # one folder per route (see Routes)
    │   └── Shop/               # Shop + hooks/useShopFilters + components
    ├── sections/               # homepage sections (Hero, Categories, …)
    ├── store/shopStore.js      # cart/wishlist store (localStorage)
    └── utils/                  # cn, cartTotals, search, seo
```

## Data architecture

- **`src/data/products.js`** — single source of truth for the 18-product
  catalog. Each product: `id`, `name`, `brand`, `category`, `price` (EGP),
  `oldPrice` (nullable), `rating`, `reviews`, `badge`, `image`, `description`,
  `stock`, `isNew`, `isBestSeller`, `popularity`. Helpers: `getProduct`,
  `getProductsByIds`, `formatPrice` (`EGP X,XXX`), `FEATURED_IDS`,
  `NEW_ARRIVAL_IDS`, `BEST_SELLER_IDS`, `CATEGORY_OPTIONS`, `BRAND_OPTIONS`,
  `PRICE_BOUNDS`.
- **`src/data/categories.js`** — 6 categories: smartphones, laptops,
  headphones, smartwatches, tablets, accessories.
- Prices are EGP integers, centrally defined — never hardcode prices in
  components. Prices were reviewed against Egyptian retail (see
  `PROJECT_REPORT.md` §E); a few newer models remain estimates.
- Discounts derive from `oldPrice > price`; percentage badges compute
  automatically.

## Cart & Wishlist

- `src/store/shopStore.js` — tiny external store (`useSyncExternalStore`),
  persisted to `localStorage` key `techora-shop-v1` as `{ cart, wishlist }`.
  Cart maps `productId → qty`; wishlist is an ordered `id[]`.
- Actions: `addToCart`, `removeFromCart`, `setCartQty` (qty ≤ 0 removes),
  `toggleWishlist`. All writes persist and notify subscribers.
- Totals: `src/utils/cartTotals.js` → `computeCartTotals(items)` returns
  `{ itemCount, subtotal, discount, shipping, total }`.
  Free shipping ≥ EGP 5,000, else flat EGP 150 — used identically by Cart,
  Checkout summary, and Order Success.

## Checkout & order flow

1. `/checkout` redirects to `/cart` when the cart is empty.
2. `ShippingForm` (grouped: Contact Details / Delivery Address / Delivery
   Notes) validates via `validation.js` — required fields, email regex,
   phone 7–15 digits.
3. `PaymentMethod` offers `cod` and `demo-card` (no real processing).
4. On submit, stock/qty is re-validated, an order object is written to
   `sessionStorage` key `techora-demo-order` (ref `TX-XXXX-XXXX`), then
   navigate to `/order-success`.
5. `OrderSuccess` renders `OrderConfirmation` once, then removes the ordered
   items from the cart (idempotent `cartCleared` flag survives refresh).
   Direct visit without an order shows an empty state.

## Search, filters, sorting, pagination

- `useShopFilters.js` powers `/shop`, category pages, `/offers`, and
  `/search`. AND across filter groups, OR within brands; query matches
  name+brand+category.
- Sorts: featured (popularity), newest, price ↑/↓, rating, best selling,
  discount ↓. `/offers` pre-filters `oldPrice` discounts and defaults sort to
  discount; category routes lock the category filter.
- Pagination: page size 9/12/24, windowed page buttons, page clamps when
  filters shrink results. Active filters render as removable chips.
- Global navbar search (`GlobalSearch.jsx`) shows live suggestions, recent
  searches (`techora-recent-searches`, max 5) and popular terms; submit →
  `/search?q=…`. `/search` keeps `?q=` bidirectionally synced with filters.

## Contact form & Web3Forms

`src/pages/Contact/Contact.jsx` posts `FormData` to
`https://api.web3forms.com/submit` with fields `access_key`, `name`, `email`,
`subject`, `message`, `from_name`, and a hidden `botcheck` honeypot.
States: disabled submit while sending, success banner + form reset only on
`success:true`, inline error banner + toast on failure. Client-side
validation (required fields, email regex, ≥10-char message) runs first.

Setup:

```bash
# copy the template, then fill in your own Web3Forms key
cp .env.example .env.local
# .env.local (gitignored via *.local)
VITE_WEB3FORMS_ACCESS_KEY=your-web3forms-key
```

The same variable must be set in the production host's environment. Vite
exposes `VITE_*` vars to the client bundle — the Web3Forms access key is a
public key by design, but treat it as spam-bait, not a secret.

## Environment variables

| Variable | Required | Purpose |
|---|---|---|
| `VITE_WEB3FORMS_ACCESS_KEY` | For contact form | Web3Forms public access key |

`.env.local` exists locally and is covered by `*.local` in `.gitignore`.
Never commit real keys.

## Image organization

All imagery is local under `public/images/` — **no remote URLs, no generated
assets at runtime**:

```
images/
├── brand/techora-logo.png            # logo asset (currently unused in UI —
│                                     #   navbar/footer use textOnly Logo)
├── home/                             # homepage-only overrides
│   ├── hero/techora-hero.png (+ -centered fallback)
│   ├── categories/category-*.png      # 3 of 6 present; rest fall back
│   ├── featured/featured-*.png        # 3 of 4 present
│   ├── new-arrivals/                  # 2 of 4 mapped + 1 unsplash jpg
│   └── banners/promo-upgrade.png      # MISSING → falls back to product img
├── pages/<page>/<page>-hero.png       # smartphones/laptops/accessories/
│                                      #   offers/about heroes (all present)
├── pages/about/
│   ├── about-hero.png
│   ├── smartphones-category.png       # present
│   ├── laptops-category.png           # MISSING → falls back to category img
│   └── what-we-offer/*.png            # ALL 4 MISSING → fallback per card
└── products/<category>/               # catalog PNGs + -detail.png pairs,
                                       #   plus per-product .webp overrides
    └── shop/<category>/<id>.webp      # preferred shop imagery (17 files)
```

Mapping modules (all in `src/data/`): `homepageImages.js`,
`pageHeroes.js`, `aboutOfferImages.js`, `shopImages.js` (+ `shopImageSrc()`).

**Fallback chain** (verified): `ShopImage` → shop `.webp` → `product.image`
PNG → text placeholder. Homepage `ProductCard` → `imageOverrides` →
`product.image` → text. Hero images → staged source list → neutral
placeholder div. Category/offer images → `onError` swap to category image.
Nothing renders a broken-image icon.

## Responsive design

- Mobile-first Tailwind: `grid-cols-1` base, `sm:` 640px, `md:` 768px,
  `lg:` 1024px, `xl:` 1280px; `min-[480px]` used for 2-col product grids.
- Header: compact mobile bar + drawer; desktop grid bar; search opens an
  overlay panel (never resizes header).
- `MobileBottomNav` fixed bar (<lg) with cart/wishlist badges; `WhatsAppFloat`
  clears it via bottom offset + safe-area padding.
- Mobile filter drawer in ShopToolbar; category `<select>` replaces sidebar
  on <lg.
- Product cards: single column <480px (fixes crowding), 2 cols ≥480px.
- Checkout/Cart: single column → sticky summary at lg.
- Hero perks stack vertically <md with fixed label width for icon alignment.

## Known limitations

- Frontend-only: no backend, database, auth, or real orders/payments.
- Newsletter form is UI-only (honestly labeled "Demo only").
- `sitemap.xml` uses a placeholder domain.
- Contact form depends on Web3Forms availability; failures show an error
  state (no retry queue).
- Product reviews/ratings/stock are static mock data.
- `techora-bundle` has `stock: 0` (intentional — exercises sold-out UI).
- Canonical URLs are path-relative (no configured production domain).
- `scripts/` asset pipeline is dev-only and not part of the app build.

## Testing status

- `npm run build` — passing (route-level code splitting active).
- `npm run lint` (oxlint) — 3 pre-existing benign warnings only
  (Header/Toast export rules, Header set-state-in-effect).
- Manual/live verification performed during development: shop filters,
  search, cart/wishlist persistence, checkout validation, order success,
  contact form (real Web3Forms submission confirmed), responsive spot-checks.
- No automated test suite exists — **Not Implemented**.

## Deployment

```bash
npm run build          # → dist/
# deploy dist/ to any static host (Netlify, Vercel, GitHub Pages, nginx)
```\n
Checklist before deploy:

1. Set `VITE_WEB3FORMS_ACCESS_KEY` in the host's env config and rebuild.
2. Replace `techora.example.com` in `public/sitemap.xml` with the real origin.
3. Configure SPA fallback so deep links (`/product/x`, `/shop`) serve
   `index.html`.
4. Optionally add an `og:image`/`twitter:image` once a branded share image
   exists (currently `summary` card, no image).
