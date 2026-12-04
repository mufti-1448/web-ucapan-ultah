import { useEffect, useState } from 'react'
import { birthday } from '../data/birthday'

export function useCountdown() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(timer)
  }, [])

  const target = new Date(`${birthday.birthdayDate}T00:00:00`)
  const endOfDay = new Date(`${birthday.birthdayDate}T23:59:59`)
  let state: 'before' | 'today' | 'after' = 'before'
  if (now >= target && now <= endOfDay) state = 'today'
  if (now > endOfDay) state = 'after'

  const remaining = Math.max(0, target.getTime() - now.getTime())
  const days = Math.floor(remaining / 86400000)
  const hours = Math.floor((remaining / 3600000) % 24)
  const minutes = Math.floor((remaining / 60000) % 60)
  const seconds = Math.floor((remaining / 1000) % 60)

  return { state, days, hours, minutes, seconds }
}
