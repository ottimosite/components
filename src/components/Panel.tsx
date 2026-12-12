import type { ReactNode } from 'react'

export type PanelTone = 'light' | 'dark'
export type PanelAccent = 'leaf' | 'lime' | 'amber' | 'green' | 'blossom'

export interface PanelProps {
  children: ReactNode
  tone?: PanelTone
  /** Coloured top border (lens/feature panels). */
  accent?: PanelAccent
  as?: 'article' | 'div' | 'section' | 'aside'
  className?: string
  role?: string
  'aria-label'?: string
}

/** Editorial panel: soft surface, display h3, hover lift. */
export function Panel({
  children,
  tone = 'light',
  accent,
  as: Tag = 'article',
  className = '',
  ...props
}: PanelProps) {
  const classes = [
    'ottimo',
    'ottimo-panel',
    tone === 'dark' ? 'ottimo-panel-dark' : '',
    accent ? `ottimo-panel-accent-${accent}` : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <Tag className={classes} {...props}>
      {children}
    </Tag>
  )
}

export function PanelNumber({ children }: { children: ReactNode }) {
  return <span className="ottimo ottimo-panel-number">{children}</span>
}

/** Row above a panel title: number/badge on the left, badge right. */
export function PanelMeta({ children }: { children: ReactNode }) {
  return <div className="ottimo ottimo-panel-meta">{children}</div>
}

/** Wrapping badge row at the top of an action panel. */
export function ActionHead({ children }: { children: ReactNode }) {
  return <div className="ottimo ottimo-action-head">{children}</div>
}

export interface MetaListItem {
  term: ReactNode
  description: ReactNode
}

export function MetaList({ items }: { items: MetaListItem[] }) {
  return (
    <dl className="ottimo ottimo-meta-list">
      {items.map((item, index) => (
        <div key={index}>
          <dt>{item.term}</dt>
          <dd>{item.description}</dd>
        </div>
      ))}
    </dl>
  )
}

/** Labelled block inside a dark panel (steps, verification). */
export function PanelSection({ label, children }: { label: ReactNode; children: ReactNode }) {
  return (
    <div className="ottimo ottimo-panel-section">
      <span className="ottimo-panel-section-label">{label}</span>
      {children}
    </div>
  )
}
