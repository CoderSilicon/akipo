'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { Work } from '@/lib/site-data'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

type WorkListProps = {
  items: Work[]
  variant?: 'preview' | 'full'
}

export function WorkList({ items, variant = 'preview' }: WorkListProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const rows = el.querySelectorAll<HTMLElement>('[data-work-row]')
    if (!rows.length) return

    gsap.set(rows, { opacity: 0, x: -20 })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 85%',
      once: true,
      onEnter: () => {
        gsap.to(rows, {
          opacity: 1,
          x: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power2.out',
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <div ref={ref} className="border-t border-ink">
      {items.map((work, index) => (
        <Link
          href="/works"
          key={work.slug}
          data-work-row
          className={cn(
            'group grid items-center gap-5 border-b border-line py-7 transition-opacity hover:opacity-70',
            'hover:translate-x-0.5',
            variant === 'preview'
              ? 'grid-cols-[42px_1fr_72px]'
              : 'grid-cols-[42px_1fr_80px] max-[760px]:grid-cols-[42px_1fr]',
          )}
        >
          <span className="font-sans text-[10px] tracking-[0.08em] text-muted/70 tabular-nums">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span>
            <strong className="block font-display text-[clamp(15px,1.4vw,17px)] font-normal tracking-[-0.015em] leading-[1.2] text-ink">
              {work.title}
            </strong>
            <small className="mt-1 block font-sans text-[10px] tracking-[0.04em] text-muted">
              <span className="text-accent/70">{work.type}</span> <span className="mx-1 opacity-30">·</span> {work.language}
              {variant === 'full' ? <><span className="mx-1 opacity-30">·</span> {work.year}</> : null}
            </small>
            {variant === 'full' ? (
              <p className="mt-2 max-w-[60ch] text-[13px] leading-[1.7] text-muted text-pretty">
                {work.description}
              </p>
            ) : null}
          </span>
          <span
            className={cn(
              'flex items-center justify-end gap-2 font-sans text-[10px] tracking-[0.06em] text-muted',
              variant === 'full' && 'max-[760px]:hidden',
            )}
          >
            <span className="tabular-nums">{work.year}</span>
            <span className="grid h-7 w-7 place-items-center rounded-full border border-line">
              <ArrowUpRight size={14} />
            </span>
          </span>
        </Link>
      ))}
    </div>
  )
}
