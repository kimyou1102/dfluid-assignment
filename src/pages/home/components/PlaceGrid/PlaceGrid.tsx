import styled from '@emotion/styled'
import type { Place } from '../../types/place'
import { PlaceCard } from '../PlaceCard/PlaceCard'

interface PlaceGridProps {
  places: readonly Place[]
}

export function PlaceGrid({ places }: PlaceGridProps) {
  return (
    <S_PlaceGrid>
      {places.map((place) => <PlaceCard key={place.id} place={place} />)}
    </S_PlaceGrid>
  )
}

const S_PlaceGrid = styled.div({
  display: 'grid',
  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
  gap: 'var(--grid-gap)',

  '@media (max-width: 1199px)': {
    gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
  },

  '@media (max-width: 639px)': {
    gridTemplateColumns: 'minmax(0, 1fr)',
  },
})
