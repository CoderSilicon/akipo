'use client'

import { floatingScripts } from '@/lib/site-data'
import { sectionPadding } from '@/lib/site-styles'
import { FloatingChars } from '@/components/animations/floating-chars'
import { ScrollReveal } from '@/components/animations/scroll-reveal'

export function WordsSection() {
  return (
    <section className={sectionPadding} id="words">
      <FloatingChars className="relative min-h-[860px] w-full max-[760px]:min-h-[600px]">
        {floatingScripts.map((script, index) => (
          <div
            key={`${script.char}-${index}`}
            data-float-char
            className={`absolute text-center leading-none text-ink ${script.position}`}
          >
            {script.char}
          </div>
        ))}
        <div className="absolute top-1/2 right-[6%] w-[min(28%,390px)] -translate-y-1/2 max-[760px]:right-[8%] max-[760px]:bottom-[7%] max-[760px]:top-auto max-[760px]:w-[58%] max-[760px]:translate-y-0">
          <ScrollReveal delay={0.6}>
            <h2 className="mb-6 font-display text-[clamp(36px,4.5vw,64px)] leading-[0.95] font-normal text-accent [&_em]:italic">
              Multiple tongues,
              <br />
              <em>one mind.</em>
            </h2>
          </ScrollReveal>
        </div>
      </FloatingChars>
    </section>
  )
}
