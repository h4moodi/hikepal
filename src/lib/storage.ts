/**
 * localStorage that cannot break the app. Anything damaged, older or written by
 * something else is thrown away and the fallback is used instead.
 */
const PREFIX = 'hikepal.v1.'

export function read<T>(key: string, fallback: T, repair: (raw: unknown) => T | null): T {
  try {
    const raw = window.localStorage.getItem(PREFIX + key)
    if (raw === null) return fallback
    const parsed: unknown = JSON.parse(raw)
    const fixed = repair(parsed)
    return fixed === null ? fallback : fixed
  } catch {
    return fallback
  }
}

export function write(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(PREFIX + key, JSON.stringify(value))
  } catch {
    /* A full or blocked store must never stop the app. */
  }
}

export function clearAll(): void {
  try {
    const doomed: string[] = []
    for (let i = 0; i < window.localStorage.length; i += 1) {
      const key = window.localStorage.key(i)
      if (key && key.startsWith(PREFIX)) doomed.push(key)
    }
    doomed.forEach((key) => window.localStorage.removeItem(key))
  } catch {
    /* Nothing to do. */
  }
}
