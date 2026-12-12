# @ottimo/components

Design system and shared React primitives for Ottimo. The package is deliberately
presentation-only: it has no data fetching, routing, Supabase, Netlify or server
dependencies.

## Install

```bash
npm install @ottimo/components
```

React 19 is a peer dependency.

## Use

```tsx
import { Button, Card, TextField } from '@ottimo/components'
import '@ottimo/components/styles'

export function Example() {
  return (
    <Card>
      <TextField label="Work email" type="email" />
      <Button variant="primary">Continue</Button>
    </Card>
  )
}
```

Import the stylesheet once at the application entry point. Components do not ship
per-component CSS imports; this keeps the cascade predictable.

## Components

`Button`, `PageHeading`, `Card`, `Badge`, `Score`, `Progress`, `EmptyState`,
`TextField`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`, `Alert`,
`Tabs`, `Modal`, `DataTable`, `Skeleton`, `Breadcrumbs`, `AppErrorBoundary`.

Forms expose labels, hints and errors through `aria-describedby`; invalid fields
set `aria-invalid`. The modal traps focus, restores the previous focus and closes
on Escape. Tabs support arrow keys and roving tabindex.

## Scripts

```bash
npm install
npm run typecheck
npm test
npm run build
npm run storybook
npm run storybook:build
```

## Design rules

- Tokens live in `src/styles/tokens.css`. Components consume tokens, not raw values.
- Composition is preferred over prop proliferation.
- Every interactive element has a visible focus state and an accessible name.
- New primitives need a Story and an accessibility test.
- Page-specific presentation stays in the application; this package owns shared
  controls, feedback and data display.