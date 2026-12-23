import { render, screen } from '@testing-library/react'
import { Hide } from 'react-jsx-flow'
import { HideComponent } from './HideTestComponents'

describe('Hide', () => {
  describe('<Hide />', () => {
    it('should hide content if true', () => {
      render(<HideComponent when={true} />)

      const element = screen.queryAllByTestId('element')

      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it('should show content if false', () => {
      render(<HideComponent when={false} />)

      const element = screen.getByTestId('element')

      expect(element).toBeDefined()
    })

    it('should render nothing if no fallback is defined', () => {
      render(<HideComponent when={true} />)

      const element = screen.queryAllByTestId('element')

      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it('should render fallback if specified', () => {
      render(<HideComponent fallback={<>Nothing to see here!</>} when={true} />)

      const falllback = screen.getByText(/Nothing/i)
      const element = screen.queryAllByTestId('element')

      expect(falllback).toBeDefined()
      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it.each([1, 'a', {}, []])('should render the fallback if %j', (when) => {
      render(
        <Hide when={when} fallback={<>fallback</>}>
          <>content</>
        </Hide>,
      )

      expect(screen.getByText('fallback')).toBeInTheDocument()
      expect(screen.queryByText('content')).not.toBeInTheDocument()
    })

    it.each([0, '', NaN, null, undefined])(
      'should render the content if %j',
      (when) => {
        render(
          <Hide when={when} fallback={<>fallback</>}>
            <>content</>
          </Hide>,
        )

        expect(screen.getByText('content')).toBeInTheDocument()
        expect(screen.queryByText('fallback')).not.toBeInTheDocument()
      },
    )

    it('should accept text as children and fallback', () => {
      const { rerender } = render(
        <Hide when={false} fallback="fallback">
          text
        </Hide>,
      )
      expect(screen.getByText('text')).toBeInTheDocument()

      rerender(
        <Hide when={true} fallback="fallback">
          text
        </Hide>,
      )
      expect(screen.getByText('fallback')).toBeInTheDocument()
    })
  })
})
