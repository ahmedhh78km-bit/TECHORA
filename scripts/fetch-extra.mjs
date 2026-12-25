// Fetches extra accessory cutouts (gamepad, usb, drone) into products/accessories.
import { mkdirSync, writeFileSync } from 'node:fs'
import sharp from 'sharp'

const UA = { headers: { 'user-agent': 'Mozilla/5.0' } }
const SKIP = /hand|wrist|finger|person|selfie|lifestyle/i
const WANT = [
  { slug: 'gamepad', prefix: 'gamepad', want: 1 },
  { slug: 'usb', prefix: 'usb', want: 1 },
  { slug: 'drone', prefix: 'drone', want: 1 },
]

for (const cat of WANT) {
  const res = await fetch(`https://pngimg.com/images/electronics/${cat.slug}`, UA)
  const html = await res.text()
  const re = /href="https:\/\/pngimg\.com\/image\/(\d+)" title="([^"]+)"[\s\S]{0,900}?width="(\d+)" height="(\d+)"/g
  let m, done = 0
  while ((m = re.exec(html)) && done < cat.want) {
    const [, id, desc] = m
    if (SKIP.test(desc)) continue
    const url = `https://pngimg.com/uploads/${cat.slug}/${cat.prefix}_PNG${id}.png`
    try {
      const r = await fetch(url, UA)
      if (!r.ok) continue
      const buf = Buffer.from(await r.arrayBuffer())
      const meta = await sharp(buf).metadata()
      if (!meta.hasAlpha || Math.min(meta.width, meta.height) < 400) continue
      const name = `accessories-${String(done + 3).padStart(2, '0')}-${cat.slug}.png`
      mkdirSync('public/images/products/accessories', { recursive: true })
      writeFileSync(`public/images/products/accessories/${name}`, buf)
      console.log(`${name} ${meta.width}x${meta.height} ${desc.slice(0, 70)}`)
      done++
    } catch {}
  }
}
console.log('done')
