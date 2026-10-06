/**
 * Dev-only: downloads a handful of candidates and tiles them so their actual
 * content can be checked before they go near the curated set.
 *
 *   node scripts/contact-ids.mjs photo-... photo-...
 */
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const IDS = process.argv.slice(2)
const OUT = path.join(process.cwd(), '.tmp-assets')
const COLS = 4
const CELL = 400
const LABEL = 30

await mkdir(OUT, { recursive: true })

const composites = []
for (const [i, id] of IDS.entries()) {
  const res = await fetch(`https://images.unsplash.com/${id}?fm=jpg&q=75&w=1400&fit=max`)
  if (!res.ok) {
    console.log(`${id} ${res.status}`)
    continue
  }
  const buffer = Buffer.from(await res.arrayBuffer())
  const cell = await sharp(buffer)
    .resize(CELL, CELL - LABEL, { fit: 'cover' })
    .extend({ bottom: LABEL, background: '#111' })
    .composite([
      {
        input: Buffer.from(
          `<svg width="${CELL}" height="${LABEL}"><rect width="${CELL}" height="${LABEL}" fill="#111"/><text x="8" y="21" font-family="monospace" font-size="15" fill="#8cf">${i + 1} ${id.slice(6, 16)}</text></svg>`,
        ),
        top: CELL - LABEL,
        left: 0,
      },
    ])
    .jpeg({ quality: 76 })
    .toBuffer()
  composites.push({ input: cell, left: (i % COLS) * CELL, top: Math.floor(i / COLS) * CELL })
  console.log(`ok ${i + 1} ${id}`)
}

const rows = Math.ceil(composites.length / COLS)
const sheet = path.join(process.cwd(), '.shots', 'candidates.jpg')
await mkdir(path.dirname(sheet), { recursive: true })
await sharp({
  create: { width: COLS * CELL, height: rows * CELL, channels: 3, background: '#000' },
})
  .composite(composites)
  .jpeg({ quality: 80 })
  .toFile(sheet)
console.log(`\n${sheet}`)
