import type { JSX } from 'react'

function Hide<T>({
  when,
  fallback,
  children,
}: Readonly<{
  when: T | boolean | null | undefined
  fallback?: JSX.Element
  children: JSX.Element
}>): JSX.Element | null {
  return when ? (fallback ?? null) : children
}

export { Hide }
