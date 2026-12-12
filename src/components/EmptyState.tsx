import type { ReactNode } from 'react'
import { Rosette } from './Rosette'

export interface EmptyStateProps {
  title: string
  body: string
  action?: ReactNode
  icon?: ReactNode
}

export function EmptyState({ title, body, action, icon }: EmptyStateProps) {
  return (
    <div className="ottimo empty">
      <div className="empty-mark" aria-hidden="true">{icon ?? <Rosette size={38} />}</div>
      <h3>{title}</h3>
      <p>{body}</p>
      {action}
    </div>
  )
}
