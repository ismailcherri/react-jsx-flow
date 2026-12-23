import type { JSX, ReactNode } from 'react'
import type { Truthy } from '../Shared/types'

function Show<T>({
  when,
  fallback,
  children,
}: Readonly<{
  when: T | false | null | undefined
  fallback?: ReactNode
  children?: ReactNode | ((value: Truthy<T>) => ReactNode)
}>): JSX.Element | null {
  if (!when) {
    return (fallback ?? null) as JSX.Element | null
  }

  const content =
    typeof children === 'function' ? children(when as Truthy<T>) : children

  return (content ?? null) as JSX.Element | null
}

export { Show }
