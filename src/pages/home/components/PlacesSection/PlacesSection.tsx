import styled from '@emotion/styled'
import { useId, useRef, useState } from 'react'
import { PLACES_SECTION_TITLE } from '../../constants/places'
import type { ContinentFilterValue, Place, YearRange } from '../../types/place'
import { filterPlaces } from '../../utils/filterPlaces'
import { ContinentFilter } from '../ContinentFilter/ContinentFilter'
import { PlaceGrid } from '../PlaceGrid/PlaceGrid'
import { PLACE_CARD_MIN_HEIGHT } from '../PlaceCard/PlaceCard'
import { MAX_YEAR, MIN_YEAR, YearRangeFilter } from '../YearRangeFilter/YearRangeFilter'

interface PlacesSectionProps {
  places: readonly Place[]
}

const DEFAULT_YEAR_RANGE: YearRange = [MIN_YEAR, MAX_YEAR]

export function PlacesSection({ places }: PlacesSectionProps) {
  const titleId = useId()
  const filtersRef = useRef<HTMLDivElement>(null)
  const [continent, setContinent] = useState<ContinentFilterValue>('all')
  const [yearRange, setYearRange] = useState<YearRange>(DEFAULT_YEAR_RANGE)
  const filteredPlaces = filterPlaces(places, continent, yearRange)

  function resetFilters() {
    setContinent('all')
    setYearRange(DEFAULT_YEAR_RANGE)
    filtersRef.current?.querySelector<HTMLInputElement>('input[value="all"]')?.focus()
  }

  return (
    <S_PlacesSection aria-labelledby={titleId}>
      <S_SectionContent>
        <S_SectionTitle id={titleId}>{PLACES_SECTION_TITLE}</S_SectionTitle>
        <S_Filters ref={filtersRef}>
          <ContinentFilter value={continent} onChange={setContinent} />
          <YearRangeFilter value={yearRange} onChange={setYearRange} />
        </S_Filters>
        <S_Results>
          <S_ResultsAnnouncement role="status">
            {filteredPlaces.length} {filteredPlaces.length === 1 ? 'place' : 'places'} found
          </S_ResultsAnnouncement>
          {filteredPlaces.length > 0 ? (
            <PlaceGrid places={filteredPlaces} />
          ) : (
            <S_EmptyResult aria-label="No places match these filters." role="region">
              <S_EmptyTitle>No places match these filters.</S_EmptyTitle>
              <S_ResetButton type="button" onClick={resetFilters}>Reset filters</S_ResetButton>
            </S_EmptyResult>
          )}
        </S_Results>
      </S_SectionContent>
    </S_PlacesSection>
  )
}

const S_PlacesSection = styled.section({
  paddingBlock: 'clamp(3rem, 8vw, 7.5rem)',
  backgroundColor: 'var(--color-page)',
})

const S_SectionContent = styled.div({
  boxSizing: 'border-box',
  width: '100%',
  maxWidth: 'var(--page-max-width)',
  marginInline: 'auto',
  paddingInline: 'var(--page-gutter)',
})

const S_SectionTitle = styled.h2({
  margin: 0,
  fontFamily: 'var(--font-exo)',
  fontSize: 'var(--section-title-size)',
  fontWeight: 'var(--font-regular)',
  lineHeight: 'var(--section-title-line-height)',
  letterSpacing: 'var(--text-tracking)',
})

const S_Filters = styled.div({
  display: 'flex',
  alignItems: 'center',
  flexWrap: 'wrap',
  gap: 20,
  marginTop: '3.6875rem',

  '@media (max-width: 640px)': {
    marginTop: '2rem',
  },
})

const S_Results = styled.div({
  marginTop: '1.5rem',
})

const S_ResultsAnnouncement = styled.p({
  margin: '0 0 1.25rem',
  color: 'var(--color-ink)',
  fontFamily: 'var(--font-montserrat)',
  fontSize: 'var(--link-text-size)',
  fontWeight: 'var(--font-bold)',
  lineHeight: 'var(--link-text-line-height)',
})

const S_EmptyResult = styled.div({
  boxSizing: 'border-box',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
  gap: 20,
  minHeight: PLACE_CARD_MIN_HEIGHT,
  padding: 24,
  borderRadius: 10,
  backgroundColor: 'var(--color-card)',
  textAlign: 'center',
})

const S_EmptyTitle = styled.p({
  margin: 0,
  fontSize: 'var(--link-text-size)',
  fontWeight: 'var(--font-bold)',
})

const S_ResetButton = styled.button({
  padding: '10px 20px',
  border: '1px solid var(--color-ink)',
  borderRadius: 999,
  backgroundColor: 'var(--color-ink)',
  color: 'var(--color-page)',
  fontFamily: 'var(--font-exo)',
  fontSize: 'var(--control-text-size)',
  cursor: 'pointer',

  '&:focus-visible': {
    outline: '2px solid var(--color-accent-strong)',
    outlineOffset: 3,
  },
})
