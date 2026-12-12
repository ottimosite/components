import type { ReactNode } from 'react'

export type OttimoTheme = 'light' | 'deep'

export interface OttimoScopeProps {
  children: ReactNode
  /** `deep` flips semantic tokens to the forest-night theme. */
  theme?: OttimoTheme
  className?: string
}

/**
 * Establishes Ottimo typography, colour and (optionally) the deep
 * theme for a subtree, without touching the host page. Recommended
 * around any cluster of Ottimo components in a foreign project;
 * individual components also style themselves without it.
 */
export function OttimoScope({ children, theme = 'light', className = '' }: OttimoScopeProps) {
  return (
    <div
      className={`ottimo ottimo-scope ${className}`.trim()}
      data-ottimo-theme={theme === 'deep' ? 'deep' : undefined}
    >
      {children}
    </div>
  )
}
