'use client'

import { useState } from 'react'

const words = [
  'Calm',
  'Restless',
  'Grateful',
  'Overwhelmed',
  'Curious',
  'Tired',
  'Hopeful',
  'Wistful',
  'Steady',
]

const notes: Record<string, string> = {
  Calm: 'A steady point. Notice what is already stable before you try to change it.',
  Restless: 'Movement without a target. Ask what the restlessness is trying to get toward.',
  Grateful: 'Attention to what is present. Try naming one thing that is already working.',
  Overwhelmed: 'Too many open loops. Separate the next small action from the whole pile.',
  Curious: 'Interest as a door. Follow one question further than you normally would.',
  Tired: 'Fatigue is information. Rest is not a reward for finishing everything.',
  Hopeful: 'A direction without a guarantee. Keep the direction and lower the certainty.',
  Wistful: 'A memory with a present edge. What does it want you to notice now?',
  Steady: 'A reliable rhythm. Use it as a base for the next small step.',
}

export function MoodMap() {
  const [choice, setChoice] = useState<string | null>(null)

  return (
    <div>
      <div className="grid grid-cols-3 gap-2">
        {words.map((word) => {
          const active = choice === word
          return (
            <button
              key={word}
              type="button"
              aria-pressed={active}
              onClick={() => setChoice(word)}
              className={`border px-2 py-3 font-sans text-[13px] transition-colors ${
                active
                  ? 'border-green-dark bg-green-dark text-cream'
                  : 'border-line bg-cream text-ink-soft hover:border-green-dark/40 hover:text-green-dark'
              }`}
            >
              {word}
            </button>
          )
        })}
      </div>
      <p className="mt-4 min-h-[4.5rem] border-t border-line pt-3 font-sans text-[14px] leading-6 text-ink-soft">
        {choice ? notes[choice] : 'Pick a word. The answer is a prompt, not a verdict.'}
      </p>
    </div>
  )
}