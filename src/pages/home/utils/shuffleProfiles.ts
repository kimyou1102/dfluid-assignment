import type { Profile } from '../types/profile'

export function shuffleProfiles(
  profiles: readonly Profile[],
  random: () => number = Math.random,
): Profile[] {
  const orderedProfiles = [...profiles]

  for (let index = orderedProfiles.length - 1; index > 0; index--) {
    const swapIndex = Math.floor(random() * (index + 1))
    const profile = orderedProfiles[index]
    orderedProfiles[index] = orderedProfiles[swapIndex]
    orderedProfiles[swapIndex] = profile
  }

  return orderedProfiles
}
