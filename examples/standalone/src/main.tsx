import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  Alert,
  Badge,
  Button,
  Card,
  OttimoScope,
  PageHeading,
  Progress,
  Rosette,
  Score,
  Select,
  Switch,
  Tabs,
  TextField,
} from '@ottimo/components'
import '@ottimo/components/styles'

function Example() {
  const [alerts, setAlerts] = useState(true)

  return (
    <main style={{ maxWidth: 880, margin: '0 auto', padding: 32, display: 'grid', gap: 24 }}>
      <p>
        Host page content: this paragraph uses the host app&apos;s own serif font and
        margins. Importing Ottimo must not reset it.
      </p>

      <OttimoScope>
        <div style={{ display: 'grid', gap: 24 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <Rosette size={52} />
            <strong style={{ fontSize: 28, letterSpacing: '-0.03em' }}>Ottimo</strong>
            <Badge tone="resolved">Standalone</Badge>
          </div>

          <PageHeading
            eyebrow="Ottimo Performance Verification"
            title="Beautiful out of the box, in any project."
            description="Only the package CSS and components were imported. No app globals, no resets, no setup."
            action={<Button variant="secondary" size="lg">Start with your website</Button>}
          />

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 16 }}>
            <Card tone="gel">
              <h2>Gel card</h2>
              <p>Translucent aloe-gel surfaces, leaf-shaped chips, rosette geometry.</p>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <Badge tone="critical">Critical</Badge>
                <Badge tone="medium">Medium</Badge>
                <Badge tone="low">Low</Badge>
              </div>
            </Card>
            <Card>
              <Score value={82} label="Overall health" />
              <div style={{ marginTop: 18 }}>
                <Progress value={64} label="Technical health" />
              </div>
            </Card>
          </div>

          <Card>
            <div style={{ display: 'grid', gap: 16, maxWidth: 440 }}>
              <TextField label="Work email" type="email" hint="Used for alerts and account notices." />
              <Select label="Plan" defaultValue="team">
                <option value="starter">Starter</option>
                <option value="team">Team</option>
                <option value="agency">Agency</option>
              </Select>
              <Switch label="Email alerts" description="Send daily digests." checked={alerts} onChange={setAlerts} />
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <Button>Run audit</Button>
                <Button variant="ghost">Cancel</Button>
                <Button variant="accent">Fix this first</Button>
              </div>
            </div>
          </Card>

          <Alert tone="success" title="Change verified">
            The fix is live and verified against the baseline.
          </Alert>

          <Tabs
            tabs={[
              { id: 'overview', label: 'Overview', panel: <p>Summary of the latest audit.</p> },
              { id: 'findings', label: 'Findings', panel: <p>Prioritised findings.</p> },
              { id: 'history', label: 'History', panel: <p>Previous runs.</p> },
            ]}
          />
        </div>
      </OttimoScope>

      <OttimoScope theme="deep">
        <div style={{ padding: 28, borderRadius: 24, display: 'grid', gap: 16 }}>
          <PageHeading
            eyebrow="Deep theme"
            title="Forest-night surfaces."
            description="One attribute flips the semantic tokens. Brand hues stay put."
            action={<Button variant="secondary">Start with your website</Button>}
          />
        </div>
      </OttimoScope>
    </main>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Example />
  </StrictMode>,
)
