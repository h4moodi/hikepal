export type Level = 'Easy' | 'Moderate' | 'Hard'

export type Outdoor = 'forest' | 'mountain' | 'lake' | 'coast' | 'desert'

export type Sky = 'sunny' | 'partly-cloudy' | 'cloudy'

export type PhotoKey =
  | 'welcome'
  | 'ridge'
  | 'redwoods'
  | 'redwoods-hiker'
  | 'lake'
  | 'coast'
  | 'desert'

/** A trail area, used by the Choose an area popup. */
export type Area = 'Mount Tamalpais' | 'Muir Woods' | 'Marin Watershed' | 'Muir Beach' | 'Marin Headlands'

export interface ForecastHour {
  /** Offset in whole hours from now. 0 is "Now". */
  offset: number
  tempC: number
  sky: Sky
}

export interface Trail {
  id: string
  name: string
  park: string
  area: Area
  km: number
  climbM: number
  hours: number
  level: Level
  outdoors: Outdoor[]
  rating: number
  reviews: number
  sky: Sky
  tempC: number
  awayKm: number
  /** Short warm heading for the description block. */
  heading: string
  description: string
  facts: { shape: string; outdoors: string; dogs: string }
  forecast: ForecastHour[]
  photos: PhotoKey[]
  /** Which drawn route to show on the illustrated map. */
  route: 'loop' | 'out-and-back' | 'figure-eight' | 'ridge-line' | 'shore' | 'ascent' | 'short-loop'
  /** Where the trail sits on the illustrated map, as a percentage of its box. */
  pin: { x: number; y: number }
}
