import { render, screen } from '@testing-library/react'
import { axe } from 'jest-axe'
import { describe, expect, it } from 'vitest'
import { Button, Card, OttimoScope, Progress, Rosette, Select } from '../index'

describe('standalone additions', () => {
  it('renders the rosette mark decoratively', () => {
    const { container } = render(<Rosette size={48} />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
    expect(svg).toHaveAttribute('width', '48')
    expect(svg).toHaveClass('ottimo-rosette-mark')
  })

  it('scopes the deep theme to a subtree', () => {
    const { container } = render(
      <OttimoScope theme="deep">
        <p>Deep panel</p>
      </OttimoScope>,
    )
    const scope = container.firstElementChild
    expect(scope).toHaveClass('ottimo-scope')
    expect(scope).toHaveAttribute('data-ottimo-theme', 'deep')
  })

  it('supports accent buttons and sizes without breaking legacy classes', () => {
    render(
      <>
        <Button variant="accent" size="lg">Fix this first</Button>
        <Button size="sm">Small</Button>
      </>,
    )
    expect(screen.getByRole('button', { name: 'Fix this first' })).toHaveClass(
      'ottimo',
      'btn',
      'btn-accent',
      'btn-lg',
    )
    expect(screen.getByRole('button', { name: 'Small' })).toHaveClass('btn', 'btn-primary', 'btn-sm')
  })

  it('supports gel and deep card tones', () => {
    const { container } = render(
      <>
        <Card tone="gel">Gel</Card>
        <Card tone="deep">Deep</Card>
      </>,
    )
    expect(container.querySelector('.card-gel')).toHaveTextContent('Gel')
    expect(container.querySelector('.card-deep')).toHaveTextContent('Deep')
  })

  it('gives Select its chevron class and Progress a transform fill', () => {
    const { container } = render(
      <>
        <Select label="Plan">
          <option value="team">Team</option>
        </Select>
        <Progress value={64} label="Technical health" />
      </>,
    )
    expect(screen.getByLabelText('Plan')).toHaveClass('input', 'select')
    const fill = container.querySelector('.progress > span') as HTMLElement
    expect(fill.style.transform).toBe('scaleX(0.64)')
  })

  it('has no accessibility violations in a scoped cluster', async () => {
    const { container } = render(
      <OttimoScope theme="deep">
        <Card tone="deep">
          <h2>Verification</h2>
          <p>Evidence-led, measured where possible.</p>
          <Button variant="secondary">Start with your website</Button>
        </Card>
      </OttimoScope>,
    )
    expect(await axe(container)).toHaveNoViolations()
  })
})
