'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/components/smooth-scroll'
import { author } from '@/lib/site-data'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    const title = titleRef.current
    if (!root || !title) return

    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      gsap
        .timeline({ delay: 0.1 })
        .from('[data-hero-name]', {
          yPercent: 116,
          duration: 1.2,
          ease: 'expo.out',
          stagger: 0.09,
        })
        .from(
          '[data-hero-meta]',
          { opacity: 0, y: 12, duration: 0.9, ease: 'power2.out', stagger: 0.1 },
          '-=0.8',
        )

      // The name rises away as you begin. Nothing else to distract it.
      gsap.to(title, {
        yPercent: -9,
        opacity: 0.25,
        ease: 'none',
        scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
      })

      // fromTo, not to: a scrub tween records the value it finds when it is
      // created, which here is the opacity 0 the entrance animation starts from.
      // A plain `to` would record 0 as its starting point and pin the line
      // invisible for good. immediateRender:false keeps it from stomping the
      // entrance on the first frame.
      gsap.fromTo(
        '[data-hero-meta]',
        { opacity: 1 },
        {
          opacity: 0,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: { trigger: root, start: 'top top', end: '60% top', scrub: true },
        },
      )
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={rootRef}
      className="relative flex min-h-svh items-center justify-center px-[7vw] max-[760px]:px-6"
    >
      <div className="flex flex-col items-center">
        <div ref={titleRef} className="text-center will-change-transform">
          <h1 className="font-display text-[clamp(46px,10.5vw,164px)] leading-[0.94] font-semibold tracking-widest text-green-dark uppercase">
            <span className="block overflow-hidden pb-[0.06em]">
              <span data-hero-name className="block">
                Akihiro
              </span>
            </span>
          </h1>
        </div>

        <div
          data-hero-meta
          className="mt-[clamp(28px,4vh,48px)] flex flex-col items-center gap-4"
        >
          <p className="micro text-blue">{author.heroLine}</p>
          <div className="flex items-center gap-3">
            <span className="h-px w-12 bg-green-dark/25" />
            <span className="h-px w-12 bg-green-dark/25" />
          </div>
        </div>
      </div>
    </section>
  )
}
