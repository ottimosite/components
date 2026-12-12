import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it, vi } from 'vitest'
import { Checkbox } from './Checkbox'
import { RadioGroup } from './RadioGroup'
import { Select } from './Select'
import { Switch } from './Switch'
import { TextField } from './TextField'
import { Textarea } from './Textarea'

describe('form controls', () => {
  it('labels, hints and errors are associated with the field', () => {
    render(<TextField label="Work email" type="email" hint="We use this for alerts." error="Enter a valid email." />)

    const input = screen.getByLabelText('Work email')
    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(input).toHaveAccessibleDescription('We use this for alerts. Enter a valid email.')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter a valid email.')
  })

  it('supports textarea and select values', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()

    render(
      <>
        <Textarea label="Notes" defaultValue="Hello" />
        <Select label="Plan" onChange={onSelect}>
          <option value="starter">Starter</option>
          <option value="team">Team</option>
        </Select>
      </>,
    )

    expect(screen.getByLabelText('Notes')).toHaveValue('Hello')
    await user.selectOptions(screen.getByLabelText('Plan'), 'team')
    expect(onSelect).toHaveBeenCalled()
  })

  it('renders checkboxes and radios with accessible labels', () => {
    render(
      <>
        <Checkbox label="Keep me updated" description="Occasional emails." />
        <RadioGroup
          legend="Plan"
          value="starter"
          onChange={vi.fn()}
          options={[
            { value: 'starter', label: 'Starter' },
            { value: 'team', label: 'Team', description: 'For larger teams.' },
          ]}
        />
      </>,
    )

    expect(screen.getByLabelText('Keep me updated')).toBeInTheDocument()
    expect(screen.getByRole('radio', { name: /starter/i })).toBeChecked()
    expect(screen.getByRole('radio', { name: /team/i })).not.toBeChecked()
    expect(screen.getByText('For larger teams.')).toBeInTheDocument()
  })

  it('renders switches and reports changes', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()

    render(<Switch label="Email alerts" description="Send daily digests." checked={false} onChange={onChange} />)

    const switch_ = screen.getByRole('switch', { name: /email alerts/i })
    expect(switch_).not.toBeChecked()
    await user.click(switch_)
    expect(onChange).toHaveBeenCalledWith(true)
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <TextField label="Name" />
        <Select label="Region"><option>Local</option></Select>
        <Checkbox label="Remember me" />
        <RadioGroup legend="Size" value="one" onChange={vi.fn()} options={[{ value: 'one', label: 'One' }]} />
        <Switch label="Enabled" checked onChange={vi.fn()} />
      </>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})