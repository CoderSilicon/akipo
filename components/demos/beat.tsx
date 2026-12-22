'use client'

import { useEffect, useRef, useState } from 'react'

const tones = [523.25, 659.25, 783.99, 1046.5]

export function Beat() {
  const [step, setStep] = useState<number | null>(null)
  const [playing, setPlaying] = useState(false)
  const [taps, setTaps] = useState(0)
  const [reduced, setReduced] = useState(false)
  const audioRef = useRef<AudioContext | null>(null)

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReduced(media.matches)
    update()
    media.addEventListener('change', update)
    return () => media.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!playing || reduced) return
    let current = 0
    const timer = window.setInterval(() => {
      current = (current + 1) % 4
      setStep(current)
      playTone(audioRef.current, tones[current])
    }, 280)
    return () => window.clearInterval(timer)
  }, [playing, reduced])

  useEffect(() => {
    return () => {
      void audioRef.current?.close()
    }
  }, [])

  const ensureAudio = () => {
    if (!audioRef.current) {
      const AudioContextClass =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioContextClass) return null
      audioRef.current = new AudioContextClass()
    }
    if (audioRef.current.state === 'suspended') void audioRef.current.resume()
    return audioRef.current
  }

  const tap = (index: number) => {
    setStep(index)
    setTaps((value) => value + 1)
    playTone(ensureAudio(), tones[index])
  }

  return (
    <div>
      <div className="grid grid-cols-4 gap-2">
        {[0, 1, 2, 3].map((index) => {
          const active = step === index
          return (
            <button
              key={index}
              type="button"
              onClick={() => tap(index)}
              aria-pressed={active}
              className={`flex aspect-[4/5] flex-col items-center justify-between border p-2 text-left transition-colors ${
                active
                  ? 'border-green-dark bg-green text-cream'
                  : 'border-line bg-cream text-ink-soft hover:border-green-dark/40'
              }`}
            >
              <span className="font-mono text-[10px] tracking-[0.16em]">{index + 1}</span>
              <span className="font-display text-[22px] leading-none">{active ? '•' : '·'}</span>
            </button>
          )
        })}
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            if (!playing) {
              ensureAudio()
              setStep(null)
            }
            setPlaying((value) => !value)
          }}
          disabled={reduced}
          className={`border px-3 py-2 font-mono text-[10px] tracking-[0.16em] uppercase transition-colors ${
            playing
              ? 'border-green-dark bg-green-dark text-cream'
              : 'border-line bg-cream text-ink-soft hover:border-green-dark hover:text-green-dark'
          } disabled:cursor-not-allowed disabled:opacity-40`}
          aria-pressed={playing}
        >
          {reduced ? 'Motion reduced' : playing ? 'Stop loop' : 'Play loop'}
        </button>
        <span className="font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          Beat {step === null ? '—' : step + 1} / 4 · {taps} taps
        </span>
      </div>

      <p className="mt-2 font-sans text-[12px] leading-5 text-ink-soft">
        {reduced
          ? 'Motion is reduced. Tap the pads manually.'
          : 'A steady pulse makes movement legible. Tap the pads or play the loop.'}
      </p>
    </div>
  )
}

function playTone(context: AudioContext | null, frequency: number) {
  if (!context) return
  if (context.state === 'suspended') void context.resume()

  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.type = 'triangle'
  oscillator.frequency.value = frequency
  const now = context.currentTime
  gain.gain.setValueAtTime(0.0001, now)
  gain.gain.exponentialRampToValueAtTime(0.1, now + 0.01)
  gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22)
  oscillator.connect(gain).connect(context.destination)
  oscillator.start(now)
  oscillator.stop(now + 0.24)
}