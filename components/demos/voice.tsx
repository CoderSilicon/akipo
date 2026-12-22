'use client'

import { useEffect, useRef, useState } from 'react'

const notes = [
  { name: 'C4', frequency: 261.63 },
  { name: 'D4', frequency: 293.66 },
  { name: 'E4', frequency: 329.63 },
  { name: 'F4', frequency: 349.23 },
  { name: 'G4', frequency: 392.0 },
  { name: 'A4', frequency: 440.0 },
  { name: 'B4', frequency: 493.88 },
  { name: 'C5', frequency: 523.25 },
]

type Voice = {
  context: AudioContext
  oscillator: OscillatorNode
  gain: GainNode
}

export function Voice() {
  const contextRef = useRef<AudioContext | null>(null)
  const voiceRef = useRef<Voice | null>(null)
  const [active, setActive] = useState('')

  const stop = () => {
    const voice = voiceRef.current
    if (!voice) return
    const now = voice.context.currentTime
    voice.gain.gain.cancelScheduledValues(now)
    voice.gain.gain.setTargetAtTime(0, now, 0.03)
    voice.oscillator.stop(now + 0.15)
    voiceRef.current = null
  }

  const play = (frequency: number, name: string) => {
    stop()
    const AudioContextClass =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
    if (!AudioContextClass) return
    if (!contextRef.current) contextRef.current = new AudioContextClass()
    const context = contextRef.current
    if (context.state === 'suspended') void context.resume()

    const oscillator = context.createOscillator()
    const gain = context.createGain()
    oscillator.type = 'triangle'
    oscillator.frequency.value = frequency
    const now = context.currentTime
    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.02)
    oscillator.connect(gain).connect(context.destination)
    oscillator.start(now)
    voiceRef.current = { context, oscillator, gain }
    setActive(name)
  }

  useEffect(
    () => () => {
      stop()
      contextRef.current?.close()
    },
    [],
  )

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {notes.map((note) => {
          const isActive = active === note.name
          return (
            <button
              key={note.name}
              type="button"
              onPointerDown={(event) => {
                event.preventDefault()
                play(note.frequency, note.name)
              }}
              onPointerUp={stop}
              onPointerLeave={stop}
              onPointerCancel={stop}
              onKeyDown={(event) => {
                if (event.key === 'Enter' || event.key === ' ') {
                  event.preventDefault()
                  play(note.frequency, note.name)
                }
              }}
              onKeyUp={(event) => {
                if (event.key === 'Enter' || event.key === ' ') stop()
              }}
              className={`flex h-14 min-w-[44px] flex-1 touch-none select-none flex-col items-center justify-end border pb-1 font-mono text-[10px] transition-colors ${
                isActive
                  ? 'border-green-dark bg-green text-cream'
                  : 'border-line bg-cream text-ink-soft hover:border-green-dark/40'
              }`}
              aria-pressed={isActive}
            >
              <span className="h-2 w-full bg-current opacity-30" />
              {note.name}
            </button>
          )
        })}
      </div>
      <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
        {active ? `Playing ${active}` : 'Hold a key to hear a tone'}
      </p>
      <p className="mt-1 font-sans text-[12px] leading-5 text-ink-soft">
        A pitch reference in a browser. It is not a substitute for a teacher or an instrument.
      </p>
    </div>
  )
}