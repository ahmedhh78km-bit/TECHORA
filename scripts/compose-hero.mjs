// Composites the four transparent product cutouts into a single
// transparent PNG campaign image for the hero section.
// Run: node scripts/compose-hero.mjs
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'

const W = 1600
const H = 1200
const SRC = 'scripts/assets-src'
const OUT = 'public/images/hero/techora-devices.png'

// Electric blue used for the rim-light glow
const RIM = { r: 56, g: 130, b: 246 } // #3882F6-ish
const RIM_OPACITY = 0.5
const RIM_BLUR = 26

async function loadResized(file, width) {
  const img = sharp(`${SRC}/${file}`)
  const meta = await img.metadata()
  const height = Math.round((meta.height / meta.width) * width)
  return {
    buffer: await img.resize(width, height).png().toBuffer(),
    width,
    height,
  }
}

// Builds a soft blue halo from the product's alpha silhouette.
async function makeRimGlow({ buffer }) {
  const alphaRaw = await sharp(buffer)
    .ensureAlpha()
    .extractChannel('alpha')
    .blur(RIM_BLUR)
    .raw()
    .toBuffer({ resolveWithObject: true })

  const { data, info } = alphaRaw
  const px = Buffer.alloc(info.width * info.height * 4)
  for (let i = 0; i < info.width * info.height; i++) {
    const a = Math.round(data[i] * RIM_OPACITY)
    px[i * 4] = RIM.r
    px[i * 4 + 1] = RIM.g
    px[i * 4 + 2] = RIM.b
    px[i * 4 + 3] = a
  }
  return sharp(px, {
    raw: { width: info.width, height: info.height, channels: 4 },
  })
    .png()
    .toBuffer()
}

function ellipseShadow(cx, cy, rx, ry, opacity = 0.38) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${rx * 2}" height="${ry * 2}">
    <defs><radialGradient id="g" cx="50%" cy="50%" r="50%">
      <stop offset="0%" stop-color="#000" stop-opacity="${opacity}"/>
      <stop offset="70%" stop-color="#000" stop-opacity="${opacity * 0.5}"/>
      <stop offset="100%" stop-color="#000" stop-opacity="0"/>
    </radialGradient></defs>
    <ellipse cx="${rx}" cy="${ry}" rx="${rx}" ry="${ry}" fill="url(#g)"/>
  </svg>`
  return sharp(Buffer.from(svg)).png().toBuffer()
}

// Each entry: file, target width, position, rotation, shadow ellipse
const ITEMS = [
  {
    key: 'laptop',
    file: 'laptop.png',
    width: 980,
    left: 240,
    top: 290,
    rotate: -3,
    shadow: { cx: 760, cy: 895, rx: 470, ry: 42 },
  },
  {
    key: 'headphones',
    file: 'headphones.png',
    width: 540,
    left: 1050,
    top: 330,
    rotate: -7,
    shadow: { cx: 1330, cy: 745, rx: 270, ry: 30 },
  },
  {
    key: 'smartphone',
    file: 'smartphone.png',
    width: 380,
    left: 545,
    top: 505,
    rotate: -6,
    shadow: { cx: 730, cy: 1145, rx: 175, ry: 26 },
  },
  {
    key: 'watch',
    file: 'watch.png',
    width: 320,
    left: 1175,
    top: 870,
    rotate: 6,
    shadow: { cx: 1330, cy: 1185, rx: 150, ry: 22 },
  },
]

async function main() {
  const layers = []

  for (const item of ITEMS) {
    let img = await loadResized(item.file, item.width)
    if (item.rotate) {
      img.buffer = await sharp(img.buffer)
        .rotate(item.rotate, { background: { r: 0, g: 0, b: 0, alpha: 0 } })
        .png()
        .toBuffer()
      // recompute visual box after rotation
      const m = await sharp(img.buffer).metadata()
      img.width = m.width
      img.height = m.height
    }
    const glow = await makeRimGlow(img)
    const shadow = await ellipseShadow(
      item.shadow.rx,
      item.shadow.ry,
      item.shadow.rx,
      item.shadow.ry,
      item.shadow.opacity ?? 0.38
    )
    layers.push(
      {
        input: shadow,
        left: Math.round(item.shadow.cx - item.shadow.rx),
        top: Math.round(item.shadow.cy - item.shadow.ry),
      },
      // rim glow sits slightly above-left to fake directional lighting
      {
        input: glow,
        left: item.left - 14,
        top: item.top - 18,
      },
      { input: img.buffer, left: item.left, top: item.top }
    )
  }

  mkdirSync('public/images/hero', { recursive: true })
  await sharp({
    create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } },
  })
    .composite(layers)
    .png({ compressionLevel: 9 })
    .toFile(OUT)

  const meta = await sharp(OUT).metadata()
  console.log(`Wrote ${OUT} (${meta.width}x${meta.height}, ${meta.hasAlpha ? 'alpha' : 'NO ALPHA'})`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
