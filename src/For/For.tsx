import type { JSX, ReactNode } from 'react'

function For<T, U extends ReactNode>({
  each,
  fallback,
  children,
}: Readonly<{
  each: readonly T[] | undefined | null
  fallback?: ReactNode
  children: (item: T, index: number) => U
}>): JSX.Element | null {
  if (each === undefined || each === null || each.length === 0) {
    return (fallback ?? null) as JSX.Element | null
  }

  return each.map<U>((item, index) =>
    children(item, index),
  ) as unknown as JSX.Element
}

export { For }
