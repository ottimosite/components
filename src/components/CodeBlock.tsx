import type { ReactNode } from 'react'

export function CodeBlock({ children }: { children: string }) {
  return (
    <pre className="ottimo ottimo-code-block">
      <code>{children}</code>
    </pre>
  )
}

/** Long-form editorial prose (headings, lists, inline code). */
export function Prose({
  children,
  variant = 'article',
  className = '',
}: {
  children: ReactNode
  /** `compact` is the legal/terms treatment: tighter paragraphs, styled links. */
  variant?: 'article' | 'compact'
  className?: string
}) {
  const classes = ['ottimo', 'ottimo-prose', variant === 'compact' ? 'ottimo-prose-compact' : '', className]
    .filter(Boolean)
    .join(' ')
  return <div className={classes}>{children}</div>
}
