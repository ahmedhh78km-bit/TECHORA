// Generates a zoomed center-crop "detail" variant for every product image
// so the PDP thumbnail gallery has a second view. Run: node scripts/gen-detail-images.mjs
import sharp from 'sharp'
import { readdirSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const DIRS = [
  'public/images/products/smartphones',
  'public/images/products/laptops',
  'public/images/products/headphones',
  'public/images/products/smartwatches',
  'public/images/products/tablets',
  'public/images/products/accessories',
]

for (const dir of DIRS) {
  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.png') || file.includes('-detail')) continue
    const src = join(dir, file)
    const out = join(dir, file.replace('.png', '-detail.png'))
    if (existsSync(out)) continue
    const img = sharp(src)
    const meta = await img.metadata()
    // Zoom ~1.9x around the center, output a square detail crop
    const side = Math.round(Math.min(meta.width, meta.height) * 0.62)
    const left = Math.max(0, Math.round(meta.width / 2 - side / 2))
    const top = Math.max(0, Math.round(meta.height / 2 - side / 2))
    await img
      .extract({ left, top, width: Math.min(side, meta.width - left), height: Math.min(side, meta.height - top) })
      .resize(900, 900, { fit: 'inside' })
      .png({ compressionLevel: 9 })
      .toFile(out)
    console.log('wrote', out)
  }
}
console.log('done')
