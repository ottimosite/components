import type { ReactNode } from 'react'

export type BadgeTone =
  | 'neutral'
  | 'critical'
  | 'high'
  | 'medium'
  | 'low'
  | 'open'
  | 'in_progress'
  | 'resolved'

export interface BadgeProps {
  children: ReactNode
  tone?: BadgeTone | (string & {})
}

export function Badge({ children, tone = 'neutral' }: BadgeProps) {
  return <span className={`ottimo badge badge-${tone}`}>{children}</span>
}