'use client'

import { useState } from 'react'

const images = ['a window', 'a door', 'a hand', 'a river', 'a screen', 'a garden']
const verbs = ['holds', 'avoids', 'remembers', 'leaks', 'waits', 'returns']
const places = ['in the morning', 'after the rain', 'at the edge of town', 'inside a rule', 'between two rooms']

const pick = (items: string[]) => items[Math.floor(Math.random() * items.length)]

export function LineLab() {
  const [line, setLine] = useState('A window holds the morning after the rain.')

  return (
    <div>
      <button
        type="button"
        onClick={() => setLine(`A ${pick(images)} ${pick(verbs)} ${pick(places)}.`)}
        className="border border-line bg-cream px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-ink-soft uppercase transition-colors hover:border-green-dark hover:text-green-dark"
      >
        Mix a line
      </button>
      <p className="mt-4 min-h-[6rem] font-display text-[clamp(20px,2.4vw,32px)] leading-[1.25] tracking-[-0.015em] text-ink">
        {line}
      </p>
    </div>
  )
}