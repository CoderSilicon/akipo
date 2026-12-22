'use client'

import { useState } from 'react'

type Side = {
  label: string
  arguments: string[]
}

export function Debate({ motion, sides }: { motion: string; sides: Side[] }) {
  const [open, setOpen] = useState(0)

  return (
    <div>
      <p className="border border-line bg-cream p-3 font-display text-[clamp(18px,2.4vw,26px)] leading-[1.25] tracking-[-0.01em] text-ink">
        “{motion}”
      </p>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {sides.map((side, index) => {
          const isActive = open === index
          return (
            <button
              key={side.label}
              type="button"
              onClick={() => setOpen(index)}
              aria-pressed={isActive}
              className={`border p-3 text-left transition-colors ${
                isActive
                  ? 'border-green-dark bg-green/10'
                  : 'border-line bg-cream hover:border-green-dark/40'
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.18em] text-blue uppercase">
                {side.label}
              </span>
              <span className="mt-1 block font-sans text-[13px] leading-5 text-ink-soft">
                {isActive ? 'Arguments below' : 'Show arguments'}
              </span>
            </button>
          )
        })}
      </div>
      <ul className="mt-3 space-y-2 border-l-2 border-l-blue/40 pl-3">
        {sides[open]?.arguments.map((argument) => (
          <li key={argument} className="font-sans text-[13px] leading-6 text-ink-soft">
            {argument}
          </li>
        ))}
      </ul>
    </div>
  )
}