'use client'

import { useEffect, useRef, useState } from 'react'

const colors = [
  { name: 'Ink', value: '#0b2b1e' },
  { name: 'Blue', value: '#2694d0' },
  { name: 'Green', value: '#018952' },
  { name: 'Lime', value: '#9edbab' },
]

const sizes = [
  { name: 'Fine', value: 2 },
  { name: 'Medium', value: 6 },
  { name: 'Bold', value: 14 },
]

export function Draw() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawingRef = useRef(false)
  const lastRef = useRef<{ x: number; y: number } | null>(null)
  const [color, setColor] = useState(colors[0].value)
  const [size, setSize] = useState(sizes[1].value)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    context.fillStyle = '#fafdf9'
    context.fillRect(0, 0, canvas.width, canvas.height)
  }, [])

  const point = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return { x: 0, y: 0 }
    const rect = canvas.getBoundingClientRect()
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    }
  }

  const drawSegment = (from: { x: number; y: number }, to: { x: number; y: number }) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return
    context.strokeStyle = color
    context.lineWidth = size
    context.lineCap = 'round'
    context.lineJoin = 'round'
    context.beginPath()
    context.moveTo(from.x, from.y)
    context.lineTo(to.x, to.y)
    context.stroke()
  }

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2">
        <div className="flex gap-1">
          {colors.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setColor(item.value)}
              aria-label={`Brush ${item.name}`}
              aria-pressed={color === item.value}
              className={`h-7 w-7 border ${
                color === item.value ? 'border-green-dark' : 'border-line'
              }`}
              style={{ backgroundColor: item.value }}
            />
          ))}
        </div>
        <div className="flex gap-1">
          {sizes.map((item) => (
            <button
              key={item.name}
              type="button"
              onClick={() => setSize(item.value)}
              aria-label={`Brush ${item.name}`}
              aria-pressed={size === item.value}
              className={`border px-2 py-1 font-mono text-[9px] tracking-[0.12em] uppercase ${
                size === item.value
                  ? 'border-green-dark bg-green-dark text-cream'
                  : 'border-line bg-cream text-ink-soft'
              }`}
            >
              {item.name}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => {
            const canvas = canvasRef.current
            if (!canvas) return
            const context = canvas.getContext('2d')
            if (!context) return
            context.fillStyle = '#fafdf9'
            context.fillRect(0, 0, canvas.width, canvas.height)
            lastRef.current = null
            drawingRef.current = false
          }}
          className="border border-line bg-cream px-3 py-1 font-mono text-[9px] tracking-[0.12em] text-ink-soft uppercase hover:border-green-dark hover:text-green-dark"
        >
          Clear
        </button>
      </div>

      <canvas
        ref={canvasRef}
        width={720}
        height={420}
        onPointerDown={(event) => {
          const canvas = canvasRef.current
          if (!canvas) return
          event.preventDefault()
          const context = canvas.getContext('2d')
          if (!context) return
          drawingRef.current = true
          const position = point(event)
          lastRef.current = position
          context.strokeStyle = color
          context.lineWidth = size
          context.lineCap = 'round'
          context.beginPath()
          context.arc(position.x, position.y, size / 2, 0, Math.PI * 2)
          context.fillStyle = color
          context.fill()
        }}
        onPointerMove={(event) => {
          if (!drawingRef.current) return
          const position = point(event)
          if (lastRef.current) drawSegment(lastRef.current, position)
          lastRef.current = position
        }}
        onPointerUp={() => {
          drawingRef.current = false
          lastRef.current = null
        }}
        onPointerLeave={() => {
          drawingRef.current = false
          lastRef.current = null
        }}
        className="mt-3 h-auto w-full touch-none cursor-crosshair border border-line bg-[#fafdf9]"
      />
      <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
        Draw on the canvas. The page is yours to clear.
      </p>
    </div>
  )
}