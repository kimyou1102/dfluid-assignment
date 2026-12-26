import { describe, expect, it } from 'vitest'
import type { Place } from '../types/place'
import { filterPlaces } from './filterPlaces'

const places: readonly Place[] = [
  { id: 'a', title: 'A', year: 1173, continent: 'europe', description: '', imageSrc: '', imageAlt: '' },
  { id: 'b', title: 'B', year: 1882, continent: 'europe', description: '', imageSrc: '', imageAlt: '' },
  { id: 'c', title: 'C', year: 1935, continent: 'america', description: '', imageSrc: '', imageAlt: '' },
  { id: 'd', title: 'D', year: 1561, continent: 'europe', description: '', imageSrc: '', imageAlt: '' },
]

describe('filterPlaces', () => {
  it('includes both year boundaries and preserves the original order', () => {
    expect(filterPlaces(places, 'all', [1561, 1882]).map((place) => place.id)).toEqual(['b', 'd'])
  })

  it('applies the continent and year conditions together', () => {
    expect(filterPlaces(places, 'europe', [1173, 1561]).map((place) => place.id)).toEqual(['a', 'd'])
    expect(filterPlaces(places, 'america', [1561, 1882])).toEqual([])
  })

  it('supports a single year and a continent with no places', () => {
    expect(filterPlaces(places, 'europe', [1561, 1561]).map((place) => place.id)).toEqual(['d'])
    expect(filterPlaces(places, 'asia', [1000, 2000])).toEqual([])
  })
})
