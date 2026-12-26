import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { useState } from 'react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { YearRange } from '../../types/place'
import { YearRangeFilter } from './YearRangeFilter'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

function StatefulYearRange({ initialValue }: { initialValue: YearRange }) {
  const [value, setValue] = useState(initialValue)
  return <YearRangeFilter value={value} onChange={setValue} />
}

function getYears() {
  return ['Start year', 'End year'].map((name) => screen.getByRole('slider', { name }).getAttribute('aria-valuenow'))
}

// jsdom has no layout or pointer capture. This gives the 0-3 slider a 300px track.
function mockPointerDragging() {
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockReturnValue(new DOMRect(0, 0, 300, 50))
  Object.assign(HTMLElement.prototype, {
    setPointerCapture: () => {},
    hasPointerCapture: () => true,
    releasePointerCapture: () => {},
  })
}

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
  })

  it.each([
    ['End year', 'ArrowLeft', [1000, 1300], ['1000', '1300']],
    ['End year', 'Home', [1300, 2000], ['1300', '1700']],
    ['End year', 'PageDown', [1000, 2000], ['1000', '1300']],
    ['Start year', 'ArrowRight', [1700, 2000], ['1700', '2000']],
    ['Start year', 'End', [1000, 1700], ['1300', '1700']],
    ['Start year', 'PageUp', [1000, 2000], ['1700', '2000']],
  ] as const)('keeps one step between the years when %s receives %s', (name, key, initialValue, expected) => {
    render(<StatefulYearRange initialValue={initialValue} />)
    fireEvent.keyDown(screen.getByRole('slider', { name }), { key })
    expect(getYears()).toEqual(expected)
  })

  it.each([
    ['End year', [300, 200, 100, 0], ['1000', '1300']],
    ['Start year', [0, 100, 200, 300], ['1700', '2000']],
  ] as const)('keeps one step between the years when %s is dragged onto the other handle', (name, positions, expected) => {
    mockPointerDragging()
    render(<StatefulYearRange initialValue={[1000, 2000]} />)
    const thumb = screen.getByRole('slider', { name })

    fireEvent.pointerDown(thumb, { clientX: positions[0], pointerId: 1 })
    positions.slice(1).forEach((clientX) => fireEvent.pointerMove(thumb, { clientX, pointerId: 1 }))
    fireEvent.pointerUp(thumb, { pointerId: 1 })

    expect(getYears()).toEqual(expected)
  })

  it('announces only the years each handle can reach', () => {
    render(<YearRangeFilter value={[1000, 1700]} onChange={() => {}} />)
    expect(screen.getByRole('slider', { name: 'Start year' }).getAttribute('aria-valuemax')).toBe('1300')
    expect(screen.getByRole('slider', { name: 'End year' }).getAttribute('aria-valuemin')).toBe('1300')
  })
})
