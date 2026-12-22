'use client'

import { useState } from 'react'

type Option = {
  label: string
  reflection: string
}

export function Thought({
  scenario,
  options,
}: {
  scenario: string
  options: Option[]
}) {
  const [selected, setSelected] = useState<number | null>(null)
  const chosen = options[selected ?? -1]

  return (
    <div>
      <p className="font-sans text-[14px] leading-6 text-ink">{scenario}</p>
      <div className="mt-3 space-y-2">
        {options.map((option, index) => (
          <button
            key={option.label}
            type="button"
            onClick={() => setSelected(index)}
            aria-pressed={selected === index}
            className={`w-full border px-3 py-2 text-left font-sans text-[13px] transition-colors ${
              selected === index
                ? 'border-green-dark bg-green/10 text-green-dark'
                : 'border-line bg-cream text-ink-soft hover:border-green-dark/40'
            }`}
          >
            {option.label}
          </button>
        ))}
      </div>
      {chosen && (
        <div className="mt-3 border-l-2 border-l-green/40 pl-3">
          <p className="font-mono text-[10px] tracking-[0.18em] text-blue uppercase">Reflection</p>
          <p className="mt-1 font-sans text-[13px] leading-6 text-ink-soft">{chosen.reflection}</p>
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="mt-2 font-mono text-[10px] tracking-[0.16em] text-muted uppercase underline decoration-line underline-offset-4 hover:text-green-dark"
          >
            Clear choice
          </button>
        </div>
      )}
    </div>
  )
}