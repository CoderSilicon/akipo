/**
 * Copies the curated set into public/objects at its original aspect ratio and
 * writes a manifest with the natural dimensions, which the collage layout needs
 * in order to size each object without cropping it.
 *
 *   node scripts/install-objects.mjs
 */
import { mkdir, writeFile, rm } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SRC = path.join(process.cwd(), '.tmp-assets')
const OUT = path.join(process.cwd(), 'public', 'objects')

/**
 * The curated set, and the only place slugs and alt text are decided.
 *
 * [source file, slug, what it is, optional crop as [left, top, width, height]
 * in source pixels]
 *
 * Alt text is written to describe what is actually in each photograph. An
 * earlier version of this list had the descriptions shuffled out of step with
 * the images, which is invisible to a sighted visitor and unusable for anyone
 * using a screen reader — so `plan-collage.mjs` now copies these descriptions
 * straight through into `lib/objects.ts` rather than letting them be retyped.
 */
const KEEP = [
  ['photo-1541963463532-d68292c34b19', 'forest-book', 'An open book held up in a misty forest'],
  ['photo-1495446815901-a7297e633e8d', 'old-books', 'A row of worn cloth-bound books seen edge on'],
  ['photo-1507842217343-583bb7270b66', 'library-shelves', 'Tall library shelves filled with old volumes'],
  ['photo-1455390582262-044cdead277a', 'pen-nib', 'A fountain pen nib resting on cursive handwriting'],
  ['photo-1544716278-ca5e3f4abd8c', 'book-flatlay', 'An open book with a cup and reading glasses'],
  ['photo-1532012197267-da84d127e765', 'bookshop', 'An open book in a dim secondhand bookshop'],
  ['photo-1497633762265-9d179a990aa6', 'notebooks', 'A tall stack of notebooks in cool grey tones'],
  ['photo-1568667256549-094345857637', 'library-curve', 'A library curving away beneath a vaulted ceiling'],
  ['photo-1471107340929-a87cd0f5b5f3', 'pen-desk', 'A fountain pen lying across a spiral notebook'],
  ['photo-1474932430478-367dbb6832c1', 'antique-spines', 'Antique cloth-bound book spines, close up'],
  ['photo-1516979187457-637abb4f9353', 'book-stack', 'A stack of old books against a pale wall'],
  ['photo-1511108690759-009324a90311', 'book-in-hand', 'A hand holding a paperback up to the light'],
  ['photo-1481627834876-b7833e8f5570', 'library-lights', 'A dim library aisle under hanging bulbs'],
  ['medium.jpeg', 'plate-medium', 'A fountain pen nib paused over cursive handwriting'],
  // The supplied data-uri is a damaged JPEG: its bottom third is broken
  // macroblocks, not picture. The top of it is fine, so the corrupt band is
  // cropped away and the rest is used. Ask for a clean original to replace it.
  ['supplied-a.jpg', 'plate-small', 'A hand holding a calligraphy brush', [0, 0, 246, 84]],
]

// The largest object is about a third of the viewport, so nothing ever
// renders beyond roughly 750px. 1400 leaves headroom for a high-DPI display
// without carrying pixels no one will see.
const MAX_EDGE = 1400
const QUALITY = 76

await rm(OUT, { recursive: true, force: true })
await mkdir(OUT, { recursive: true })

const manifest = []
let total = 0

for (const [file, slug, alt, crop] of KEEP) {
  const from = path.join(SRC, file.endsWith('.jpeg') || file.endsWith('.jpg') ? file : `${file}.jpg`)

  let pipe = sharp(from).rotate()
  if (crop) pipe = pipe.extract({ left: crop[0], top: crop[1], width: crop[2], height: crop[3] })

  // `metadata()` reports the input, not the post-crop output, so take the
  // dimensions from the encode instead.
  const { data: buffer, info } = await pipe
    .resize({ width: MAX_EDGE, height: MAX_EDGE, fit: 'inside', withoutEnlargement: true })
    // Baseline, not progressive, and no `mozjpeg`. A progressive JPEG paints
    // in passes, so a half-decoded one shows as visible garbage — which is
    // exactly what you get on a lazy image that scrolls into view
    // mid-download. sharp's mozjpeg always emits progressive output and
    // ignores `progressive: false`, so the only way to get baseline is to
    // drop it. Costs about 12% in bytes; worth it.
    .jpeg({ quality: QUALITY })
    .toBuffer({ resolveWithObject: true })

  const out = path.join(OUT, `${slug}.jpg`)
  await writeFile(out, buffer)
  total += buffer.length
  manifest.push({ slug, alt, width: info.width, height: info.height, bytes: buffer.length })
  console.log(
    `  ${slug.padEnd(16)} ${String(info.width).padStart(4)}x${String(info.height).padStart(4)}  ${(buffer.length / 1024) | 0}kb${crop ? '  (cropped)' : ''}`,
  )
}

await writeFile(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 2))

console.log(`\n${manifest.length} objects, ${(total / 1024 / 1024).toFixed(2)}mb total`)
console.log('next: node scripts/plan-collage.mjs')
