import type { ReactNode } from 'react'

export function CheckList({ items, className = '' }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`ottimo ottimo-check-list ${className}`.trim()}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

export interface DeliverableListProps {
  items: ReactNode[]
  columns?: 1 | 2
  tone?: 'light' | 'dark'
}

export function DeliverableList({ items, columns = 1, tone = 'light' }: DeliverableListProps) {
  const classes = [
    'ottimo',
    'ottimo-deliverable-list',
    columns === 2 ? 'ottimo-deliverable-list-two' : '',
    tone === 'dark' ? 'ottimo-deliverable-list-dark' : '',
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <ul className={classes}>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  )
}

export interface ProcessStep {
  title: ReactNode
  body: ReactNode
}

/** Numbered process steps; numbering is presentational, order is the list's. */
export function ProcessSteps({ steps }: { steps: ProcessStep[] }) {
  return (
    <ol className="ottimo ottimo-process-list">
      {steps.map((step, index) => (
        <li key={index}>
          <span className="ottimo-process-index" aria-hidden="true">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export interface FaqItem {
  question: ReactNode
  answer: ReactNode
}

/** Native details/summary FAQ: keyboard and AT behaviour for free. */
export function FaqList({ items }: { items: FaqItem[] }) {
  return (
    <div className="ottimo ottimo-faq-list">
      {items.map((item, index) => (
        <details key={index}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

export function TrustStrip({ items, label }: { items: ReactNode[]; label?: string }) {
  return (
    <section className="ottimo ottimo-trust-strip" aria-label={label}>
      {items.map((item, index) => (
        <span key={index}>{item}</span>
      ))}
    </section>
  )
}
