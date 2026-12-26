import { cleanup, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import { HomePage } from './HomePage'
import { PROFILES } from './constants/profiles'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const expectedSectionTitle = /^Snap photos and share like\s+never before$/

test('chooses the profile order on mount and keeps it until the page remounts', () => {
  const [first, second, third] = PROFILES.map(({ title }) => title)
  const shuffledTitles = [second, third, first]
  const getProfileTitles = () => {
    const profiles = within(screen.getByRole('region', { name: expectedSectionTitle }))
    return profiles.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent)
  }

  const random = vi.spyOn(Math, 'random').mockReturnValue(0)
  const { rerender, unmount } = render(<HomePage />)
  expect(getProfileTitles()).toEqual(shuffledTitles)

  random.mockReturnValue(0.99)
  rerender(<HomePage />)
  expect(getProfileTitles()).toEqual(shuffledTitles)

  unmount()
  render(<HomePage />)
  expect(getProfileTitles()).toEqual([first, second, third])
})

test('filters the places section and restores the full grid from the empty state', () => {
  render(<HomePage />)
  const places = within(screen.getByRole('region', { name: 'Duis tincidunt ut ligula vitae mollis.' }))
  fireEvent.click(places.getByRole('radio', { name: 'America' }))
  expect(places.getByRole('heading', { name: 'US, Fallingwater' })).toBeTruthy()
  expect(places.queryByRole('heading', { name: 'Italy, Pisa' })).toBeNull()

  fireEvent.click(places.getByRole('radio', { name: 'Asia' }))
  expect(places.getByRole('region', { name: 'No places match these filters.' })).toBeTruthy()
  fireEvent.click(places.getByRole('button', { name: 'Reset filters' }))
  expect(places.getAllByRole('article').length).toBe(4)
})
