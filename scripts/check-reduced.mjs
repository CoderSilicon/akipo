/**
 * Dev-only check: renders the page with `prefers-reduced-motion: reduce` and
 * confirms nothing is left invisible or collapsed — a GSAP `from` that never
 * runs is the usual way these sites break without motion.
 *
 *   node scripts/check-reduced.mjs [baseUrl]
 */
import { chromium } from 'playwright-core'

const BASE = process.argv[2] ?? 'http://localhost:3000/'

async function run() {
  const browser = await chromium.launch({ channel: 'msedge' })
  const page = await browser.newPage({
    viewport: { width: 1440, height: 900 },
    reducedMotion: 'reduce',
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })

  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(1200)

  const report = await page.evaluate(() => {
    const visible = (el) => {
      const cs = getComputedStyle(el)
      return cs.visibility !== 'hidden' && cs.display !== 'none' && el.getBoundingClientRect().height > 0
    }

    const invisibleText = [...document.querySelectorAll('h1, h2, p, dd, dt, a, button')]
      .filter((el) => visible(el) && Number(getComputedStyle(el).opacity) < 0.05)
      .map((el) => `${el.tagName}: ${el.textContent.slice(0, 30)}`)

    // Anything the animations scale or fade in from zero must be back to normal.
    const collapsed = [...document.querySelectorAll('h1 span, [aria-hidden="true"]')]
      .filter(visible)
      .filter((el) => {
        const t = getComputedStyle(el).transform
        if (t && t !== 'none' && t.startsWith('matrix')) {
          const [a, , , d] = t.match(/matrix\(([^)]+)\)/)[1].split(',').map(Number)
          return a < 0.99 || d < 0.01
        }
        return false
      })
      .map((el) => `${el.tagName}.${String(el.className).slice(0, 40)}`)

    return {
      reducedMotion: matchMedia('(prefers-reduced-motion: reduce)').matches,
      hasLenis: document.documentElement.className.includes('lenis'),
      invisibleText,
      collapsed,
      rules: document.querySelectorAll('[aria-hidden="true"].h-px').length,
    }
  })

  console.log(JSON.stringify({ ...report, errors: errors.slice(0, 5) }, null, 2))
  await browser.close()

  if (report.invisibleText.length || report.collapsed.length || errors.length) {
    process.exitCode = 1
  }
}

run()
