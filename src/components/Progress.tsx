import type { ReactNode } from 'react'

export interface ProgressProps {
  value: number
  label?: string
  children?: ReactNode
}

export function Progress({ value, label = 'Progress', children }: ProgressProps) {
  const bounded = Math.max(0, Math.min(100, value))

  return (
    <div
      className="progress"
      role="progressbar"
      aria-label={label}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={bounded}
    >
      <span aria-hidden="true" style={{ width: `${bounded}%` }} />
      {children}
    </div>
  )
}