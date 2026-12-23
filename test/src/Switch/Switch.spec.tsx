import { render, screen } from '@testing-library/react'
import { Match, Switch } from 'react-jsx-flow'
import { SwitchComponent } from './SwitchTestComponents'

describe('Switch', () => {
  describe('<Switch />', () => {
    it('should show content if true', () => {
      render(<SwitchComponent whens={[true, false]} />)

      const elements = screen.getAllByTestId('element')

      expect(elements).toBeDefined()
      expect(elements.length).toEqual(1)
    })

    it('should only show the first match if several are true', () => {
      render(
        <Switch fallback={<>fallback</>}>
          <Match when={false}>
            <>a</>
          </Match>
          <Match when={true}>
            <>b</>
          </Match>
          <Match when={true}>
            <>c</>
          </Match>
        </Switch>,
      )

      expect(screen.getByText('b')).toBeInTheDocument()
      expect(screen.queryByText('c')).not.toBeInTheDocument()
      expect(screen.queryByText('fallback')).not.toBeInTheDocument()
    })

    it('should hide content if false', () => {
      render(<SwitchComponent whens={[false, false, false]} />)

      const element = screen.queryAllByTestId('element')

      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it('should hide single content if false', () => {
      render(
        <Switch>
          <Match when={false}>
            <div data-testid="element">Nothing!</div>
          </Match>
        </Switch>,
      )

      const element = screen.queryAllByTestId('element')

      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it('should render nothing if no fallback is defined', () => {
      render(<SwitchComponent whens={[false, false, false]} />)

      const element = screen.queryAllByTestId('element')

      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it('should render fallback if specified', () => {
      render(
        <SwitchComponent
          fallback={<>Nothing to see here!</>}
          whens={[false, false, false]}
        />,
      )

      const falllback = screen.getByText(/Nothing/i)
      const element = screen.queryAllByTestId('element')

      expect(falllback).toBeDefined()
      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it.each([1, 'a', {}])('should show content if %j', (when) => {
      render(
        <Switch fallback={<>fallback</>}>
          <Match when={when}>
            <>content</>
          </Match>
        </Switch>,
      )

      expect(screen.getByText('content')).toBeInTheDocument()
      expect(screen.queryByText('fallback')).not.toBeInTheDocument()
    })

    it('should ignore empty children', () => {
      render(
        <Switch fallback={<>fallback</>}>
          {false}
          {null}
          <Match when={true}>
            <>content</>
          </Match>
        </Switch>,
      )

      expect(screen.getByText('content')).toBeInTheDocument()
    })

    it('should render fallback if there are no children', () => {
      render(<Switch fallback={<>fallback</>} />)

      expect(screen.getByText('fallback')).toBeInTheDocument()
    })

    it('should find matches in arrays next to other matches', () => {
      render(
        <Switch fallback={<>fallback</>}>
          {['a', 'b'].map((item) => (
            <Match key={item} when={item === 'b'}>
              <>{item}</>
            </Match>
          ))}
          <Match when={false}>
            <>c</>
          </Match>
        </Switch>,
      )

      expect(screen.getByText('b')).toBeInTheDocument()
      expect(screen.queryByText('fallback')).not.toBeInTheDocument()
    })

    it('should find matches in fragments', () => {
      render(
        <Switch fallback={<>fallback</>}>
          <>
            <Match when={false}>
              <>a</>
            </Match>
            <Match when={true}>
              <>b</>
            </Match>
          </>
        </Switch>,
      )

      expect(screen.getByText('b')).toBeInTheDocument()
      expect(screen.queryByText('fallback')).not.toBeInTheDocument()
    })

    it('should render fallback if a fragment has no matches', () => {
      render(
        <Switch fallback={<>fallback</>}>
          <>ignored text</>
        </Switch>,
      )

      expect(screen.getByText('fallback')).toBeInTheDocument()
      expect(screen.queryByText('ignored text')).not.toBeInTheDocument()
    })

    it('should pass the value of the first match to function children', () => {
      const user = { name: 'John' } as { name: string } | null
      render(
        <Switch fallback="fallback">
          <Match when={false}>text</Match>
          <Match when={user}>{(value) => value.name}</Match>
        </Switch>,
      )

      expect(screen.getByText('John')).toBeInTheDocument()
    })
  })
})
