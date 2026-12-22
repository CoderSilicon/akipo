'use client'

import { useEffect, useState } from 'react'

export function Pendulum() {
  const [length, setLength] = useState(1)
  const [gravity, setGravity] = useState(9.8)
  const [mass, setMass] = useState(1)
  const [angle, setAngle] = useState(0)
  const [running, setRunning] = useState(true)
  const [reduced, setReduced] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduced(media.matches)
    const listener = (event: MediaQueryListEvent) => setReduced(event.matches)
    media.addEventListener('change', listener)
    return () => media.removeEventListener('change', listener)
  }, [])

  useEffect(() => {
    if (!running || reduced) return
    let frame = 0
    const start = performance.now()
    const period = 2 * Math.PI * Math.sqrt(length / gravity)

    const tick = (now: number) => {
      const t = (now - start) / 1000
      setAngle(Math.sin((t / period) * Math.PI * 2) * 0.45)
      frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)

    return () => cancelAnimationFrame(frame)
  }, [running, reduced, length, gravity])

  const scale = 100
  const pivotX = 150
  const pivotY = 30
  const bobX = pivotX + Math.sin(angle) * length * scale
  const bobY = pivotY + Math.cos(angle) * length * scale
  const period = 2 * Math.PI * Math.sqrt(length / gravity)

  return (
    <div>
      <svg
        viewBox="0 0 300 320"
        className="h-auto w-full"
        role="img"
        aria-label={`Pendulum with length ${length.toFixed(1)} metres and gravity ${gravity.toFixed(1)} metres per second squared`}
      >
        <line
          x1={pivotX}
          y1={pivotY}
          x2={bobX}
          y2={bobY}
          stroke="#0b2b1e"
          strokeWidth={2}
        />
        <circle cx={bobX} cy={bobY} r={10 + mass * 4} fill="#2694d0" />
        <circle cx={pivotX} cy={pivotY} r={4} fill="#0b2b1e" />
        <line
          x1={20}
          y1={pivotY}
          x2={280}
          y2={pivotY}
          stroke="#0b2b1e"
          strokeOpacity={0.2}
        />
      </svg>

      <div className="mt-2 grid gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
            Length · {length.toFixed(1)} m
          </span>
          <input
            type="range"
            min={0.3}
            max={2}
            step={0.1}
            value={length}
            onChange={(event) => setLength(Number(event.target.value))}
            className="mt-1 h-1 w-full accent-[#018952]"
          />
        </label>
        <label className="block">
          <span className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
            Gravity · {gravity.toFixed(1)} m/s²
          </span>
          <input
            type="range"
            min={1.6}
            max={25}
            step={0.1}
            value={gravity}
            onChange={(event) => setGravity(Number(event.target.value))}
            className="mt-1 h-1 w-full accent-[#018952]"
          />
        </label>
        <label className="block">
          <span className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
            Mass · {mass}
          </span>
          <input
            type="range"
            min={1}
            max={3}
            step={1}
            value={mass}
            onChange={(event) => setMass(Number(event.target.value))}
            className="mt-1 h-1 w-full accent-[#2694d0]"
          />
        </label>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10px] tracking-[0.14em] text-muted uppercase">
          T = 2π√(L/g) · {period.toFixed(2)} s
        </p>
        <button
          type="button"
          onClick={() => setRunning((value) => !value)}
          className="border border-line bg-cream px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-ink-soft uppercase transition-colors hover:border-green-dark hover:text-green-dark"
          aria-pressed={running}
        >
          {running ? 'Pause' : 'Play'}
        </button>
      </div>

      <p className="mt-2 font-sans text-[12px] leading-5 text-ink-soft">
        Mass changes the bob, not the period. Length changes the period; gravity changes it too.
      </p>
    </div>
  )
}