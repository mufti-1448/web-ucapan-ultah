import { Music, Music2, Volume2 } from 'lucide-react'

type Props = {
  enabled: boolean
  volume: number
  onToggle: () => void
  onVolume: (value: number) => void
}

export function MusicPlayer({ enabled, volume, onToggle, onVolume }: Props) {
  return (
    <div className="music-player">
      <button onClick={onToggle} aria-label={enabled ? 'Mute music' : 'Play music'}>
        {enabled ? <Music size={18} /> : <Music2 size={18} />}
      </button>
      <Volume2 size={14} />
      <input
        aria-label="Music volume"
        type="range"
        min="0"
        max="1"
        step="0.05"
        value={volume}
        onChange={(event) => onVolume(Number(event.target.value))}
      />
    </div>
  )
}
