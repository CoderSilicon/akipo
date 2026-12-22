'use client'

import { useState } from 'react'

const gates = [
  { name: 'AND', expression: 'A · B', evaluate: (a: boolean, b: boolean) => a && b },
  { name: 'OR', expression: 'A + B', evaluate: (a: boolean, b: boolean) => a || b },
  { name: 'NOT', expression: '¬A', evaluate: (a: boolean, _b: boolean) => !a },
  { name: 'XOR', expression: 'A ⊕ B', evaluate: (a: boolean, b: boolean) => a !== b },
]

export function Gates() {
  const [a, setA] = useState(false)
  const [b, setB] = useState(false)

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setA((value) => !value)}
          aria-pressed={a}
          className={`border px-3 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
            a
              ? 'border-green-dark bg-green-dark text-cream'
              : 'border-line bg-cream text-ink-soft hover:border-green-dark/40'
          }`}
        >
          Input A · {a ? '1' : '0'}
        </button>
        <button
          type="button"
          onClick={() => setB((value) => !value)}
          aria-pressed={b}
          className={`border px-3 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
            b
              ? 'border-green-dark bg-green-dark text-cream'
              : 'border-line bg-cream text-ink-soft hover:border-green-dark/40'
          }`}
        >
          Input B · {b ? '1' : '0'}
        </button>
      </div>

      <div className="mt-3 divide-y divide-line border border-line bg-cream">
        {gates.map((gate) => {
          const value = gate.evaluate(a, b)
          return (
            <div key={gate.name} className="flex items-center justify-between gap-3 px-3 py-2.5">
              <div>
                <p className="font-mono text-[10px] tracking-[0.16em] text-ink">{gate.name}</p>
                <p className="font-mono text-[10px] text-muted">{gate.expression}</p>
              </div>
              <span
                className={`flex h-8 w-10 items-center justify-center border font-mono text-sm ${
                  value
                    ? 'border-green-dark bg-green text-cream'
                    : 'border-line bg-paper text-muted'
                }`}
                aria-label={`${gate.name} output ${value ? '1' : '0'}`}
              >
                {value ? '1' : '0'}
              </span>
            </div>
          )
        })}
      </div>

      <p className="mt-2 font-sans text-[12px] leading-5 text-ink-soft">
        NOT ignores B. The other gates answer differently for the same inputs.
      </p>
    </div>
  )
}