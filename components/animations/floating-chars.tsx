'use client'

import { useEffect, useRef, type ReactNode } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

type FloatingCharsProps = {
  children: ReactNode
  className?: string
}

export function FloatingChars({ children, className = '' }: FloatingCharsProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const chars = el.querySelectorAll<HTMLElement>('[data-float-char]')
    if (!chars.length) return

    gsap.set(chars, { opacity: 0, scale: 0.7, y: 30 })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(chars, {
          opacity: 0.82,
          scale: 1,
          y: 0,
          duration: 0.7,
          stagger: {
            each: 0.04,
            from: 'random',
          },
          ease: 'back.out(1.4)',
          onComplete: () => {
            chars.forEach((char) => {
              const floatDuration = 2.5 + Math.random() * 3
              const floatY = 6 + Math.random() * 10
              gsap.to(char, {
                y: `+=${floatY}`,
                duration: floatDuration,
                ease: 'sine.inOut',
                yoyo: true,
                repeat: -1,
              })
            })
          },
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}
