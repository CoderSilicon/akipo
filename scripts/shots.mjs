/**
 * Dev-only visual check. Drives the system browser headlessly and captures
 * the page at a few scroll depths so the parallax can be eyeballed.
 *
 *   node scripts/shots.mjs [baseUrl] [outDir]
 */
import { mkdir } from 'node:fs/promises'
import path from 'node:path'
import { chromium } from 'playwright-core'

const BASE = process.argv[2] ?? 'http://localhost:3000/'
const OUT = process.argv[3] ?? path.join(process.cwd(), '.shots')
const CHANNEL = 'msedge'

const VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
]

async function settle(page, ms = 900) {
  await page.waitForTimeout(ms)
}

async function run() {
  await mkdir(OUT, { recursive: true })
  const browser = await chromium.launch({ channel: CHANNEL })

  for (const vp of VIEWPORTS) {
    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: 1,
    })
    const page = await context.newPage()
    await page.goto(BASE, { waitUntil: 'networkidle' })
    await settle(page, 2200)

    // Scroll in steps so ScrollTrigger and Lenis both settle on each stop.
    const total = await page.evaluate(() => document.documentElement.scrollHeight)
    const stops = [0, 0.08, 0.2, 0.34, 0.48, 0.62, 0.76, 0.9, 1]

    for (const [i, ratio] of stops.entries()) {
      const y = Math.round((total - vp.height) * ratio)
      await page.evaluate((top) => window.scrollTo({ top, behavior: 'auto' }), y)
      await settle(page, i === 0 ? 500 : 750)
      await page.screenshot({ path: path.join(OUT, `${vp.name}-${String(i).padStart(2, '0')}.jpg`), quality: 72, type: 'jpeg' })
    }

    console.log(`${vp.name}: ${stops.length} shots, page height ${total}px`)
    await context.close()
  }

  await browser.close()
}

run()
