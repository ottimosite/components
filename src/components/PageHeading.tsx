import type { ReactNode } from 'react'

export interface PageHeadingProps {
  eyebrow: ReactNode
  title: string
  description: ReactNode
  action?: ReactNode
}

export function PageHeading({ eyebrow, title, description, action }: PageHeadingProps) {
  return (
    <div className="ottimo page-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  )
}