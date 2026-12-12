# Standalone consumer example

Proves `@ottimo/components` looks right when imported into a foreign
project: the host page uses its own serif font and grey background, and
the example imports only the package components plus
`@ottimo/components/styles` — no app globals, no resets.

Run it in any Vite React app:

```bash
npm install @ottimo/components react react-dom
# copy index.html + src/main.tsx into the app, then:
npm run dev
```

From this repo, `npm run test:consumer` packs the package, extracts the
tarball exactly as a consumer receives it, server-renders a component
cluster from the packed build, and asserts the shipped CSS is scoped
(no global selectors) and complete (tokens, layers, reduced motion).
