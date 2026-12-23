import { render, screen } from '@testing-library/react'
import { Show } from 'react-jsx-flow'
import { ShowComponent } from './ShowTestComponents'

describe('Show', () => {
  describe('<Show />', () => {
    it('should show content if true', () => {
      render(<ShowComponent when={true} />)

      const element = screen.getByTestId('element')

      expect(element).toBeDefined()
    })

    it('should hide content if false', () => {
      render(<ShowComponent when={false} />)

      const element = screen.queryAllByTestId('element')

      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it('should render nothing if no fallback is defined', () => {
      render(<ShowComponent when={false} />)

      const element = screen.queryAllByTestId('element')

      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it('should render fallback if specified', () => {
      render(
        <ShowComponent fallback={<>Nothing to see here!</>} when={false} />,
      )

      const falllback = screen.getByText(/Nothing/i)
      const element = screen.queryAllByTestId('element')

      expect(falllback).toBeDefined()
      expect(element).toBeDefined()
      expect(element.length).toEqual(0)
    })

    it.each([1, 'a', {}, []])('should render the content if %j', (when) => {
      render(
        <Show when={when} fallback={<>fallback</>}>
          <>content</>
        </Show>,
      )

      expect(screen.getByText('content')).toBeInTheDocument()
      expect(screen.queryByText('fallback')).not.toBeInTheDocument()
    })

    it.each([0, '', NaN, null, undefined])(
      'should render the fallback if %j',
      (when) => {
        render(
          <Show when={when} fallback={<>fallback</>}>
            <>content</>
          </Show>,
        )

        expect(screen.getByText('fallback')).toBeInTheDocument()
        expect(screen.queryByText('content')).not.toBeInTheDocument()
      },
    )
  })
})
