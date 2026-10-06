/**
 * Dev-only: downloads the candidate Unsplash photos at their original aspect
 * ratio, then tiles them into a contact sheet so the set can be curated
 * before any of it goes near the site.
 *
 *   node scripts/fetch-objects.mjs
 */
import { mkdir, writeFile, stat } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import path from 'node:path'
import sharp from 'sharp'

const OUT = path.join(process.cwd(), '.tmp-assets')
const WIDTH = 2000

const IDS = [
  'photo-1541963463532-d68292c34b19',
  'photo-1495446815901-a7297e633e8d',
  'photo-1507842217343-583bb7270b66',
  'photo-1455390582262-044cdead277a',
  'photo-1544716278-ca5e3f4abd8c',
  'photo-1532012197267-da84d127e765',
  'photo-1497633762265-9d179a990aa6',
  'photo-1471107340929-a87cd0f5b5f3',
  'photo-1474932430478-367dbb6832c1',
  'photo-1516979187457-637abb4f9353',
  'photo-1511108690759-009324a90311',
  'photo-1481627834876-b7833e8f5570',
  'photo-1568667256549-094345857637',
]

async function download(id) {
  const file = path.join(OUT, `${id}.jpg`)
  try {
    await stat(file)
    return { id, cached: true }
  } catch {}

  const url = `https://images.unsplash.com/${id}?fm=jpg&q=75&w=${WIDTH}&fit=max`
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  if (!res.ok) {
    console.log(`  FAIL ${id} ${res.status}`)
    return null
  }
  const buffer = Buffer.from(await res.arrayBuffer())
  await writeFile(file, buffer)
  const m = await sharp(buffer).metadata()
  console.log(`  ok ${id} ${m.width}x${m.height} ${(buffer.length / 1024) | 0}kb`)
  return { id, width: m.width, height: m.height }
}

async function contactSheet(entries) {
  const COLS = 5
  const CELL = 400
  const LABEL = 30
  const composites = []

  for (const [i, { id, file }] of entries.entries()) {
    const img = await sharp(file)
      .resize(CELL, CELL - LABEL, { fit: 'cover' })
      .extend({ bottom: LABEL, background: '#111' })
      .composite([
        {
          input: Buffer.from(
            `<svg width="${CELL}" height="${LABEL}"><rect width="${CELL}" height="${LABEL}" fill="#111"/><text x="8" y="21" font-family="monospace" font-size="16" fill="#8cf">${i + 1}</text></svg>`,
          ),
          top: CELL - LABEL,
          left: 0,
        },
      ])
      .jpeg({ quality: 74 })
      .toBuffer()
    composites.push({ input: img, left: (i % COLS) * CELL, top: Math.floor(i / COLS) * CELL })
  }

  const rows = Math.ceil(entries.length / COLS)
  const sheet = path.join(process.cwd(), '.tmp-assets', 'sheet.jpg')
  await sharp({
    create: { width: COLS * CELL, height: rows * CELL, channels: 3, background: '#000' },
  })
    .composite(composites)
    .jpeg({ quality: 78 })
    .toFile(sheet)
  console.log(`\ncontact sheet: ${sheet}`)
}

await mkdir(OUT, { recursive: true })
const DATA_URI = process.env.PLATE_A
const MEDIUM = 'https://cdn-images-1.medium.com/max/4000/1*a-AQ061Ce9uBvL7mrkyZ6g.jpeg'

if (DATA_URI) {
  const file = path.join(OUT, 'supplied-a.jpg')
  await writeFile(file, Buffer.from(DATA_URI.split(',')[1], 'base64'))
  const m = await sharp(file).metadata()
  console.log(`  ok supplied-a ${m.width}x${m.height}`)
} else if (!existsSync(path.join(OUT, 'supplied-a.jpg'))) {
  console.log('  -- supplied-a missing (set PLATE_A to the data uri)')
}

if (!existsSync(path.join(OUT, 'medium.jpeg'))) {
  const res = await fetch(MEDIUM, { headers: { 'User-Agent': 'Mozilla/5.0' } })
  if (res.ok) {
    const file = path.join(OUT, 'medium.jpeg')
    await writeFile(file, Buffer.from(await res.arrayBuffer()))
    console.log('  ok medium.jpeg')
  } else {
    console.log(`  FAIL medium.jpeg ${res.status}`)
  }
}

const entries = []
for (const id of IDS) {
  const file = path.join(OUT, `${id}.jpg`)
  const got = await download(id)
  if (got) entries.push({ id, file })
}
for (const [name, file] of [
  ['supplied-a', path.join(OUT, 'supplied-a.jpg')],
  ['supplied-b', path.join(OUT, 'medium.jpeg')],
]) {
  if (existsSync(file)) entries.push({ id: name, file })
}

await contactSheet(entries)
