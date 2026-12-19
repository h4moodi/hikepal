import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Check, Crosshair, DotsThreeVertical, Flag, SlidersHorizontal } from '@phosphor-icons/react'
import { Button } from '../components/Button'
import { Photo } from '../components/Photo'
import { PickDayPopup } from '../components/PickDayPopup'
import { Popup } from '../components/Popup'
import { TabBar } from '../components/TabBar'
import { TrailMap, type MapPinData } from '../components/TrailMap'
import { EmptyState } from '../components/States'
import { usePage } from '../components/usePage'
import { trailById } from '../data/trails'
import { plannedWhen, visitedWhen } from '../lib/dates'
import { plannedTrips, visitedTrips, type Trip } from '../lib/trips'
import { useApp } from '../state/AppState'
import { t } from '../i18n'

type Side = 'planned' | 'visited'

export function Trips() {
  const titleRef = usePage(t.trips.title)
  const navigate = useNavigate()
  const [params, setParams] = useSearchParams()
  const { trips, totals, markTripVisited, changeDay, removeTrip, showToast, restoreTrips } = useApp()

  const side: Side = params.get('show') === 'visited' ? 'visited' : 'planned'
  const [selected, setSelected] = useState<string | null>(params.get('trip'))
  const [menuFor, setMenuFor] = useState<Trip | null>(null)
  const [dayFor, setDayFor] = useState<Trip | null>(null)
  const [removeFor, setRemoveFor] = useState<Trip | null>(null)

  useEffect(() => {
    const trip = params.get('trip')
    if (trip) setSelected(trip)
  }, [params])

  const shown = useMemo(
    () => (side === 'planned' ? plannedTrips(trips) : visitedTrips(trips)),
    [trips, side],
  )

  const pins: MapPinData[] = useMemo(
    () =>
      shown.flatMap((trip) => {
        const trail = trailById(trip.trailId)
        if (!trail) return []
        return [
          {
            id: trip.id,
            x: trail.pin.x,
            y: trail.pin.y,
            kind: trip.status,
            label: t.map.pin(
              trail.name,
              trail.km,
              trip.status === 'visited' ? visitedWhen(trip.date) : plannedWhen(trip.date),
            ),
          },
        ]
      }),
    [shown],
  )

  const selectedTrip = shown.find((trip) => trip.id === selected) ?? null
  const selectedTrail = selectedTrip ? trailById(selectedTrip.trailId) : null

  function setSide(next: Side) {
    const nextParams = new URLSearchParams(params)
    nextParams.set('show', next)
    nextParams.delete('trip')
    setParams(nextParams, { replace: true })
    setSelected(null)
  }

  return (
    <div className="min-h-dvh pb-tabbar">
      <header className="px-side pt-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h1 ref={titleRef} tabIndex={-1} className="text-title font-bold text-ink outline-offset-4">
              {t.trips.title}
            </h1>
            <p className="mt-1 text-body font-semibold text-green">
              {t.trips.totals(totals.trails, totals.km)}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/preferences?from=filter')}
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-surface text-ink shadow-card hover:bg-white-hover active:bg-white-press"
          >
            <SlidersHorizontal size={20} weight="light" aria-hidden />
            <span className="sr-only">{t.trips.filter}</span>
          </button>
        </div>

        <div className="mt-4 flex gap-3" role="group" aria-label={t.trips.sheetLabel}>
          {(['visited', 'planned'] as Side[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => setSide(value)}
              aria-pressed={side === value}
              className={[
                'flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-[14px] px-3 text-body font-semibold transition-colors duration-150',
                side === value
                  ? 'bg-green text-surface'
                  : 'border border-rule bg-surface text-ink hover:bg-white-hover active:bg-white-press',
              ].join(' ')}
            >
              {value === 'visited' ? (
                <Check size={18} weight="bold" aria-hidden />
              ) : (
                <Flag size={18} weight="fill" aria-hidden />
              )}
              {value === 'visited' ? t.trips.visited : t.trips.planned}
            </button>
          ))}
        </div>
      </header>

      <main id="main">
        <div className="relative mt-4">
          <TrailMap
            pins={pins}
            selectedPin={selected}
            onSelectPin={(id) => setSelected((current) => (current === id ? null : id))}
            className="h-[272px] w-full"
          >
            <ul className="absolute left-3 top-3 flex gap-2 rounded-full bg-surface px-3 py-2 shadow-card">
              <li className="flex items-center gap-1.5 text-label text-ink">
                <Check size={14} weight="bold" className="text-green" aria-hidden />
                {t.trips.visited}
              </li>
              <li className="flex items-center gap-1.5 text-label text-ink">
                <Flag size={14} weight="fill" className="text-orange-press" aria-hidden />
                {t.trips.planned}
              </li>
            </ul>

            <button
              type="button"
              onClick={() => setSelected(null)}
              className="absolute bottom-10 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink shadow-float hover:bg-white-hover active:bg-white-press"
            >
              <Crosshair size={20} weight="light" aria-hidden />
              <span className="sr-only">{t.map.recenter}</span>
            </button>

            {selectedTrip && selectedTrail ? (
              <p
                className="pointer-events-none absolute max-w-[62%] -translate-x-1/2 -translate-y-[150%] rounded-[14px] bg-surface px-3 py-2 shadow-float"
                style={{
                  left: `${Math.min(78, Math.max(32, selectedTrail.pin.x))}%`,
                  top: `${selectedTrail.pin.y}%`,
                }}
              >
                <span className="block text-label font-bold text-ink">{selectedTrail.name}</span>
                <span className="block text-label text-ink-soft">
                  {selectedTrip.status === 'visited'
                    ? visitedWhen(selectedTrip.date)
                    : plannedWhen(selectedTrip.date)}
                  , {selectedTrail.km} km
                </span>
              </p>
            ) : null}
          </TrailMap>
        </div>

        <section className="relative -mt-6 rounded-t-[28px] bg-surface px-side pb-8 pt-3 shadow-sheet">
          <span aria-hidden className="mx-auto mb-4 block h-1 w-10 rounded-full bg-rule" />
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-section font-bold text-ink">
              {side === 'planned' ? t.trips.plannedHeading : t.trips.visitedHeading}
            </h2>
            <span className="text-label font-semibold text-green">
              {side === 'planned'
                ? t.trips.plannedCount(shown.length)
                : t.trips.visitedCount(shown.length)}
            </span>
          </div>

          {shown.length === 0 ? (
            <div className="mt-4">
              <EmptyState
                title={side === 'planned' ? t.trips.emptyPlannedTitle : t.trips.emptyVisitedTitle}
                body={side === 'planned' ? t.trips.emptyPlannedBody : t.trips.emptyVisitedBody}
                action={
                  <Button tone="green" onClick={() => navigate('/explore')}>
                    {side === 'planned' ? t.trips.emptyPlannedAction : t.trips.emptyVisitedAction}
                  </Button>
                }
              />
            </div>
          ) : (
            <ul className="mt-4 flex flex-col gap-3">
              {shown.map((trip) => {
                const trail = trailById(trip.trailId)
                if (!trail) return null
                return (
                  <li
                    key={trip.id}
                    className="flex items-center gap-3 rounded-[20px] border border-rule bg-surface p-3"
                  >
                    <button
                      type="button"
                      onClick={() => navigate(`/trail/${trail.id}`, { state: { from: 'trips' } })}
                      className="flex flex-1 items-center gap-3 text-left"
                    >
                      <Photo
                        kind={trail.photos[0]}
                        alt=""
                        className="h-[64px] w-[64px] shrink-0 rounded-[14px]"
                        compact
                      />
                      <span className="min-w-0">
                        <span className="block truncate text-body font-bold text-ink">
                          {trail.name}
                        </span>
                        <span className="mt-0.5 block text-label text-ink-soft">
                          {trip.status === 'visited' ? visitedWhen(trip.date) : plannedWhen(trip.date)}
                          , {trail.km} km
                        </span>
                      </span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setMenuFor(trip)}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-ink hover:bg-white-hover active:bg-white-press"
                    >
                      <DotsThreeVertical size={22} weight="bold" aria-hidden />
                      <span className="sr-only">{t.trips.menu(trail.name)}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}

          <p className="mt-6 text-label text-ink-soft">{t.app.sampleData}</p>
        </section>
      </main>

      {/* The small menu on a trip row. */}
      <Popup
        open={menuFor !== null}
        onClose={() => setMenuFor(null)}
        title={menuFor ? (trailById(menuFor.trailId)?.name ?? t.trips.title) : t.trips.title}
        description={
          menuFor
            ? menuFor.status === 'visited'
              ? visitedWhen(menuFor.date)
              : plannedWhen(menuFor.date)
            : undefined
        }
      >
        {menuFor?.status === 'planned' ? (
          <>
            <Button
              tone="green"
              onClick={() => {
                const trip = menuFor
                const before = trips
                const trail = trailById(trip.trailId)
                setMenuFor(null)
                markTripVisited(trip.id)
                setSide('visited')
                setSelected(trip.id)
                if (trail) showToast(t.trips.visitedToast(trail.name), () => restoreTrips(before))
              }}
            >
              {t.trips.markVisited}
            </Button>
            <Button
              tone="white"
              onClick={() => {
                setDayFor(menuFor)
                setMenuFor(null)
              }}
            >
              {t.trips.changeDay}
            </Button>
          </>
        ) : null}
        <Button
          tone="white"
          onClick={() => {
            setRemoveFor(menuFor)
            setMenuFor(null)
          }}
        >
          {t.trips.remove}
        </Button>
        <Button tone="white" onClick={() => setMenuFor(null)}>
          {t.pickDay.cancel}
        </Button>
      </Popup>

      {dayFor && trailById(dayFor.trailId) ? (
        <PickDayPopup
          open
          onClose={() => setDayFor(null)}
          trail={trailById(dayFor.trailId)!}
          current={dayFor.date}
          ignoreTripId={dayFor.id}
          onConfirm={(date) => {
            const trip = dayFor
            const before = trips
            const trail = trailById(trip.trailId)
            setDayFor(null)
            changeDay(trip.id, date)
            setSelected(trip.id)
            if (trail)
              showToast(t.trips.plannedToast(trail.name, plannedWhen(date)), () =>
                restoreTrips(before),
              )
          }}
        />
      ) : null}

      <Popup
        open={removeFor !== null}
        onClose={() => setRemoveFor(null)}
        title={
          removeFor
            ? t.removeTrip.title(trailById(removeFor.trailId)?.name ?? t.trips.title)
            : t.removeTrip.title('')
        }
        description={t.removeTrip.body}
      >
        <Button
          tone="green"
          onClick={() => {
            const trip = removeFor
            if (!trip) return
            const before = trips
            const trail = trailById(trip.trailId)
            setRemoveFor(null)
            removeTrip(trip.id)
            if (trail) showToast(t.trips.removedToast(trail.name), () => restoreTrips(before))
          }}
        >
          {t.removeTrip.confirm}
        </Button>
        <Button tone="white" onClick={() => setRemoveFor(null)}>
          {t.removeTrip.cancel}
        </Button>
      </Popup>

      <TabBar active="trips" />
    </div>
  )
}
