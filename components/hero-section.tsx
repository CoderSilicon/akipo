'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { KanjiStroke } from '@/components/animations/kanji-stroke'

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLHeadingElement>(null)
  const verticalTextRef = useRef<HTMLParagraphElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const title = titleRef.current
    const verticalText = verticalTextRef.current
    if (!section || !title) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    gsap.set(title, { opacity: 0, clipPath: 'inset(0 100% 0 0)' })
    if (verticalText) {
      gsap.set(verticalText, { opacity: 0, x: 20 })
    }

    const tl = gsap.timeline({ delay: 1.8 })

    tl.to(title, {
      opacity: 1,
      clipPath: 'inset(0 0% 0 0)',
      duration: 1,
      ease: 'power3.out',
    })

    if (verticalText) {
      tl.to(
        verticalText,
        {
          opacity: 0.6,
          x: 0,
          duration: 0.8,
          ease: 'power2.out',
        },
        '-=0.4',
      )
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative grid min-h-svh grid-cols-[1fr_auto_1fr] items-center py-[clamp(120px,16vh,220px)] max-[760px]:block max-[760px]:min-h-[auto] max-[760px]:py-[clamp(90px,12vh,160px)]"
      aria-labelledby="hero-title"
    >
      <div className="col-start-1 max-w-[520px] pl-[8vw] max-[760px]:col-start-auto max-[760px]:pl-[6vw]">
        <h1
          id="hero-title"
          ref={titleRef}
          className="mb-[clamp(48px,6vw,80px)] font-display text-[clamp(64px,9vw,140px)] leading-[0.78] font-normal tracking-[-0.08em] text-accent max-[760px]:text-[64px] [&_em]:font-normal [&_em]:text-accent [&_em]:italic"
        >
          Sakurai
          <br />
          <em>Akihiro</em>
        </h1>
      </div>

      <div className="col-start-2 flex flex-col items-center gap-12 max-[760px]:col-start-auto max-[760px]:my-16 max-[760px]:flex-row max-[760px]:justify-center">
        <KanjiStroke
          character="幽"
          className="h-[clamp(140px,18vw,260px)] w-auto font-serif text-[clamp(140px,18vw,260px)] leading-none text-accent opacity-[0.85]"
          strokeColor="currentColor"
          strokeWidth={10}
          duration={0.4}
          stagger={0.12}
          delay={0.3}
        />
      </div>

      <div className="col-start-3 max-[760px]:hidden">
        <InkFieldAnimated />
      </div>

      <p
        ref={verticalTextRef}
        className="absolute top-[38%] right-[3vw] text-lg leading-[1.7] text-accent [writing-mode:vertical-rl] max-[760px]:hidden"
      >
        書くことは、見ること。
      </p>
    </section>
  )
}

function InkFieldAnimated() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const strokes = container.querySelectorAll<HTMLElement>('[data-ink-stroke]')
    const dots = container.querySelectorAll<HTMLElement>('[data-ink-dot]')
    const label = container.querySelector<HTMLElement>('[data-ink-label]')

    gsap.set(strokes, { opacity: 0, scale: 0.85 })
    gsap.set(dots, { opacity: 0, scale: 0 })
    if (label) gsap.set(label, { opacity: 0 })

    const tl = gsap.timeline({ delay: 0.2 })

    strokes.forEach((stroke, i) => {
      tl.to(stroke, {
        opacity: parseFloat(stroke.dataset.inkStroke || '0.94'),
        scale: 1,
        duration: 0.6,
        ease: 'power2.out',
      }, i * 0.15)
    })

    dots.forEach((dot, i) => {
      tl.to(dot, {
        opacity: 0.8,
        scale: 1,
        duration: 0.3,
        ease: 'back.out(2)',
      }, 0.5 + i * 0.1)
    })

    if (label) {
      tl.to(label, {
        opacity: 1,
        duration: 0.6,
        ease: 'power2.out',
      }, 0.7)
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className="relative grid min-h-[530px] place-items-center bg-[radial-gradient(ellipse_at_48%_45%,rgba(0,0,0,0.06),transparent_54%)] max-[760px]:mt-[70px] max-[760px]:min-h-[420px]"
      aria-label="Abstract ink painting inspired by a single brush gesture"
    >
      <div
        data-ink-stroke="0.94"
        className="absolute h-[430px] w-[50px] origin-center rotate-[25deg] rounded-[48%_52%_40%_60%] bg-ink shadow-[18px_12px_0_rgba(29,40,41,0.12),-13px_-30px_0_rgba(29,40,41,0.08)]"
      />
      <div
        data-ink-stroke="0.94"
        className="absolute h-[45px] w-[300px] origin-center translate-x-[10px] translate-y-[20px] rotate-[-38deg] rounded-[60%_40%_50%_45%] bg-ink"
      />
      <div
        data-ink-stroke="0.5"
        className="absolute h-[3.5px] w-[360px] origin-center translate-x-[18px] translate-y-[45px] rotate-[-45deg] rounded-full bg-ink"
      />
      <div
        data-ink-dot
        className="absolute top-[21%] left-[20%] h-[9px] w-[9px] rounded-full bg-ink"
      />
      <div
        data-ink-dot
        className="absolute right-[18%] bottom-[23%] h-[5px] w-[5px] rounded-full bg-ink"
      />
      <span
        data-ink-label
        className="absolute right-[3%] bottom-[8%] text-[22px] text-accent [writing-mode:vertical-rl]"
      >
        一筆
        <br />
        <small className="font-sans text-[9px] tracking-[0.12em]">one gesture</small>
      </span>
    </div>
  )
}
