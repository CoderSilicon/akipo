'use client'

import { useMemo, useState } from 'react'

type Def = {
  label: string
  formula: string
  fn: (x: number, a: number) => number
  minA: number
  maxA: number
  step: number
  format: (a: number) => string
}

const defs: Def[] = [
  {
    label: 'Sine',
    formula: 'y = sin(a·x)',
    fn: (x, a) => Math.sin(a * x),
    minA: 0.5,
    maxA: 3,
    step: 0.1,
    format: (a) => a.toFixed(1),
  },
  {
    label: 'Parabola',
    formula: 'y = a·x²',
    fn: (x, a) => a * x * x,
    minA: -3,
    maxA: 3,
    step: 0.1,
    format: (a) => a.toFixed(1),
  },
  {
    label: 'Cubic',
    formula: 'y = x³ − a·x',
    fn: (x, a) => x * x * x - a * x,
    minA: 0,
    maxA: 4,
    step: 0.1,
    format: (a) => a.toFixed(1),
  },
  {
    label: 'Absolute',
    formula: 'y = a·|x|',
    fn: (x, a) => a * Math.abs(x),
    minA: 0,
    maxA: 3,
    step: 0.1,
    format: (a) => a.toFixed(1),
  },
  {
    label: 'Inverse',
    formula: 'y = a/x',
    fn: (x, a) => a / x,
    minA: 0.5,
    maxA: 2.5,
    step: 0.1,
    format: (a) => a.toFixed(1),
  },
]

const width = 420
const height = 300
const margin = { top: 14, right: 14, bottom: 28, left: 38 }
const plotWidth = width - margin.left - margin.right
const plotHeight = height - margin.top - margin.bottom

const xToPx = (x: number) => margin.left + ((x + 10) / 20) * plotWidth
const yToPx = (y: number) => margin.top + ((8 - y) / 16) * plotHeight

function pathFor(fn: (x: number, a: number) => number, a: number) {
  let d = ''
  let started = false
  for (let x = -10; x <= 10.0001; x += 0.05) {
    if (Math.abs(x) < 0.15) {
      started = false
      continue
    }
    const y = fn(x, a)
    if (!Number.isFinite(y)) {
      started = false
      continue
    }
    const px = xToPx(x)
    const py = yToPx(y)
    d += started ? ` L ${px.toFixed(2)} ${py.toFixed(2)}` : ` M ${px.toFixed(2)} ${py.toFixed(2)}`
    started = true
  }
  return d
}

export function Plot() {
  const [index, setIndex] = useState(0)
  const [a, setA] = useState(defs[0].minA + 1)
  const def = defs[index]
  const d = useMemo(() => pathFor(def.fn, a), [def, a])

  const grid: React.ReactNode[] = []
  for (let x = -10; x <= 10; x += 2) {
    grid.push(
      <line
        key={`vx-${x}`}
        x1={xToPx(x)}
        y1={margin.top}
        x2={xToPx(x)}
        y2={margin.top + plotHeight}
        stroke="#0b2b1e"
        strokeOpacity={x === 0 ? 0.5 : 0.1}
        strokeWidth={x === 0 ? 1.2 : 0.8}
      />,
    )
  }
  for (let y = -8; y <= 8; y += 2) {
    grid.push(
      <line
        key={`hy-${y}`}
        x1={margin.left}
        y1={yToPx(y)}
        x2={margin.left + plotWidth}
        y2={yToPx(y)}
        stroke="#0b2b1e"
        strokeOpacity={y === 0 ? 0.5 : 0.1}
        strokeWidth={y === 0 ? 1.2 : 0.8}
      />,
    )
  }

  const labels = [-10, -5, 0, 5, 10]
  const yLabels = [-8, -4, 0, 4, 8]

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {defs.map((item, itemIndex) => (
          <button
            key={item.label}
            type="button"
            onClick={() => {
              setIndex(itemIndex)
              setA(item.minA + 1)
            }}
            aria-pressed={itemIndex === index}
            className={`border px-2.5 py-2 font-mono text-[10px] tracking-[0.12em] uppercase transition-colors ${
              itemIndex === index
                ? 'border-green-dark bg-green-dark text-cream'
                : 'border-line bg-cream text-ink-soft hover:border-green-dark/40'
            }`}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div className="mt-3 flex items-center gap-3">
        <label className="whitespace-nowrap font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
          a = {def.format(a)}
        </label>
        <input
          type="range"
          min={def.minA}
          max={def.maxA}
          step={def.step}
          value={a}
          onChange={(event) => setA(Number(event.target.value))}
          className="h-1 flex-1 accent-[#018952]"
          aria-label={`Parameter a for ${def.formula}`}
        />
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="mt-3 h-auto w-full"
        role="img"
        aria-label={`Graph of ${def.formula} with parameter ${def.format(a)}`}
      >
        <defs>
          <clipPath id="plot-clip">
            <rect
              x={margin.left}
              y={margin.top}
              width={plotWidth}
              height={plotHeight}
            />
          </clipPath>
        </defs>
        <rect
          x={margin.left}
          y={margin.top}
          width={plotWidth}
          height={plotHeight}
          fill="#fafdf9"
        />
        {grid}
        <g clipPath="url(#plot-clip)">
          <path
            d={d}
            fill="none"
            stroke="#2694d0"
            strokeWidth={2}
            strokeLinejoin="round"
            strokeLinecap="round"
          />
        </g>
        <line
          x1={margin.left}
          y1={yToPx(0)}
          x2={margin.left + plotWidth}
          y2={yToPx(0)}
          stroke="#0b2b1e"
          strokeOpacity={0.45}
        />
        <line
          x1={xToPx(0)}
          y1={margin.top}
          x2={xToPx(0)}
          y2={margin.top + plotHeight}
          stroke="#0b2b1e"
          strokeOpacity={0.45}
        />
        {labels.map((value) => (
          <text
            key={`xl-${value}`}
            x={xToPx(value)}
            y={margin.top + plotHeight + 14}
            textAnchor="middle"
            className="fill-[#5a6b5f] font-mono text-[8px]"
          >
            {value}
          </text>
        ))}
        {yLabels.map((value) => (
          <text
            key={`yl-${value}`}
            x={margin.left - 6}
            y={yToPx(value) + 3}
            textAnchor="end"
            className="fill-[#5a6b5f] font-mono text-[8px]"
          >
            {value}
          </text>
        ))}
        <text
          x={margin.left + plotWidth - 4}
          y={margin.top + 12}
          textAnchor="end"
          className="fill-[#018952] font-mono text-[9px]"
        >
          {def.formula} · a = {def.format(a)}
        </text>
      </svg>

      <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
        The axes stay fixed; the parameter changes the curve.
      </p>
    </div>
  )
}