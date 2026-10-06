# Sakurai Akihiro

A one-page portfolio for a writer and calligrapher. Five sections, read by
scrolling: a name, who he is, what he has made, a page of notes, and an email
address. Nothing is labelled and nothing is clickable. Fifteen photographs hang
in the margins of the sections and rise as you scroll.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) with React 19
- [Tailwind CSS 4](https://tailwindcss.com)
- [GSAP](https://gsap.com) ScrollTrigger
- [Lenis](https://lenis.darkroom.engineering) for smooth scrolling

## The five sections

`app/page.tsx` is the whole site. Each section is one `<Section>` from
`components/section.tsx`, which supplies the frame, the centred text column, and
the photographs hung beside it.

| Section | What it holds |
| --- | --- |
| hero | The name, the role, the native name. A title card. |
| about | Three paragraphs: who he is and what he does. |
| works | Seven titles with a year and a kind. No blurbs. |
| notes | Five short lines, the one page that is neither biography nor bibliography. |
| contact | The email, and the fact that he is still writing. |

No section has a heading that says what it is, and nothing is numbered. You
scroll and it becomes obvious where you are — that was the point.

## The photographs

Fifteen openly-licensed images of books, ink and handwriting in
`public/objects`, `alt` text and dimensions in `public/objects/manifest.json`.

The words sit in a column capped at 44ch. Photographs are confined to the 24cqw
at each edge of the section, so an object can never land on the text at any
width. Within a margin the vertical position is free, which is what makes the
arrangement read as hung rather than laid out. Below 760px the objects leave
absolute positioning and stack under the text.

Every offset is in `cqw` — one percent of the section, which is a size
container — so each section scales as one piece and the arrangement holds at
any width. Nothing is cropped: height comes from the natural pixel dimensions,
rendered `h-auto w-full`. Nothing is captioned.

They carry a light `saturate-[0.82]`. Unsplash's library photography is warmer
and more saturated than this page, and without it the collage fights the cold
palette rather than sitting in it.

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
neighbouring elements different distances.

The movement is vertical only, and `Drift` no longer accepts a horizontal or
rotation value. An earlier version had both, and lines drifted in from the left
and right edges — it read as a slideshow rather than a page. Removing the props
makes sideways motion impossible to reintroduce by accident.

Every animated component checks `prefersReducedMotion()` and returns before
creating a tween, so with reduced motion requested the page is a plain, static,
readable document.

## Colour and type

Cold white (`--color-cold`), a deep blue (`--color-navy`), and four steps of
cool grey. Nothing is pure black or pure white. The blue is rationed: the name,
one drifting line, the section labels, the rings, the email button.

One family — Noto Serif — at a few weights, plus Noto Sans for the small
uppercase labels. An earlier version used Cormorant Garamond for display; it was
pretty and it was the wrong instinct, because a high-contrast display face
competes with the parallax for attention.

## Scripts

```sh
pnpm dev / pnpm build

node scripts/shots.mjs             # nine scroll depths, desktop and mobile
node scripts/check-direction.mjs   # asserts nothing ever moves sideways
node scripts/check-reduced.mjs     # asserts nothing is invisible without motion

node scripts/fetch-objects.mjs     # download the Unsplash set, tile a contact sheet
node scripts/install-objects.mjs   # crop, resize and encode into public/objects
node scripts/plan-collage.mjs      # generate lib/objects.ts
node scripts/probe-ids.mjs         # check whether Unsplash photo ids resolve
node scripts/contact-ids.mjs       # tile candidate ids so their content can be seen
```

`check-direction` is the one that matters most. It scrolls in sixteen steps and
samples every element's transform, failing if any gains a horizontal component.
That rule is easy to break by accident when tuning a drift value.

The image scripts need `sharp`, which is why it is a devDependency. The order
matters: `install-objects` writes the manifest, and `plan-collage` reads
slugs, alt text and dimensions from it. That is deliberate — an earlier version
had the alt text shuffled out of step with the images, which is invisible to a
sighted visitor and unusable for a screen reader.

`plan-collage` also writes `lib/objects.ts` outright, so the placement is
reviewable and cannot drift from the files.
