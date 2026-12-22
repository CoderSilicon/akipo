'use client'

import { useState } from 'react'

import { FieldDemo } from '@/components/demos/field-demo'
import { fontClasses, publicFields } from '@/lib/fields'

export function FieldIndex() {
  const [activeSlug, setActiveSlug] = useState(publicFields[0]?.slug ?? '')
  const activeIndex = publicFields.findIndex((field) => field.slug === activeSlug)
  const active = publicFields[activeIndex] ?? publicFields[0]

  if (!active) return null

  return (
    <section id="fields" className="border-b border-line bg-paper">
      <div className="mx-auto w-[min(92vw,1100px)] px-[6vw] py-[clamp(48px,8vh,96px)] max-[760px]:px-6">
        <h2 className="mt-3 max-w-[20ch] font-display text-[clamp(32px,4.5vw,64px)] leading-[1.02] tracking-[-0.03em] text-ink">
          Nine things I can show you.
        </h2>

        <div className="mt-10 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {publicFields.map((field, index) => {
            const isActive = field.slug === active.slug
            const span = isActive ? 'col-span-2 row-span-2 sm:col-span-2 sm:row-span-2' : ''

            return (
              <button
                key={field.slug}
                type="button"
                onClick={() => setActiveSlug(field.slug)}
                data-field-slug={field.slug}
                aria-current={isActive ? 'true' : undefined}
                className={`group relative aspect-square overflow-hidden border border-line text-left transition-colors ${span} ${
                  isActive ? 'bg-cream' : 'bg-paper hover:bg-green/5'
                }`}
              >
                <span className="absolute left-3 top-3 font-mono text-[9px] tracking-[0.18em] text-muted uppercase">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span
                  className={`${fontClasses[field.display]} absolute bottom-3 left-3 right-3 text-[clamp(18px,2.2vw,28px)] leading-[1.05] tracking-[-0.02em] ${
                    isActive ? 'text-ink' : 'text-ink-soft group-hover:text-ink'
                  }`}
                >
                  {field.title}
                </span>
              </button>
            )
          })}
        </div>

        <div
          data-field-specimen={active.slug}
          className="mt-6 border border-line bg-cream"
        >
          <div className="flex items-center justify-between gap-4 px-4 py-6 sm:px-5">
            <p data-field-title className="font-display text-[clamp(20px,2.5vw,32px)] leading-[1.05] tracking-[-0.02em] text-ink">
              {active.title}
            </p>
          </div>
          <div className="space-y-5 px-4 py-5 sm:px-5">
            <p className="max-w-[62ch] text-[15px] leading-6 text-ink-soft">{active.blurb}</p>
            {active.paragraphs.slice(0, 2).map((paragraph, index) => (
              <p key={index} className="max-w-[62ch] text-[14px] leading-6 text-ink-soft">
                {paragraph}
              </p>
            ))}
            {active.notes.length > 0 && (
              <ul className="space-y-2 text-[13px] leading-5 text-muted">
                {active.notes.slice(0, 2).map((note, index) => (
                  <li key={index}>{note}</li>
                ))}
              </ul>
            )}
            <FieldDemo spec={active.demo} />
          </div>
        </div>
      </div>
    </section>
  )
}
