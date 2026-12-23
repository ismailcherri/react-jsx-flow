import type { JSX, Key } from 'react'
import { For } from '../For/For'

function ForIf<T, U extends JSX.Element>({
  each,
  when,
  fallback,
  children,
}: Readonly<{
  each: readonly T[] | undefined | null
  when: (item: T, index?: number) => boolean
  fallback?: JSX.Element
  children: (item: T, index?: Key) => U
}>): JSX.Element | null {
  // Not JSX: the library must not depend on react/jsx-runtime, which React 17
  // does not expose to ES modules.
  return For({ each: each?.filter(when), fallback, children })
}

export { ForIf }
