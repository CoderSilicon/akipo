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
      className="relative grid min-h-[82svh] grid-cols-[1.15fr_auto_0.95fr] items-center gap-x-[clamp(24px,3vw,48px)] py-[clamp(140px,20vh,240px)] max-[1100px]:grid-cols-[1.1fr_auto_0.9fr] max-[760px]:block max-[760px]:min-h-auto max-[760px]:py-[clamp(96px,14vh,140px)]"
      aria-labelledby="hero-title"
    >
      <div className="col-start-1 max-w-140 pl-[clamp(24px,8vw,96px)] max-[760px]:pl-[6vw]">
        <h1
          id="hero-title"
          ref={titleRef}
          className="font-display text-[clamp(64px,9vw,140px)] leading-[0.78] font-normal tracking-[-0.08em] text-ink text-balance [&_em]:font-normal [&_em]:italic [&_em]:text-ink max-[760px]:text-[64px]"
        >
          Sakurai
          <br />
          <em className="font-light">Akihiro</em>
        </h1>
      </div>

      {/* CENTER: Kanji — visual pause, breaks text monotony */}
      <div className="col-start-2 flex flex-col items-center max-[760px]:my-10 max-[760px]:flex-row max-[760px]:justify-center">
        <KanjiStroke
          character="幽"
          className="h-[clamp(140px,18vw,260px)] w-auto font-serif text-[clamp(140px,18vw,260px)] leading-none text-accent opacity-[0.85]"
          strokeColor="currentColor"
          strokeWidth={10}
          duration={0.4}
          stagger={0.12}
          delay={0.3}
        />
        <span className="mt-3 font-sans text-[9px] tracking-[0.2em] text-muted/60 uppercase [writing-mode:vertical-rl] max-[760px]:[writing-mode:horizontal-tb]">yū — depth, quiet</span>
      </div>

      <div className="col-start-3 max-[760px]:hidden">
        <InkFieldAnimated />
      </div>

      <p
        ref={verticalTextRef}
        className="absolute top-[34%] right-[2.2vw] font-serif text-[15px] leading-[1.8] tracking-[0.06em] text-accent/60 [writing-mode:vertical-rl] max-[760px]:hidden"
      >
        書くことは、見ること。
        <span className="mt-4 font-sans text-[9px] tracking-[0.14em] opacity-60">to write is to see</span>
      </p>

      {/* Scroll cue — flat */}
      <div className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 max-[760px]:flex" aria-hidden>
        <span className="font-sans text-[9px] tracking-[0.14em] text-muted/50 uppercase">scroll</span>
        <span className="h-8 w-px bg-line" />
      </div>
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
      className="relative grid min-h-132.5 place-items-center max-[760px]:mt-17.5 max-[760px]:min-h-105"
      aria-label="Abstract ink painting inspired by a single brush gesture"
    >
      <div
        data-ink-stroke="0.94"
        className="absolute h-107.5 w-12.5 origin-center rotate-25 rounded-[48%_52%_40%_60%] bg-ink"
      />
      <div
        data-ink-stroke="0.94"
        className="absolute h-11.25 w-75 origin-center translate-x-2.5 translate-y-5 rotate-[-38deg] rounded-[60%_40%_50%_45%] bg-ink"
      />
      <div
        data-ink-stroke="0.5"
        className="absolute h-[3.5px] w-90 origin-center translate-x-4.5 translate-y-11.25 -rotate-45 rounded-full bg-ink"
      />
      <div
        data-ink-dot
        className="absolute top-[21%] left-[20%] h-2.25 w-2.25 rounded-full bg-ink"
      />
      <div
        data-ink-dot
        className="absolute right-[18%] bottom-[23%] h-1.25 w-1.25 rounded-full bg-ink"
      />
      <span
        data-ink-label
        className="absolute right-[3%] bottom-[8%] text-[20px] tracking-[0.08em] text-accent/80 [writing-mode:vertical-rl]"
      >
        一筆
        <br />
        <small className="font-sans text-[9px] tracking-[0.14em] text-muted">one gesture — one breath</small>
      </span>
    </div>
  )
}
