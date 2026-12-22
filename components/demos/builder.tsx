'use client'

import { useState } from 'react'

type Set = {
  label: string
  options: string[]
}

export function Builder({
  mode,
  sets,
}: {
  mode: 'story' | 'scene'
  sets: Set[]
}) {
  const [choices, setChoices] = useState<number[]>(sets.map(() => 0))

  const choose = (index: number, optionIndex: number) => {
    setChoices((previous) =>
      previous.map((value, current) => (current === index ? optionIndex : value)),
    )
  }

  const pick = (index: number) => sets[index]?.options[choices[index]] ?? ''

  const output =
    mode === 'story'
      ? `${pick(0)} in ${pick(1)}. ${pick(2)}. Twist: ${pick(3)}.`
      : `${pick(0)} in ${pick(1)} wants to ${pick(2)}, but ${pick(3)}.`

  return (
    <div>
      <div className="space-y-3">
        {sets.map((set, index) => (
          <div key={set.label}>
            <p className="font-mono text-[10px] tracking-[0.16em] text-blue uppercase">{set.label}</p>
            <div className="mt-1 flex flex-wrap gap-1">
              {set.options.map((option, optionIndex) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => choose(index, optionIndex)}
                  aria-pressed={choices[index] === optionIndex}
                  className={`border px-2 py-1 font-sans text-[11px] transition-colors ${
                    choices[index] === optionIndex
                      ? 'border-green-dark bg-green/10 text-green-dark'
                      : 'border-line bg-cream text-ink-soft hover:border-green-dark/40'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 border-l-2 border-l-green/40 pl-3 font-display text-[clamp(18px,2.2vw,24px)] leading-[1.3] text-ink">
        {output}
      </p>
      <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
        A prompt to continue, not a finished story.
      </p>
    </div>
  )
}