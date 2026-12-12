import type { CSSProperties, ReactNode } from 'react'

export interface ScoreProps {
  value: number
  label?: string
  children?: ReactNode
}

export function Score({ value, label, children }: ScoreProps) {
  const bounded = Math.max(0, Math.min(100, value))
  const labelText = label ? `${label}: ${bounded} out of 100` : `Score: ${bounded} out of 100`

  return (
    <div className="ottimo score" role="img" aria-label={labelText}>
      <div
        className="score-ring"
        aria-hidden="true"
        style={{ '--score': `${bounded * 3.6}deg` } as CSSProperties}
      >
        <strong>{bounded}</strong>
      </div>
      {label && <span>{label}</span>}
      {children}
    </div>
  )
}