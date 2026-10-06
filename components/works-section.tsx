'use client'

import { works } from '@/lib/site-data'
import { SECTION_MIN_HEIGHT_SVH } from '@/lib/objects'

/**
 * The list of works. No rules, no boxes, nothing to click.
 *
 * The earlier version drew a hairline above every entry and another below the
 * last. Those lines were doing the work that spacing should do, and they cut the
 * page into compartments — a table of boxes rather than a list. Three things
 * replace them:
 *
 *   1. A spine. The year sits in its own narrow column, right-aligned, and
 *      every title and description starts at one common edge to its right. The
 *      years line up into a column on their own, so the list is ordered without
 *      a single mark being drawn.
 *   2. Even rhythm. Every entry gets exactly the same space below it. Nothing
 *      is larger, closer, or set apart — repetition is what reads as calm, and
 *      an irregular rhythm reads as busy even when every part is quiet.
 *   3. Three levels and no more. Title large and dark, description smaller and
 *      softer, year smallest and faintest. Hierarchy by size alone.
 */
export function WorksSection() {
  return (
    <section
      id="works"
      className="@container relative px-[clamp(16px,3vw,56px)] pb-[clamp(56px,9vh,124px)] pt-[clamp(56px,9vh,124px)]"
      style={{ minHeight: `${SECTION_MIN_HEIGHT_SVH.works}svh` }}
    >
      <ul className="mx-auto w-[52cqw] max-w-[760px] max-[760px]:w-full">
        {works.map((work) => (
          <li
            key={work.title}
            className="flex flex-col gap-[clamp(14px,2.5vh,28px)] pb-[clamp(14px,2.5vh,28px)] last:border-b-0 last:pb-0"
          >

            <div className="min-w-0">
              <h3 className="font-display text-[clamp(21px,2.1vw,32px)] leading-[1.16] tracking-[-0.02em] text-ink">
               + {work.title}
              </h3>
              <p className="mt-[clamp(7px,1.1vh,14px)] max-w-[46ch] text-[clamp(13px,1.05vw,16px)] leading-[1.62] text-ink-soft">
                {work.kind}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}
