import type { ReactNode } from 'react'

export interface EyebrowProps {
  children: ReactNode
  /** Lime treatment for deep/dark surfaces. */
  onDark?: boolean
  className?: string
}

/** Editorial leaf-chip eyebrow label. */
export function Eyebrow({ children, onDark = false, className = '' }: EyebrowProps) {
  const classes = ['ottimo', 'ottimo-eyebrow', onDark ? 'ottimo-eyebrow-on-dark' : '', className]
    .filter(Boolean)
    .join(' ')
  return <p className={classes}>{children}</p>
}

export function Lede({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`ottimo ottimo-lede ${className}`.trim()}>{children}</p>
}

/** Small muted note under a call to action. */
export function SiteNote({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`ottimo ottimo-note ${className}`.trim()}>{children}</p>
}

/** Body-copy note (pricing/scope notes). */
export function SiteNoteCopy({
  children,
  className = '',
}: {
  children: ReactNode
  className?: string
}) {
  return <p className={`ottimo ottimo-note-copy ${className}`.trim()}>{children}</p>
}

export function UpdatedNote({ children }: { children: ReactNode }) {
  return <p className="ottimo ottimo-updated">{children}</p>
}

export function PageShell({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`ottimo ottimo-page-shell ${className}`.trim()}>{children}</div>
}

export interface PageIntroProps {
  eyebrow: ReactNode
  title: ReactNode
  lede?: ReactNode
  /** Actions (usually a ButtonRow) rendered after the lede. */
  children?: ReactNode
  className?: string
}

/** Page head: eyebrow, display h1, lede, optional actions. */
export function PageIntro({ eyebrow, title, lede, children, className = '' }: PageIntroProps) {
  return (
    <section className={`ottimo ottimo-page-intro ${className}`.trim()}>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{title}</h1>
      {lede ? <Lede>{lede}</Lede> : null}
      {children}
    </section>
  )
}

export interface SectionHeadingProps {
  eyebrow?: ReactNode
  title: ReactNode
  copy?: ReactNode
  /** `split` puts the copy beside the title block. */
  layout?: 'stack' | 'split'
  /** Dark-surface treatment (white title, lime eyebrow). */
  tone?: 'light' | 'dark'
  className?: string
  /** Extra copy paragraphs inside the heading block (stack layout). */
  children?: ReactNode
}

export function SectionHeading({
  eyebrow,
  title,
  copy,
  layout = 'stack',
  tone = 'light',
  className = '',
  children,
}: SectionHeadingProps) {
  const classes = [
    'ottimo',
    'ottimo-section-heading',
    layout === 'split' ? 'ottimo-section-heading-split' : '',
    tone === 'dark' ? 'ottimo-section-heading-dark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  const heading = (
    <>
      {eyebrow ? <Eyebrow onDark={tone === 'dark'}>{eyebrow}</Eyebrow> : null}
      <h2>{title}</h2>
      {layout === 'stack' && copy ? <p className="ottimo-section-copy">{copy}</p> : null}
      {layout === 'stack' ? children : null}
    </>
  )
  return (
    <div className={classes}>
      {layout === 'split' ? (
        <>
          <div>{heading}</div>
          {copy ? <p className="ottimo-section-copy">{copy}</p> : null}
        </>
      ) : (
        heading
      )}
    </div>
  )
}
