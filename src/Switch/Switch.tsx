import { Children, Fragment, createElement } from 'react'
import type { JSX, ReactElement } from 'react'
import { flattenChildren } from '../Shared/flattenChildren'
import { Show } from '../Show/Show'

type SwitchChildren =
  ReactElement | boolean | null | undefined | readonly SwitchChildren[]

function Switch({
  fallback,
  children,
}: Readonly<{
  fallback?: JSX.Element
  children?: SwitchChildren
}>): JSX.Element | null {
  const hasMatch = flattenChildren(children).some(
    (child) => (child.props as Partial<MatchProps>).when,
  )

  if (!hasMatch) {
    return fallback ?? null
  }

  return createElement(Fragment, null, Children.toArray(children))
}

interface MatchProps {
  when: unknown
  children: JSX.Element
}
function Match({ when, children }: Readonly<MatchProps>): JSX.Element | null {
  return Show({ when, children })
}

export { Switch, Match }
