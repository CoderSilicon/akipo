'use client'

import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { Work } from '@/lib/site-data'
import { linkHover } from '@/lib/site-styles'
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
    <div ref={ref} className="border-t border-accent">
      {items.map((work, index) => (
        <Link
          href="/works"
          key={work.slug}
          data-work-row
          className={cn(
            'grid items-center gap-5 border-b border-line py-[30px]',
            linkHover,
            'hover:translate-x-[9px]',
            variant === 'preview'
              ? 'grid-cols-[42px_1fr_70px]'
              : 'grid-cols-[42px_1fr_80px] max-[760px]:grid-cols-[42px_1fr]',
          )}
        >
          <span className="font-sans text-[10px] text-muted">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span>
            <strong className="block text-xl font-normal text-accent">{work.title}</strong>
            <small className="mt-2 block text-xs text-muted">
              {work.type} · {work.language}
              {variant === 'full' ? ` · ${work.year}` : null}
            </small>
            {variant === 'full' ? (
              <p className="mt-3 max-w-[640px] text-base leading-[1.75] text-muted">
                {work.description}
              </p>
            ) : null}
          </span>
          <span
            className={cn(
              'flex items-center gap-2 font-sans text-[10px] text-muted',
              variant === 'full' && 'max-[760px]:hidden',
            )}
          >
            {work.year}
            <ArrowUpRight size={15} />
          </span>
        </Link>
      ))}
    </div>
  )
}
