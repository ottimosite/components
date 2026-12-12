import type { Meta, StoryObj } from '@storybook/react'
import { Badge } from '../components/Badge'
import { Button } from '../components/Button'
import { Card } from '../components/Card'
import { OttimoScope } from '../components/OttimoScope'
import { PageHeading } from '../components/PageHeading'
import { Rosette } from '../components/Rosette'
import { Score } from '../components/Score'

const meta = {
  title: 'Foundations/Aloe theme',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

const palette: Array<[string, string]> = [
  ['deep', '#07231a'],
  ['forest', '#0e3b2a'],
  ['green-dark', '#1c5c40'],
  ['green', '#4f9d63'],
  ['leaf', '#7fbf6a'],
  ['lime', '#d7f36b'],
  ['gel-solid', '#bfe3c0'],
  ['mint', '#e3f2dc'],
  ['cream', '#f6f8ec'],
  ['coral', '#e8502f'],
  ['blossom', '#ff7a59'],
  ['amber', '#f2b33d'],
]

export const Palette: Story = {
  render: () => (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(140px, 1fr))', gap: 12 }}>
      {palette.map(([name, hex]) => (
        <div key={name} style={{ border: '1px solid var(--ottimo-line)', borderRadius: 14, overflow: 'hidden' }}>
          <div style={{ height: 64, background: `var(--ottimo-${name})` }} />
          <div style={{ padding: '8px 12px', fontSize: 13 }}>
            <strong>--ottimo-{name}</strong>
            <br />
            <span className="muted">{hex}</span>
          </div>
        </div>
      ))}
    </div>
  ),
}

export const RosetteMark: Story = {
  render: () => (
    <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
      <Rosette size={96} />
      <Rosette size={56} />
      <span style={{ color: 'var(--ottimo-coral)' }}>
        <Rosette size={40} />
      </span>
      <div className="ottimo-rosette" style={{ width: 120, height: 120 }} aria-hidden="true" />
    </div>
  ),
}

export const StandaloneCluster: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 20, maxWidth: 760 }}>
      <PageHeading
        eyebrow="Ottimo Performance Verification"
        title="Beautiful out of the box, anywhere."
        description="Tokens, scoped CSS and the aloe theme travel with the package. No app globals required."
        action={<Button variant="secondary">Start with your website</Button>}
      />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
        <Card tone="gel">
          <h2>Gel card</h2>
          <p>Translucent leaf-gel surfaces for tinted bands.</p>
          <Badge tone="resolved">Verified</Badge>
        </Card>
        <Card>
          <Score value={82} label="Overall health" />
        </Card>
      </div>
    </div>
  ),
}

export const DeepTheme: Story = {
  render: () => (
    <OttimoScope theme="deep">
      <div style={{ padding: 28, borderRadius: 24, display: 'grid', gap: 18 }}>
        <PageHeading
          eyebrow="Deep theme"
          title="Forest-night surfaces."
          description="Semantic tokens flip; brand hues stay put."
          action={<Button variant="secondary">Start with your website</Button>}
        />
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Badge tone="critical">Critical</Badge>
          <Badge tone="medium">Medium</Badge>
          <Badge tone="low">Low</Badge>
          <Button variant="ghost" size="sm">Ghost</Button>
          <Button variant="accent" size="sm">Accent</Button>
        </div>
      </div>
    </OttimoScope>
  ),
}
