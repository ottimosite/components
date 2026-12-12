#!/usr/bin/env node
/**
 * Standalone consumer smoke test.
 *
 * Packs the package exactly as a consumer receives it, extracts the
 * tarball, server-renders a component cluster from the packed build
 * (with only the package stylesheet), and asserts:
 *  - the tarball ships dist + every stylesheet entry point,
 *  - rendered markup carries the scoped `ottimo` root markers,
 *  - the standalone CSS has tokens/layers/reduced-motion and no
 *    global or bare-element selectors that would leak into a host.
 *
 * Usage: node scripts/consumer-smoke.mjs [--out proof.html]
 * Requires `npm run build` first (CI runs it after the build step).
 */
import { execFileSync } from 'node:child_process'
import { existsSync, mkdirSync, mkdtempSync, readFileSync, symlinkSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const outArg = process.argv.indexOf('--out')
const outPath = outArg > -1 ? resolve(process.argv[outArg + 1]) : null

const fail = (message) => {
  console.error(`consumer-smoke: FAIL — ${message}`)
  process.exit(1)
}
const check = (condition, message) => {
  if (!condition) fail(message)
  console.log(`consumer-smoke: ok — ${message}`)
}

check(existsSync(join(repoRoot, 'dist/index.js')), 'dist build exists (run npm run build first)')

const work = mkdtempSync(join(tmpdir(), 'ottimo-consumer-'))
const packOutput = execFileSync('npm', ['pack', '--pack-destination', work], {
  cwd: repoRoot,
  encoding: 'utf8',
})
const tarball = join(work, packOutput.trim().split('\n').at(-1))
execFileSync('tar', ['-xzf', tarball, '-C', work])
const pkgDir = join(work, 'package')

for (const file of [
  'dist/index.js',
  'dist/index.d.ts',
  'src/styles/index.css',
  'src/styles/full.css',
  'src/styles/tokens.css',
  'src/styles/scope.css',
]) {
  check(existsSync(join(pkgDir, file)), `tarball ships ${file}`)
}

// Resolve the standalone stylesheet the way a bundler would: follow
// the package export, then inline its @imports in order.
const pkg = JSON.parse(readFileSync(join(pkgDir, 'package.json'), 'utf8'))
check(pkg.exports['./styles'] === './src/styles/index.css', 'exports ./styles (standalone)')
check(pkg.exports['./styles/full'] === './src/styles/full.css', 'exports ./styles/full (opt-in globals)')

const inlineImports = (file) =>
  readFileSync(file, 'utf8').replace(/@import '\.\/([^']+)';/g, (_, name) =>
    inlineImports(join(dirname(file), name)),
  )
const css = inlineImports(join(pkgDir, 'src/styles/index.css'))

check(css.includes('--ottimo-forest:'), 'CSS carries namespaced tokens')
check(css.includes('@layer ottimo.components'), 'CSS ships in cascade layers')
check(css.includes('prefers-reduced-motion'), 'CSS respects prefers-reduced-motion')
check(css.includes('.page-heading h1'), 'CSS styles PageHeading without app globals')
const leak = /^\s*(\*|html|body|#root|#main|table|th|td|input|select|textarea|label)\s*[,{]/m
check(!leak.test(css), 'CSS has no global/bare-element selectors')

// Server-render from the packed build. React is a peer dependency, so
// link the repo's copy in the way a consumer's install would provide it.
mkdirSync(join(pkgDir, 'node_modules'), { recursive: true })
for (const dep of ['react', 'react-dom']) {
  symlinkSync(join(repoRoot, 'node_modules', dep), join(pkgDir, 'node_modules', dep), 'dir')
}
const React = (await import(pathToFileURL(join(repoRoot, 'node_modules/react/index.js')))).default
const { renderToStaticMarkup } = await import(
  pathToFileURL(join(repoRoot, 'node_modules/react-dom/server.js'))
)
const components = await import(pathToFileURL(join(pkgDir, 'dist/index.js')))
const h = React.createElement

const markup = renderToStaticMarkup(
  h(
    components.OttimoScope,
    null,
    h(components.Rosette, { size: 52 }),
    h(components.PageHeading, {
      eyebrow: 'Ottimo Performance Verification',
      title: 'Beautiful out of the box, in any project.',
      description: 'Only the package CSS and components were imported.',
      action: h(components.Button, { variant: 'secondary', size: 'lg' }, 'Start with your website'),
    }),
    h(
      components.Card,
      { tone: 'gel' },
      h('h2', null, 'Gel card'),
      h(components.Badge, { tone: 'resolved' }, 'Verified'),
      h(components.Score, { value: 82, label: 'Overall health' }),
      h(components.Progress, { value: 64, label: 'Technical health' }),
      h(components.TextField, { label: 'Work email', type: 'email' }),
      h(components.Button, { variant: 'accent' }, 'Fix this first'),
    ),
    h(components.Alert, { tone: 'success', title: 'Change verified' }, 'The fix is live.'),
  ),
)

for (const marker of ['ottimo-scope', 'ottimo-rosette-mark', 'page-heading', 'card-gel', 'btn-accent', 'score-ring']) {
  check(markup.includes(marker), `rendered markup includes ${marker}`)
}
check(markup.includes('scaleX(0.64)'), 'progress fill is transform-based')

if (outPath) {
  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>Ottimo components — standalone proof</title>
<style>body{margin:8px;background:#ececec;color:#222;font-family:Georgia,serif}p{margin:1em 0}</style>
<style>${css}</style></head>
<body><p>Host page content (serif, host margins — untouched by Ottimo).</p>
<main style="max-width:880px;margin:0 auto;padding:32px;display:grid;gap:24px">${markup}</main>
</body></html>`
  writeFileSync(outPath, html)
  console.log(`consumer-smoke: proof page written to ${outPath}`)
}

console.log('consumer-smoke: all checks passed')
