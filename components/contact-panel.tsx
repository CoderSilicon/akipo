'use client'

import { HungObject } from '@/components/hung-object'
import { author } from '@/lib/site-data'
import { hungObjects, SECTION_MIN_HEIGHT_SVH } from '@/lib/objects'

/**
 * The last page, and the one place the blue is allowed to take over. A solid
 * panel across the left half; the photographs take the right.
 */
export function ContactPanel() {
  return (
    <section
      id="contact"
      className="@container relative flex flex-col justify-center pb-[clamp(48px,8vh,120px)] max-[760px]:px-6"
      style={{ minHeight: `${SECTION_MIN_HEIGHT_SVH.contact}svh` }}
    >
      <div className="mx-[clamp(16px,3vw,56px)] grid w-[calc(100%-2*clamp(16px,3vw,56px))] grid-cols-12 gap-x-[clamp(16px,2.5vw,40px)]">
        <div className="col-span-12 flex flex-col justify-center gap-[clamp(22px,3.5vh,44px)] bg-navy px-[clamp(26px,3.4vw,64px)] py-[clamp(34px,6vh,80px)] text-cold md:col-span-7 lg:col-span-6">
          <p className="micro text-cold/60"/>

          <a
            href={`mailto:${author.email}`}
            className="group inline-flex flex-wrap items-baseline gap-x-4 gap-y-1 self-start border-b border-cold/25 pb-2 transition-colors duration-500 hover:border-cold"
          >
            <span className="font-display text-[clamp(21px,2.5vw,40px)] leading-[1.1] tracking-[-0.02em] break-all">
              {author.fakeEmail}
            </span>
            <span className="micro text-cold/60 transition-transform duration-500 group-hover:translate-x-1">
              Write
            </span>
          </a>

          <p className="max-w-[38ch] text-[clamp(15px,1.3vw,19px)] leading-[1.6] text-cold/85">
            {author.available}
          </p>

          <div className="flex items-baseline gap-4 pt-[clamp(20px,3vh,36px)]">
            <span className="font-display text-[clamp(19px,2vw,32px)] leading-none tracking-[-0.01em]">
              {author.name}
            </span>
            <span className="font-sans text-[11px] tracking-[0.2em] text-cold/50">
              {author.native}
            </span>
          </div>
        </div>
      </div>

      {hungObjects.contact.map((photo) => (
        <HungObject key={photo.slug} photo={photo} />
      ))}
    </section>
  )
}
