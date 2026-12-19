import { TRAILS } from './trails'
import type { Trail } from './types'

/**
 * Every screen asks this module for trails, so none of them knows where the
 * data comes from. It waits 600 ms, which makes the loading state real.
 */
const DELAY_MS = 600

let errorDemoUsed = false

/** `/explore?demo=error` fails once, then Try again recovers. */
export function armErrorDemo(): void {
  errorDemoUsed = false
}

export function loadTrails(options: { demoError?: boolean } = {}): Promise<Trail[]> {
  const shouldFail = Boolean(options.demoError) && !errorDemoUsed
  return new Promise((resolve, reject) => {
    window.setTimeout(() => {
      if (shouldFail) {
        errorDemoUsed = true
        reject(new Error('Demonstration failure'))
        return
      }
      resolve(TRAILS)
    }, DELAY_MS)
  })
}

export function loadTrail(id: string): Promise<Trail | undefined> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(TRAILS.find((trail) => trail.id === id)), DELAY_MS)
  })
}
