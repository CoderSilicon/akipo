'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { author } from '@/lib/site-data'
import { sectionPadding } from '@/lib/site-styles'
import { KanjiStroke } from '@/components/animations/kanji-stroke'

gsap.registerPlugin(ScrollTrigger)

export function WhoAmISection() {
  const textRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = textRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const children = el.children
    gsap.set(children, { opacity: 0, y: 25 })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 82%',
      once: true,
      onEnter: () => {
        gsap.to(children, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section className="py-[clamp(64px,10vh,120px)] max-[760px]:py-[clamp(48px,8vh,80px)]" aria-label="Who I am">
      <div className="flex flex-col items-center justify-center text-center">
        <KanjiStroke
          character="明"
          className="mb-10 block h-[clamp(100px,14vw,200px)] w-auto font-serif text-[clamp(100px,14vw,200px)] leading-none text-accent opacity-[0.85]"
          strokeColor="currentColor"
          strokeWidth={10}
          duration={0.4}
          stagger={0.12}
        />
        <div ref={textRef} className="flex flex-col items-center">
          <p className="mb-3 inline-flex items-center gap-2 font-sans text-eyebrow font-medium tracking-[0.16em] text-muted uppercase">
             Who I am 
          </p>
          <p className="max-w-[32ch] font-display text-[clamp(20px,2.4vw,28px)] leading-[1.3] tracking-[-0.02em] text-ink text-balance">
            Writer &nbsp;·&nbsp; Calligrapher &nbsp;·&nbsp; Linguist
          </p>
        </div>
      </div>
    </section>
  )
}
