import type { Preview } from '@storybook/react'
import '../src/styles/index.css'

const preview: Preview = {
  parameters: {
    a11y: {
      config: {
        rules: [
          // Storybook's own canvas is not part of the Ottimo page landmark.
          { id: 'region', enabled: false },
        ],
      },
    },
  },
}

export default preview