'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import { WorkList } from '@/components/work-list'
import { featuredWorks } from '@/lib/site-data'
import { linkHover } from '@/lib/site-styles'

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
      className="py-[clamp(120px,16vh,220px)] max-[760px]:py-[clamp(90px,12vh,160px)]"
      aria-labelledby="works-title"
    >
      <div ref={headerRef} className="mb-[64px] flex flex-wrap items-end justify-between gap-x-[8%] gap-y-8 max-[760px]:mb-[44px]">
        <div>
          <h1
            id="works-title"
            className="mb-0 font-display text-[clamp(50px,6.5vw,84px)] font-normal tracking-[-0.05em] leading-[0.95] text-accent [&_em]:italic"
          >
            Few essays, <em>and poetry</em>
          </h1>
        </div>
        <Link href="/works" className={linkHover}>
          See all published work
        </Link>
      </div>
      <div ref={listRef}>
        <WorkList items={featuredWorks} variant="preview" />
      </div>
    </section>
  )
}
