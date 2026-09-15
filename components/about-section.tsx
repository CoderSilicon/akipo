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
      <div className="px-[8vw] max-[760px]:px-[6vw]">
        <h2
          ref={headingRef}
          className="mb-[clamp(40px,5vw,72px)] font-display text-[clamp(28px,3.5vw,48px)] leading-[1.05] font-normal tracking-[-0.04em] text-muted"
        >
          我は<em>{author.nameNative}</em>
          <br />
          <span className="text-accent">I am {author.name}.</span>
        </h2>
        <div ref={bodyRef} className="space-y-8">
          <p className="text-lg leading-[1.85] text-muted">
            {author.bio[0]}
          </p>
          <p className="text-lg leading-[1.85] text-muted">
            {author.bio[1]}
          </p>
          <p className="pt-4 text-[13px] leading-[1.8] text-muted">
            {author.availability}
          </p>
        </div>
      </div>
    </section>
  )
}
