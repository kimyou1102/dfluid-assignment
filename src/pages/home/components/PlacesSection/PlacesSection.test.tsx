import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'
import type { Place } from '../../types/place'
import { PlacesSection } from './PlacesSection'

afterEach(cleanup)

const places: readonly Place[] = [
  { id: 'first', title: 'First place', year: 1000, continent: 'europe', description: '', imageSrc: '/first.png', imageAlt: '' },
  { id: 'second', title: 'Second place', year: 1500, continent: 'europe', description: '', imageSrc: '/second.png', imageAlt: '' },
  { id: 'last', title: 'Last place', year: 2000, continent: 'america', description: '', imageSrc: '/last.png', imageAlt: '' },
]

describe('PlacesSection filters', () => {
  it('updates results when a continent is selected', () => {
    render(<PlacesSection places={places} />)
    expect(screen.getByRole('status').textContent).toBe('3 places found')
    fireEvent.click(screen.getByRole('radio', { name: 'Europe' }))
    expect(screen.getByRole('status').textContent).toBe('2 places found')
    fireEvent.click(screen.getByRole('radio', { name: 'America' }))
    expect(screen.getByRole('status').textContent).toBe('1 place found')
    fireEvent.click(screen.getByRole('radio', { name: 'Europe' }))
    expect(screen.getByRole<HTMLInputElement>('radio', { name: 'Europe' }).checked).toBe(true)
    expect(screen.getByRole('heading', { name: 'First place' })).toBeTruthy()
    expect(screen.queryByRole('heading', { name: 'Last place' })).toBeNull()
  })

  it('updates the results when the end year is changed with the keyboard', () => {
    render(<PlacesSection places={places} />)
    const end = screen.getByRole('slider', { name: 'End year' })
    end.focus()
    fireEvent.keyDown(end, { key: 'ArrowLeft' })
    expect(end.getAttribute('aria-valuenow')).toBe('1700')
    expect(screen.queryByRole('heading', { name: 'Last place' })).toBeNull()
    expect(screen.getByRole('heading', { name: 'Second place' })).toBeTruthy()
  })

  it('keeps both filters when there are no results and resets them together', () => {
    render(<PlacesSection places={places} />)
    fireEvent.click(screen.getByRole('radio', { name: 'America' }))
    const end = screen.getByRole('slider', { name: 'End year' })
    end.focus()
    fireEvent.keyDown(end, { key: 'ArrowLeft' })
    const empty = screen.getByRole('region', { name: 'No places match these filters.' })
    expect(screen.getByRole('status').textContent).toBe('0 places found')
    expect(within(empty).getByRole('button', { name: 'Reset filters' })).toBeTruthy()
    expect(screen.getByRole<HTMLInputElement>('radio', { name: 'America' }).checked).toBe(true)
    fireEvent.click(within(empty).getByRole('button', { name: 'Reset filters' }))
    expect(screen.getByRole('status').textContent).toBe('3 places found')
    const all = screen.getByRole<HTMLInputElement>('radio', { name: 'All' })
    expect(all.checked).toBe(true)
    expect(document.activeElement).toBe(all)
    expect(screen.getByRole('slider', { name: 'End year' }).getAttribute('aria-valuenow')).toBe('2000')
    expect(screen.getByRole('heading', { name: 'Last place' })).toBeTruthy()
  })
})
