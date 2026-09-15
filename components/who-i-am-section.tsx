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
    <section className={sectionPadding} aria-label="Who I am">
      <div className="flex flex-col items-center justify-center text-center">
        <KanjiStroke
          character="明"
          className="mb-16 block h-[clamp(120px,20vw,280px)] w-auto font-serif text-[clamp(120px,20vw,280px)] leading-none text-accent opacity-[0.85]"
          strokeColor="currentColor"
          strokeWidth={10}
          duration={0.4}
          stagger={0.12}
        />
        <div ref={textRef}>
          <p className="mb-5 font-sans text-[11px] tracking-[0.14em] text-accent uppercase">
            Who I am
          </p>
          <p className="max-w-[32ch] text-base leading-[1.8] text-muted">
            {author.roles}
          </p>
        </div>
      </div>
    </section>
  )
}
