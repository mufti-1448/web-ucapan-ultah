import { useCountdown } from '../hooks/useCountdown'
import { birthday } from '../data/birthday'

export function Countdown() {
  const countdown = useCountdown()

  if (countdown.state === 'today') {
    return <div className="countdown today"><strong>Hari ini harimu, {birthday.recipientName} ♡</strong></div>
  }
  if (countdown.state === 'after') {
    return <div className="countdown today"><strong>Still your birthday season ♡</strong></div>
  }

  return (
    <div className="countdown" aria-label={`Countdown to ${birthday.recipientName}'s birthday`}>
      {[
        ['DAYS', countdown.days],
        ['HRS', countdown.hours],
        ['MIN', countdown.minutes],
        ['SEC', countdown.seconds],
      ].map(([label, value]) => (
        <div key={String(label)}>
          <strong>{String(value).padStart(2, '0')}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  )
}
