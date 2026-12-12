import type { ReactNode } from 'react'
import { CheckList } from './SiteLists'
import { Eyebrow } from './SiteHeadings'

export interface PriceCardProps {
  name: ReactNode
  tagline: ReactNode
  /** Formatted price, e.g. "Free" or "$199". Data stays with the consumer. */
  price: ReactNode
  period?: ReactNode
  features: ReactNode[]
  featured?: boolean
  /** Call to action (ButtonLink / SiteButton), stretched full width. */
  children: ReactNode
}

export function PriceCard({ name, tagline, price, period, features, featured = false, children }: PriceCardProps) {
  const classes = [
    'ottimo',
    'ottimo-panel',
    'ottimo-price-card',
    featured ? 'ottimo-price-card-featured' : '',
  ]
    .filter(Boolean)
    .join(' ')
  return (
    <article className={classes}>
      <div className="ottimo-price-head">
        <Eyebrow>{name}</Eyebrow>
        <h2>{name}</h2>
        <p className="ottimo-price-tagline">{tagline}</p>
      </div>
      <p className="ottimo-price">
        {price}
        {period ? <span className="ottimo-price-period">{period}</span> : null}
      </p>
      <CheckList items={features} />
      {children}
    </article>
  )
}
