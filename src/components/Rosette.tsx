export interface RosetteProps {
  /** Rendered size in px (width and height). */
  size?: number
  className?: string
}

/**
 * The Ottimo rosette mark: aloe leaves radiating from a centre,
 * drawn in currentColor so it inherits brand colour from context.
 * Decorative by default (aria-hidden); pair it with visible text.
 */
export function Rosette({ size = 40, className = '' }: RosetteProps) {
  const petals = [0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
  const inner = [15, 75, 135, 195, 255, 315]

  return (
    <svg
      className={`ottimo ottimo-rosette-mark ${className}`.trim()}
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      {petals.map((angle) => (
        <path
          key={angle}
          d="M50 50 C43 34 43 18 50 4 C57 18 57 34 50 50 Z"
          fill="currentColor"
          opacity="0.32"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      {inner.map((angle) => (
        <path
          key={angle}
          d="M50 50 C45 40 45 28 50 18 C55 28 55 40 50 50 Z"
          fill="currentColor"
          opacity="0.75"
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="6" fill="currentColor" />
    </svg>
  )
}
