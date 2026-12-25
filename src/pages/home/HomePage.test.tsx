import { cleanup, render, screen, within } from '@testing-library/react'
import { afterEach, expect, test, vi } from 'vitest'
import profileOnePhoto from '../../../assets/profile-1.png'
import profileTwoPhoto from '../../../assets/profile-2.png'
import profileThreePhoto from '../../../assets/profile-3.png'
import { HomePage } from './HomePage'

afterEach(() => {
  cleanup()
  vi.restoreAllMocks()
})

const expectedCards = [
  {
    title: 'Sed ut perspiciatis',
    description: 'Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem.',
    photo: profileOnePhoto,
  },
  {
    title: 'Lorem ipsum dolor',
    description: 'Amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis.',
    photo: profileTwoPhoto,
  },
  {
    title: 'Nemo enim ipsam',
    description: 'Consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem ipsum quia dolor.',
    photo: profileThreePhoto,
  },
]

const expectedSectionTitle = /^Snap photos and share like\s+never before$/

test('shows the design copy with the matching profile photos and placeholder links', () => {
  render(<HomePage />)

  const profiles = within(screen.getByRole('region', { name: expectedSectionTitle }))
  const heading = profiles.getByRole('heading', { level: 1, name: expectedSectionTitle })
  expect(heading.textContent).toBe('Snap photos and share like\nnever before')
  expect(profiles.getAllByRole('listitem')).toHaveLength(3)

  for (const { title, description, photo } of expectedCards) {
    const link = profiles.getByRole('link', { name: `Learn more about ${title}` })
    const card = link.closest('li')

    expect(link.getAttribute('href')).toBe('/')
    expect(card?.querySelector('h2')?.textContent).toBe(title)
    expect(card?.querySelector('p')?.textContent).toBe(description)
    expect(card?.querySelector('img')?.getAttribute('src')).toBe(photo)
  }
})

test('chooses the profile order on mount and keeps it until the page remounts', () => {
  const [first, second, third] = expectedCards
  const shuffledTitles = [second.title, third.title, first.title]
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
  expect(getProfileTitles()).toEqual([first.title, second.title, third.title])
})
