'use client'

import Image from 'next/image'
import { Drift } from '@/components/drift'
import type { HungPhoto } from '@/lib/objects'

/**
 * One photograph, hung in a margin, rising as the page scrolls.
 *
 * Below 760px there are no margins left, so the photographs would fall into the
 * text flow and stack into a wall — fifteen of them. Most are hidden there, and
 * the few that survive are shrunk to a small centred detail, sized as a
 * punctuation mark rather than a picture to look at.
 */
export function HungObject({ photo }: { photo: HungPhoto }) {
  return (
    <Drift
      y={photo.drift}
      // Geometry goes through custom properties, not inline styles, so the
      // narrow-screen overrides in the class list can actually win.
      className={`absolute left-(--x) top-(--y) w-(--w) max-[760px]:relative max-[760px]:left-auto max-[760px]:top-auto max-[760px]:mx-auto max-[760px]:mt-[clamp(48px,7vh,84px)] max-[760px]:w-[62%] max-[760px]:max-w-[220px]${
        photo.mobile ? '' : ' max-[760px]:hidden'
      }`}
      style={
        {
          '--x': `${photo.x}cqw`,
          '--y': `${photo.y}%`,
          '--w': `${photo.w}cqw`,
        } as React.CSSProperties
      }
    >
      <Image
        src={`/objects/${photo.slug}.jpg`}
        alt={photo.alt}
        width={photo.width}
        height={photo.height}
        // Height follows the natural ratio, so the image is never cropped.
        className="h-auto w-full saturate-[0.8] contrast-[0.98]"
      />
    </Drift>
  )
}
