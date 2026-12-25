// Fetches additional smartphone/laptop cutouts, skipping the first
// already-downloaded gallery items.
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const UA = { headers: { 'user-agent': 'Mozilla/5.0' } }
const SKIP = /hand|wrist|finger|person|selfie|lifestyle|thumb|palm|retro|together|old /i

const WANT = [
  { slug: 'smartphone', dir: 'smartphones', skip: 4, want: 2, start: 6 },
  { slug: 'laptop', dir: 'laptops', skip: 3, want: 1, start: 4 },
]

for (const cat of WANT) {
  const res = await fetch(`https://pngimg.com/images/electronics/${cat.slug}`, UA)
  const html = await res.text()
  const re = /href="https:\/\/pngimg\.com\/image\/(\d+)" title="([^"]+)"[\s\S]{0,900}?width="(\d+)" height="(\d+)"/g
  let m, seen = 0, done = 0
  while ((m = re.exec(html)) && done < cat.want) {
    const [, id, desc] = m
    seen++
    if (seen <= cat.skip) continue
    if (SKIP.test(desc)) continue
    const url = `https://pngimg.com/uploads/${cat.slug}/${cat.slug}_PNG${id}.png`
    try {
      const r = await fetch(url, UA)
      if (!r.ok) continue
      const buf = Buffer.from(await r.arrayBuffer())
      const meta = await sharp(buf).metadata()
      if (!meta.hasAlpha || Math.min(meta.width, meta.height) < 400) continue
      const name = `${cat.dir}-${String(cat.start + done).padStart(2, '0')}.png`
      mkdirSync(`public/images/products/${cat.dir}`, { recursive: true })
      writeFileSync(`public/images/products/${cat.dir}/${name}`, buf)
      console.log(`${name} ${meta.width}x${meta.height} ${desc.slice(0, 70)}`)
      done++
    } catch {}
  }
}
console.log('done')
