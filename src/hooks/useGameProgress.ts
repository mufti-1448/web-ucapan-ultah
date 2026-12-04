import { useEffect, useState } from 'react'

export type Progress = {
  letterOpened: boolean
  memoryVisited: boolean
  cakeComplete: boolean
  gameComplete: boolean
  hearts: number
}

const initialProgress: Progress = {
  letterOpened: false,
  memoryVisited: false,
  cakeComplete: false,
  gameComplete: false,
  hearts: 0,
}

export function useGameProgress() {
  const [progress, setProgress] = useState<Progress>(() => {
    try {
      const saved = localStorage.getItem('audrey-universe-progress')
      return saved ? { ...initialProgress, ...JSON.parse(saved) } : initialProgress
    } catch {
      return initialProgress
    }
  })

  useEffect(() => {
    localStorage.setItem('audrey-universe-progress', JSON.stringify(progress))
  }, [progress])

  const mark = (key: keyof Progress, value: boolean | number = true) =>
    setProgress((current) => ({ ...current, [key]: value }))

  const reset = () => setProgress(initialProgress)

  const discovered = [
    progress.letterOpened,
    progress.memoryVisited,
    progress.cakeComplete,
    progress.gameComplete,
  ].filter(Boolean).length

  const unlocked =
    progress.letterOpened &&
    progress.memoryVisited &&
    progress.cakeComplete &&
    progress.gameComplete

  const percentage = Math.round((discovered / 4) * 100)

  return { progress, mark, reset, unlocked, discovered, percentage }
}
