import type { Meta, StoryObj } from '@storybook/react'
import {
  Badge,
  ButtonLink,
  ButtonRow,
  Callout,
  CheckList,
  CodeBlock,
  CtaBand,
  DeliverableList,
  FaqList,
  HeroCard,
  OttimoMark,
  PageIntro,
  Panel,
  PanelMeta,
  PanelNumber,
  PriceCard,
  ProcessSteps,
  Prose,
  SectionHeading,
  SiteButton,
  SiteFooter,
  SiteFrame,
  SiteHeader,
  TrustStrip,
} from '../index'

const meta = {
  title: 'Site/Public surface',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Chrome: Story = {
  render: () => (
    <SiteFrame
      header={
        <SiteHeader
          brandName="Ottimo"
          navItems={[
            { href: '#what', label: 'What it does', active: true },
            { href: '#pricing', label: 'Pricing' },
          ]}
          cta={{ href: '#start', label: 'Start with your website' }}
        />
      }
      footer={
        <SiteFooter
          brandName="Ottimo"
          copy="Independent verification, with evidence."
          links={[
            { href: '#what', label: 'What it does' },
            { href: '#pricing', label: 'Pricing' },
          ]}
          bottomLines={['Measured, inferred, unavailable — kept distinct.']}
        />
      }
    >
      <PageIntro
        eyebrow="Performance verification"
        title="Prove the work worked."
        lede="A baseline, a prioritised fix list, and a re-audit that shows what changed."
      >
        <ButtonRow>
          <ButtonLink href="#start">Start with your website</ButtonLink>
          <ButtonLink href="#what" variant="secondary">
            See how it works
          </ButtonLink>
        </ButtonRow>
      </PageIntro>
    </SiteFrame>
  ),
}

export const PanelsAndLists: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <SectionHeading eyebrow="The problem" title="A single score hides the work." copy="Evidence first." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }}>
        <Panel accent="leaf">
          <PanelMeta>
            <PanelNumber>01</PanelNumber>
            <Badge appearance="site">Live</Badge>
          </PanelMeta>
          <h3>One number is not a report</h3>
          <p>Clients need the evidence behind the summary.</p>
        </Panel>
        <Panel tone="dark">
          <h3>On dark</h3>
          <p>Dark panel treatment.</p>
        </Panel>
        <HeroCard
          label="Audit scope"
          headStart={<Badge appearance="site">Illustrative scope</Badge>}
          headEnd="Baseline first"
          title="What gets verified"
          footStart="Five live lenses"
          footEnd="Report first"
        >
          <CheckList items={['Performance', 'Accessibility']} />
        </HeroCard>
      </div>
      <TrustStrip label="Principles" items={['Evidence-led', 'Independent']} />
      <ProcessSteps
        steps={[
          { title: 'Baseline', body: 'Measure first.' },
          { title: 'Verify', body: 'Re-audit after.' },
        ]}
      />
      <DeliverableList items={['Summary', 'Findings']} columns={2} />
      <FaqList items={[{ question: 'Why?', answer: 'Because evidence.' }]} />
      <Callout variant="planned" label="Planned — not measured yet">
        Experience is product direction.
      </Callout>
    </div>
  ),
}

export const PricingAndCta: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 24 }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 22 }}>
        <PriceCard name="Explore" tagline="Start here" price="Free" features={['One site']}>
          <ButtonLink href="#start">Start</ButtonLink>
        </PriceCard>
        <PriceCard name="Improve" tagline="Hands-on" price="$199" period=" / month" features={['Diagnosis']} featured>
          <SiteButton variant="secondary" disabled>
            Not yet available to buy
          </SiteButton>
        </PriceCard>
      </div>
      <CtaBand eyebrow="Start" title="Give your next client a baseline worth keeping.">
        <ButtonRow>
          <ButtonLink href="#start">Start with your website</ButtonLink>
          <ButtonLink href="#pricing" variant="secondary">
            See pricing
          </ButtonLink>
        </ButtonRow>
      </CtaBand>
      <Prose>
        <h2>Local setup</h2>
        <p>
          Run it with <code>npm run dev</code> on your own machine.
        </p>
        <CodeBlock>{'git clone https://github.com/ottimosite/components.git'}</CodeBlock>
      </Prose>
      <OttimoMark className="" />
    </div>
  ),
}
