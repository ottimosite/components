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

## Local development

Source is under `src/components`; styles are under `src/styles`. The build
emits `dist/index.js` and `dist/index.d.ts`; the app consumes that built output
through its file dependency.

```bash
npm install
npm run typecheck
npm test
npm run build
npm run storybook        # http://127.0.0.1:6008
npm run storybook:build  # static Storybook, useful for CI/artifact checks
```

Current coverage is 18 tests across primitives, forms, feedback, data display,
the error boundary and axe accessibility checks. Storybook stories cover the
main patterns; new primitives need a story and an accessibility test.

Styles are published as separate entry points so the app can import the layers
it needs in order: `@ottimo/components/styles`, `/tokens`, `/base`, `/shared`,
`/components`, `/forms`, `/feedback`, `/navigation` and `/data`. Import the
stylesheet once at the app entry point; components do not ship per-component
CSS imports. Keep the app's layer order stable so the cascade does not regress.

## Consuming and changing it

The package is presentation-only: no data fetching, routing, Supabase, Netlify
or server dependencies. React 19 is a peer dependency. If a change needs data,
behaviour or routing, it belongs in the app or API, not here. Rebuild `dist`
after editing; the app and Netlify prep consume the built package.

## Troubleshooting

- **App sees old styles/components** — rebuild `dist`; Vite may need a dev
  server restart when a linked package changes.
- **A new primitive is missing from Storybook** — add both the component and a
  story, then run `npm test` and `npm run storybook:build`.
- **Focus/keyboard/aria regression** — add an accessible-test assertion and run
  the suite; do not weaken the existing axe/focus checks.
- **CSS cascade change** — update the app's import order deliberately and run
  the CSS architecture check there.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and pull-request rules. This
package is MIT licensed; see [LICENSE](LICENSE).