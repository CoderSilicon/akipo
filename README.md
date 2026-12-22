# Akihiro

A portfolio for a storyteller, poet, learner, and music lover. The home page is
read by scrolling: a name, a portrait, who he is, what he has made, a page of
notes, a Fields & roles section, and an email address. The section shows nine
entries — a mix of fields and roles — each with a short note, a little writing,
and a small working experiment. The rest are not listed here; they are known to
people who know me closely. Fifteen photographs hang in the margins of the home
sections and rise as you scroll.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) with React 19
- [Tailwind CSS 4](https://tailwindcss.com)
- [GSAP](https://gsap.com) ScrollTrigger
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling

## The home page

`app/page.tsx` composes the home page. Each section is one `<Section>` from
`components/section.tsx`, which supplies the frame, the centred text column, and
the photographs hung beside it. The header and the Fields & roles section are
separate components.

| Section | What it holds |
| --- | --- |
| hero | The name, the line of what he is, and a scroll cue. A title card. |
| portrait | A large profile image (the main picture by default) floating over layered sceneries. The sceneries parallax at different depths. |
| about | Four paragraphs: who he is, what he learns, music and medicine, and the writing. |
| works | Five titles with a kind. No blurbs. |
| notes | Five short lines, the one page that is neither biography nor bibliography. |
| fields | A collapsible set of nine field/role entries, each with a short note, writing, and a working experiment. The rest are not listed. |
| contact | The email, and the fact that he is still writing. |

No home section has a heading that says what it is, and nothing is numbered. You
scroll and it becomes obvious where you are — that was the point. The Fields &
roles section labels itself.

## Fields & roles on the home page

`lib/fields.ts` holds the entries and the demo contract. `publicFields` selects
the nine shown on the home page: Psychology, Astronomy, History, Literature,
Drawing & Painting, Science Experiments, Singing, Storytelling, and Musical
Instruments. Each entry has a slug, number, group (`Field` or `Role`), title,
short description, blurb, paragraphs, notes, keywords, a demo title and note, a
`DemoSpec`, and a display/body font pair. The data file holds these nine; the
rest are intentionally absent from the public listing.

`app/page.tsx` renders one `<FieldIndex>` section. It is a client component
with a fixed two-part composition: a numbered index on the left and a sticky
specimen on the right. Choosing an entry changes the specimen in place; the
section and specimen keep their geometry, so the page does not reflow. The
specimen shows the entry's paragraphs, notes, keywords, and a small experiment
from `components/demos/field-demo.tsx`. It is capped at a fixed height and
scrolls internally when needed, and only one specimen is mounted at a time.
There are no `/fields/[slug]` routes or links; the site is one page.

The nine shown use a mood map, an orrery, a timeline, a line mixer, a drawing
canvas, a pendulum lab, a voice, a scene/story builder, and a piano. Audio demos
use the Web Audio API; the drawing uses canvas. The pendulum holds when
`prefers-reduced-motion: reduce` is set. The rest are not listed here; they are
known to people who know me closely.

## The photographs

Fifteen openly-licensed images of books, ink and handwriting in
`public/objects`, `alt` text and dimensions in `public/objects/manifest.json`.

The portrait section is separate from the collage. By default it uses
`public/logo.png`, the main picture, sharp in the foreground and softened
behind it as the sceneries. Drop `public/profile.jpg` (or .png/.webp) to
override the photograph, or `public/dp.jpg` (or .png/.webp) to override the
sceneries. The main picture is used twice in the background at different depths
and blur, so the parallax has two speeds to work with.

The words sit in a column capped at 44ch. Photographs are confined to the 24cqw
at each edge of the section, so an object can never land on the text at any
width. Within a margin the vertical position is free, which is what makes the
arrangement read as hung rather than laid out. Below 760px the objects leave
absolute positioning and stack under the text.

Every offset is in `cqw` — one percent of the section, which is a size
container — so each section scales as one piece and the arrangement holds at
any width. Nothing is cropped: height comes from the natural pixel dimensions,
rendered `h-auto w-full`. Nothing is captioned.

They carry a light `saturate-[0.8] contrast-[0.98]`. The library photography
is warmer and more saturated than this page, and without it the collage fights
the cream-and-green palette rather than sitting in it.

`images.unoptimized` is on. The optimizer re-encodes to progressive JPEG, which
paints in passes, so a lazy image caught mid-decode shows a clean top and a band
of garbage underneath — very visible on a page whose whole point is images
drifting into view. It also generates a srcset for widths no object reaches. The
files are already baseline JPEG, correctly sized, and under 200kb.

## The movement

`components/smooth-scroll.tsx` creates one Lenis instance, pumps it from
`gsap.ticker`, and forwards every scroll to `ScrollTrigger.update()` so the two
never disagree.

`components/drift.tsx` is the whole parallax system. It wraps an element and
lifts it a given distance against the scroll. Depth comes from giving
neighbouring elements different distances. The portrait uses the same system:
the sceneries travel at two rates, and the photograph drifts a little more
slowly, so the picture stays the quietest thing on the page.

The movement is vertical only, and `Drift` no longer accepts a horizontal or
rotation value. An earlier version had both, and lines drifted in from the left
and right edges — it read as a slideshow rather than a page. Removing the props
makes sideways motion impossible to reintroduce by accident.

The home page's animated components check `prefersReducedMotion()` and return
before creating a tween, so with reduced motion requested the page is a plain,
static, readable document. The orrery, beat, and pendulum check the same
preference and hold still.

Six families are used, chosen per field rather than one site-wide voice:
Instrument Serif for display, Fraunces for editorial serif, Sora for body sans,
Space Grotesk for a second geometric sans, IBM Plex Mono for labels and data,
and Caveat for handwriting accents. `lib/fields.ts` assigns a display and body
pair to each entry, so the index and detail pages can change their tone by page.
The utilities are `.font-fraunces`, `.font-instrument`, `.font-space`,
`.font-sora`, `.font-mono`, and `.font-caveat`.

## Colour and type

Cream (`--color-cream`), leaf green (`--color-green`, `--color-green-dark`),
and sky blue (`--color-blue`), all sampled from `public/logo.png`. Paper is a
step lighter (`--color-paper`); the ink is a deep green-black. Nothing is pure
black or pure white. The blue is rationed: the name line, the small labels, the
rings, the scroll progress. The green carries the headings and the contact
panel. There are no shadows, no cards, and no glass — the page is type, colour,
and a little parallax.



## Scripts

```sh
pnpm dev / pnpm build

node scripts/shots.mjs             # nine scroll depths, desktop and mobile
node scripts/check-direction.mjs   # asserts nothing ever moves sideways
node scripts/check-reduced.mjs     # asserts nothing is invisible without motion
node scripts/check-fields.mjs      # single-page section: nine entries, expansions, /fields 404, reduced motion

node scripts/fetch-objects.mjs     # download the Unsplash set, tile a contact sheet
node scripts/install-objects.mjs   # crop, resize and encode into public/objects
node scripts/plan-collage.mjs      # generate lib/objects.ts
node scripts/probe-ids.mjs         # check whether Unsplash photo ids resolve
node scripts/contact-ids.mjs       # tile candidate ids so their content can be seen
```

`check-direction` is the one that matters most. It scrolls in sixteen steps and
samples every element's transform, failing if any gains a horizontal component.
That rule is easy to break by accident when tuning a drift value.

`check-fields` starts from `/`, checks the nine-entry index and its "rest are
not listed" note, selects each entry, verifies the specimen swaps without
changing the section/specimen geometry, clicks a control inside each
experiment, and repeats the pass at mobile width and with reduced motion. It
also checks that `/fields` now 404s. It fails on a non-200 home, a
missing/miscounted section, overflow, a wrong specimen, no controls, geometry
shifts, a console error, or invisible/collapsed reduced-motion content.

The image scripts need `sharp`, which is why it is a devDependency. The order
matters: `install-objects` writes the manifest, and `plan-collage` reads
slugs, alt text and dimensions from it. That is deliberate — an earlier version
had the alt text shuffled out of step with the images, which is invisible to a
sighted visitor and unusable for a screen reader.

`plan-collage` also writes `lib/objects.ts` outright, so the placement is
reviewable and cannot drift from the files.
