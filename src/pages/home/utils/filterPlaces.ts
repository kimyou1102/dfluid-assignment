import type { ContinentFilterValue, Place, YearRange } from '../types/place'

export function filterPlaces(places: readonly Place[], continent: ContinentFilterValue, [start, end]: YearRange): Place[] {
  return places.filter((place) =>
    (continent === 'all' || place.continent === continent) && place.year >= start && place.year <= end,
  )
}
