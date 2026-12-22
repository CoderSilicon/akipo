'use client'

import { useState } from 'react'

type Era = {
  title: string
  text: string
}

export function Timeline({ eras }: { eras: Era[] }) {
  const [selected, setSelected] = useState(eras[0]?.title ?? '')
  const active = eras.find((era) => era.title === selected) ?? eras[0]

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {eras.map((era) => (
          <button
            key={era.title}
            type="button"
            onClick={() => setSelected(era.title)}
            aria-pressed={era.title === active?.title}
            className={`border px-2.5 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
              era.title === active?.title
                ? 'border-green-dark bg-green-dark text-cream'
                : 'border-line bg-cream text-ink-soft hover:border-green-dark/40'
            }`}
          >
            {era.title}
          </button>
        ))}
      </div>
      <div className="mt-4 border-l-2 border-l-green/40 pl-4">
        <p className="font-mono text-[10px] tracking-[0.2em] text-blue uppercase">
          {active?.title}
        </p>
        <p className="mt-2 font-sans text-[14px] leading-6 text-ink-soft">{active?.text}</p>
      </div>
    </div>
  )
}