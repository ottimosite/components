import type { ReactNode } from 'react'
import { ButtonLink } from './ButtonLink'
import { OttimoMark } from './OttimoMark'

export interface SiteLinkItem {
  href: string
  label: string
  /** Current page; sets aria-current and the active pill. */
  active?: boolean
}

/**
 * Lets a router-owning consumer render its own link element (for
 * example react-router's NavLink) while this package owns the
 * structure, classes and accessibility attributes. Receives the item
 * plus the className to apply; default is a plain anchor.
 */
export type SiteLinkRenderer = (
  item: SiteLinkItem & { className: string; children: ReactNode },
) => ReactNode

const defaultRenderLink: SiteLinkRenderer = ({ href, active, className, children }) => (
  <a
    key={href}
    href={href}
    className={className || undefined}
    aria-current={active ? 'page' : undefined}
  >
    {children}
  </a>
)

export function SkipLink({ href = '#main', children = 'Skip to content' }: { href?: string; children?: ReactNode }) {
  return (
    <a className="ottimo ottimo-skip-link" href={href}>
      {children}
    </a>
  )
}

export interface SiteHeaderProps {
  brandName: string
  homeHref?: string
  navItems: SiteLinkItem[]
  navLabel?: string
  cta?: { href: string; label: string }
  renderBrandLink?: SiteLinkRenderer
  renderNavLink?: SiteLinkRenderer
}

export function SiteHeader({
  brandName,
  homeHref = '/',
  navItems,
  navLabel = 'Primary',
  cta,
  renderBrandLink,
  renderNavLink = defaultRenderLink,
}: SiteHeaderProps) {
  const brand = (
    <>
      <OttimoMark className="ottimo-wordmark-mark" decorative />
      <span>{brandName}</span>
    </>
  )
  return (
    <header className="ottimo ottimo-site-header">
      <div className="ottimo-site-header-inner">
        {renderBrandLink ? (
          renderBrandLink({ href: homeHref, label: brandName, className: 'ottimo-wordmark', children: brand })
        ) : (
          <a className="ottimo-wordmark" href={homeHref} aria-label={`${brandName} home`}>
            {brand}
          </a>
        )}
        <nav className="ottimo-site-nav" aria-label={navLabel}>
          {navItems.map((item) =>
            renderNavLink({
              ...item,
              className: item.active ? 'ottimo-nav-link is-active' : 'ottimo-nav-link',
              children: item.label,
            }),
          )}
        </nav>
        {cta ? (
          <ButtonLink className="ottimo-header-cta" size="sm" href={cta.href}>
            {cta.label}
          </ButtonLink>
        ) : null}
      </div>
    </header>
  )
}

export interface SiteFooterProps {
  brandName: string
  copy: ReactNode
  links: SiteLinkItem[]
  linksLabel?: string
  bottomLines?: ReactNode[]
  renderLink?: SiteLinkRenderer
}

export function SiteFooter({
  brandName,
  copy,
  links,
  linksLabel = 'Footer',
  bottomLines = [],
  renderLink = defaultRenderLink,
}: SiteFooterProps) {
  return (
    <footer className="ottimo ottimo-site-footer">
      <div className="ottimo-site-footer-inner">
        <div>
          <p className="ottimo-footer-wordmark">
            <OttimoMark className="ottimo-footer-mark" decorative />
            <span>{brandName}</span>
          </p>
          <p className="ottimo-footer-copy">{copy}</p>
        </div>
        <div className="ottimo-footer-links" aria-label={linksLabel}>
          {links.map((item) => renderLink({ ...item, className: '', children: item.label }))}
        </div>
      </div>
      {bottomLines.length > 0 ? (
        <div className="ottimo-footer-bottom">
          {bottomLines.map((line, index) => (
            <span key={index}>{line}</span>
          ))}
        </div>
      ) : null}
    </footer>
  )
}

export interface SiteFrameProps {
  header: ReactNode
  footer: ReactNode
  children: ReactNode
  /** Consumer layout class (for example a full-height flex column). */
  className?: string
  skipLinkLabel?: string
}

/** Site surface root: skip link, header, main landmark, footer. */
export function SiteFrame({ header, footer, children, className = '', skipLinkLabel }: SiteFrameProps) {
  return (
    <div className={`ottimo ottimo-site ${className}`.trim()}>
      <SkipLink>{skipLinkLabel}</SkipLink>
      {header}
      <main id="main">{children}</main>
      {footer}
    </div>
  )
}
