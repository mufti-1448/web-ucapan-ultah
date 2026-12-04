import { useEffect, useState } from 'react'
import { birthday } from '../data/birthday'

export function useCountdown() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const [, month, day] = birthday.birthdayDate.split('-').map(Number)
  const target = new Date(now.getFullYear(), month - 1, day)
  const endOfDay = new Date(now.getFullYear(), month - 1, day + 1)
  const nextYear = new Date(now.getFullYear() + 1, 0, 1)
  let state: 'before' | 'today' | 'after' = 'before'
  if (now >= target && now < endOfDay) state = 'today'
  if (now >= endOfDay && now < nextYear) state = 'after'

  const countdownTarget = state === 'after'
    ? new Date(now.getFullYear() + 1, month - 1, day)
    : target
  const remaining = Math.max(0, countdownTarget.getTime() - now.getTime())
  const days = Math.floor(remaining / 86400000)
  const hours = Math.floor((remaining / 3600000) % 24)
  const minutes = Math.floor((remaining / 60000) % 60)
  const seconds = Math.floor((remaining / 1000) % 60)

  return { state, days, hours, minutes, seconds }
}
