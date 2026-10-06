/**
 * Dev-only assertion for the one-directional rule: scrolls the page in steps
 * and samples every element's transform, failing if any of them ever gains a
 * horizontal component.
 *
 *   node scripts/check-direction.mjs [baseUrl]
 */
import { chromium } from 'playwright-core'

const BASE = process.argv[2] ?? 'http://localhost:3000/'
const TOLERANCE = 0.5 // px of matrix(1, b, ...) slack

async function run() {
  const browser = await chromium.launch({ channel: 'msedge' })
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
  const errors = []
  page.on('pageerror', (e) => errors.push(String(e)))
  page.on('console', (m) => {
    if (m.type() === 'error') errors.push(m.text())
  })

  await page.goto(BASE, { waitUntil: 'networkidle' })
  await page.waitForTimeout(2500)

  const SAMPLE = `(() => {
    const offenders = []
    let moving = 0
    for (const el of document.querySelectorAll('body *')) {
      const t = getComputedStyle(el).transform
      if (!t || !t.startsWith('matrix')) continue
      const parts = t.match(/matrix\\(([^)]+)\\)/)
      if (!parts) continue
      const [a, b, c, d, e, f] = parts[1].split(',').map(Number)
      if (a === 1 && b === 0 && c === 0 && d === 1 && e === 0 && f === 0) continue
      moving++
      if (Math.abs(b) > ${TOLERANCE} || Math.abs(c) > ${TOLERANCE} || Math.abs(e) > ${TOLERANCE}) {
        offenders.push(el.tagName + '.' + String(el.className).slice(0, 40) + ' -> ' + t)
      }
    }
    return { y: Math.round(window.scrollY), moving, offenders }
  })()`

  const height = await page.evaluate('document.documentElement.scrollHeight')
  const steps = 16
  let maxMoving = 0
  const sideways = []

  for (let i = 0; i <= steps; i++) {
    const y = Math.round(((height - 900) * i) / steps)
    await page.evaluate((top) => window.scrollTo({ top, behavior: 'auto' }), y)
    await page.waitForTimeout(260)
    const sample = await page.evaluate(SAMPLE)
    maxMoving = Math.max(maxMoving, sample.moving)
    sideways.push(...sample.offenders)
  }

  const result = {
    pageHeight: height,
    maxElementsMovingAtOnce: maxMoving,
    sidewaysViolations: sideways.length,
    examples: sideways.slice(0, 5),
    errors: errors.slice(0, 5),
  }
  console.log(JSON.stringify(result, null, 2))
  await browser.close()

  if (sideways.length || errors.length) process.exitCode = 1
}

run()
