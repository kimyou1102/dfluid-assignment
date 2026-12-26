import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { YearRangeFilter } from './YearRangeFilter'

afterEach(cleanup)

describe('YearRangeFilter', () => {
  it('shows all four reference years and distinguishes the selected interval', () => {
    const { container } = render(<YearRangeFilter value={[1000, 1300]} onChange={() => {}} />)
    const marks = [...container.querySelectorAll('[data-year-mark]')]

    expect(marks.map((mark) => mark.textContent)).toEqual(['1000', '1300', '1700', '2000'])
    expect(marks.map((mark) => mark.getAttribute('data-selected'))).toEqual(['true', 'true', 'false', 'false'])
  })

  it('keeps the range keyboard controls connected to the parent', () => {
    const onChange = vi.fn()
    render(<YearRangeFilter value={[1000, 1300]} onChange={onChange} />)
    const end = screen.getByRole('slider', { name: 'End year' })
    end.focus()
    fireEvent.keyDown(end, { key: 'ArrowRight' })
    expect(onChange).toHaveBeenCalledWith([1000, 1700])
  })

  it('moves between the four choices without producing intermediate years', () => {
    const onChange = vi.fn()
    const { rerender } = render(<YearRangeFilter value={[1000, 2000]} onChange={onChange} />)
    const end = screen.getByRole('slider', { name: 'End year' })
    end.focus()
    fireEvent.keyDown(end, { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith([1000, 1700])
    rerender(<YearRangeFilter value={[1000, 1700]} onChange={onChange} />)
    fireEvent.keyDown(end, { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith([1000, 1300])
    rerender(<YearRangeFilter value={[1000, 1300]} onChange={onChange} />)
    fireEvent.keyDown(end, { key: 'ArrowLeft' })
    expect(onChange).toHaveBeenLastCalledWith([1000, 1000])
  })
})
