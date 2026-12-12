import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import {
  Badge,
  ButtonLink,
  Callout,
  CheckList,
  CodeBlock,
  CtaBand,
  FaqList,
  OttimoMark,
  PageIntro,
  Panel,
  PriceCard,
  ProcessSteps,
  SectionHeading,
  SiteButton,
  SiteFooter,
  SiteFrame,
  SiteHeader,
} from '../index'

describe('site UI layer', () => {
  it('renders header nav with aria-current and a CTA link', () => {
    render(
      <SiteHeader
        brandName="Example"
        navItems={[
          { href: '/what', label: 'What', active: true },
          { href: '/pricing', label: 'Pricing' },
        ]}
        cta={{ href: 'https://example.com/start', label: 'Start' }}
      />,
    )
    expect(screen.getByRole('link', { name: 'Example home' })).toHaveAttribute('href', '/')
    expect(screen.getByRole('link', { name: 'What' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Pricing' })).not.toHaveAttribute('aria-current')
    expect(screen.getByRole('link', { name: 'Start' })).toHaveClass('ottimo-site-btn-primary')
  })

  it('lets a router consumer render its own nav links', () => {
    render(
      <SiteHeader
        brandName="Example"
        navItems={[{ href: '/what', label: 'What' }]}
        renderNavLink={({ href, className, children }) => (
          <a key={href} href={href} className={className} data-router="yes">
            {children}
          </a>
        )}
      />,
    )
    expect(screen.getByRole('link', { name: 'What' })).toHaveAttribute('data-router', 'yes')
  })

  it('renders frame landmarks and skip link', () => {
    render(
      <SiteFrame
        header={<SiteHeader brandName="Example" navItems={[]} />}
        footer={
          <SiteFooter
            brandName="Example"
            copy="Copy"
            links={[{ href: '/terms', label: 'Terms' }]}
            bottomLines={['One']}
          />
        }
      >
        <PageIntro eyebrow="Eyebrow" title="Title" lede="Lede" />
      </SiteFrame>,
    )
    expect(screen.getByRole('link', { name: 'Skip to content' })).toHaveAttribute('href', '#main')
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'Title' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Terms' })).toBeInTheDocument()
  })

  it('renders panels, lists, faq, callouts and price cards from props only', () => {
    render(
      <>
        <SectionHeading eyebrow="E" title="Heading" copy="Copy" layout="split" tone="dark" />
        <Panel accent="leaf">
          <h3>Panel</h3>
          <p>Body</p>
        </Panel>
        <CheckList items={['One', 'Two']} />
        <ProcessSteps steps={[{ title: 'Step', body: 'Do it' }]} />
        <FaqList items={[{ question: 'Why?', answer: 'Because.' }]} />
        <Callout variant="planned" label="Planned">
          Not measured yet.
        </Callout>
        <PriceCard name="Plan" tagline="Tag" price="$10" period=" / month" features={['F']} featured>
          <SiteButton variant="secondary" disabled>
            Not yet available
          </SiteButton>
        </PriceCard>
        <CtaBand eyebrow="Start" title="Go">
          <ButtonLink href="/start">Start</ButtonLink>
        </CtaBand>
        <CodeBlock>{'npm run build'}</CodeBlock>
        <Badge appearance="site" tone="high" onDark>
          High
        </Badge>
        <OttimoMark />
      </>,
    )
    expect(screen.getByText('Why?')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Not yet available' })).toBeDisabled()
    expect(screen.getByText('High')).toHaveClass('ottimo-badge-site', 'ottimo-badge-on-dark')
    expect(screen.getByRole('img', { name: 'Ottimo' })).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <SiteFrame
        header={
          <SiteHeader
            brandName="Example"
            navItems={[{ href: '/what', label: 'What', active: true }]}
            cta={{ href: '/start', label: 'Start' }}
          />
        }
        footer={<SiteFooter brandName="Example" copy="Copy" links={[{ href: '/terms', label: 'Terms' }]} />}
      >
        <PageIntro eyebrow="Eyebrow" title="Title" lede="Lede" />
        <SectionHeading eyebrow="E" title="Heading" copy="Copy" />
        <FaqList items={[{ question: 'Why?', answer: 'Because.' }]} />
      </SiteFrame>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
