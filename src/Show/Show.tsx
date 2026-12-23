import type { JSX } from 'react'

function Show<T>({
  when,
  fallback,
  children,
}: Readonly<{
  when: T | boolean | null | undefined
  fallback?: JSX.Element
  children: JSX.Element
}>): JSX.Element | null {
  return when ? children : (fallback ?? null)
}

export { Show }
