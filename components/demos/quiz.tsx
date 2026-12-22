'use client'

import { useState } from 'react'

type Question = {
  prompt: string
  options: string[]
  answer: number
  note: string
}

export function Quiz({ questions }: { questions: Question[] }) {
  const [index, setIndex] = useState(0)
  const [selected, setSelected] = useState<number | null>(null)
  const [score, setScore] = useState(0)
  const [finished, setFinished] = useState(false)

  const question = questions[index]
  const correct = selected === question?.answer

  const answer = (choice: number) => {
    if (selected !== null) return
    setSelected(choice)
    if (choice === question.answer) setScore((value) => value + 1)
  }

  const next = () => {
    if (index < questions.length - 1) {
      setIndex((value) => value + 1)
      setSelected(null)
    } else {
      setFinished(true)
    }
  }

  const restart = () => {
    setIndex(0)
    setSelected(null)
    setScore(0)
    setFinished(false)
  }

  if (finished) {
    return (
      <div>
        <p className="font-mono text-[10px] tracking-[0.2em] text-blue uppercase">Result</p>
        <p className="mt-2 font-display text-[clamp(30px,4vw,46px)] leading-1">
          {score} / {questions.length}
        </p>
        <p className="mt-2 font-sans text-[14px] leading-6 text-ink-soft">
          {score === questions.length
            ? 'Clean sweep. The notes are there for the ones you want to keep.'
            : 'Go through the notes; the point is the reasoning, not a perfect score.'}
        </p>
        <button
          type="button"
          onClick={restart}
          className="mt-4 border border-line bg-cream px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-ink-soft uppercase hover:border-green-dark hover:text-green-dark"
        >
          Try again
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-4 font-mono text-[10px] tracking-[0.18em] text-muted uppercase">
        <span>
          {index + 1} / {questions.length}
        </span>
        <span>{score} correct</span>
      </div>
      <p className="mt-3 font-sans text-[15px] leading-6 text-ink">{question?.prompt}</p>
      <div className="mt-3 space-y-2">
        {question?.options.map((option, optionIndex) => {
          const state =
            selected === null
              ? ''
              : optionIndex === question.answer
                ? 'border-green-dark bg-green/10 text-green-dark'
                : optionIndex === selected
                  ? 'border-red-700 bg-red-50 text-red-900'
                  : 'border-line bg-cream text-ink-soft'
          return (
            <button
              key={option}
              type="button"
              onClick={() => answer(optionIndex)}
              disabled={selected !== null}
              className={`w-full border px-3 py-2 text-left font-sans text-[13px] transition-colors disabled:cursor-default ${state}`}
            >
              {option}
            </button>
          )
        })}
      </div>
      {selected !== null && (
        <div className="mt-3">
          <p className="font-sans text-[13px] leading-6 text-ink-soft">{question?.note}</p>
          <button
            type="button"
            onClick={next}
            className="mt-3 border border-green-dark bg-green-dark px-3 py-2 font-mono text-[10px] tracking-[0.16em] text-cream uppercase hover:bg-green-deep"
          >
            {index === questions.length - 1 ? 'See result' : 'Next'}
          </button>
        </div>
      )}
    </div>
  )
}