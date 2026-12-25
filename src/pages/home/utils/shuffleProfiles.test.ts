import { expect, test } from 'vitest'
import type { Profile } from '../types/profile'
import { shuffleProfiles } from './shuffleProfiles'

const profiles: readonly Profile[] = Object.freeze(
  ['1', '2', '3'].map((id) => ({
    id,
    title: `Profile ${id}`,
    description: `About profile ${id}`,
    imageSrc: `/profile-${id}.png`,
    imageAlt: '',
    learnMoreHref: '/',
  })),
)

test('shuffles whole profiles without changing the source order', () => {
  const shuffled = shuffleProfiles(profiles, () => 0)

  expect(shuffled.map(({ id }) => id)).toEqual(['2', '3', '1'])
  expect(shuffled[0]).toBe(profiles[1])
  expect(shuffled[1]).toBe(profiles[2])
  expect(shuffled[2]).toBe(profiles[0])
  expect(profiles.map(({ id }) => id)).toEqual(['1', '2', '3'])
})

test('allows the shuffle to produce the original ordering', () => {
  expect(shuffleProfiles(profiles, () => 0.99)).toEqual(profiles)
})
