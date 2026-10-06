/**
 * Generates lib/objects.ts — where each photograph hangs.
 *
 * Photographs are placed in the margins beside the text, never on it. The text
 * column is capped at 44ch, so its height does not change with the viewport,
 * and each object is confined to the horizontal ranges below — there is no
 * width at which the two can meet.
 *
 * Two different units, deliberately:
 *   - `x` and `w` are in cqw, one percent of the section's width, so an object
 *     grows with the screen the way a photograph should.
 *   - `y` is a percentage of the section's height, so an object can never fall
 *     outside it, whatever the height turns out to be.
 *
 * The section's minimum height is in svh, for the same reason the text is: the
 * text does not get taller on a wide screen, so the section must not either,
 * or a 44ch column ends up floating in a field of dead paper.
 *
 * Placement is seeded from each slug, so it is scattered but identical on
 * every render. Any position that would hide more than 30% of another
 * photograph is re-rolled.
 *
 * Reads slugs, alt text and dimensions from public/objects/manifest.json so
 * they cannot drift from the files on disk.
 *
 *   node scripts/install-objects.mjs && node scripts/plan-collage.mjs
 */
import { readFile, writeFile } from 'node:fs/promises'
import path from 'node:path'

const MANIFEST = path.join(process.cwd(), 'public', 'objects', 'manifest.json')
const OUT = path.join(process.cwd(), 'lib', 'objects.ts')

/**
 * Roughly how many times wider a section is than it is tall, used only to
 * guess how tall a hung object will come out as a percentage of the section.
 * A full-width section on a laptop is about 1.9 times wider than it is tall.
 */
const ASPECT = 1.9

/** Object widths, in cqw. Small: these hang in a margin, they do not fill it. */
const WIDTHS = [10, 12, 13, 15, 17, 19, 21, 22]

const DRIFTS = [-5, -8, -11, -14, -17]

/**
 * Which photographs hang in which section, the section's minimum height in
 * svh, the horizontal ranges they may occupy, and how much of one another they
 * may cover. A range is [left, right] in cqw, and an object's left edge falls
 * between `left` and `right - w`.
 *
 * The first three sections put the text in a centred column and leave the two
 * margins. Contact gives its left half to a panel, so its photographs get the
 * right half — which is both narrower and more crowded, so they are placed
 * smaller and may only just touch.
 *
 * The 22cqw margins leave 56cqw free in the middle, and the text column is set
 * to 52cqw, so the two can never reach each other at any width. Change one and
 * you must change the other.
 *
 * Below 760px the objects leave absolute positioning and stack under the text,
 * which turns fifteen photographs into a wall. Only the slugs named in
 * MOBILE_OBJECTS are kept there, to give the narrow page something to look at.
 *
 * `works` hangs nothing and has no slugs. It is a list of words, and its
 * structure comes from alignment and even spacing rather than from a border.
 */
const MOBILE_OBJECTS = ['forest-book', 'book-in-hand']

const SECTIONS = {
  about: {
    height: 96,
    widths: WIDTHS,
    maxOverlap: 0.3,
    gutters: [
      [1, 22],
      [78, 99],
    ],
    slugs: ['forest-book', 'old-books', 'pen-nib', 'library-curve'],
  },
  works: {
    height: 128,
    widths: [],
    maxOverlap: 0,
    gutters: [],
    slugs: [],
  },
  notes: {
    height: 104,
    widths: WIDTHS,
    maxOverlap: 0.3,
    gutters: [
      [1, 22],
      [78, 99],
    ],
    slugs: ['book-flatlay', 'book-in-hand', 'notebooks', 'antique-spines', 'library-shelves'],
  },
  contact: {
    height: 76,
    widths: [10, 12, 14, 16],
    maxOverlap: 0.06,
    gutters: [[58, 99]],
    slugs: ['library-lights', 'pen-desk', 'plate-small', 'plate-medium'],
  },
}

function unit(key, salt) {
  let h = (2166136261 ^ salt) >>> 0
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return ((h >>> 0) % 1000000) / 1000000
}

const round = (n) => Math.round(n * 10) / 10

function overlap(a, b) {
  const ox = Math.max(0, Math.min(a.x + a.w, b.x + b.w) - Math.max(a.x, b.x))
  const oy = Math.max(0, Math.min(a.y + a.h, b.y + b.h) - Math.max(a.y, b.y))
  if (!ox || !oy) return 0
  return (ox * oy) / Math.min(a.w * a.h, b.w * b.h)
}

const manifest = JSON.parse(await readFile(MANIFEST, 'utf8'))
const byslug = new Map(manifest.map((m) => [m.slug, m]))

const wanted = Object.values(SECTIONS).flatMap((s) => s.slugs)
const missing = wanted.filter((s) => !byslug.has(s))
if (missing.length) throw new Error(`no manifest entry for: ${missing.join(', ')}`)

const unused = manifest.map((m) => m.slug).filter((s) => !wanted.includes(s))
if (unused.length) console.log(`note: not placed: ${unused.join(', ')}`)

const blocks = []
const heights = []
const total = new Set()

/** One entry of lib/objects.ts, for a photograph that is hung in a margin. */
function entry(p) {
  return (
    `    {\n` +
    `      slug: '${p.slug}',\n` +
    `      alt: ${JSON.stringify(p.meta.alt)},\n` +
    `      width: ${p.meta.width},\n` +
    `      height: ${p.meta.height},\n` +
    `      x: ${round(p.x)},\n` +
    `      y: ${round(p.y)},\n` +
    `      w: ${round(p.w)},\n` +
    `      drift: ${p.drift},\n` +
    `      mobile: ${MOBILE_OBJECTS.includes(p.slug)},\n` +
    `    },`
  )
}

for (const [id, cfg] of Object.entries(SECTIONS)) {
  const { height } = cfg
  const placed = []

  for (const [index, slug] of cfg.slugs.entries()) {
    const meta = byslug.get(slug)
    const r = meta.height / meta.width
    // Gutters alternate so the free margins stay in step. Choosing a side at
    // random left one of them completely empty in an earlier run.
    const preferred = index % cfg.gutters.length
    let placedIt = false

    for (let attempt = 0; attempt < 1200 && !placedIt; attempt++) {
      const salt = attempt
      // Prefer the alternating gutter, but after a while try the other one too:
      // one margin can fill up while the other is still empty, and an object
      // that has run out of room on its side should move rather than fail.
      const gutter =
        attempt < 400 ? cfg.gutters[preferred] : cfg.gutters[(preferred + 1) % cfg.gutters.length]
      const w = cfg.widths[Math.floor(unit(slug, salt * 7 + 1) * cfg.widths.length)]
      // How tall it will be, as a percentage of the section.
      const h = w * ASPECT * r
      const room = Math.max(0, gutter[1] - gutter[0] - w)
      const x = gutter[0] + unit(slug, salt * 7 + 2) * room
      const y = 1 + unit(slug, salt * 7 + 3) * Math.max(1, 100 - h - 6)
      const drift = DRIFTS[Math.floor(unit(slug, salt * 7 + 4) * DRIFTS.length)]

      if (y + h > 97) continue
      const box = { x, y, w, h }
      if (placed.reduce((m, p) => Math.max(m, overlap(p, box)), 0) > cfg.maxOverlap) continue

      placed.push({ ...box, slug, drift, meta })
      placedIt = true
    }

    if (!placedIt) throw new Error(`${id}: could not place ${slug}`)
    total.add(slug)
  }

  heights.push(`  ${id}: ${height},`)

  blocks.push(
    `  ${id}: [\n` + placed.sort((a, b) => a.y - b.y).map(entry).join('\n') + `\n  ],`,
  )
}

const file = `// Generated by scripts/plan-collage.mjs — do not edit by hand.
// Run: node scripts/install-objects.mjs && node scripts/plan-collage.mjs

export type Plate = {
  slug: string
  alt: string
  width: number
  height: number
}

export type HungPhoto = Plate & {
  /** Horizontal offset, in cqw. Always inside one of the section's margins. */
  x: number
  /** Vertical offset, as a percentage of the section's height. */
  y: number
  /** Width, in cqw. Height follows the natural ratio, so nothing is cropped. */
  w: number
  /** Upward drift, in percent of the object's own height. */
  drift: number
  /** Whether to keep this photograph on a narrow screen. Most are dropped. */
  mobile: boolean
}

/**
 * Minimum height of each section, in svh. In viewport units, not cqw, because
 * the text column is capped in ch and so does not get taller on a wide screen —
 * a section sized in cqw would leave a short line floating in dead paper.
 */
export const SECTION_MIN_HEIGHT_SVH = {
${heights.join('\n')}
}

/**
 * The photographs, hung in the margins of each section.
 *
 * The text sits in a centred column of 52cqw, and each object is confined to
 * the horizontal ranges declared above, so nothing can land on the words.
 *
 * \`x\` and \`w\` are in cqw, so an object grows with the screen the way a
 * photograph should. \`y\` is a percentage of the section's height, so an object
 * can never fall outside it however tall the section ends up. Below 760px the
 * objects leave absolute positioning and stack under the text.
 *
 * Alt text and dimensions come from public/objects/manifest.json, so they
 * always describe the file that is actually there.
 */
export const hungObjects = {
${blocks.join('\n')}
}
`

await writeFile(OUT, file)
console.log(
  `wrote lib/objects.ts — ${total.size} objects across ${Object.keys(SECTIONS).length} sections`,
)
