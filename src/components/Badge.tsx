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
  /** `site` is the editorial treatment used on public pages. */
  appearance?: 'app' | 'site'
  /** Site appearance on a deep/dark surface. */
  onDark?: boolean
}

export function Badge({ children, tone = 'neutral', appearance = 'app', onDark = false }: BadgeProps) {
  const classes = [
    'ottimo',
    'badge',
    `badge-${tone}`,
    appearance === 'site' ? 'ottimo-badge-site' : '',
    onDark ? 'ottimo-badge-on-dark' : '',
  ]
    .filter(Boolean)
    .join(' ')
  return <span className={classes}>{children}</span>
}