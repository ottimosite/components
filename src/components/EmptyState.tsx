import type { ReactNode } from 'react'

export interface EmptyStateProps {
  title: string
  body: string
  action?: ReactNode
  icon?: ReactNode
}

export function EmptyState({ title, body, action, icon = '○' }: EmptyStateProps) {
  return (
    <div className="empty">
      <div className="empty-mark" aria-hidden="true">{icon}</div>
      <h3>{title}</h3>
      <p>{body}</p>
      {action}
    </div>
  )
}