import type { JSX, ReactNode } from 'react'
import { For } from '../For/For'

function ForIf<T, U extends ReactNode>({
  each,
  when,
  fallback,
  children,
}: Readonly<{
  each: readonly T[] | undefined | null
  when: (item: T, index: number) => boolean
  fallback?: ReactNode
  /**
   * `index` is the position among the items that are kept, `originalIndex` the
   * position in `each`.
   */
  children: (item: T, index: number, originalIndex: number) => U
}>): JSX.Element | null {
  const kept = each
    ?.map((item, originalIndex) => ({ item, originalIndex }))
    .filter(({ item, originalIndex }) => when(item, originalIndex))

  // Not JSX: the library must not depend on react/jsx-runtime, which React 17
  // does not expose to ES modules.
  return For({
    each: kept,
    fallback,
    children: ({ item, originalIndex }, index) =>
      children(item, index, originalIndex),
  })
}

export { ForIf }
