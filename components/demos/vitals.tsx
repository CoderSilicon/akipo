'use client'

import { useEffect, useState } from 'react'

type Readings = {
  heart: number
  oxygen: number
  breathing: number
}

export function Vitals() {
  const [activity, setActivity] = useState(0)
  const [readings, setReadings] = useState<Readings>({ heart: 72, oxygen: 98, breathing: 14 })

  useEffect(() => {
    const timer = window.setInterval(() => {
      setReadings((previous) => {
        const targetHeart = 62 + activity * 68 + (Math.random() - 0.5) * 5
        const targetOxygen = 98.5 - activity * 1.6 + (Math.random() - 0.5) * 0.3
        const targetBreathing = 13 + activity * 11 + (Math.random() - 0.5) * 1.5
        return {
          heart: Math.round(previous.heart + (targetHeart - previous.heart) * 0.22),
          oxygen: Number((previous.oxygen + (targetOxygen - previous.oxygen) * 0.22).toFixed(1)),
          breathing: Math.round(previous.breathing + (targetBreathing - previous.breathing) * 0.22),
        }
      })
    }, 900)
    return () => window.clearInterval(timer)
  }, [activity])

  const level =
    activity < 0.25 ? 'Rest' : activity < 0.55 ? 'Light activity' : activity < 0.8 ? 'Activity' : 'Intense activity'

  return (
    <div>
      <div className="grid gap-2 sm:grid-cols-3">
        <div className="border border-line bg-cream p-3">
          <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">Heart rate</p>
          <p className="mt-1 flex items-baseline gap-1 font-display text-[30px] leading-none text-ink">
            {readings.heart}
            <span className="font-sans text-[11px] text-muted">bpm</span>
          </p>
        </div>
        <div className="border border-line bg-cream p-3">
          <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">Oxygen</p>
          <p className="mt-1 flex items-baseline gap-1 font-display text-[30px] leading-none text-ink">
            {readings.oxygen}
            <span className="font-sans text-[11px] text-muted">%</span>
          </p>
        </div>
        <div className="border border-line bg-cream p-3">
          <p className="font-mono text-[10px] tracking-[0.18em] text-muted uppercase">Breathing</p>
          <p className="mt-1 flex items-baseline gap-1 font-display text-[30px] leading-none text-ink">
            {readings.breathing}
            <span className="font-sans text-[11px] text-muted">/min</span>
          </p>
        </div>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          <span>Activity</span>
          <span>{level}</span>
        </div>
        <input
          type="range"
          min={0}
          max={1}
          step={0.01}
          value={activity}
          onChange={(event) => setActivity(Number(event.target.value))}
          className="mt-2 h-1 w-full accent-[#018952]"
          aria-label="Simulated activity level"
        />
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setActivity(0)}
          className="border border-line bg-cream px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-ink-soft uppercase transition-colors hover:border-green-dark hover:text-green-dark"
        >
          Rest
        </button>
        <button
          type="button"
          onClick={() => setActivity(1)}
          className="border border-line bg-cream px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-ink-soft uppercase transition-colors hover:border-green-dark hover:text-green-dark"
        >
          Move
        </button>
      </div>

      <p className="mt-3 font-sans text-[12px] leading-5 text-ink-soft">
        An illustrative simulator, not medical advice. Real interpretation requires a clinician and
        context.
      </p>
    </div>
  )
}