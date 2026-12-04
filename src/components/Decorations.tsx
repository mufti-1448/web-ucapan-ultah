import { useMemo } from 'react'

export function Petals() {
  const petals = useMemo(() => Array.from({ length: 18 }, (_, i) => i), [])
  return (
    <div className="petals" aria-hidden="true">
      {petals.map((petal) => (
        <i
          key={petal}
          style={{
            '--i': petal,
            left: `${(petal * 37) % 100}%`,
            animationDelay: `${(petal % 7) * -1.4}s`,
            animationDuration: `${9 + (petal % 5)}s`,
          } as React.CSSProperties}
        />
      ))}
    </div>
  )
}

export function Fireflies() {
  const lights = useMemo(() => Array.from({ length: 16 }, (_, i) => i), [])
  return (
    <div className="fireflies" aria-hidden="true">
      {lights.map((light) => (
        <i
          key={light}
          style={{
            left: `${8 + ((light * 29) % 84)}%`,
            top: `${12 + ((light * 43) % 76)}%`,
            animationDelay: `${(light % 8) * -0.7}s`,
          }}
        />
      ))}
    </div>
  )
}

export function FloatingHearts({ count = 12 }: { count?: number }) {
  return (
    <div className="floating-hearts" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <i key={i} style={{ '--i': i } as React.CSSProperties}>♡</i>
      ))}
    </div>
  )
}
