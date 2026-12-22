'use client'

import { useState } from 'react'

type Card = {
  title: string
  text: string
}

export function Cards({ label, cards }: { label: string; cards: Card[] }) {
  const [revealed, setRevealed] = useState<Set<number>>(new Set())

  const toggle = (index: number) => {
    setRevealed((previous) => {
      const next = new Set(previous)
      if (next.has(index)) next.delete(index)
      else next.add(index)
      return next
    })
  }

  return (
    <div className="grid gap-2 sm:grid-cols-2">
      {cards.map((card, index) => {
        const open = revealed.has(index)
        return (
          <button
            key={card.title}
            type="button"
            onClick={() => toggle(index)}
            aria-expanded={open}
            className="border border-line bg-cream p-3 text-left transition-colors hover:border-green-dark/40"
          >
            <span className="font-mono text-[10px] tracking-[0.18em] text-blue uppercase">
              {label} {String(index + 1).padStart(2, '0')}
            </span>
            <span className="mt-1 block font-display text-[20px] leading-tight text-ink">
              {card.title}
            </span>
            <span className="mt-1 block font-sans text-[12px] leading-5 text-ink-soft">
              {open ? card.text : 'Click to reveal the note.'}
            </span>
          </button>
        )
      })}
    </div>
  )
}