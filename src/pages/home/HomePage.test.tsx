import { cleanup, render, screen, within } from '@testing-library/react'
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
