export interface OttimoMarkProps {
  className?: string
  /** Accessible name. Pass `decorative` instead when adjacent text names the brand. */
  label?: string
  decorative?: boolean
}

/**
 * The Ottimo mark: an aloe rosette — pointed leaves fanning from one
 * centre on a deep-green tile — drawn as inline SVG so it paints with
 * prerendered HTML, no request. (Rosette is the monochrome variant.)
 */
export function OttimoMark({ className = '', label = 'Ottimo', decorative = false }: OttimoMarkProps) {
  return (
    <svg
      className={`ottimo ${className}`.trim()}
      viewBox="0 0 48 48"
      role={decorative ? undefined : 'img'}
      aria-label={decorative ? undefined : label}
      aria-hidden={decorative || undefined}
      focusable="false"
    >
      <rect width="48" height="48" rx="13" fill="#0c2b1f" />
      <g fill="none" strokeLinecap="round">
        <path d="M24 38 C24 30 24 20 24 10" stroke="#d8f36b" strokeWidth="3.4" />
        <path d="M24 38 C19 32 15.5 25 14 16" stroke="#7fd08a" strokeWidth="3.2" />
        <path d="M24 38 C29 32 32.5 25 34 16" stroke="#7fd08a" strokeWidth="3.2" />
        <path d="M24 38 C16.5 34.5 12 29.5 10 22" stroke="#3f9e63" strokeWidth="3" />
        <path d="M24 38 C31.5 34.5 36 29.5 38 22" stroke="#3f9e63" strokeWidth="3" />
      </g>
      <circle cx="24" cy="39" r="2.6" fill="#eaf7d8" />
    </svg>
  )
}
