/**
 * Dev-only: probes candidate Unsplash photo ids and reports which resolve.
 * Unsplash's own site is auth-gated in this environment, so ids have to be
 * verified against the image CDN instead of scraped.
 *
 *   node scripts/probe-ids.mjs photo-... photo-...
 */
const IDS = process.argv.slice(2)

for (const id of IDS) {
  const url = `https://images.unsplash.com/${id}?fm=jpg&q=60&w=400`
  try {
    const res = await fetch(url)
    console.log(
      `${res.ok ? 'ok  ' : 'FAIL'} ${id}  ${res.status}  ${res.headers.get('content-length')}b`,
    )
  } catch (err) {
    console.log(`FAIL ${id}  ${err.message}`)
  }
}
