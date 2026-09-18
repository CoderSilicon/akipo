'use client'

import { floatingScripts } from '@/lib/site-data'
import { sectionPadding } from '@/lib/site-styles'
import { FloatingChars } from '@/components/animations/floating-chars'
import { ScrollReveal } from '@/components/animations/scroll-reveal'

export function WordsSection() {
  return (
    <section className={sectionPadding} id="words">
      <FloatingChars className="relative min-h-215 w-full max-[760px]:min-h-155">
        {floatingScripts.map((script, index) => (
          <div
            key={`${script.char}-${index}`}
            data-float-char
            className={`absolute text-center leading-none text-ink opacity-[0.11] ${script.position}`}
          >
            {script.char}
          </div>
        ))}
        <div className="absolute top-1/2 right-[6%] w-[min(30%,420px)] -translate-y-1/2 bg-none p-[clamp(8px,1vw,12px)] max-[760px]:right-[5%] max-[760px]:left-[5%] max-[760px]:bottom-[6%] max-[760px]:top-auto max-[760px]:w-auto max-[760px]:translate-y-0">
          <ScrollReveal delay={0.4}>
            <h2 className="font-display text-[clamp(24px,2.8vw,36px)] leading-[0.96] font-normal tracking-tighter text-ink text-balance [&_em]:font-normal [&_em]:italic">
              Multiple tongues,
              <br />
              <em>one mind.</em>
            </h2>
            <p className="mt-3 text-[13px] leading-[1.7] text-muted text-pretty">
              All the letters you see here from Indic to Abjad ones, these all I don't know, ofcourse! But I do know few of them
            </p>
            <p className="mt-3 font-sans text-eyebrow tracking-[0.06em] text-muted/60">
              Hover the floating scripts — they drift.
            </p>
          </ScrollReveal>
        </div>
      </FloatingChars>
    </section>
  )
}
