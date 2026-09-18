'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { WorkList } from '@/components/work-list'
import { featuredWorks } from '@/lib/site-data'

gsap.registerPlugin(ScrollTrigger)

export function WorksSection() {
  const headerRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const elements: HTMLElement[] = []
    if (headerRef.current) elements.push(headerRef.current)
    if (listRef.current) elements.push(listRef.current)

    gsap.set(elements, { opacity: 0, y: 40 })

    ScrollTrigger.create({
      trigger: headerRef.current?.parentElement,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.2,
          ease: 'power3.out',
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      className="py-[clamp(96px,14vh,180px)] max-[760px]:py-[clamp(72px,10vh,130px)]"
      aria-labelledby="works-title"
    >
      <div ref={headerRef} className="mb-10 flex flex-wrap items-end justify-between gap-x-[8%] gap-y-6 max-[760px]:mb-8">
        <div className="max-w-155">
          <h2
            id="works-title"
            className="font-display text-[clamp(26px,3.2vw,40px)] font-normal tracking-[-0.04em] leading-[0.96] text-ink text-balance [&_em]:font-normal [&_em]:italic"
          >
            Few essays, <em>and poetry</em>
          </h2>
          <p className="mt-3 max-w-[48ch] text-[13px] leading-[1.7] text-muted text-pretty">
            Three featured pieces — brush, translation, and the space between.
          </p>
        </div>
        <Link
          href="/works"
          className="inline-flex items-center gap-2  px-5 py-2.5 font-serif text-small font-medium tracking-[0.02em] text-ink transition hover:opacity-70 max-[760px]:w-full max-[760px]:justify-center"
        >
          See all works.
        </Link>
      </div>
      <div ref={listRef}>
        <WorkList items={featuredWorks} variant="preview" />
      </div>
    </section>
  )
}
