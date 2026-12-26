import styled from '@emotion/styled'
import { useState } from 'react'
import type { Profile } from '../../types/profile'
import { shuffleProfiles } from '../../utils/shuffleProfiles'
import { ProfileCard } from '../ProfileCard/ProfileCard'

interface ProfileGridProps {
  profiles: readonly Profile[]
}

export function ProfileGrid({ profiles }: ProfileGridProps) {
  const [orderedProfiles] = useState(() => shuffleProfiles(profiles))

  return (
    <S_ProfileGrid role="list">
      {orderedProfiles.map((profile) => (
        <ProfileCard key={profile.id} profile={profile} />
      ))}
    </S_ProfileGrid>
  )
}

const S_ProfileGrid = styled.ul({
  display: 'grid',
  gridTemplateColumns: 'minmax(0, 1fr)',
  gap: '2rem var(--grid-gap)',
  margin: 'clamp(2.5rem, 8vw, 4.375rem) 0 0',
  padding: 0,
  listStyle: 'none',

  '@media (min-width: 640px)': {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },

  '@media (min-width: 1024px)': {
    gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
  },
})
