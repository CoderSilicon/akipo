'use client'

import { useEffect, useRef, useState } from 'react'

type Item = {
  x: number
  y: number
  vy: number
  r: number
  green: boolean
}

type Status = 'ready' | 'playing' | 'over'

export function Game() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const frameRef = useRef<number>(0)
  const lastTimeRef = useRef(0)
  const spawnRef = useRef(0)
  const itemsRef = useRef<Item[]>([])
  const playerRef = useRef({ x: 180, y: 400, r: 16 })
  const pointerRef = useRef(180)
  const scoreRef = useRef(0)
  const livesRef = useRef(3)
  const [score, setScore] = useState(0)
  const [lives, setLives] = useState(3)
  const [status, setStatus] = useState<Status>('ready')

  useEffect(() => {
    if (status !== 'playing') return
    const canvas = canvasRef.current
    if (!canvas) return
    const context = canvas.getContext('2d')
    if (!context) return

    const width = canvas.width
    const height = canvas.height

    const loop = (now: number) => {
      const delta = Math.min((now - lastTimeRef.current) / 1000, 0.05)
      lastTimeRef.current = now
      const player = playerRef.current

      player.x += (pointerRef.current - player.x) * Math.min(1, delta * 12)
      player.y = height - 42

      spawnRef.current += delta
      const interval = Math.max(0.32, 0.85 - Math.min(scoreRef.current, 25) * 0.012)
      if (spawnRef.current >= interval) {
        spawnRef.current = 0
        const green = Math.random() < 0.62
        itemsRef.current.push({
          x: 20 + Math.random() * (width - 40),
          y: -20,
          vy: 70 + Math.random() * 50 + Math.min(scoreRef.current, 25) * 4,
          r: green ? 12 : 16,
          green,
        })
      }

      for (let index = itemsRef.current.length - 1; index >= 0; index -= 1) {
        const item = itemsRef.current[index]
        item.y += item.vy * delta
        const hit =
          Math.abs(item.x - player.x) < player.r + item.r - 4 &&
          item.y + item.r > player.y - player.r &&
          item.y - item.r < player.y + player.r

        if (hit) {
          if (item.green) {
            scoreRef.current += 1
            setScore(scoreRef.current)
          } else {
            livesRef.current -= 1
            setLives(livesRef.current)
          }
          itemsRef.current.splice(index, 1)
          if (livesRef.current <= 0) {
            setStatus('over')
            return
          }
          continue
        }

        if (item.y - item.r > height) itemsRef.current.splice(index, 1)
      }

      context.clearRect(0, 0, width, height)
      context.fillStyle = '#fafdf9'
      context.fillRect(0, 0, width, height)

      itemsRef.current.forEach((item) => {
        context.beginPath()
        context.arc(item.x, item.y, item.r, 0, Math.PI * 2)
        context.fillStyle = item.green ? '#019659' : '#c24b3a'
        context.fill()
      })

      context.beginPath()
      context.arc(player.x, player.y, player.r, 0, Math.PI * 2)
      context.fillStyle = '#0b2b1e'
      context.fill()

      frameRef.current = requestAnimationFrame(loop)
    }

    lastTimeRef.current = performance.now()
    frameRef.current = requestAnimationFrame(loop)

    return () => cancelAnimationFrame(frameRef.current)
  }, [status])

  useEffect(() => {
    if (status !== 'playing') return
    const move = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft') {
        pointerRef.current = Math.max(20, pointerRef.current - 40)
        event.preventDefault()
      }
      if (event.key === 'ArrowRight') {
        pointerRef.current = Math.min(340, pointerRef.current + 40)
        event.preventDefault()
      }
    }
    window.addEventListener('keydown', move)
    return () => window.removeEventListener('keydown', move)
  }, [status])

  const start = () => {
    scoreRef.current = 0
    livesRef.current = 3
    itemsRef.current = []
    spawnRef.current = 0
    playerRef.current = { x: 180, y: 400, r: 16 }
    pointerRef.current = 180
    setScore(0)
    setLives(3)
    setStatus('playing')
  }

  const movePointer = (event: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current
    if (!canvas) return
    const rect = canvas.getBoundingClientRect()
    pointerRef.current = ((event.clientX - rect.left) / rect.width) * canvas.width
  }

  return (
    <div>
      <div className="flex items-center justify-between gap-3 font-mono text-[10px] tracking-[0.16em] text-muted uppercase">
        <span>Score {score}</span>
        <span>Lives {lives}</span>
      </div>
      <div className="relative mt-2 overflow-hidden border border-line bg-cream">
        <canvas
          ref={canvasRef}
          width={360}
          height={440}
          onPointerMove={movePointer}
          className="h-auto w-full touch-none"
          aria-label="Catch the green shapes and avoid the red ones"
        />
        {status !== 'playing' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-cream/95 p-6 text-center">
            <p className="font-display text-[26px] leading-tight text-ink">
              {status === 'ready' ? 'Catch the green.' : 'Run out of lives.'}
            </p>
            <p className="font-sans text-[13px] leading-5 text-ink-soft">
              {status === 'ready'
                ? 'Move with the pointer or arrow keys. Green shapes score; red ones cost a life.'
                : `You caught ${score} shapes.`}
            </p>
            <button
              type="button"
              onClick={start}
              className="border border-green-dark bg-green-dark px-4 py-2 font-mono text-[10px] tracking-[0.16em] text-cream uppercase hover:bg-green-deep"
            >
              {status === 'ready' ? 'Start' : 'Play again'}
            </button>
          </div>
        )}
      </div>
      <p className="mt-2 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
        A tiny game, not a product.
      </p>
    </div>
  )
}