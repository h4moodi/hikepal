import { TRAILS, trailById } from '../data/trails'
import { addDays, daysFromToday, isISODate, nextSaturday, toISODate, today } from './dates'

export type TripStatus = 'planned' | 'visited'

export interface Trip {
  id: string
  trailId: string
  /** YYYY-MM-DD, worked out from the real day. */
  date: string
  status: TripStatus
}

export function newTripId(): string {
  try {
    return crypto.randomUUID()
  } catch {
    return `trip-${Date.now()}-${Math.round(Math.random() * 1e6)}`
  }
}

/** Only trips pointing at a trail that still exists survive a reload. */
export function repairTrips(raw: unknown): Trip[] | null {
  if (!Array.isArray(raw)) return null
  const known = new Set(TRAILS.map((trail) => trail.id))
  const trips = raw.flatMap((item): Trip[] => {
    if (typeof item !== 'object' || item === null) return []
    const value = item as Record<string, unknown>
    if (typeof value.trailId !== 'string' || !known.has(value.trailId)) return []
    if (!isISODate(value.date)) return []
    if (value.status !== 'planned' && value.status !== 'visited') return []
    return [
      {
        id: typeof value.id === 'string' && value.id ? value.id : newTripId(),
        trailId: value.trailId,
        date: value.date,
        status: value.status,
      },
    ]
  })
  return trips
}

/**
 * The demo account starts with one planned trip and three visited ones, so
 * My Trips has something in it. Get Started starts with none.
 */
export function demoTrips(): Trip[] {
  const base = today()
  return [
    { id: newTripId(), trailId: 'alpine-lake', date: toISODate(nextSaturday(base)), status: 'planned' },
    { id: newTripId(), trailId: 'cathedral-grove', date: toISODate(addDays(base, -8)), status: 'visited' },
    { id: newTripId(), trailId: 'gull-point', date: toISODate(addDays(base, -26)), status: 'visited' },
    { id: newTripId(), trailId: 'fern-hollow', date: toISODate(addDays(base, -47)), status: 'visited' },
  ]
}

export interface Totals {
  trails: number
  km: number
}

/** Counted from the trips that were walked, never from a fixed number. */
export function totalsOf(trips: Trip[]): Totals {
  const visited = trips.filter((trip) => trip.status === 'visited')
  const km = visited.reduce((sum, trip) => sum + (trailById(trip.trailId)?.km ?? 0), 0)
  return { trails: visited.length, km: Math.round(km * 10) / 10 }
}

export function plannedTrips(trips: Trip[]): Trip[] {
  return trips
    .filter((trip) => trip.status === 'planned')
    .sort((a, b) => a.date.localeCompare(b.date))
}

export function visitedTrips(trips: Trip[]): Trip[] {
  return trips
    .filter((trip) => trip.status === 'visited')
    .sort((a, b) => b.date.localeCompare(a.date))
}

/** The soonest planned trip for a trail, if there is one. */
export function nextPlannedFor(trips: Trip[], trailId: string): Trip | undefined {
  return plannedTrips(trips).find((trip) => trip.trailId === trailId)
}

/** A trail cannot be planned twice for the same day. */
export function isPlannedOn(trips: Trip[], trailId: string, date: string): boolean {
  return trips.some(
    (trip) => trip.status === 'planned' && trip.trailId === trailId && trip.date === date,
  )
}

export function statusOfTrail(trips: Trip[], trailId: string): TripStatus | 'none' {
  if (trips.some((trip) => trip.status === 'planned' && trip.trailId === trailId)) return 'planned'
  if (trips.some((trip) => trip.status === 'visited' && trip.trailId === trailId)) return 'visited'
  return 'none'
}

/** Planned trips in the past are still planned, but they sort last. */
export function isOverdue(trip: Trip): boolean {
  return trip.status === 'planned' && daysFromToday(trip.date) < 0
}
