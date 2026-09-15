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
      className={cn('grid grid-cols-2 gap-[12%]', sectionPadding, sectionBorder, 'max-[760px]:grid-cols-1 max-[760px]:gap-[55px]')}
      id="contact"
    >
      <div data-reveal>
        <h2 className={sectionHeading}>
          Write to
          <br />
          <em>the studio.</em>
        </h2>
      </div>
      <div data-reveal className="max-w-[420px] pt-10 max-[760px]:pt-0">
        <p className="mb-[23px] text-lg leading-[1.75]">
          For commissions, translation inquiries, press requests, or speaking invitations, send a message directly. A newsletter goes out a few times each year with new publications and exhibition dates.
        </p>
        {subscribed ? (
          <p className="text-accent" role="status">
            Thank you. You are subscribed.
          </p>
        ) : (
          <form className="mt-[34px] mb-[25px] flex border-b border-accent" onSubmit={subscribe}>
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
