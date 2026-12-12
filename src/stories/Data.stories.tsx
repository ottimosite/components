import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from '../components/Badge'
import { Card } from '../components/Card'
import { EmptyState } from '../components/EmptyState'
import { PageHeading } from '../components/PageHeading'
import { Progress } from '../components/Progress'
import { Score } from '../components/Score'

const meta = {
  title: 'Components/Data display',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Scores: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <Score value={82} label="Overall health" />
      <Progress value={64} label="Technical health" />
    </div>
  ),
}

export const Badges: Story = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
      <Badge tone="critical">Critical</Badge>
      <Badge tone="high">High</Badge>
      <Badge tone="medium">Medium</Badge>
      <Badge tone="low">Low</Badge>
      <Badge tone="open">Open</Badge>
      <Badge tone="in_progress">In progress</Badge>
      <Badge tone="resolved">Resolved</Badge>
    </div>
  ),
}

export const PageExample: Story = {
  render: () => (
    <Card>
      <PageHeading
        eyebrow="Overview"
        title="Your digital presence at a glance."
        description="See what matters most and fix the highest-impact issues."
      />
      <EmptyState title="No audits yet" body="Run an audit to get started." />
    </Card>
  ),
}