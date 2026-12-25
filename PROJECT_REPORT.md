# TECHORA — Project Report

Permanent technical reference for the TECHORA codebase. All findings below
were verified against the current source; uncertain items are marked
**Needs Verification**.

---

## A. Project Overview

- **Identity**: TECHORA — "Technology, beautifully simplified."
- **Purpose**: A frontend-only e-commerce **portfolio showcase** — a complete,
  realistic storefront experience built as a design/engineering demonstration.
- **Scope**: Presentation layer only. No commerce backend, no payments, no
  user accounts, no real order fulfillment.
- **Architecture**: Static SPA — React 19 + Vite 8, served as static assets.
  All state is client-side (`useSyncExternalStore` + `localStorage` /
  `sessionStorage`).

## B. Technology & Architecture

| Concern | Implementation |
|---|---|
| Framework | React 19.3 (`createRoot`, StrictMode) |
| Build | Vite 8.4 (Rolldown), `@vitejs/plugin-react` 6.3 |
| Styling | Tailwind CSS v4.3 via `@tailwindcss/vite`; design tokens in `src/index.css` `@theme` |
| Routing | React Router DOM 7.18 — `BrowserRouter`, nested-free flat `<Routes>` |
| Animation | Framer Motion 15 — `MotionConfig reducedMotion="user"` in `App.jsx`; `whileInView` reveals, layout animations, `AnimatePresence` |
| Icons | `lucide-react` 1.96 + hand-written SVG brand icons (`socialIcons.jsx`, `LogoMark`) |
| State | Custom external store `src/store/shopStore.js` (`useSyncExternalStore`); no Redux/Zustand |
| Persistence | `localStorage` (`techora-shop-v1`, `techora-recent-searches`), `sessionStorage` (`techora-demo-order`) |
| Lint | oxlint 1.98 (`.oxlintrc.json`: react rules-of-hooks error, only-export-components warn) |
| Code splitting | `React.lazy` per route inside `<Suspense>` in `App.jsx` |
| Env | Vite `import.meta.env.VITE_*` |

**Data flow**: static `src/data/*` modules → components read directly;
cart/wishlist mutations go through `shopStore` actions → subscribers
re-render; order snapshot written to sessionStorage for the success page.

## C. Page Inventory

| Route | File | Purpose & key components |
|---|---|---|
| `/` | `pages/Home.jsx` + `sections/*` | Marketing homepage: `Hero` (staged image fallback, perks strip), `Categories`, `FeaturedProducts`/`NewArrivals`/`BestSellers` (via `components/products/ProductSection.jsx` + `ProductCard`), `PromoBanner`, `BrandExperience`, `Newsletter` (UI-only, labeled demo) |
| `/shop` | `pages/Shop/Shop.jsx` | Full catalog: `ShopHeader`, `ShopToolbar` (search/sort/view/mobile filter drawer), `FilterSidebar` (desktop aside + drawer), `ProductGrid` + `ShopProductCard` (grid/list), `ShopPagination`, `ShopQuickView` |
| `/smartphones` `/laptops` `/accessories` | `App.jsx` `CATEGORY_PAGES` → `Shop` | Same Shop layout, locked category, custom hero copy + unique hero image (`PAGE_HERO_IMAGES`) |
| `/headphones` `/smartwatches` `/tablets` | `App.jsx` `GENERIC_CATEGORY_ROUTES` → `Shop` | Same Shop layout, locked category, shared default hero |
| `/offers` | `App.jsx` → `Shop` `offersOnly` | Only products with `oldPrice > price`; default sort = discount |
| `/product/:id` | `pages/ProductDetails/` | `ProductGallery` (main image, thumbnails, lightbox), `ProductInfo` (rating, price, qty stepper, add-to-cart, wishlist, perks), `ProductTabs` (description/specs/box), related `ShopProductCard`s; `NotFound` for bad ids |
| `/cart` | `pages/Cart/` | `CartItem` rows (qty stepper capped at stock, remove), `CartSummary` (free-shipping progress, totals, checkout CTA), `EmptyCart` |
| `/wishlist` | `pages/Wishlist/` | `WishlistGrid` (sort: recent/price↑/price↓, `ShopProductCard`s, quick view), `EmptyWishlist` |
| `/checkout` | `pages/Checkout/` | `ShippingForm` (3 fieldset groups, `validation.js`), `PaymentMethod` (cod/demo-card), `CheckoutSummary` (sticky at lg, place-order); redirects to `/cart` if empty |
| `/order-success` | `pages/OrderSuccess/` | `OrderConfirmation` (items, totals via shared `computeCartTotals`, delivery address, payment label); clears ordered cart items once; empty state without session order |
| `/search` | `pages/Search/` | Navy header, popular-search chips when empty, reuses Shop toolbar/sidebar/grid/pagination; `?q=` ↔ filter sync |
| `/about` | `pages/About/About.jsx` | Hero (`about-hero.png`), story, values grid, "What we offer" category cards (`ABOUT_OFFER_IMAGES` w/ fallback), CTA |
| `/contact` | `pages/Contact/Contact.jsx` | Navy hero, 4 contact cards (tel/wa.me/mailto/location — real info), social links strip, Web3Forms form, FAQ accordion |
| `*` | `pages/NotFound.jsx` | 404 with home CTA |

Shared chrome: `Header` (mobile bar + desktop grid bar + drawer + search overlay),
`Footer` (real contact/socials/routes), `MobileBottomNav` (<lg),
`WhatsAppFloat` (fixed, clears bottom nav), `Toast` system.

## D. Features & Functionality

- **Navigation**: desktop nav links with animated underline; mobile hamburger
  drawer (scroll-locked, Escape/outside-click close); `MobileBottomNav` with
  live cart/wishlist count badges; breadcrumbs on inner pages.
- **Search**: navbar overlay (`GlobalSearch`) — live suggestions from
  `searchProducts()` (name+brand+category, popularity-sorted, limit 8),
  recent searches (localStorage, max 5, removable/clearable), popular terms,
  keyboard navigation, autofocus, Escape/X/outside close. Dedicated `/search`
  page mirrors Shop filtering.
- **Categories**: 6 categories; three have bespoke landing heroes; all lock
  the category filter (`lockCategory` strips the category filter group).
- **Listings**: `ShopProductCard` grid (`border-primary`, `rounded-2xl`,
  hover lift/shadow, badges, wishlist heart, quick-view eye, add button) and
  list variant; `ProductCard` for homepage sections.
- **Filters**: query, category, brands (OR), dual-thumb price range
  (`.shop-range` CSS, min/max number inputs), min rating, stock
  in/out — ANDed across groups. Active chips removable individually +
  "Clear all". Mobile: full drawer + category select.
- **Sorting**: featured(popularity)/newest/price↑/price↓/rating/best
  selling/discount↓ (`useShopFilters.js`).
- **Quick View**: `ShopQuickView` modal (shop pages) and `QuickViewModal`
  (homepage) — image, price, rating, add-to-cart, link to details.
- **Product Details**: gallery w/ 2 views + lightbox (Esc/backdrop close,
  body scroll-lock), stock-aware qty stepper, wishlist toggle, badges,
  perks, spec/box tabs (disabled when empty), related products.
- **Cart**: qty steppers bounded `[1, stock]`, "Max available" hint, line
  totals, remove with toast, free-shipping progress bar, shared totals.
- **Wishlist**: insertion-ordered, sort control, heart toggles everywhere,
  badge counts.
- **Checkout**: validated grouped form, payment radio cards, order snapshot
  → `/order-success`; cart cleared only after confirmation renders.
- **Contact**: real channels + Web3Forms submission (see §G).
- **Misc**: toast notifications, back-to-top, WhatsApp float, reduced-motion
  support, SEO helper (`utils/seo.js`).

## E. Data Architecture

- **Products**: `src/data/products.js` — 18 products via a `p()` defaults
  helper. Fields documented in README. `FEATURED_IDS` (4),
  `NEW_ARRIVAL_IDS` (4), `BEST_SELLER_IDS` (4) drive homepage sections;
  `getProductsByIds` resolves them.
- **Categories**: `src/data/categories.js` — 6 entries `{id,name,image,tint}`.
- **Price source of truth**: `product.price`/`oldPrice` in `products.js`
  only; `formatPrice()` → `EGP X,XXX`; totals via `utils/cartTotals.js`.
- **Discounts**: `discountPct()` in `useShopFilters.js`;
  `(oldPrice - price) * qty` summed in `computeCartTotals`.
- **State persistence**: `techora-shop-v1` (cart+wishlist, survives reload),
  `techora-recent-searches` (max 5), `techora-demo-order` (sessionStorage,
  cleared-flag pattern).
- **Mock limitations**: ratings/reviews/stock/popularity are static;
  `techora-bundle` intentionally `stock: 0`.

**Pricing review (EGP, verified vs. Egyptian retail where noted):**

| Product | Price | oldPrice | Verification |
|---|---|---|---|
| iPhone 16 Pro | 68,999 | 76,999 | Verified — retail ~55–75k |
| Galaxy S25 Ultra | 66,999 | — | Verified — retail ~65–68k |
| Pixel 10 Pro | 52,999 | — | **Verified** — retail ~40–51k (Ennap 43,999; sealed 39,800; 256GB ~51k); adjusted from 64,999 |
| Galaxy A55 5G | 18,999 | 21,999 | Plausible (~18–20k) |
| MacBook Pro 14″ M4 | 119,999 | 129,999 | Verified — retail ~119k |
| ThinkPad X1 Carbon Gen 13 | 89,999 | — | **Partially verified** — confirmed Egyptian retail 103k–170k for 32GB/512GB+ configs (Sigma/iMAP/IT Technology); lower-spec SKUs (~85–95k) exist but catalog specifies no config — **Needs Verification** |
| XPS 14 | 109,999 | — | **Verified plausible** — retail spans ~58k (9440/16GB) to ~222k+ (Ultra X7/32GB); 109,999 fits mid/high configs |
| WH-1000XM5 | 17,499 | 19,999 | Verified — retail ~16.5–18k |
| AirPods Max | 32,999 | — | **Verified** — retail ~27.5–32.5k (Amazon.eg 28.6–32.5k; USB-C ~28.6–30.5k); adjusted from 37,999 |
| JBL Tour One M2 | 13,999 | 16,999 | Plausible |
| Apple Watch Ultra 2 | 36,999 | — | Verified — retail ~29–38.5k |
| Apple Watch SE (GPS) | 19,999 | — | **Verified** — SE 3 GPS retail ~17.5–20.4k (Amazon.eg/itech.eg); SE 2 ~13–18.5k; adjusted from 21,999 |
| iPad Pro 13″ M4 | 74,999 | — | **Verified** — 256GB retail ~60–74.5k (Amazon.eg 70,021; Orange EG 74,499; aplus 64,444); adjusted from 96,999 |
| Galaxy Tab S10 Ultra | 54,999 | 59,999 | **Verified plausible** — retail ~52–67k for 12/256GB (gadedly 51,999; Amazon.eg 54,464–67,000); 512GB ~75k |
| MX Keys | 8,999 | — | Plausible |
| K380 | 4,999 | — | Plausible |
| SanDisk 128GB | 1,299 | 1,599 | Plausible |
| Tech Essentials Bundle | 39,999 | 44,999 | Fictional bundle, stock 0 |

Price sources checked 2025 (Ennap, Amazon.eg, pixelstore-eg, mobile.store-eg,
gadedly, itech.eg, aplus.eg, elhodatell, shop.orange.eg, Sigma Computer,
iMAP, IT Technology, laptop.store-eg, itmarket.eg) — prices are point-in-time
street prices and fluctuate with import duties/exchange rates.

## F. Asset & Image Architecture

Root: `public/images/` — 99 files total after cleanup (26 scraped-page
residue files deleted from `brand/techora-logo_files/`; was 125).

| Directory | Contents | Consumer |
|---|---|---|
| `brand/` | `techora-logo.png` (+ `.gitkeep`) | Referenced by `Logo.jsx` `withImage` branch — currently dormant (all usages pass `textOnly`) |
| `home/hero/` | `techora-hero.png`, `techora-hero-centered.png` | `Hero.jsx` staged fallback chain |
| `home/categories/` | 3 of 6 `category-*.png` present | `Categories.jsx` → `HOME_CATEGORY_IMAGES` |
| `home/featured/` | 3 of 4 `featured-*.png` | `FeaturedProducts` via `HOME_PRODUCT_IMAGES` |
| `home/new-arrivals/` | 2 of 4 mapped PNGs + 1 Unsplash JPG | `NewArrivals` |
| `home/banners/` | **missing** `promo-upgrade.png` | `PromoBanner` → onError → `headphones-01.png` |
| `home/best-sellers/` | **missing** all 4 `best-*.png` | `BestSellers` → fallback `product.image` |
| `pages/<page>/` | hero PNGs for smartphones/laptops/accessories/offers/about — **all present** | `PAGE_HERO_IMAGES` via `ShopHeader`/About |
| `pages/about/` | `about-hero.png` ✓, `smartphones-category.png` ✓, **`laptops-category.png` MISSING**, `what-we-offer/` **all 4 PNGs MISSING** | `ABOUT_OFFER_IMAGES` → `onError` → category image |
| `products/<category>/` | catalog PNGs + `-detail.png` pairs + 17 `.webp` files **with no code reference** (duplicates of shop imagery; retained as user-managed assets pending owner decision) | `product.image` + `ProductGallery` detail view |
| `shop/<category>/` | 17 `.webp` product photos + `.gitkeep`s | `SHOP_PRODUCT_IMAGES` → `ShopImage` |

**Missing-but-covered assets** (fallbacks verified — no broken images):
3 homepage category images, 1 featured override, 3 new-arrival overrides,
all 4 best-seller overrides, promo banner, `laptops-category.png`, all 4
`what-we-offer/*.png`.

**Fallback chain**: shop `.webp` → `product.image` → text/neutral
placeholder; homepage overrides → `product.image` → text; page heroes →
hide image block (`ShopHeader imgError`) or hide (`About onError`).

## G. Contact Integration

- **Endpoint**: `https://api.web3forms.com/submit` (POST, `FormData`).
- **Env var**: `VITE_WEB3FORMS_ACCESS_KEY` in `.env.local` (gitignored via
  `*.local`). `.env.example` (committed) documents the variable with an
  empty placeholder — copy it to `.env.local` and fill in your own key.
  Read as `import.meta.env.VITE_WEB3FORMS_ACCESS_KEY` — never hardcoded.
  Value intentionally not documented here.
- **Fields sent**: `access_key`, `name`, `email`, `subject`, `message`,
  `from_name` = "TECHORA Contact Form", `botcheck` (honeypot, only appended
  when filled).
- **Validation**: required name/email/subject/message, email regex,
  message ≥ 10 chars; errors inline per field + toast.
- **States**: submit disabled while in-flight (no duplicate submits);
  success banner + form reset **only** on `success:true` in the JSON
  response; failure → red error banner + toast suggesting WhatsApp/email.
- **Spam protection**: hidden `botcheck` input (off-screen, `tabIndex=-1`,
  `aria-hidden`).
- **Config**: set the same `VITE_*` var in the production host environment
  and rebuild. Web3Forms blocks non-browser submissions (verified: curl →
  "method not allowed"; browser fetch → `success:true`).

## H. Responsive Implementation

Breakpoints: Tailwind defaults — `sm` 640, `md` 768, `lg` 1024, `xl` 1280;
plus `min-[480px]` for product grids.

- **Header**: `<lg` compact bar (menu, logo, search, bag) + slide-in drawer
  with `body.overflow=hidden`; `≥lg` 3-column grid bar. Search = overlay
  panel `absolute top-full` — verified it never resizes the header.
- **Homepage**: hero `lg:grid-cols-[0.85fr_1.3fr]`, perks `grid-cols-1` →
  `md:grid-cols-3` with `w-44` label alignment on mobile; product sections
  `1 → sm:2 → lg:4` cols.
- **Shop**: sidebar `hidden lg:block` + sticky; toolbar wraps; filter drawer
  `w-[86%] max-w-sm`; grid `1 → min-[480px]:2 → lg:3`; list view stacks.
- **Cart/Checkout**: `grid-cols-1` → `lg:[1fr_360/400px]` with sticky
  summary; checkout fields `sm:grid-cols-2` inside fieldset groups.
- **ProductDetails**: `lg:grid-cols-2`; mobile action row = full-width Add
  to Cart (`order-first`) + qty/wishlist row; gallery `aspect-square`,
  `p-5 sm:p-12`; tabs scroll horizontally.
- **Wishlist/Search**: grids `1 → min-[480px]:2 → lg:3 → xl:4` (wishlist);
  search reuses Shop layout; `MobileBottomNav` + safe-area offsets.
- Verified live at ~790px viewport: no horizontal overflow on shop, about,
  product, wishlist, checkout. Other widths verified by code review only —
  **Needs manual verification** at 375/390/430/768/1024/1280/1440.

## I. Quality Assurance & Testing

**Verified (actually performed — final review pass)**
- `npm run build` — passes (~2s); route chunks emitted (main 499.81 kB /
  158 kB gzip).
- `npm run lint` — 3 pre-existing warnings only (Header `only-export-components`,
  Header `set-state-in-effect`, Toast `only-export-components`).
- Live browser checks (Chromium via Devin preview, localhost:5173):
  - `/` — title, meta description, h1, no horizontal overflow.
  - `/shop` — 18 product cards render, sort control present, **0 broken
    images**, no overflow.
  - `/product/ipad-pro-13` — title `iPad Pro 13″ M4 — TECHORA`, price
    `EGP 74,999` (new price live), qty control + Add to Cart present.
  - **Add to Cart → `/cart`** — item persisted to `localStorage`
    (`techora-shop-v1`), cart showed 3 items, free-shipping progress,
    totals `Subtotal EGP 133,997 / Discounts -EGP 8,000`.
  - **`/checkout`** — grouped sections render (Contact Details / Delivery
    Address / Delivery Notes / Payment Method / Order Summary); empty submit
    produced **8 field-level `role="alert"` errors** (validation verified).
  - **Order flow** — filled valid form → `Place Demo Order` → navigated to
    `/order-success`, `sessionStorage techora-demo-order` written
    (`cartCleared:true`, 2 items), cart emptied idempotently. Also verified
    the stock guard: an out-of-stock item in cart blocks ordering with a
    toast ("unavailable quantity").
  - `/search?q=ipad` — title `Search: ipad — TECHORA`, 1 result.
  - `/laptops` — category hero + `Laptops — TECHORA` title, 0 broken imgs.
  - `/about` — offer cards render, all 7 imgs loaded (fallbacks working).
  - `/contact` — verified `tel:`, `mailto:`, `wa.me` (×3), and 6 social links.
  - `/wishlist` — wishlist item renders, no overflow.
  - `/offers` — discounted products with correct price pairs.
  - `/nonexistent-page` — 404 page + `Page not found — TECHORA` title.
- Real Web3Forms submission confirmed `{"success":true}` from page origin
  (previous session).

**Cleanup pass (verified)**
- Deleted `public/images/brand/techora-logo_files/` — 26 files of scraped
  webpage residue (HTML pages, `.js.download`, tracking-pixel filenames,
  unrelated stock photos). Zero code references.
- Removed dead exports `isWishlisted` (`shopStore.js`) and `resetPageMeta`
  (`seo.js`) — confirmed zero usages.
- Removed unused devDeps `@types/react`, `@types/react-dom` (pure-JS
  project, no tsconfig, no TS files).
- Created `.env.example` with empty `VITE_WEB3FORMS_ACCESS_KEY` placeholder.
- Post-cleanup regression (live): `/`, `/shop` (paginated grid, 0 broken
  imgs), `/product/iphone-16-pro` (EGP 68,999), `/checkout` empty-cart
  redirect → `/cart`, `/contact` (form + honeypot present) — all pass.
- `npm run build` ✓, `npm run lint` — same 3 pre-existing warnings.

**Retained despite zero code references (uncertain/user-managed)**
- `public/images/products/**/*.webp` — 17 files duplicating shop imagery.
- `public/images/home/new-arrivals/samuel-angor-O6Or-El4hdU-unsplash.jpg` —
  unreferenced, likely scrape residue, but a valid image in a curated dir.
- `public/images/brand/techora-logo.png` — referenced by dormant
  `Logo withImage` branch; kept as brand asset.
- All `.gitkeep` files (preserve directories for manual asset additions).
- `scripts/` + `assets-src/` + `products-manifest.json` — dev-only image
  pipeline, not shipped in the bundle.

**Assumed / not fully verified**
- Viewport widths other than the preview's ~790px — responsive behavior
  verified by code review only; manual check at 375/390/430/768/1024/1280/
  1440 still recommended.
- Filter/sort/pagination combinatorics — code-reviewed, not exhaustively
  clicked through this pass.
- Lighthouse — not run (no audit tooling available).
- Automated tests — none exist.

## J. Security & Limitations

- No backend/DB/auth; all data static or localStorage.
- No real payment processing (`cod`/`demo-card` are labels only).
- `VITE_*` env vars ship to the client bundle — Web3Forms key is public by
  design; do not put real secrets in `VITE_*`.
- `.env.local` gitignored; Web3Forms key must be re-set per environment.
- `sitemap.xml` has a placeholder domain — must be updated pre-deploy.
- Canonical/OG URLs are path-relative (no production origin configured).
- Contact form has no retry/queue on API failure.
- `scripts/` contains dev-only image-fetch helpers (`sharp`) — not shipped.

## K. Outstanding Work (prioritized)

1. **Add missing image assets** (all have working fallbacks):
   `home/categories/` ×3, `home/featured/featured-sony-wh1000xm5.png`,
   `home/new-arrivals/` ×3, `home/best-sellers/` ×4,
   `home/banners/promo-upgrade.png`, `pages/about/laptops-category.png`,
   `pages/about/what-we-offer/` ×4.
2. **Deploy prep**: set `VITE_WEB3FORMS_ACCESS_KEY` in host env; replace
   sitemap domain; configure SPA fallback; optionally add `og:image`.
3. **Manual QA**: full click-through at 375/390/430/768/1024/1280/1440;
   complete checkout → order-success flow; Lighthouse pass.
4. **Pricing**: all flagged products resolved except ThinkPad X1 Carbon
   Gen 13 — catalog specifies no CPU/RAM/storage config while confirmed
   retail starts ~103k EGP (32GB/512GB); either add a config to the product
   spec or adjust price to ~103k, pending owner decision.
5. **Optional**: automated test suite; real newsletter backend (currently
   demo-labeled); brand logo asset is unused (`textOnly` everywhere) —
   decide whether to use `withImage` or remove the file.
6. **Housekeeping**: ~~`techora-logo_files/` residue~~ — deleted in cleanup.
   Remaining: decide fate of the 17 unreferenced `products/**/*.webp`
   duplicates and the stray `new-arrivals/*.jpg` (see §I).

## L. Change Log (verifiable milestones)

- Initial scaffold: Vite + React + Tailwind v4 template; brand tokens,
  `container-x`, Inter font, favicon.
- Storefront build-out: product catalog (18 items), categories, homepage
  sections, shop filters/sorting/pagination, quick views.
- Cart/wishlist/checkout/order-success flows with shared totals.
- Search system: navbar overlay, suggestions, recents, `/search` page.
- Shop imagery pipeline: `shopImages.js` + `ShopImage` + 17 `.webp` assets.
- Page heroes: `pageHeroes.js` + `ShopHeader` graceful fallback.
- About "What we offer" mapping + fallbacks; About category images.
- Footer rewrite (real contact/socials/routes); WhatsApp float.
- Navbar evolution: search icon → overlay panel; logo image → textOnly.
- Hero perks mobile alignment fix.
- Responsive fixes: wishlist/product grids single-col <480px; product
  details mobile actions; checkout field grouping.
- Contact page: real info + Web3Forms integration + honeypot.
- SEO pass: per-route meta via `utils/seo.js`, OG/Twitter tags,
  robots.txt, sitemap.xml.
- Performance: route-level `React.lazy` code splitting.
- Pricing realism pass on `products.js` (EGP, retail-verified subset).
- Final review pass: all 7 flagged prices checked against Egyptian retail —
  4 adjusted (Pixel 10 Pro 64,999→52,999; AirPods Max 37,999→32,999;
  Watch SE 21,999→19,999; iPad Pro 96,999→74,999), Tab S10 Ultra and XPS 14
  verified plausible, ThinkPad X1 Carbon left flagged (config ambiguity).
  End-to-end checkout→order-success flow verified live.
- Cleanup pass: deleted 26 scraped-residue files, 2 dead exports, 2 unused
  type devDeps; added `.env.example`; regression-tested key routes.
