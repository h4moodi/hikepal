import type { Level, Outdoor, Trail } from '../data/types'
import { t } from '../i18n'

export type SkyChoice = 'sunny' | 'cloudy' | 'any'

export interface Preferences {
  maxKm: number
  pace: Level
  outdoors: Outdoor[]
  sky: SkyChoice
}

/** The starting values, as in the Figma. Skip uses these too. */
export const DEFAULT_PREFERENCES: Preferences = {
  maxKm: 12,
  pace: 'Moderate',
  outdoors: ['forest', 'mountain'],
  sky: 'sunny',
}

export const LEVELS: Level[] = ['Easy', 'Moderate', 'Hard']
export const OUTDOORS: Outdoor[] = ['forest', 'mountain', 'lake', 'coast', 'desert']
export const SKY_CHOICES: SkyChoice[] = ['sunny', 'cloudy', 'any']

export const MIN_KM = 1
export const MAX_KM = 30

/** Repairs anything read back from this device. */
export function repairPreferences(raw: unknown): Preferences | null {
  if (typeof raw !== 'object' || raw === null) return null
  const value = raw as Partial<Record<keyof Preferences, unknown>>
  const maxKm =
    typeof value.maxKm === 'number' && Number.isFinite(value.maxKm)
      ? Math.min(MAX_KM, Math.max(MIN_KM, Math.round(value.maxKm)))
      : DEFAULT_PREFERENCES.maxKm
  const pace = LEVELS.includes(value.pace as Level) ? (value.pace as Level) : DEFAULT_PREFERENCES.pace
  const outdoors = Array.isArray(value.outdoors)
    ? (value.outdoors.filter((o): o is Outdoor => OUTDOORS.includes(o as Outdoor)) as Outdoor[])
    : DEFAULT_PREFERENCES.outdoors
  const sky = SKY_CHOICES.includes(value.sky as SkyChoice)
    ? (value.sky as SkyChoice)
    : DEFAULT_PREFERENCES.sky
  return { maxKm, pace, outdoors: [...new Set(outdoors)], sky }
}

export type Criterion = 'distance' | 'pace' | 'outdoors' | 'weather'

export interface Match {
  score: number
  met: Criterion[]
  /** "A perfect match for you", or why it is suggested. */
  reason: string
}

function skyFits(trailSky: Trail['sky'], choice: SkyChoice): boolean {
  if (choice === 'any') return true
  if (choice === 'sunny') return trailSky === 'sunny'
  return trailSky === 'cloudy' || trailSky === 'partly-cloudy'
}

/** One point for each of the four things that can suit a person. */
export function matchTrail(trail: Trail, prefs: Preferences): Match {
  const met: Criterion[] = []
  if (trail.km <= prefs.maxKm) met.push('distance')
  if (trail.level === prefs.pace) met.push('pace')
  if (prefs.outdoors.length === 0 || trail.outdoors.some((o) => prefs.outdoors.includes(o)))
    met.push('outdoors')
  if (skyFits(trail.sky, prefs.sky)) met.push('weather')

  return { score: met.length, met, reason: reasonFor(met) }
}

function reasonFor(met: Criterion[]): string {
  if (met.length === 4) return t.match.perfect
  if (met.length === 0) return t.match.none
  const words = met.map((c) => t.match.criteria[c])
  return t.match.reason(joinWords(words))
}

/** "pace and weather", "distance, pace and weather". No middle dots. */
export function joinWords(words: readonly string[]): string {
  if (words.length <= 1) return words[0] ?? ''
  return `${words.slice(0, -1).join(', ')} and ${words[words.length - 1]}`
}

/** Preferences change the order, they never hide a trail. */
export function sortByMatch(trails: Trail[], prefs: Preferences): { trail: Trail; match: Match }[] {
  return trails
    .map((trail) => ({ trail, match: matchTrail(trail, prefs) }))
    .sort((a, b) => b.match.score - a.match.score || b.trail.rating - a.trail.rating)
}

/** Kinds of outdoors the person picked that no trail here offers. */
export function missingOutdoors(trails: Trail[], prefs: Preferences): Outdoor[] {
  return prefs.outdoors.filter((kind) => !trails.some((trail) => trail.outdoors.includes(kind)))
}
