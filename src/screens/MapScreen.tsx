import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Crosshair } from '@phosphor-icons/react'
import { Button } from '../components/Button'
import { Photo } from '../components/Photo'
import { Rating } from '../components/TrailCard'
import { TabBar } from '../components/TabBar'
import { TrailMap, type MapPinData } from '../components/TrailMap'
import { usePage } from '../components/usePage'
import { TRAILS, trailById } from '../data/trails'
import { statusOfTrail } from '../lib/trips'
import { useApp } from '../state/AppState'
import { t } from '../i18n'

type Filter = 'all' | 'planned' | 'visited'

export function MapScreen() {
  const titleRef = usePage(t.map.title)
  const navigate = useNavigate()
  const { trips } = useApp()
  const [filter, setFilter] = useState<Filter>('all')
  const [selected, setSelected] = useState<string | null>(null)

  const pins: MapPinData[] = useMemo(
    () =>
      TRAILS.filter((trail) => {
        const status = statusOfTrail(trips, trail.id)
        if (filter === 'all') return true
        return status === filter
      }).map((trail) => {
        const status = statusOfTrail(trips, trail.id)
        return {
          id: trail.id,
          x: trail.pin.x,
          y: trail.pin.y,
          kind: status === 'none' ? 'plain' : status,
          label: t.map.pin(
            trail.name,
            trail.km,
            status === 'none' ? t.map.notPlanned : status === 'planned' ? t.map.planned : t.map.visited,
          ),
        }
      }),
    [trips, filter],
  )

  const trail = selected ? trailById(selected) : null

  return (
    <div className="flex min-h-dvh flex-col pb-tabbar">
      <header className="px-side pt-5">
        <h1 ref={titleRef} tabIndex={-1} className="text-title font-bold text-ink outline-offset-4">
          {t.map.title}
        </h1>
        <p className="mt-1 text-label text-ink-soft">{t.map.blurb}</p>
        <div className="mt-4 flex gap-2" role="group" aria-label={t.map.title}>
          {(['all', 'planned', 'visited'] as Filter[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setFilter(value)
                setSelected(null)
              }}
              aria-pressed={filter === value}
              className={[
                'min-h-[44px] rounded-full px-4 text-label font-semibold transition-colors duration-150',
                filter === value
                  ? 'bg-green text-surface'
                  : 'border border-rule bg-surface text-ink hover:bg-white-hover active:bg-white-press',
              ].join(' ')}
            >
              {value === 'all' ? t.map.all : value === 'planned' ? t.map.planned : t.map.visited}
            </button>
          ))}
        </div>
      </header>

      <main id="main" className="relative mt-4 flex-1">
        <TrailMap
          pins={pins}
          selectedPin={selected}
          onSelectPin={(id) => setSelected((current) => (current === id ? null : id))}
          className="absolute inset-0 h-full w-full"
        >
          <button
            type="button"
            onClick={() => setSelected(null)}
            className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink shadow-float hover:bg-white-hover active:bg-white-press"
          >
            <Crosshair size={20} weight="light" aria-hidden />
            <span className="sr-only">{t.map.recenter}</span>
          </button>

          {pins.length === 0 ? (
            <p className="absolute inset-x-6 top-1/2 -translate-y-1/2 rounded-[14px] bg-surface px-4 py-3 text-center text-label text-ink shadow-card">
              {filter === 'planned' ? t.map.emptyPlanned : t.map.emptyVisited}
            </p>
          ) : null}
        </TrailMap>

        {trail ? (
          <article className="absolute inset-x-4 bottom-4 flex items-center gap-3 rounded-[20px] bg-surface p-3 shadow-float">
            <Photo kind={trail.photos[0]} alt="" className="h-[56px] w-[56px] shrink-0 rounded-[14px]" compact />
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-body font-bold text-ink">{trail.name}</h2>
              <p className="text-label text-ink-soft">
                {trail.km} km, {t.levels[trail.level]}
              </p>
              <Rating trail={trail} reviews={false} />
            </div>
            <div className="w-[118px] shrink-0">
              <Button
                tone="green"
                className="px-3"
                onClick={() => navigate(`/trail/${trail.id}`, { state: { from: 'map' } })}
              >
                <span className="sr-only">{t.map.viewTrail(trail.name)}</span>
                <span aria-hidden>{t.map.view}</span>
              </Button>
            </div>
          </article>
        ) : null}
      </main>

      <TabBar active="map" />
    </div>
  )
}
