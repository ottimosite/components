import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { Badge, Card, EmptyState, PageHeading, Progress, Score } from '../index'

describe('primitives', () => {
  it('renders the page heading and its action', () => {
    render(
      <PageHeading
        eyebrow="Overview"
        title="A clear title"
        description="Supporting context."
        action={<button type="button">Run audit</button>}
      />,
    )

    expect(screen.getByText('Overview')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: 'A clear title' })).toBeInTheDocument()
    expect(screen.getByText('Supporting context.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Run audit' })).toBeInTheDocument()
  })

  it('clamps score and progress values to a 0–100 range', () => {
    render(
      <>
        <Score value={140} label="Accessibility" />
        <Progress value={-20} label="Completion" />
      </>,
    )

    expect(screen.getByRole('img', { name: 'Accessibility: 100 out of 100' })).toBeInTheDocument()
    expect(screen.getByText('100')).toBeInTheDocument()
    expect(screen.getByRole('progressbar', { name: 'Completion' })).toHaveAttribute('aria-valuenow', '0')
  })

  it('renders badge tones', () => {
    render(<Badge tone="in_progress">In progress</Badge>)

    expect(screen.getByText('In progress')).toHaveClass('badge', 'badge-in_progress')
  })

  it('renders a card and empty state', () => {
    render(
      <Card id="summary">
        <EmptyState title="No audits yet" body="Run an audit to get started." />
      </Card>,
    )

    expect(document.getElementById('summary')).toBeInstanceOf(HTMLElement)
    expect(screen.getByText('No audits yet')).toBeInTheDocument()
    expect(screen.getByText('Run an audit to get started.')).toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <PageHeading eyebrow="Test" title="Accessible" description="A simple check." />
        <Badge tone="low">Low</Badge>
        <Progress value={42} label="Test progress" />
        <h2>Overview</h2>
        <EmptyState title="Empty" body="Nothing here." />
      </>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})