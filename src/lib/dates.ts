/** Dates are worked out from the real day, never from fixed dates. */

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** A local calendar day as YYYY-MM-DD, with no time zone surprises. */
export function toISODate(date: Date): string {
  const y = date.getFullYear()
  const m = `${date.getMonth() + 1}`.padStart(2, '0')
  const d = `${date.getDate()}`.padStart(2, '0')
  return `${y}-${m}-${d}`
}

export function fromISODate(iso: string): Date {
  const [y, m, d] = iso.split('-').map(Number)
  return new Date(y, (m ?? 1) - 1, d ?? 1)
}

export function isISODate(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value) && !Number.isNaN(fromISODate(value).getTime())
}

export function today(): Date {
  const now = new Date()
  return new Date(now.getFullYear(), now.getMonth(), now.getDate())
}

export function todayISO(): string {
  return toISODate(today())
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date)
  next.setDate(next.getDate() + days)
  return next
}

/** Whole days from today. Negative is in the past. */
export function daysFromToday(iso: string): number {
  const ms = fromISODate(iso).getTime() - today().getTime()
  return Math.round(ms / 86400000)
}

/** "25 Oct" */
export function dayMonth(iso: string): string {
  const d = fromISODate(iso)
  return `${d.getDate()} ${MONTHS[d.getMonth()]}`
}

/** "Sat" */
export function weekday(iso: string): string {
  return WEEKDAYS[fromISODate(iso).getDay()]
}

/** "Today", "Tomorrow, 25 Oct", "Sat, 31 Oct". */
export function plannedWhen(iso: string): string {
  const diff = daysFromToday(iso)
  if (diff === 0) return `Today, ${dayMonth(iso)}`
  if (diff === 1) return `Tomorrow, ${dayMonth(iso)}`
  return `${weekday(iso)}, ${dayMonth(iso)}`
}

/** "Visited today", "Visited yesterday", "Visited 12 Nov". */
export function visitedWhen(iso: string): string {
  const diff = daysFromToday(iso)
  if (diff === 0) return 'Visited today'
  if (diff === -1) return 'Visited yesterday'
  return `Visited ${dayMonth(iso)}`
}

/** Short day for the Pick a day row: "Sat" over "25". */
export function pickerDay(iso: string): { weekday: string; number: string } {
  const d = fromISODate(iso)
  return { weekday: WEEKDAYS[d.getDay()], number: `${d.getDate()}` }
}

/** The next Saturday, never today. */
export function nextSaturday(from: Date = today()): Date {
  const ahead = (6 - from.getDay() + 7) % 7
  return addDays(from, ahead === 0 ? 7 : ahead)
}

/** "Oct 24", used by the weather heading on a trail page. */
export function monthDay(iso: string): string {
  const d = fromISODate(iso)
  return `${MONTHS[d.getMonth()]} ${d.getDate()}`
}

/** "11 AM", "12 PM", "1 PM" for the hourly forecast. */
export function hourLabel(offset: number, from: Date = new Date()): string {
  const d = new Date(from)
  d.setHours(d.getHours() + offset, 0, 0, 0)
  const h = d.getHours()
  const suffix = h < 12 ? 'AM' : 'PM'
  const twelve = h % 12 === 0 ? 12 : h % 12
  return `${twelve} ${suffix}`
}
