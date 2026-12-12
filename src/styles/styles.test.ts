import { readFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const here = dirname(fileURLToPath(import.meta.url))
const read = (name: string) => readFileSync(join(here, name), 'utf8')

const standaloneFiles = [
  'tokens.css',
  'scope.css',
  'shared-components.css',
  'components.css',
  'forms.css',
  'feedback.css',
  'navigation.css',
  'data.css',
  'site.css',
]

describe('standalone stylesheet contract', () => {
  it('default bundle excludes the global foundation', () => {
    const index = read('index.css')
    expect(index).not.toContain('base.css')
    expect(index).toContain('scope.css')
    expect(read('full.css')).toContain('base.css')
  })

  it('standalone files contain no global or bare-element selectors', () => {
    // A selector line starting with *, html, body, #root/#main or a bare
    // element name would leak into a host application.
    const leak = /^\s*(\*|html|body|#root|#main|table|th|td|input|select|textarea|label|button|a|p|h[1-4])\s*[,{]/m
    for (const file of standaloneFiles) {
      expect(read(file), file).not.toMatch(leak)
    }
  })

  it('every standalone file ships inside cascade layers', () => {
    for (const file of standaloneFiles) {
      expect(read(file), file).toContain('@layer ottimo.')
    }
    expect(read('index.css')).toContain(
      '@layer ottimo.tokens, ottimo.base, ottimo.components, ottimo.utilities;',
    )
  })

  it('tokens are namespaced with backwards-compatible aliases', () => {
    const tokens = read('tokens.css')
    expect(tokens).toContain('--ottimo-forest:')
    expect(tokens).toContain('--ottimo-gradient-rosette:')
    expect(tokens).toContain('--color-forest: var(--ottimo-forest)')
    expect(tokens).toContain('--forest: var(--ottimo-forest)')
    expect(tokens).toContain("[data-ottimo-theme='deep']")
  })

  it('motion is transform/opacity only and respects reduced motion', () => {
    const all = standaloneFiles.map(read).join('\n')
    const transitions = all.match(/transition:[^;]+;/g) ?? []
    for (const transition of transitions) {
      expect(transition).not.toMatch(/width|height|background|color|border|box-shadow|all/)
    }
    expect(all).not.toMatch(/animation:[^;]*background/)
    expect(read('scope.css')).toContain('prefers-reduced-motion: reduce')
  })

  it('site layer is prefixed, layered and in both bundles', () => {
    const site = read('site.css')
    expect(site).toContain('.ottimo-site-header')
    expect(site).toContain('.ottimo-cta-band')
    expect(site).toContain('var(--ottimo-font-display)')
    expect(read('index.css')).toContain('site.css')
    expect(read('full.css')).toContain('site.css')
    const tokens = read('tokens.css')
    expect(tokens).toContain('--ottimo-font-display:')
    expect(tokens).toContain('--ottimo-container-site:')
  })

  it('page heading is styled without app globals', () => {
    const components = read('components.css')
    expect(components).toContain('.page-heading h1')
    expect(components).toContain('.page-heading p')
  })
})
