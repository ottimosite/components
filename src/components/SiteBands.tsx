import type { ReactNode } from 'react'
import { Eyebrow, Lede, SiteNote } from './SiteHeadings'

export interface HeroCardProps {
  /** Top row, left (usually a Badge) and right meta text. */
  headStart?: ReactNode
  headEnd?: ReactNode
  title: ReactNode
  children: ReactNode
  footStart?: ReactNode
  footEnd?: ReactNode
  label?: string
}

/** Glass hero card with rosette-geometry backdrop. */
export function HeroCard({ headStart, headEnd, title, children, footStart, footEnd, label }: HeroCardProps) {
  return (
    <aside className="ottimo ottimo-hero-card" aria-label={label}>
      {headStart || headEnd ? (
        <div className="ottimo-hero-card-head">
          {headStart}
          {headEnd ? <span>{headEnd}</span> : null}
        </div>
      ) : null}
      <h2>{title}</h2>
      {children}
      {footStart || footEnd ? (
        <div className="ottimo-hero-card-foot">
          <span>{footStart}</span>
          <span>{footEnd}</span>
        </div>
      ) : null}
    </aside>
  )
}

export interface CtaBandProps {
  eyebrow: ReactNode
  title: ReactNode
  /** Actions (usually a ButtonRow); primary/secondary restyle on the band. */
  children: ReactNode
  className?: string
}

export function CtaBand({ eyebrow, title, children, className = '' }: CtaBandProps) {
  return (
    <section className={`ottimo ottimo-cta-band ${className}`.trim()}>
      <div>
        <Eyebrow onDark>{eyebrow}</Eyebrow>
        <h2>{title}</h2>
      </div>
      {children}
    </section>
  )
}

export interface CalloutProps {
  variant: 'boundary' | 'planned'
  /** Planned variant only: small caps label before the copy. */
  label?: ReactNode
  children: ReactNode
}

/**
 * Boundary note (amber rule, on dark) and planned/not-measured line
 * (dashed, on light). Copy is the consumer's; honesty wording is not
 * baked in here.
 */
export function Callout({ variant, label, children }: CalloutProps) {
  if (variant === 'planned') {
    return (
      <div className="ottimo ottimo-callout-planned">
        {label ? <span className="ottimo-callout-planned-label">{label}</span> : null}
        <p>{children}</p>
      </div>
    )
  }
  return <p className="ottimo ottimo-callout-boundary">{children}</p>
}

export interface HeroCopyProps {
  eyebrow: ReactNode
  title: ReactNode
  lede: ReactNode
  /** Actions (usually a ButtonRow). */
  children?: ReactNode
  note?: ReactNode
}

/** Hero text block: eyebrow, display h1, lede, actions, note. */
export function HeroCopy({ eyebrow, title, lede, children, note }: HeroCopyProps) {
  return (
    <div className="ottimo ottimo-hero-copy">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1>{title}</h1>
      <Lede>{lede}</Lede>
      {children}
      {note ? <SiteNote>{note}</SiteNote> : null}
    </div>
  )
}
