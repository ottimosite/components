import type { ReactNode } from 'react'

export type CardTone = 'surface' | 'gel' | 'deep'

export interface CardProps {
  children: ReactNode
  /** `gel` = translucent aloe-gel tint, `deep` = forest-night panel. */
  tone?: CardTone
  className?: string
  id?: string
}

export function Card({ children, tone = 'surface', className = '', id }: CardProps) {
  const toneClass = tone === 'surface' ? '' : `card-${tone}`
  return (
    <section id={id} className={`ottimo card ${toneClass} ${className}`.trim()}>
      {children}
    </section>
  )
}
