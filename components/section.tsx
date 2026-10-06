'use client'

import type { ReactNode } from 'react'
import { HungObject } from '@/components/hung-object'
import { hungObjects, SECTION_MIN_HEIGHT_SVH } from '@/lib/objects'

/** The sections that hang photographs in their margins. Works has its own. */
type HungSection = keyof typeof hungObjects

/**
 * A page of the site. The words sit in a centred column; the photographs hang
 * in the margins beside them, at random heights, and rise with the scroll.
 *
 * Nothing labels the section. There is no heading that says what is coming, and
 * nothing to click — you simply keep scrolling.
 */
export function Section({
  id,
  children,
  className = '',
}: {
  id: HungSection
  children: ReactNode
  className?: string
}) {
  return (
    <section
      id={id}
      className={`@container relative flex flex-col justify-center pb-[clamp(56px,9vh,124px)] pt-[clamp(56px,9vh,124px)] max-[760px]:px-6 ${className}`}
      style={{ minHeight: `${SECTION_MIN_HEIGHT_SVH[id]}svh` }}
    >
      {/*
        No horizontal padding on the section. `left` on an absolutely positioned
        child resolves against the padding box, but `cqw` resolves against the
        content box, so any px-* here makes the two disagree by that padding and
        slides every photograph sideways. Keeping the section's padding at zero
        makes both boxes the same and the offsets land where they were placed.

        The measure is 52cqw — a fraction of the section, not a fixed 44ch,
        because the two sections that set large type need a longer line than
        44ch of 16px body text gives them. 44ch holds barely nineteen characters
        at 44px, which is what turned the notes into columns of broken words.
        The gutters in plan-collage.mjs leave 56cqw free, so 52cqw of column sits
        inside them with room to spare at any width. The px cap stops it getting
        absurd on a very wide display.
      */}
      <div className="relative z-10 mx-auto w-[52cqw] max-w-[760px] max-[760px]:w-full">
        {children}
      </div>

      {hungObjects[id].map((photo) => (
        <HungObject key={photo.slug} photo={photo} />
      ))}
    </section>
  )
}
