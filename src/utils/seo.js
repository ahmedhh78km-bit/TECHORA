// Central SEO helper — updates document.title and the meta tags declared
// in index.html. Call once per page (inside useEffect) with the page's
// title suffix and description.

const BRAND = 'TECHORA'
const DEFAULT_TITLE = 'TECHORA — Technology, Beautifully Simplified'
const DEFAULT_DESC =
  'TECHORA — Technology, beautifully simplified. Premium electronics, thoughtfully curated.'

function setMeta(selector, attr, value) {
  const el = document.head.querySelector(selector)
  if (el) el.setAttribute(attr, value)
}

export function setPageMeta(title, description = DEFAULT_DESC) {
  document.title = title ? `${title} — ${BRAND}` : DEFAULT_TITLE

  setMeta('meta[name="description"]', 'content', description)
  setMeta('meta[property="og:title"]', 'content', document.title)
  setMeta('meta[property="og:description"]', 'content', description)
  setMeta('meta[name="twitter:title"]', 'content', document.title)
  setMeta('meta[name="twitter:description"]', 'content', description)

  // Keep the canonical/OG URL in sync for direct navigation & refresh.
  // The canonical <link> is injected here because a static href="/" in
  // index.html breaks the Vite build (it tries to resolve "/" as an asset).
  const path = window.location.pathname + window.location.search
  let canonical = document.head.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.rel = 'canonical'
    document.head.appendChild(canonical)
  }
  canonical.href = path
  setMeta('meta[property="og:url"]', 'content', path)
}

