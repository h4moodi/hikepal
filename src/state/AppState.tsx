import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { TRAILS } from '../data/trails'
import { todayISO } from '../lib/dates'
import * as storage from '../lib/storage'
import {
  DEFAULT_PREFERENCES,
  repairPreferences,
  type Preferences,
} from '../lib/prefs'
import {
  demoTrips,
  newTripId,
  plannedTrips,
  repairTrips,
  totalsOf,
  type Totals,
  type Trip,
} from '../lib/trips'

export type Account = 'none' | 'guest' | 'demo'

export interface ToastMessage {
  id: number
  text: string
  /** An Undo button, shown for eight seconds. */
  undo?: () => void
}

interface AppValue {
  account: Account
  preferences: Preferences
  saved: string[]
  trips: Trip[]
  totals: Totals
  toast: ToastMessage | null

  startGuest: () => void
  startDemo: () => void
  logOut: () => void
  resetEverything: () => void

  setPreferences: (next: Preferences) => void
  toggleSaved: (trailId: string) => void

  planTrip: (trailId: string, date: string) => string
  changeDay: (tripId: string, date: string) => void
  markVisited: (trailId: string) => void
  markTripVisited: (tripId: string) => void
  removeTrip: (tripId: string) => void
  /** Puts a whole earlier trip list back, which is how Undo works. */
  restoreTrips: (snapshot: Trip[]) => void

  showToast: (text: string, undo?: () => void) => void
  dismissToast: () => void
}

const AppContext = createContext<AppValue | null>(null)

function repairAccount(raw: unknown): Account | null {
  return raw === 'guest' || raw === 'demo' || raw === 'none' ? raw : null
}

function repairSaved(raw: unknown): string[] | null {
  if (!Array.isArray(raw)) return null
  const known = new Set(TRAILS.map((trail) => trail.id))
  return raw.filter((id): id is string => typeof id === 'string' && known.has(id))
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [account, setAccount] = useState<Account>(() =>
    storage.read<Account>('account', 'none', repairAccount),
  )
  const [preferences, setPreferencesState] = useState<Preferences>(() =>
    storage.read<Preferences>('preferences', DEFAULT_PREFERENCES, repairPreferences),
  )
  const [saved, setSaved] = useState<string[]>(() => storage.read<string[]>('saved', [], repairSaved))
  const [trips, setTrips] = useState<Trip[]>(() => storage.read<Trip[]>('trips', [], repairTrips))
  const [toast, setToast] = useState<ToastMessage | null>(null)
  const toastTimer = useRef<number | null>(null)
  const toastId = useRef(0)

  useEffect(() => storage.write('account', account), [account])
  useEffect(() => storage.write('preferences', preferences), [preferences])
  useEffect(() => storage.write('saved', saved), [saved])
  useEffect(() => storage.write('trips', trips), [trips])

  const dismissToast = useCallback(() => {
    if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    toastTimer.current = null
    setToast(null)
  }, [])

  const showToast = useCallback(
    (text: string, undo?: () => void) => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
      toastId.current += 1
      setToast({ id: toastId.current, text, undo })
      toastTimer.current = window.setTimeout(() => setToast(null), 8000)
    },
    [],
  )

  useEffect(
    () => () => {
      if (toastTimer.current !== null) window.clearTimeout(toastTimer.current)
    },
    [],
  )

  const startGuest = useCallback(() => {
    setAccount('guest')
  }, [])

  const startDemo = useCallback(() => {
    setAccount('demo')
    setTrips((current) => (current.length > 0 ? current : demoTrips()))
  }, [])

  const logOut = useCallback(() => {
    setAccount('none')
  }, [])

  const resetEverything = useCallback(() => {
    storage.clearAll()
    setAccount('none')
    setPreferencesState(DEFAULT_PREFERENCES)
    setSaved([])
    setTrips([])
  }, [])

  const setPreferences = useCallback((next: Preferences) => setPreferencesState(next), [])

  const toggleSaved = useCallback((trailId: string) => {
    setSaved((current) =>
      current.includes(trailId) ? current.filter((id) => id !== trailId) : [...current, trailId],
    )
  }, [])

  const planTrip = useCallback((trailId: string, date: string) => {
    const id = newTripId()
    setTrips((current) => [...current, { id, trailId, date, status: 'planned' as const }])
    return id
  }, [])

  const changeDay = useCallback((tripId: string, date: string) => {
    setTrips((current) => current.map((trip) => (trip.id === tripId ? { ...trip, date } : trip)))
  }, [])

  const markTripVisited = useCallback((tripId: string) => {
    const date = todayISO()
    setTrips((current) =>
      current.map((trip) =>
        trip.id === tripId ? { ...trip, status: 'visited' as const, date } : trip,
      ),
    )
  }, [])

  /**
   * Marking a trail as visited moves its soonest planned trip rather than
   * adding a second one. With nothing planned, it adds a visit for today.
   */
  const markVisited = useCallback((trailId: string) => {
    const todayIso = todayISO()
    setTrips((current) => {
      const soonest = plannedTrips(current).find((trip) => trip.trailId === trailId)
      if (soonest) {
        return current.map((trip) =>
          trip.id === soonest.id ? { ...trip, status: 'visited' as const, date: todayIso } : trip,
        )
      }
      return [...current, { id: newTripId(), trailId, date: todayIso, status: 'visited' as const }]
    })
  }, [])

  const removeTrip = useCallback((tripId: string) => {
    setTrips((current) => current.filter((trip) => trip.id !== tripId))
  }, [])

  const restoreTrips = useCallback((snapshot: Trip[]) => setTrips(snapshot), [])

  const totals = useMemo(() => totalsOf(trips), [trips])

  const value = useMemo<AppValue>(
    () => ({
      account,
      preferences,
      saved,
      trips,
      totals,
      toast,
      startGuest,
      startDemo,
      logOut,
      resetEverything,
      setPreferences,
      toggleSaved,
      planTrip,
      changeDay,
      markVisited,
      markTripVisited,
      removeTrip,
      restoreTrips,
      showToast,
      dismissToast,
    }),
    [
      account,
      preferences,
      saved,
      trips,
      totals,
      toast,
      startGuest,
      startDemo,
      logOut,
      resetEverything,
      setPreferences,
      toggleSaved,
      planTrip,
      changeDay,
      markVisited,
      markTripVisited,
      removeTrip,
      restoreTrips,
      showToast,
      dismissToast,
    ],
  )

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppValue {
  const value = useContext(AppContext)
  if (!value) throw new Error('useApp was called outside AppProvider')
  return value
}
