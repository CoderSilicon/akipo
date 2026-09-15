'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type ScrollRevealProps = {
  children: ReactNode
  className?: string
  delay?: number
  duration?: number
  y?: number
  x?: number
  opacity?: number
  scale?: number
  stagger?: number
  selector?: string
}

export function ScrollReveal({
  children,
  className = '',
  delay = 0,
  duration = 0.8,
  y = 40,
  x = 0,
  opacity = 0,
  scale = 1,
  stagger = 0,
  selector,
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const targets = selector ? el.querySelectorAll(selector) : el.children

    gsap.set(targets, { opacity, y, x, scale })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 82%',
      once: true,
      onEnter: () => {
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          x: 0,
          scale: 1,
          duration,
          delay,
          stagger,
          ease: 'power3.out',
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [delay, duration, y, x, opacity, scale, stagger, selector])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
