import { useId } from 'react'
import type { ReactNode } from 'react'

export interface RadioOption {
  value: string
  label: ReactNode
  description?: string
  disabled?: boolean
}

export interface RadioGroupProps {
  legend: string
  options: RadioOption[]
  value: string
  onChange: (value: string) => void
  name?: string
  id?: string
}

export function RadioGroup({ legend, options, value, onChange, name, id }: RadioGroupProps) {
  const generatedId = useId()
  const prefix = id ?? generatedId
  const groupName = name ?? `${prefix}-group`

  return (
    <fieldset className="ottimo fieldset">
      <legend className="fieldset-legend">{legend}</legend>
      {options.map((option, index) => {
        const optionId = `${generatedId}-option-${index}`
        const descriptionId = option.description ? `${optionId}-description` : undefined

        return (
          <div className="ottimo field" key={option.value}>
            <label className="radio-row" htmlFor={optionId}>
              <input
                id={optionId}
                type="radio"
                name={groupName}
                value={option.value}
                checked={value === option.value}
                onChange={() => onChange(option.value)}
                disabled={option.disabled}
                aria-describedby={descriptionId}
              />
              <span>{option.label}</span>
            </label>
            {option.description && <span className="field-hint" id={descriptionId}>{option.description}</span>}
          </div>
        )
      })}
    </fieldset>
  )
}