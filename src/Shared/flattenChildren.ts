import { Children, Fragment, isValidElement } from 'react'
import type { ReactElement, ReactNode } from 'react'

/**
 * Lists the elements in `children`, looking inside arrays and fragments and
 * dropping everything that is not an element (`false`, `null`, text...).
 */
export function flattenChildren(children: ReactNode): ReactElement[] {
  return Children.toArray(children).flatMap((child) => {
    if (!isValidElement<{ children?: ReactNode }>(child)) {
      return []
    }
    return child.type === Fragment
      ? flattenChildren(child.props.children)
      : [child]
  })
}
