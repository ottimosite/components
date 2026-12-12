import { useId } from 'react'
import type { InputHTMLAttributes, ReactNode } from 'react'

export interface CheckboxProps extends InputHTMLAttributes<HTMLInputElement> {
  label: ReactNode
  description?: string
}

export function Checkbox({ label, description, id, className = '', ...props }: CheckboxProps) {
  const generatedId = useId()
  const inputId = id ?? `${generatedId}-checkbox`
  const descriptionId = description ? `${generatedId}-description` : undefined
  const describedBy = descriptionId

  return (
    <div className="ottimo field">
      <label className="check-row" htmlFor={inputId}>
        <input
          id={inputId}
          type="checkbox"
          className={className}
          aria-describedby={describedBy}
          {...props}
        />
        <span>{label}</span>
      </label>
      {description && <span className="field-hint" id={descriptionId}>{description}</span>}
    </div>
  )
}