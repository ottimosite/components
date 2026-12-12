import type { Meta, StoryObj } from '@storybook/react'
import { AppErrorBoundary } from '../components/AppErrorBoundary'

function BrokenView(): never {
  throw new Error('story render failure')
}

const meta = {
  title: 'Components/AppErrorBoundary',
  component: AppErrorBoundary,
  tags: ['autodocs'],
} satisfies Meta<typeof AppErrorBoundary>

export default meta
type Story = StoryObj<typeof meta>

export const RecoveryState: Story = {
  args: { children: <BrokenView /> },
}