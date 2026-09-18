'use client'

import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowUpRight } from 'lucide-react'
import { author } from '@/lib/site-data'
import { eyebrow, linkHover, sectionBorder, sectionHeading, sectionNumber, sectionPadding } from '@/lib/site-styles'
import { cn } from '@/lib/utils'

gsap.registerPlugin(ScrollTrigger)

export function ContactSection() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  function subscribe(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (email.trim()) {
      setSubscribed(true)
    }
  }

  useEffect(() => {
    const el = sectionRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const targets = el.querySelectorAll<HTMLElement>('[data-reveal]')
    gsap.set(targets, { opacity: 0, y: 30 })

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      once: true,
      onEnter: () => {
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
        })
      },
    })

    return () => {
      ScrollTrigger.getAll().forEach((t) => t.kill())
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className={cn('grid grid-cols-[1.05fr_0.95fr] gap-[8%]', sectionPadding, sectionBorder, 'max-[760px]:grid-cols-1 max-[760px]:gap-10')}
      id="contact"
    >
      <div data-reveal>
        <h2 className={cn(sectionHeading, 'mb-6')}>
          Write to
          <br />
          <em>the studio.</em>
        </h2>
        <p className="max-w-[36ch] font-sans text-small leading-[1.6] tracking-[0.01em] text-muted">
          France · Replies within 2–3 days. No spam — just writing.
        </p>
      </div>
      <div data-reveal className="max-w-110 pt-2 max-[760px]:pt-0">
        <p className="mb-5 text-[14px] leading-[1.75] text-muted text-pretty">
          For <span className="font-medium text-ink">commissions, translations, press, or talks</span> — send a message directly. A newsletter goes out a few times a year with new publications & exhibition dates.
        </p>
        {subscribed ? (
          <p className="text-accent" role="status">
            Thank you. You are subscribed.
          </p>
        ) : (
          <form className="mt-8.5 mb-6.25 flex border-b border-accent" onSubmit={subscribe}>
            <label htmlFor="email" className="sr-only">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="min-w-0 flex-1 border-0 bg-transparent py-3 text-sm text-ink outline-0"
            />
            <button
              type="submit"
              className="cursor-pointer border-0 bg-transparent text-accent"
              aria-label="Subscribe"
            >
              <ArrowUpRight size={17} />
            </button>
          </form>
        )}
        <a
          className={cn('border-b border-line pb-1 font-sans text-xs text-accent', linkHover)}
          href={`mailto:${author.email}`}
        >
          {author.email}
        </a>
      </div>
    </section>
  )
}
