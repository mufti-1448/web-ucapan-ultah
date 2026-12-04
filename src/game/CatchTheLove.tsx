import { useEffect, useRef, useState } from 'react'
import { Heart, RotateCcw, Trophy } from 'lucide-react'

type FallingItem = {
  id: number
  x: number
  y: number
  speed: number
  kind: 'heart' | 'flower'
}

type Props = {
  onComplete: (score: number) => void
  onBack: () => void
}

export function CatchTheLove({ onComplete, onBack }: Props) {
  const gameRef = useRef<HTMLDivElement>(null)
  const frameRef = useRef<number>(0)
  const keysRef = useRef({ left: false, right: false })
  const basketXRef = useRef(50)
  const itemsRef = useRef<FallingItem[]>([])
  const completedRef = useRef(false)
  const [basketX, setBasketX] = useState(50)
  const [items, setItems] = useState<FallingItem[]>([])
  const [score, setScore] = useState(0)
  const [time, setTime] = useState(30)
  const [running, setRunning] = useState(false)
  const [finished, setFinished] = useState(false)

  const start = () => {
    completedRef.current = false
    basketXRef.current = 50
    setBasketX(50)
    itemsRef.current = []
    setItems([])
    setScore(0)
    setTime(30)
    setFinished(false)
    setRunning(true)
  }

  useEffect(() => {
    const down = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') keysRef.current.left = true
      if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') keysRef.current.right = true
    }
    const up = (event: KeyboardEvent) => {
      if (event.key === 'ArrowLeft' || event.key.toLowerCase() === 'a') keysRef.current.left = false
      if (event.key === 'ArrowRight' || event.key.toLowerCase() === 'd') keysRef.current.right = false
    }
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])

  useEffect(() => {
    if (!running) return
    let last = performance.now()
    let spawn = 0
    let id = 0

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 16.67, 2)
      last = now
      if (keysRef.current.left) basketXRef.current = Math.max(7, basketXRef.current - 1.5 * dt)
      if (keysRef.current.right) basketXRef.current = Math.min(93, basketXRef.current + 1.5 * dt)
      setBasketX(basketXRef.current)

      spawn += dt
      if (spawn > 38) {
        spawn = 0
        id += 1
        itemsRef.current.push({
          id,
          x: 4 + Math.random() * 92,
          y: -8,
          speed: 0.45 + Math.random() * 0.38,
          kind: Math.random() > 0.28 ? 'heart' : 'flower',
        })
      }

      const remaining: FallingItem[] = []
      for (const item of itemsRef.current) {
        const moved = { ...item, y: item.y + item.speed * dt }
        const caught =
          moved.y > 82 &&
          moved.y < 94 &&
          Math.abs(moved.x - basketXRef.current) < 9
        if (caught) {
          if (moved.kind === 'heart') setScore((current) => current + 1)
        } else if (moved.y < 104) {
          remaining.push(moved)
        }
      }
      itemsRef.current = remaining
      setItems([...itemsRef.current])
      frameRef.current = requestAnimationFrame(loop)
    }

    frameRef.current = requestAnimationFrame(loop)
    const timer = window.setInterval(() => {
      setTime((current) => {
        if (current <= 1) {
          setRunning(false)
          setFinished(true)
          window.clearInterval(timer)
          cancelAnimationFrame(frameRef.current)
          return 0
        }
        return current - 1
      })
    }, 1000)

    return () => {
      cancelAnimationFrame(frameRef.current)
      window.clearInterval(timer)
    }
  }, [running])

  useEffect(() => {
    if (finished && !completedRef.current) {
      completedRef.current = true
      onComplete(score)
    }
  }, [finished, score, onComplete])

  const moveToPointer = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!running) return
    const rect = event.currentTarget.getBoundingClientRect()
    const x = ((event.clientX - rect.left) / rect.width) * 100
    basketXRef.current = Math.max(7, Math.min(93, x))
    setBasketX(basketXRef.current)
  }

  return (
    <div className="mini-game">
      <div className="game-status">
        <div><Heart size={17} fill="currentColor" /><strong>{score}</strong></div>
        <div className="timer-ring">{time}s</div>
        <button onClick={onBack}>Garden</button>
      </div>

      <div
        ref={gameRef}
        className="game-field"
        onPointerMove={moveToPointer}
        onPointerDown={moveToPointer}
      >
        <div className="game-skyline" />
        {items.map((item) => (
          <span
            key={item.id}
            className={`falling-item ${item.kind}`}
            style={{ left: `${item.x}%`, top: `${item.y}%` }}
          >
            {item.kind === 'heart' ? '♥' : '✿'}
          </span>
        ))}
        <div className="basket" style={{ left: `${basketX}%` }}>
          <span>♡</span>
        </div>

        {(!running && !finished) && (
          <div className="game-overlay">
            <div className="game-icon"><Heart fill="currentColor" /></div>
            <p className="eyebrow">A LITTLE CHALLENGE</p>
            <h2>Catch the Love</h2>
            <p>Move your basket and catch the hearts.</p>
            <button className="primary-button" onClick={start}>START GAME</button>
          </div>
        )}

        {finished && (
          <div className="game-overlay result">
            <Trophy className="trophy" />
            <p className="eyebrow">LITTLE HEARTS COLLECTED</p>
            <h2>{score}</h2>
            <p>You collected all these little hearts, but the biggest gift is celebrating you today. ♡</p>
            <button className="primary-button" onClick={start}><RotateCcw size={16} /> PLAY AGAIN</button>
          </div>
        )}
      </div>
      <p className="game-controls">Use ← / → or A / D · On mobile, drag across the garden</p>
    </div>
  )
}
