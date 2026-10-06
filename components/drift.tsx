'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/components/smooth-scroll'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

type DriftProps = {
  children: ReactNode
  className?: string
  style?: React.CSSProperties
  /**
   * Upward travel, in percent of the element's own height, over the range.
   * Always negative: everything on this page rises, and at its own rate.
   */
  y?: number
  /**
   * Where the movement starts and ends, relative to the element crossing the
   * viewport. Default `'top bottom'` to `'bottom top'` — the whole journey.
   */
  start?: string
  end?: string
  /** Skip the scrub and simply fade in when the element arrives. */
  revealOnly?: boolean
}

/**
 * Lifts its children against the scroll. Vertical only, on purpose: the
 * original version also allowed horizontal drift, and the result was lines
 * sliding in from the edges, which read as a slideshow rather than a page.
 * Differing `y` values are what still create the depth.
 */
export function Drift({
  children,
  className,
  style,
  y = 0,
  start = 'top bottom',
  end = 'bottom top',
  revealOnly = false,
}: DriftProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      if (revealOnly) {
        gsap.from(el, {
          y: 14,
          opacity: 0,
          duration: 1.4,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 92%', once: true },
        })
        return
      }

      if (!y) return

      gsap.fromTo(
        el,
        { yPercent: -Math.abs(y) / 2 },
        {
          yPercent: Math.abs(y) / 2,
          ease: 'none',
          scrollTrigger: { trigger: el, start, end, scrub: true, invalidateOnRefresh: true },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [y, start, end, revealOnly])

  return (
    <div ref={ref} className={className} style={style}>
      {children}
    </div>
  )
}
