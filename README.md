# @ottimo/components

Ottimo's design system: standalone, aloe-themed React components with
self-contained design tokens and scoped CSS. Import it into any project
and it looks right out of the box — no app globals, no global resets
leaking into your page. Presentation-only: no data fetching, routing,
Supabase, Netlify or server dependencies. React 19 is a peer dependency.

## Install

```bash
npm install @ottimo/components
```

## Use (standalone)

Import the stylesheet once at your app entry point, then use the
components anywhere. `<OttimoScope>` is recommended around a cluster of
Ottimo UI; individual components also style themselves without it.

```tsx
import { Button, Card, OttimoScope, TextField } from '@ottimo/components'
import '@ottimo/components/styles'

export function Example() {
  return (
    <OttimoScope>
      <Card>
        <TextField label="Work email" type="email" />
        <Button>Continue</Button>
      </Card>
    </OttimoScope>
  )
}
```

`@ottimo/components/styles` is the standalone bundle: tokens + scoped
foundation + components, all inside cascade layers (`ottimo.tokens`,
`ottimo.base`, `ottimo.components`). Layered styles lose to your app's
unlayered styles, so you can always override Ottimo without specificity
wars, and Ottimo never resets your `body`, headings or form elements.

A runnable foreign-host example lives in
[`examples/standalone`](examples/standalone); `npm run test:consumer`
packs the tarball and proves a consumer render from it.

## Full-page Ottimo apps

Ottimo's own apps that want the global foundation (body background,
heading defaults, bare `input`/`label`/`table` styling) import the
full bundle instead:

```tsx
import '@ottimo/components/styles/full'
```

Individual layers remain available for apps that compose their own
order: `/tokens`, `/scope`, `/base` (the opt-in globals), `/shared`,
`/components`, `/forms`, `/feedback`, `/navigation`, `/data`, `/site`.

## Site UI layer (0.3.0)

This package owns UI — primitives, composites, interaction and
accessibility — for both the app and the public site. A consuming
site owns theme token values, page composition, content and routing,
and composes these pieces instead of re-implementing them locally.

Site composites: `SiteFrame`, `SiteHeader`, `SiteFooter`, `SkipLink`,
`OttimoMark`, `ButtonLink`, `SiteButton`, `ButtonRow`, `Eyebrow`,
`Lede`, `PageShell`, `PageIntro`, `SectionHeading`, `Panel`
(+ `PanelNumber`, `PanelMeta`, `PanelSection`, `MetaList`,
`ActionHead`), `CheckList`, `DeliverableList`, `ProcessSteps`,
`FaqList`, `TrustStrip`, `HeroCard`, `CtaBand`, `Callout`,
`PriceCard`, `CodeBlock`, `Prose`, `SiteNote`, `SiteNoteCopy`,
`UpdatedNote`, and `Badge appearance="site"`. Their styles live in
`src/styles/site.css` (`@ottimo/components/site`, included in both
bundles), are `ottimo-` prefixed and layered, and consume
`--ottimo-*` tokens only — including the new `--ottimo-font-display`,
`--ottimo-container-site`, `--ottimo-radius-panel(-sm)`,
`--ottimo-shadow-panel` and `--ottimo-header-bg`. No site copy,
routes or data live here: everything arrives via props, and a
router-owning consumer can render its own link elements through
`renderNavLink` / `renderLink` / `renderBrandLink`.

## Theming

Canonical tokens are namespaced `--ottimo-*` (deep/pale aloe greens,
gel translucency, lime/coral/amber splash, rosette gradients, leaf
radius, green-tinted shadows). Override them on `:root` or any subtree:

```css
.my-panel {
  --ottimo-accent: #1c5c40;
  --ottimo-radius-xl: 28px;
}
```

Or use the built-in deep (forest-night) theme:

```tsx
<OttimoScope theme="deep">…</OttimoScope>
{/* or any element: data-ottimo-theme="deep" */}
```

The pre-0.2 token names (`--color-forest`, `--forest`, `--lime`, …)
remain as aliases. Note components now consume `--ottimo-*` directly:
if your app themed components by overriding the old names, move those
overrides to the `--ottimo-*` equivalents.

## Components

`Button` (primary/secondary/ghost/accent, sm/md/lg), `PageHeading`,
`Card` (surface/gel/deep), `Badge`, `Score`, `Progress`, `EmptyState`,
`TextField`, `Textarea`, `Select`, `Checkbox`, `RadioGroup`, `Switch`,
`Alert`, `Tabs`, `Modal`, `DataTable`, `Skeleton`, `Breadcrumbs`,
`Rosette` (the aloe-rosette brand mark), `OttimoScope`,
`AppErrorBoundary`.

Forms expose labels, hints and errors through `aria-describedby`;
invalid fields set `aria-invalid`. The modal traps focus, restores the
previous focus and closes on Escape. Tabs support arrow keys and
roving tabindex. All animation is transform/opacity only and respects
`prefers-reduced-motion`.

Hand-written legacy classes (`.btn`, `.card`, `.badge`, `.eyebrow`,
`.issue`, `.audit-item`, …) keep working for existing Ottimo markup.

## Breaking changes in 0.2.0

- `@ottimo/components/styles` no longer includes global resets or
  bare-element styles. Full-page apps should switch to
  `@ottimo/components/styles/full` (or add `/base` after `/tokens`).
- Components consume `--ottimo-*` tokens; old token names are aliases
  for your own CSS but no longer re-theme components (see Theming).
- Focus ring colour changed from lime to green-dark (lime halo kept)
  for contrast on pale surfaces.
- `Progress` fill is transform-based (`scaleX`) instead of width.
- `Select` now carries its `select` class, so the chevron renders.
- `EmptyState` default icon is the rosette mark instead of `○`.

Everything else is additive: new exports (`Rosette`, `OttimoScope`),
button `accent` variant and `size`, card `tone`, deep theme, and the
`/scope`, `/styles/full` and `/styles.css` entry points.

## Scripts

```bash
npm install
npm run typecheck
npm test               # unit, axe/keyboard, stylesheet contract
npm run build
npm run test:consumer  # packed-tarball standalone proof (after build)
npm run storybook      # http://127.0.0.1:6008
npm run storybook:build
```

## Design rules

- Tokens live in `src/styles/tokens.css`. Components consume
  `--ottimo-*` tokens, not raw values.
- No global or bare-element selectors outside the opt-in `base.css`;
  a stylesheet contract test enforces this.
- Motion is transform/opacity only; `prefers-reduced-motion` disables it.
- Composition is preferred over prop proliferation.
- Every interactive element has a visible focus state and an accessible name.
- New primitives need a Story and an accessibility test.
- This package owns UI (app and site primitives/composites,
  interaction, accessibility); applications own theme token values,
  page composition, content, data and routing. No copy or routes
  are baked into components — they arrive via props.

## Local development

Source is under `src/components`; styles are under `src/styles`. The
build emits `dist/index.js` and `dist/index.d.ts`; consuming apps use
that built output through their file dependency, so rebuild `dist`
after editing.

## Troubleshooting

- **App sees old styles/components** — rebuild `dist`; Vite may need a
  dev server restart when a linked package changes.
- **Page lost its body/heading styling after upgrading** — you were
  relying on the old global foundation; import
  `@ottimo/components/styles/full` instead of `/styles`.
- **Token override stopped theming components** — rename `--forest`
  style overrides to `--ottimo-forest` (see Theming).
- **A new primitive is missing from Storybook** — add both the component
  and a story, then run `npm test` and `npm run storybook:build`.

## Contributing and license

See [CONTRIBUTING.md](CONTRIBUTING.md) for setup and pull-request rules.
This package is MIT licensed; see [LICENSE](LICENSE).
