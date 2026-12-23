import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ForIf } from 'react-jsx-flow'
import {
  ForIfComponent,
  ForIfObjectComponent,
  ForIfMemoizedComponent,
} from './ForIfTestComponents'

describe('ForIf and ForIfMemo', () => {
  const array = ['a', 'b', 'c']
  const objectsArray = [
    { name: 'John', id: '1' },
    { name: 'Jane', id: '2' },
    { name: 'Judy', id: '3' },
  ]

  describe('<ForIf />', () => {
    it('should map array of primitive values', () => {
      render(<ForIfComponent array={array} when={(item) => item !== ''} />)

      const first = screen.getByText('a')
      const elements = screen.getAllByTestId('element')

      expect(first).toBeDefined()
      expect(elements).toBeDefined()
      expect(elements.length).toEqual(3)
    })

    it('should map array of objects', () => {
      render(
        <ForIfObjectComponent
          array={objectsArray}
          when={(item) => item.name !== ''}
        />,
      )

      const first = screen.getByText('John')
      const elements = screen.getAllByTestId('element')

      expect(first).toBeDefined()
      expect(elements).toBeDefined()
      expect(elements.length).toEqual(3)
    })

    it('should filter array of objects', () => {
      render(
        <ForIfObjectComponent
          array={objectsArray}
          when={(item) => item.name !== 'John'}
        />,
      )

      const first = screen.getByText('Jane')
      const elements = screen.getAllByTestId('element')

      expect(first).toBeDefined()
      expect(elements).toBeDefined()
      expect(elements.length).toEqual(2)
    })

    it('should pass the filtered and the original index', () => {
      const { container } = render(
        <ForIf each={array} when={(item) => item !== 'a'}>
          {(item, index, originalIndex) => `${item}${index}${originalIndex} `}
        </ForIf>,
      )

      expect(container).toHaveTextContent('b01 c12')
    })

    it('should render nothing if no fallback is defined', () => {
      render(<ForIfComponent array={array} when={(item) => item === ''} />)

      const elements = screen.queryAllByTestId('element')

      expect(elements).toBeDefined()
      expect(elements.length).toEqual(0)
    })

    it('should render fallback if specified', () => {
      render(
        <ForIfComponent
          array={array}
          fallback={<>Nothing to see here!</>}
          when={(item) => item === ''}
        />,
      )

      const falllback = screen.getByText(/Nothing/i)
      const elements = screen.queryAllByTestId('element')

      expect(falllback).toBeDefined()
      expect(elements).toBeDefined()
      expect(elements.length).toEqual(0)
    })
  })

  describe('<ForIfMemo />', () => {
    beforeEach(() => {
      vi.restoreAllMocks()
    })

    it('should memoize map function', async () => {
      const logFunction = vi.fn()
      const user = userEvent.setup()
      render(<ForIfMemoizedComponent array={array} logFunction={logFunction} />)
      await user.click(screen.getByTestId('btn'))

      const elements = screen.getAllByTestId('element')

      expect(elements).toBeDefined()
      expect(elements.length).toEqual(3)
      expect(logFunction).toHaveBeenCalledTimes(6)
    })
  })
})
