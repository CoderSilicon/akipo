'use client'

import { useState } from 'react'

import { useAudioNote } from './use-audio-note'

const whites = [
  { name: 'C4', frequency: 261.63 },
  { name: 'D4', frequency: 293.66 },
  { name: 'E4', frequency: 329.63 },
  { name: 'F4', frequency: 349.23 },
  { name: 'G4', frequency: 392.0 },
  { name: 'A4', frequency: 440.0 },
  { name: 'B4', frequency: 493.88 },
  { name: 'C5', frequency: 523.25 },
]

const blacks = [
  { name: 'C#4', frequency: 277.18, after: 0 },
  { name: 'D#4', frequency: 311.13, after: 1 },
  { name: 'F#4', frequency: 369.99, after: 3 },
  { name: 'G#4', frequency: 415.3, after: 4 },
  { name: 'A#4', frequency: 466.16, after: 5 },
]

export function Piano() {
  const { play, stop } = useAudioNote()
  const [active, setActive] = useState('')

  const press = (frequency: number, name: string) => {
    play(frequency)
    setActive(name)
  }

  const release = () => {
    stop()
    setActive('')
  }

  return (
    <div>
      <div className="relative overflow-hidden rounded-sm border border-line bg-cream">
        <div className="flex h-44">
          {whites.map((note) => (
            <button
              key={note.name}
              type="button"
              onPointerDown={(event) => {
                event.preventDefault()
                press(note.frequency, note.name)
              }}
              onPointerUp={release}
              onPointerLeave={release}
              onPointerCancel={release}
              aria-label={`Play ${note.name}`}
              className={`relative flex-1 border-r border-line last:border-r-0 pb-2 pt-2 font-mono text-[10px] transition-colors ${
                active === note.name
                  ? 'bg-green/15 text-green-dark'
                  : 'bg-cream text-ink-soft hover:bg-green/5'
              }`}
            >
              <span className="mt-auto block">{note.name}</span>
            </button>
          ))}
        </div>
        {blacks.map((note) => (
          <button
            key={note.name}
            type="button"
            onPointerDown={(event) => {
              event.preventDefault()
              press(note.frequency, note.name)
            }}
            onPointerUp={release}
            onPointerLeave={release}
            onPointerCancel={release}
            aria-label={`Play ${note.name}`}
            style={{
              left: `${((note.after + 0.5) / whites.length) * 100 - 3.75}%`,
              width: '7.5%',
            }}
            className={`absolute top-0 z-10 flex h-3/5 items-end justify-center pb-1 font-mono text-[8px] text-cream transition-colors ${
              active === note.name ? 'bg-green-deep' : 'bg-ink'
            }`}
          >
            {note.name}
          </button>
        ))}
      </div>
      <p className="mt-3 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
        {active ? `Playing ${active}` : 'Hold or click a key'}
      </p>
      <p className="mt-1 font-sans text-[12px] leading-5 text-ink-soft">
        A simple browser synth. It is a sound reference, not an instrument you can depend on for performance.
      </p>
    </div>
  )
}