'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { prefersReducedMotion } from '@/components/smooth-scroll'

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger)
}

type Haze = {
  /** Diameter in vmin, so it holds its proportion on any screen. */
  size: number
  top: string
  left: string
  /** Cold white, or the faintest wash of blue. */
  tint: 'paper' | 'blue'
  opacity: number
  /** Vertical travel over the whole page, in percent of the haze's size. */
  y: number
}

const HAZES: Haze[] = [
  { size: 110, top: '-8%', left: '-12%', tint: 'paper', opacity: 0.9, y: 52 },
  { size: 80, top: '34%', left: '56%', tint: 'blue', opacity: 0.55, y: -40 },
  { size: 130, top: '76%', left: '-6%', tint: 'paper', opacity: 0.75, y: 48 },
  { size: 90, top: '108%', left: '48%', tint: 'blue', opacity: 0.45, y: -44 },
]

const TINTS = {
  paper: '#ffffff',
  blue: '#dbe8f2',
}

/**
 * Soft fields of light behind everything. No images — just feathered
 * gradients, each rising at its own rate against the scroll so the background
 * breathes instead of sitting still.
 */
export function HazeField() {
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const root = rootRef.current
    if (!root) return

    if (prefersReducedMotion()) return

    const ctx = gsap.context(() => {
      root.querySelectorAll<HTMLElement>('[data-haze]').forEach((haze, i) => {
        const spec = HAZES[i]
        gsap.fromTo(
          haze,
          { yPercent: -Math.abs(spec.y) / 2 },
          {
            yPercent: Math.abs(spec.y) / 2,
            ease: 'none',
            scrollTrigger: {
              // One scrub across the entire document, so the haze never jumps.
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: true,
              invalidateOnRefresh: true,
            },
          },
        )
      })
    }, root)

    return () => ctx.revert()
  }, [])

  return (
    <div
      ref={rootRef}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-cold"
    >
      {HAZES.map((haze, i) => (
        <div
          key={i}
          data-haze
          className="absolute aspect-square"
          style={{
            top: haze.top,
            left: haze.left,
            width: `${haze.size}vmin`,
            marginTop: `${-haze.size / 2}vmin`,
            marginLeft: `${-haze.size / 2}vmin`,
            opacity: haze.opacity,
            background: `radial-gradient(circle at center, ${TINTS[haze.tint]} 0%, transparent 66%)`,
          }}
        />
      ))}
    </div>
  )
}
