// Downloads transparent product cutouts from pngimg.com into
// public/images/products/<category>/ and writes a manifest JSON.
// Run: node scripts/fetch-products.mjs
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const UA = { headers: { 'user-agent': 'Mozilla/5.0' } }

const CATEGORIES = [
  { slug: 'smartphone', dir: 'smartphones', count: 5 },
  { slug: 'laptop', dir: 'laptops', count: 3 },
  { slug: 'headphones', dir: 'headphones', count: 3 },
  { slug: 'apple_watch', dir: 'smartwatches', count: 2 },
  { slug: 'tablet', dir: 'tablets', count: 2 },
  { slug: 'keyboard', dir: 'accessories', count: 2 },
]

const SKIP = /hand|wrist|finger|person|selfie|lifestyle|screen only|display|thumb|palm|retro|together/i

async function galleryItems(slug) {
  const res = await fetch(`https://pngimg.com/images/electronics/${slug}`, UA)
  const html = await res.text()
  const items = []
  const re = /href="https:\/\/pngimg\.com\/image\/(\d+)" title="([^"]+)"[\s\S]{0,900}?width="(\d+)" height="(\d+)"/g
  let m
  while ((m = re.exec(html))) {
    const [, id, desc, w, h] = m
    items.push({
      id,
      desc,
      w: +w,
      h: +h,
      url: `https://pngimg.com/uploads/${slug}/${slug}_PNG${id}.png`,
    })
  }
  return items
}

const manifest = {}

for (const cat of CATEGORIES) {
  const items = await galleryItems(cat.slug)
  console.log(`${cat.slug}: ${items.length} gallery items parsed`)
  const picked = []
  for (const it of items) {
    if (picked.length >= cat.count) break
    if (SKIP.test(it.desc)) continue
    try {
      const imgRes = await fetch(it.url, UA)
      if (!imgRes.ok) continue
      const buf = Buffer.from(await imgRes.arrayBuffer())
      const meta = await sharp(buf).metadata()
      if (!meta.hasAlpha || Math.min(meta.width, meta.height) < 400) continue
      const name = `${cat.dir}-${String(picked.length + 1).padStart(2, '0')}.png`
      const outDir = `public/images/products/${cat.dir}`
      mkdirSync(outDir, { recursive: true })
      writeFileSync(`${outDir}/${name}`, buf)
      picked.push({
        file: `/images/products/${cat.dir}/${name}`,
        desc: it.desc,
        width: meta.width,
        height: meta.height,
      })
      console.log(`  ${name}  ${meta.width}x${meta.height}  ${it.desc.slice(0, 70)}`)
    } catch (e) {
      console.log(`  skip ${it.id}: ${e.message}`)
    }
  }
  manifest[cat.dir] = picked
}

writeFileSync('scripts/products-manifest.json', JSON.stringify(manifest, null, 2))
console.log('done')
