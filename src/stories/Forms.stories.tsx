import type { Meta, StoryObj } from '@storybook/react'
import { Checkbox } from '../components/Checkbox'
import { RadioGroup } from '../components/RadioGroup'
import { Select } from '../components/Select'
import { Switch } from '../components/Switch'
import { TextField } from '../components/TextField'
import { Textarea } from '../components/Textarea'

const meta = {
  title: 'Components/Form controls',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const TextFields: Story = {
  render: () => (
    <form style={{ display: 'grid', gap: 16, maxWidth: 420 }}>
      <TextField label="Work email" type="email" defaultValue="founder@ottimo.example" hint="Used for alerts and account notices." />
      <TextField label="Workspace name" error="Workspace name is required." />
      <Textarea label="Notes" defaultValue="What should the next audit focus on?" hint="Optional." />
      <Select label="Plan" defaultValue="team">
        <option value="starter">Starter</option>
        <option value="team">Team</option>
        <option value="agency">Agency</option>
      </Select>
    </form>
  ),
}

export const Choices: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 20, maxWidth: 420 }}>
      <Checkbox label="Keep me updated" description="Occasional product emails." />
      <RadioGroup
        legend="Plan"
        value="team"
        onChange={() => {}}
        options={[
          { value: 'starter', label: 'Starter' },
          { value: 'team', label: 'Team', description: 'For larger teams.' },
          { value: 'agency', label: 'Agency', disabled: true },
        ]}
      />
      <Switch label="Email alerts" description="Send daily digests." checked onChange={() => {}} />
    </div>
  ),
}