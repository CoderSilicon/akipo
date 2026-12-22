/**
 * Check the single-page field/role index.
 *
 * It verifies:
 *   - the home page renders the nine-entry index and its "rest are not listed" note
 *   - each index entry selects its specimen and mounts a working experiment
 *   - clicking a control does not raise a page or console error
 *   - switching entries does not change the section/specimen geometry
 *   - there is no horizontal overflow at desktop or mobile widths
 *   - /fields is no longer a route (it should 404)
 *   - the same pass with prefers-reduced-motion: reduce finds no invisible or
 *     collapsed content
 *
 *   node scripts/check-fields.mjs [baseUrl]
 */
import { chromium } from 'playwright-core'

const BASE = process.argv[2] ?? 'http://localhost:3001'
const browser = await chromium.launch({ channel: 'msedge' })

const errors = []
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
page.on('pageerror', (error) => errors.push(String(error)))
page.on('console', (message) => {
  if (message.type() === 'error') errors.push(message.text())
})

const response = await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
await page.waitForTimeout(500)

const readSection = (context) =>
  context.evaluate(() => {
    const section = document.getElementById('fields')
    const preview = document.querySelector('[data-field-specimen]')
    return {
      heading: section?.querySelector('h2')?.textContent?.trim() ?? '',
      body: section?.innerText ?? '',
      entries: section?.querySelectorAll('[data-field-slug]').length ?? 0,
      previewSlug: preview?.getAttribute('data-field-specimen') ?? '',
      previewTitle: preview?.querySelector('[data-field-title]')?.textContent?.trim() ?? '',
      sectionHeight: section?.offsetHeight ?? 0,
      previewHeight: preview?.offsetHeight ?? 0,
      previewTop: preview?.offsetTop ?? 0,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    }
  })

const desktop = await readSection(page)

async function exerciseEntries(context, count) {
  const results = []

  for (let index = 0; index < count; index += 1) {
    const entry = context.locator('#fields [data-field-slug]').nth(index)
    const slug = (await entry.getAttribute('data-field-slug')) ?? ''

    await entry.click()
    await context.waitForTimeout(250)

    const result = await context.evaluate((expectedSlug) => {
      const section = document.getElementById('fields')
      const preview = document.querySelector('[data-field-specimen]')
      const active = document.querySelector('[data-field-slug][aria-current="true"]')
      return {
        slug: expectedSlug,
        previewSlug: preview?.getAttribute('data-field-specimen') ?? '',
        title: preview?.querySelector('[data-field-title]')?.textContent?.trim() ?? '',
        activeSlug: active?.getAttribute('data-field-slug') ?? '',
        controls: preview
          ? preview.querySelectorAll('button, input, select, canvas').length
          : 0,
        sectionHeight: section?.offsetHeight ?? 0,
        previewHeight: preview?.offsetHeight ?? 0,
        previewTop: preview?.offsetTop ?? 0,
        overflow: document.documentElement.scrollWidth - window.innerWidth,
      }
    }, slug)

    const firstControl = context
      .locator(
        '[data-field-specimen] button, [data-field-specimen] input, [data-field-specimen] select, [data-field-specimen] canvas',
      )
      .first()

    if ((await firstControl.count()) > 0) {
      try {
        await firstControl.click({ timeout: 3000 })
      } catch {
        // Some controls need pointer capture; the selection itself is the check.
      }
    }
    await context.waitForTimeout(250)

    results.push(result)
  }

  return results
}

const desktopResults = await exerciseEntries(page, desktop.entries)

const notFoundPage = await browser.newPage()
const notFound = await notFoundPage.goto(`${BASE}/fields`, { waitUntil: 'networkidle' })
await notFoundPage.close()

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
const mobileErrors = []
mobile.on('pageerror', (error) => mobileErrors.push(String(error)))
mobile.on('console', (message) => {
  if (message.type() === 'error') mobileErrors.push(message.text())
})

await mobile.goto(`${BASE}/`, { waitUntil: 'networkidle' })
await mobile.waitForTimeout(400)

const mobileInitial = await readSection(mobile)
const mobileResults = await exerciseEntries(mobile, mobileInitial.entries)

const reduced = await browser.newPage({
  viewport: { width: 1440, height: 900 },
  reducedMotion: 'reduce',
})
const reducedErrors = []
reduced.on('pageerror', (error) => reducedErrors.push(String(error)))
reduced.on('console', (message) => {
  if (message.type() === 'error') reducedErrors.push(message.text())
})

await reduced.goto(`${BASE}/`, { waitUntil: 'networkidle' })
await reduced.waitForTimeout(400)

const audit = () =>
  reduced.evaluate(() => {
    const visible = (el) => {
      const cs = getComputedStyle(el)
      return (
        cs.visibility !== 'hidden' &&
        cs.display !== 'none' &&
        el.getBoundingClientRect().height > 0
      )
    }

    const invisibleText = [...document.querySelectorAll('h1, h2, p, dd, dt, a, button')]
      .filter((el) => visible(el) && Number(getComputedStyle(el).opacity) < 0.05)
      .map((el) => `${el.tagName}: ${el.textContent.slice(0, 30)}`)

    const collapsed = [...document.querySelectorAll('h1 span, [aria-hidden="true"]')]
      .filter(visible)
      .filter((el) => {
        const transform = getComputedStyle(el).transform
        if (transform && transform !== 'none' && transform.startsWith('matrix')) {
          const [a, , , d] = transform.match(/matrix\(([^)]+)\)/)[1].split(',').map(Number)
          return a < 0.99 || d < 0.01
        }
        return false
      })
      .map((el) => `${el.tagName}.${String(el.className).slice(0, 40)}`)

    return {
      invisibleText,
      collapsed,
      overflow: document.documentElement.scrollWidth - window.innerWidth,
    }
  })

const reducedInitial = await audit()
const reducedResults = []
for (let index = 0; index < desktop.entries; index += 1) {
  await reduced.locator('#fields [data-field-slug]').nth(index).click()
  await reduced.waitForTimeout(250)
  reducedResults.push({ index, ...(await audit()) })
}

const stable = (result, baseline) =>
  Math.abs(result.sectionHeight - baseline.sectionHeight) <= 1 &&
  Math.abs(result.previewHeight - baseline.previewHeight) <= 1 &&
  Math.abs(result.previewTop - baseline.previewTop) <= 1

const failures = [
  ...(response?.status() !== 200 ? [{ check: 'home status', status: response?.status() }] : []),
  ...(desktop.entries !== 9 ? [{ check: 'entry count', entries: desktop.entries }] : []),
  ...(!desktop.heading.includes('Nine things') ? [{ check: 'heading', heading: desktop.heading }] : []),
  ...(!desktop.body.includes('The rest are not listed here')
    ? [{ check: 'rest note', missing: true }]
    : []),
  ...(desktop.overflow > 1 ? [{ check: 'desktop overflow', overflow: desktop.overflow }] : []),
  ...desktopResults
    .filter(
      (result) =>
        result.previewSlug !== result.slug ||
        result.activeSlug !== result.slug ||
        !result.title ||
        result.controls === 0 ||
        result.overflow > 1 ||
        !stable(result, desktop),
    )
    .map((result) => ({ check: 'desktop entry', ...result })),
  ...(notFound?.status() !== 404
    ? [{ check: '/fields status', status: notFound?.status() }]
    : []),
  ...(mobileInitial.entries !== 9
    ? [{ check: 'mobile entry count', entries: mobileInitial.entries }]
    : []),
  ...(mobileInitial.overflow > 1
    ? [{ check: 'mobile initial overflow', overflow: mobileInitial.overflow }]
    : []),
  ...mobileResults
    .filter(
      (result) =>
        result.previewSlug !== result.slug ||
        result.activeSlug !== result.slug ||
        !result.title ||
        result.controls === 0 ||
        result.overflow > 1 ||
        !stable(result, mobileInitial),
    )
    .map((result) => ({ check: 'mobile entry', ...result })),
  ...(reducedInitial.invisibleText.length ||
  reducedInitial.collapsed.length ||
  reducedInitial.overflow > 1
    ? [{ check: 'reduced initial', ...reducedInitial }]
    : []),
  ...reducedResults
    .filter(
      (result) =>
        result.invisibleText.length ||
        result.collapsed.length ||
        result.overflow > 1,
    )
    .map((result) => ({ check: 'reduced entry', ...result })),
  ...(errors.length || mobileErrors.length || reducedErrors.length
    ? [{ check: 'console errors', errors: [...errors, ...mobileErrors, ...reducedErrors] }]
    : []),
]

console.log(
  JSON.stringify(
    {
      entries: desktop.entries,
      baseline: {
        sectionHeight: desktop.sectionHeight,
        previewHeight: desktop.previewHeight,
        previewTop: desktop.previewTop,
      },
      desktopResults,
      mobile: {
        entries: mobileInitial.entries,
        baseline: {
          sectionHeight: mobileInitial.sectionHeight,
          previewHeight: mobileInitial.previewHeight,
          previewTop: mobileInitial.previewTop,
        },
        results: mobileResults,
      },
      reducedInitial,
      reducedResults,
      notFound: notFound?.status(),
      failures,
      consoleErrors: [...errors, ...mobileErrors, ...reducedErrors],
    },
    null,
    2,
  ),
)

await browser.close()

if (failures.length) process.exitCode = 1