'use client'

import { useState } from 'react'

const first = [
  'old light in the room',
  'rain on the tin roof',
  'a bird learns the wind',
  'the kettle begins',
  'white snow on the wire',
  'a door with no sound',
]

const second = [
  'the river keeps its own time',
  'a gate open in the wind',
  'someone left the kettle on',
  'a path that forgets the map',
  'the house remembers the rain',
  'a chair still facing the door',
]

const third = [
  'a chair left out',
  'the light changes',
  'one step remains',
  'a word unspoken',
  'the room exhales',
  'morning arrives late',
]

const pick = (items: string[]) => items[Math.floor(Math.random() * items.length)]

export function Haiku() {
  const [lines, setLines] = useState([
    'old light in the room',
    'the river keeps its own time',
    'a chair left out',
  ])

  return (
    <div>
      <button
        type="button"
        onClick={() => setLines([pick(first), pick(second), pick(third)])}
        className="border border-line bg-cream px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-ink-soft uppercase transition-colors hover:border-green-dark hover:text-green-dark"
      >
        New poem
      </button>
      <div className="mt-4 space-y-1 font-display text-[clamp(22px,3vw,36px)] leading-[1.25] tracking-[-0.01em] text-ink">
        <p>{lines[0]}</p>
        <p className="text-muted">{lines[1]}</p>
        <p>{lines[2]}</p>
      </div>
      <p className="mt-3 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
        5 / 7 / 5
      </p>
    </div>
  )
}