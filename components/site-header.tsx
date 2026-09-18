'use client'

import { useState, useEffect, useRef } from 'react'
import gsap from 'gsap'
import Link from 'next/link'
import { Menu, X } from 'lucide-react'
import { navLinks } from '@/lib/site-data'
import { linkHover } from '@/lib/site-styles'
import { cn } from '@/lib/utils'

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef<HTMLElement>(null)

  function closeMenu() {
    setMenuOpen(false)
  }

  useEffect(() => {
    const el = headerRef.current
    if (!el) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    gsap.set(el, { opacity: 0, y: -10 })
    gsap.to(el, {
      opacity: 1,
      y: 0,
      duration: 0.6,
      delay: 0.1,
      ease: 'power2.out',
    })
  }, [])

  return (
    <header ref={headerRef} className="relative flex min-h-23.5 items-center justify-between max-[760px]:min-h-18">
      <Link href="/" className="group flex items-center gap-3 text-accent" aria-label="sahome">
        <span className="grid h-9 w-9 place-items-center text-xl tracking-[0.08em]">明</span>
      </Link>
      <nav
        id="main-navigation"
        className={cn(
          'flex gap-7.5 font-serif text-eyebrow tracking-[0.04em] text-accent',
          linkHover,
          'max-[760px]:absolute max-[760px]:top-18 max-[760px]:right-0 max-[760px]:left-0 max-[760px]:z-5 max-[760px]:hidden max-[760px]:flex-col max-[760px]:gap-5 max-[760px]:border-b max-[760px]:border-line max-[760px]:bg-paper max-[760px]:p-[25px_23px] text-xl',
          menuOpen && 'max-[760px]:flex',
        )}
        aria-label="Main navigation"
      >
        {navLinks.map((link) => (
          <Link key={link.href} href={link.href} onClick={closeMenu}>
            {link.label}
          </Link>
        ))}
      </nav>
      <button
        type="button"
        className="hidden border-0 bg-transparent p-2 text-accent max-[760px]:block"
        onClick={() => setMenuOpen((open) => !open)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
      >
        {menuOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
    </header>
  )
}
