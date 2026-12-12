import { useId } from 'react'

export interface SwitchProps {
  label: string
  description?: string
  checked: boolean
  onChange: (checked: boolean) => void
  id?: string
  disabled?: boolean
}

export function Switch({ label, description, checked, onChange, id, disabled }: SwitchProps) {
  const generatedId = useId()
  const inputId = id ?? `${generatedId}-switch`
  const descriptionId = description ? `${generatedId}-description` : undefined

  return (
    <div className="ottimo field">
      <label className="switch" htmlFor={inputId}>
        <input
          id={inputId}
          type="checkbox"
          role="switch"
          aria-checked={checked}
          aria-describedby={descriptionId}
          checked={checked}
          disabled={disabled}
          onChange={(event) => onChange(event.target.checked)}
        />
        <span className="switch-track" aria-hidden="true" />
        <span>{label}</span>
      </label>
      {description && <span className="field-hint" id={descriptionId}>{description}</span>}
    </div>
  )
}