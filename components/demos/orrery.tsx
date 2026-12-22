'use client'

import { useEffect, useRef, useState } from 'react'

export function Orrery() {
  const [paused, setPaused] = useState(false)
  const [reduced, setReduced] = useState(false)
  const orbitsRef = useRef<Array<SVGGElement | null>>([])
  const pausedRef = useRef(false)
  const reducedRef = useRef(false)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => {
      reducedRef.current = media.matches
      setReduced(media.matches)
    }
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    pausedRef.current = paused
  }, [paused])

  useEffect(() => {
    const angles = [0, 2.1, 4.2]
    let frame = 0

    const tick = () => {
      if (!pausedRef.current && !reducedRef.current) {
        angles[0] += 0.008
        angles[1] += 0.018
        angles[2] += 0.031
        orbitsRef.current[0]?.setAttribute('transform', `rotate(${angles[0]} 120 120)`)
        orbitsRef.current[1]?.setAttribute('transform', `rotate(${angles[1]} 120 120)`)
        orbitsRef.current[2]?.setAttribute('transform', `rotate(${angles[2]} 120 120)`)
      }
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <div>
      <svg
        viewBox="0 0 240 240"
        className="h-auto w-full"
        role="img"
        aria-label="A small orrery with three planets orbiting a central sun"
      >
        <circle cx={120} cy={120} r={34} fill="none" stroke="#0b2b1e" strokeOpacity={0.12} />
        <circle cx={120} cy={120} r={58} fill="none" stroke="#0b2b1e" strokeOpacity={0.12} />
        <circle cx={120} cy={120} r={82} fill="none" stroke="#0b2b1e" strokeOpacity={0.12} />
        <circle cx={120} cy={120} r={18} fill="#018952" />
        <g
          ref={(element) => {
            orbitsRef.current[0] = element
          }}
        >
          <circle cx={154} cy={120} r={7} fill="#2694d0" />
        </g>
        <g
          ref={(element) => {
            orbitsRef.current[1] = element
          }}
        >
          <circle cx={178} cy={120} r={9} fill="#019659" />
        </g>
        <g
          ref={(element) => {
            orbitsRef.current[2] = element
          }}
        >
          <circle cx={202} cy={120} r={6} fill="#9edbab" stroke="#0b2b1e" strokeWidth={1} />
        </g>
      </svg>

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          {reduced ? 'Still' : paused ? 'Paused' : 'Orbiting'}
        </p>
        <button
          type="button"
          onClick={() => setPaused((value) => !value)}
          disabled={reduced}
          className="border border-line bg-cream px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-ink-soft uppercase transition-colors hover:border-green-dark hover:text-green-dark disabled:cursor-not-allowed disabled:opacity-40"
          aria-pressed={paused}
        >
          {reduced ? 'Motion reduced' : paused ? 'Play' : 'Pause'}
        </button>
      </div>

      <p className="mt-2 font-sans text-[12px] leading-5 text-ink-soft">
        The dots orbit at different speeds. Pause it if you want to look rather than watch.
      </p>
    </div>
  )
}