import { Heart, Map, RotateCcw } from 'lucide-react'
import { birthday } from '../data/birthday'

type Props = {
  hearts: number
  discovered: number
  percentage: number
  onHome: () => void
  onReset: () => void
}

export function GameHUD({ hearts, discovered, percentage, onHome, onReset }: Props) {
  return (
    <header className="game-hud">
      <button className="hud-home" onClick={onHome} aria-label="Back to garden">
        <Map size={17} />
        <span>Garden</span>
      </button>
      <div className="hud-player">
        <span className="hud-avatar">{birthday.recipientName.slice(0, 1)}</span>
        <strong>{birthday.recipientName}</strong>
      </div>
      <div className="hud-stats">
        <span><Heart size={16} fill="currentColor" /> {hearts}</span>
        <span className="memory-stat">{discovered}/4 memories</span>
        <span className="progress-ring" style={{ '--progress': `${percentage * 3.6}deg` } as React.CSSProperties}>
          {percentage}%
        </span>
      </div>
      <button className="hud-reset" onClick={onReset} aria-label="Reset progress" title="Reset progress">
        <RotateCcw size={15} />
      </button>
    </header>
  )
}
