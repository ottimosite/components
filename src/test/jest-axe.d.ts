declare module 'vitest' {
  interface Assertion<T = any> {
    toHaveNoViolations(): void
  }
}

export {}