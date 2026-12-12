import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'

export type SiteButtonVariant = 'primary' | 'secondary'
export type SiteButtonSize = 'sm' | 'md'

interface SiteButtonStyleProps {
  variant?: SiteButtonVariant
  size?: SiteButtonSize
  /** Secondary treatment for deep/dark surfaces. */
  onDark?: boolean
}

/**
 * Exact site-button classes, for router link elements owned by the
 * consumer (for example react-router's Link) that must look identical
 * to ButtonLink without this package depending on a router.
 */
export function siteButtonClassName(
  props: SiteButtonStyleProps = {},
  className = '',
) {
  return siteButtonClasses(props, className)
}

function siteButtonClasses(
  { variant = 'primary', size = 'md', onDark = false }: SiteButtonStyleProps,
  className = '',
) {
  return [
    'ottimo',
    'ottimo-site-btn',
    `ottimo-site-btn-${variant}`,
    size === 'sm' ? 'ottimo-site-btn-small' : '',
    onDark ? 'ottimo-site-btn-on-dark' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')
}

export interface ButtonLinkProps
  extends AnchorHTMLAttributes<HTMLAnchorElement>,
    SiteButtonStyleProps {
  children: ReactNode
}

/**
 * Editorial-size call-to-action link for site surfaces. The in-app
 * `Button` is the denser treatment; this is its anchor counterpart at
 * site scale. Router links can reuse the classes via `SiteButton`
 * styling props or render this with a plain href.
 */
export function ButtonLink({
  children,
  className = '',
  variant,
  size,
  onDark,
  ...props
}: ButtonLinkProps) {
  return (
    <a className={siteButtonClasses({ variant, size, onDark }, className)} {...props}>
      {children}
    </a>
  )
}

export interface SiteButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>,
    SiteButtonStyleProps {
  children: ReactNode
}

/** Site-scale button (form submits, disabled plan actions). */
export function SiteButton({
  children,
  className = '',
  variant,
  size,
  onDark,
  type = 'button',
  ...props
}: SiteButtonProps) {
  return (
    <button
      type={type}
      className={siteButtonClasses({ variant, size, onDark }, className)}
      {...props}
    >
      {children}
    </button>
  )
}

export function ButtonRow({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <div className={`ottimo ottimo-button-row ${className}`.trim()}>{children}</div>
}
