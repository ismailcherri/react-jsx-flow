import type { JSX, ReactElement, ReactNode } from 'react'
import { flattenChildren } from '../Shared/flattenChildren'
import type { Truthy } from '../Shared/types'
import { Show } from '../Show/Show'

type SwitchChildren =
  ReactElement | boolean | null | undefined | readonly SwitchChildren[]

function Switch({
  fallback,
  children,
}: Readonly<{
  fallback?: ReactNode
  children?: SwitchChildren
}>): JSX.Element | null {
  const match = flattenChildren(children).find(
    (child) => (child.props as Partial<MatchProps<unknown>>).when,
  )

  return (match ?? fallback ?? null) as JSX.Element | null
}

interface MatchProps<T> {
  when: T | false | null | undefined
  children?: ReactNode | ((value: Truthy<T>) => ReactNode)
}
function Match<T>({
  when,
  children,
}: Readonly<MatchProps<T>>): JSX.Element | null {
  return Show({ when, children })
}

export { Switch, Match }
