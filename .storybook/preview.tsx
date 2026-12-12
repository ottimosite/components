import type { Preview } from '@storybook/react'
import '../src/styles/index.css'
import { OttimoScope } from '../src/components/OttimoScope'

const preview: Preview = {
  parameters: {
    backgrounds: {
      default: 'cream',
      values: [
        { name: 'cream', value: '#f6f8ec' },
        { name: 'gel', value: '#e3f2dc' },
        { name: 'deep', value: '#07231a' },
        { name: 'white', value: '#ffffff' },
      ],
    },
    a11y: {
      config: {
        rules: [
          // Storybook's own canvas is not part of the Ottimo page landmark.
          { id: 'region', enabled: false },
        ],
      },
    },
  },
  decorators: [
    (Story) => (
      <OttimoScope>
        <div style={{ padding: 24 }}>
          <Story />
        </div>
      </OttimoScope>
    ),
  ],
}

export default preview
