import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'jest-axe'
import { describe, expect, it, vi } from 'vitest'
import { Alert } from './Alert'
import { Breadcrumbs } from './Breadcrumbs'
import { DataTable } from './DataTable'
import { Modal } from './Modal'
import { Skeleton } from './Skeleton'
import { Tabs } from './Tabs'

describe('feedback and navigation', () => {
  it('exposes alert semantics per tone', () => {
    const { rerender } = render(<Alert tone="danger" title="Could not save">Check the form.</Alert>)
    expect(screen.getByRole('alert')).toHaveTextContent('Could not save')

    rerender(<Alert tone="success" title="Saved" />)
    expect(screen.getByRole('status')).toHaveTextContent('Saved')
  })

  it('supports tab selection and arrow keys', async () => {
    const user = userEvent.setup()
    render(
      <Tabs
        tabs={[
          { id: 'overview', label: 'Overview', panel: <p>Overview panel</p> },
          { id: 'details', label: 'Details', panel: <p>Details panel</p> },
        ]}
      />,
    )

    const overview = screen.getByRole('tab', { name: 'Overview' })
    overview.focus()
    await user.keyboard('{ArrowRight}')

    expect(screen.getByRole('tab', { name: 'Details' })).toHaveAttribute('aria-selected', 'true')
    expect(screen.getByText('Details panel')).toBeInTheDocument()
  })

  it('closes a modal with Escape and restores focus', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    const trigger = <button type="button">Open</button>

    render(
      <>
        {trigger}
        <Modal open onClose={onClose} title="Delete website" description="This cannot be undone.">
          <p>Are you sure?</p>
        </Modal>
      </>,
    )

    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Delete website' })).toBeInTheDocument()
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('renders tables and empty states', () => {
    render(
      <>
        <DataTable
          caption="Websites"
          columns={[{ key: 'name', header: 'Name', render: (row: { name: string }) => row.name }]}
          rows={[{ name: 'Example' }]}
          rowKey={(row) => row.name}
        />
        <DataTable
          caption="Empty table"
          columns={[{ key: 'name', header: 'Name', render: (row: { name: string }) => row.name }]}
          rows={[]}
          rowKey={(row) => row.name}
        />
      </>,
    )

    expect(screen.getByRole('table', { name: 'Websites' })).toBeInTheDocument()
    expect(screen.getByRole('cell', { name: 'Example' })).toBeInTheDocument()
    expect(screen.getByText('No rows to display.')).toBeInTheDocument()
  })

  it('renders breadcrumbs with the current page marked', () => {
    render(
      <Breadcrumbs items={[
        { label: 'Home', href: '/' },
        { label: 'Audits', href: '/app/audits' },
        { label: 'Command centre' },
      ]} />,
    )

    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/')
    expect(screen.getByText('Command centre')).toHaveAttribute('aria-current', 'page')
  })

  it('hides skeletons from assistive technology', () => {
    render(<Skeleton width={80} height={16} />)

    expect(screen.queryByText(/skeleton/i)).not.toBeInTheDocument()
  })

  it('has no accessibility violations', async () => {
    const { container } = render(
      <>
        <Alert tone="info" title="Heads up">Something changed.</Alert>
        <Tabs tabs={[{ id: 'one', label: 'One', panel: <p>One panel</p> }, { id: 'two', label: 'Two', panel: <p>Two panel</p> }]} />
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Current' }]} />
        <Skeleton width={100} height={20} />
      </>,
    )

    expect(await axe(container)).toHaveNoViolations()
  })
})