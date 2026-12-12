# Contributing to @ottimo/components

This package is a presentation-only design system and shared React primitives.
It has no data fetching, routing, Supabase, Netlify or server dependencies.
React 19 is a peer dependency.

## Local setup

```bash
npm install
npm run typecheck
npm test
npm run build
npm run storybook
npm run storybook:build
```

Storybook runs at <http://127.0.0.1:6008>. The build emits
`dist/index.js` and `dist/index.d.ts`; the app consumes that built output
through its file dependency. Rebuild after editing.

Current coverage is 18 tests across primitives, forms, feedback, data display,
the error boundary and axe accessibility checks.

## Pull requests

A change is ready when typecheck, tests and the Storybook build pass. Every
interactive element needs a visible focus state and an accessible name. New
primitives need a Story and an accessibility test. Do not weaken the existing
axe/focus checks. If a change needs data, behavior or routing, it belongs in the
app or API, not here.

Keep the stylesheet entry order stable: `@ottimo/components/styles`, `/tokens`,
`/base`, `/shared`, `/components`, `/forms`, `/feedback`, `/navigation` and
`/data`. A CSS cascade change must be coordinated with the app's import order
and the CSS architecture check.

Documentation changes go through the same branch → PR → CI flow and should keep
this README and the Storybook stories accurate.

## License

This package is MIT licensed. See `LICENSE`. By contributing, you agree that
your contributions are licensed under the same MIT license.