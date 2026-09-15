'use client'

import { useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { kanjiData, type KanjiStrokeData } from '@/lib/kanji-paths'

type KanjiStrokeProps = {
  character: keyof typeof kanjiData
  className?: string
  strokeColor?: string
  strokeWidth?: number
  duration?: number
  stagger?: number
  delay?: number
  onComplete?: () => void
}

export function KanjiStroke({
  character,
  className = '',
  strokeColor = 'currentColor',
  strokeWidth = 10,
  duration = 0.45,
  stagger = 0.12,
  delay = 0,
  onComplete,
}: KanjiStrokeProps) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const textRef = useRef<HTMLSpanElement>(null)
  const hasAnimated = useRef(false)

  const data: KanjiStrokeData | undefined = kanjiData[character]

  const animate = useCallback(() => {
    if (!svgRef.current || hasAnimated.current) return
    hasAnimated.current = true

    const strokePaths = svgRef.current.querySelectorAll<SVGPathElement>('.kanji-draw')
    const text = textRef.current
    if (!strokePaths.length) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      strokePaths.forEach((p) => {
        p.style.strokeDashoffset = '0'
      })
      gsap.set(strokePaths, { opacity: 0 })
      if (text) text.style.opacity = '1'
      onComplete?.()
      return
    }

    // Set stroke paths up for dash animation
    strokePaths.forEach((path) => {
      const length = path.getTotalLength()
      path.style.strokeDasharray = `${length}`
      path.style.strokeDashoffset = `${length}`
    })

    // Text starts hidden
    if (text) gsap.set(text, { opacity: 0 })

    const tl = gsap.timeline({ delay, onComplete: () => onComplete?.() })

    // Phase 1: Draw strokes
    tl.to(strokePaths, {
      strokeDashoffset: 0,
      duration,
      stagger,
      ease: 'power2.inOut',
    })

    // Phase 2: Cross-fade — strokes out, font text in
    if (text) {
      tl.to(
        text,
        {
          opacity: 1,
          duration: 0.5,
          ease: 'power1.in',
        },
        `-=${duration * 0.25}`,
      )
    }
    tl.to(
      strokePaths,
      {
        opacity: 0,
        duration: 0.4,
        ease: 'power1.in',
      },
      '<',
    )
  }, [duration, stagger, delay, onComplete])

  useEffect(() => {
    if (!data) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animate()
            observer.disconnect()
          }
        })
      },
      { threshold: 0.3 },
    )

    if (wrapRef.current) {
      observer.observe(wrapRef.current)
    }

    return () => observer.disconnect()
  }, [data, animate])

  if (!data) return null

  return (
    <div ref={wrapRef} className={`relative ${className}`}>
      {/* The actual kanji via font — hidden until strokes finish */}
      <span
        ref={textRef}
        className="block opacity-0"
        aria-hidden="true"
      >
        {data.char}
      </span>
      {/* SVG strokes overlaid on top — animate then fade out */}
      <svg
        ref={svgRef}
        viewBox={data.viewBox}
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {data.strokes.map((d, i) => (
          <path
            key={i}
            className="kanji-draw"
            d={d}
            fill="none"
            stroke={strokeColor}
            strokeWidth={strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        ))}
      </svg>
    </div>
  )
}
