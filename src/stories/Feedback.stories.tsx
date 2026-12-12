import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Alert } from '../components/Alert'
import { Breadcrumbs } from '../components/Breadcrumbs'
import { DataTable } from '../components/DataTable'
import { Modal } from '../components/Modal'
import { Skeleton } from '../components/Skeleton'
import { Tabs } from '../components/Tabs'

const meta = {
  title: 'Components/Feedback and navigation',
  tags: ['autodocs'],
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

export const Alerts: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 12, maxWidth: 640 }}>
      <Alert tone="neutral" title="Heads up">This is a neutral notice.</Alert>
      <Alert tone="info" title="New evidence">A new audit is available for this website.</Alert>
      <Alert tone="warning" title="Action needs review">This action is blocked by an unfinished dependency.</Alert>
      <Alert tone="danger" title="Could not save">Check the form and try again.</Alert>
      <Alert tone="success" title="Change verified">The fix is live and verified.</Alert>
    </div>
  ),
}

export const TabsExample: Story = {
  render: () => (
    <Tabs
      tabs={[
        { id: 'overview', label: 'Overview', panel: <p>Summary of the latest audit.</p> },
        { id: 'findings', label: 'Findings', panel: <p>Prioritised findings.</p> },
        { id: 'history', label: 'History', panel: <p>Previous runs.</p> },
      ]}
    />
  ),
}

function ModalExampleComponent() {
  const [open, setOpen] = useState(false)

  return (
    <>
      <button type="button" className="btn btn-primary" onClick={() => setOpen(true)}>Delete website</button>
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Delete website"
        description="This removes the website and its audit history. This cannot be undone."
        footer={
          <>
            <button type="button" className="btn btn-ghost" onClick={() => setOpen(false)}>Cancel</button>
            <button type="button" className="btn btn-primary" onClick={() => setOpen(false)}>Delete</button>
          </>
        }
      >
        <p>Make sure this is the website you want to remove.</p>
      </Modal>
    </>
  )
}

export const ModalExample: Story = {
  render: () => <ModalExampleComponent />,
}

export const DataTableExample: Story = {
  render: () => (
    <DataTable
      caption="Websites"
      columns={[
        { key: 'name', header: 'Name', render: (row: { name: string }) => row.name },
        { key: 'score', header: 'Score', render: (row: { score: number }) => row.score },
        { key: 'status', header: 'Status', render: () => 'Active' },
      ]}
      rows={[{ name: 'ottimo.example', score: 82 }, { name: 'studio.example', score: 64 }]}
      rowKey={(row) => row.name}
    />
  ),
}

export const BreadcrumbsExample: Story = {
  render: () => (
    <Breadcrumbs items={[
      { label: 'Home', href: '/' },
      { label: 'Workspaces', href: '/app' },
      { label: 'Audits', href: '/app/audits' },
      { label: 'Command centre' },
    ]} />
  ),
}

export const LoadingPlaceholder: Story = {
  render: () => (
    <div style={{ display: 'grid', gap: 8, maxWidth: 360 }} aria-hidden="true">
      <Skeleton width={180} height={24} />
      <Skeleton width="100%" height={16} />
      <Skeleton width="80%" height={16} />
    </div>
  ),
}