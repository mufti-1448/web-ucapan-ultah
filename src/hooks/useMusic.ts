import { useEffect, useRef, useState } from 'react'
import { Howl } from 'howler'
import { birthday } from '../data/birthday'

export function useMusic() {
  const howlRef = useRef<Howl | null>(null)
  const [enabled, setEnabled] = useState(false)
  const [volume, setVolume] = useState(0.35)

  useEffect(() => {
    const howl = new Howl({
      src: [birthday.musicAssetPath],
      loop: true,
      volume: 0.35,
      preload: false,
    })
    howlRef.current = howl
    return () => {
      howl.unload()
    }
  }, [])

  useEffect(() => {
    howlRef.current?.volume(volume)
  }, [volume])

  const start = () => {
    const howl = howlRef.current
    if (!howl) return
    howl.load()
    howl.play()
    setEnabled(true)
  }

  const toggle = () => {
    const howl = howlRef.current
    if (!howl) return
    if (enabled) {
      howl.pause()
      setEnabled(false)
    } else {
      if (!howl.state()) howl.load()
      howl.play()
      setEnabled(true)
    }
  }

  return { enabled, toggle, start, volume, setVolume }
}
