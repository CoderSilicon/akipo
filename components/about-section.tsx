'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { author } from '@/lib/site-data'
import { sectionPadding } from '@/lib/site-styles'

gsap.registerPlugin(ScrollTrigger)

export function AboutSection() {
  const headingRef = useRef<HTMLHeadingElement>(null)
  const bodyRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const elements: HTMLElement[] = []
    if (headingRef.current) elements.push(headingRef.current)
    if (bodyRef.current) {
      Array.from(bodyRef.current.children).forEach((child) => {
        elements.push(child as HTMLElement)
      })
    }

    gsap.set(elements, { opacity: 0, y: 35 })

    ScrollTrigger.create({
      trigger: headingRef.current?.parentElement,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(elements, {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power3.out',
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section className={sectionPadding} id="about">
      <div className="mx-auto max-w-220 px-[8vw] max-[760px]:px-[6vw]">
        <h2
          ref={headingRef}
          className="mb-6 font-display text-[clamp(26px,3.2vw,38px)] leading-none tracking-tighter text-ink text-balance"
        >
          I am <span className="italic font-light">{author.name}.</span>
          <br />
          <span className="font-serif text-[clamp(18px,2.2vw,26px)] tracking-[0.04em] text-muted font-normal">
            我は<em className="not-italic text-ink">{author.nameNative}</em>
          </span>
        </h2>
        <div ref={bodyRef} className="space-y-5 border-l border-line pl-5 max-[760px]:pl-4">
          <p className="max-w-[60ch] text-[clamp(15px,1.4vw,17px)] leading-[1.7] tracking-[-0.01em] text-ink text-pretty">
            {author.bio[0]}
          </p>
          <p className="max-w-[60ch] text-[14px] leading-[1.8] text-muted text-pretty">
            {author.bio[1]}
          </p>
          <p className="max-w-[60ch] pt-3 font-sans text-small leading-[1.7] tracking-[0.02em] text-muted/80 border-t border-line/60">
            <span className="font-medium tracking-[0.06em] uppercase text-eyebrow text-accent">Availability — </span>
            {author.availability}
          </p>
        </div>
      </div>
    </section>
  )
}
