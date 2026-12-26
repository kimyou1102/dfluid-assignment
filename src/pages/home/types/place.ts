export type Continent = 'asia' | 'europe' | 'america' | 'oceania'
export type ContinentFilterValue = 'all' | Continent
export type YearRange = readonly [number, number]

export interface Place {
  id: string
  title: string
  year: number
  continent: Continent
  description: string
  imageSrc: string
  imageSrcSet?: string
  imageAlt: string
}
