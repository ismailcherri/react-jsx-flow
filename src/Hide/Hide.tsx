import type { JSX, ReactNode } from 'react'

function Hide<T>({
  when,
  fallback,
  children,
}: Readonly<{
  when: T | boolean | null | undefined
  fallback?: ReactNode
  children?: ReactNode
}>): JSX.Element | null {
  return ((when ? fallback : children) ?? null) as JSX.Element | null
}

export { Hide }
