import { useEffect, useState } from 'react'
import { useLocation, useNavigate, useParams } from 'react-router-dom'
import { ArrowLeft, ShareNetwork, Sparkle } from '@phosphor-icons/react'
import { Button } from '../components/Button'
import { Photo } from '../components/Photo'
import { PickDayPopup } from '../components/PickDayPopup'
import { Popup } from '../components/Popup'
import { Rating, SaveButton } from '../components/TrailCard'
import { StatRow } from '../components/StatRow'
import { TabBar, type TabKey } from '../components/TabBar'
import { TrailMap } from '../components/TrailMap'
import { WeatherRow } from '../components/Weather'
import { EmptyState, Loading } from '../components/States'
import { usePage } from '../components/usePage'
import { loadTrail } from '../data/trailsApi'
import type { Trail as TrailType } from '../data/types'
import { monthDay, plannedWhen, todayISO } from '../lib/dates'
import { matchTrail } from '../lib/prefs'
import { nextPlannedFor } from '../lib/trips'
import { useApp } from '../state/AppState'
import { t } from '../i18n'

export function Trail() {
  const { id = '' } = useParams()
  const navigate = useNavigate()
  const location = useLocation()
  const from = ((location.state as { from?: TabKey } | null)?.from ?? 'explore') as TabKey

  const [trail, setTrail] = useState<TrailType | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let live = true
    setLoading(true)
    loadTrail(id).then((result) => {
      if (!live) return
      setTrail(result ?? null)
      setLoading(false)
    })
    return () => {
      live = false
    }
  }, [id])

  if (loading) {
    return (
      <div className="min-h-dvh pb-tabbar">
        <Loading />
        <TabBar active={from} />
      </div>
    )
  }

  if (!trail) {
    return (
      <div className="min-h-dvh px-side pb-tabbar pt-10">
        <EmptyState
          title={t.states.trailMissingTitle}
          body={t.states.trailMissingBody}
          action={
            <Button tone="green" onClick={() => navigate('/explore')}>
              {t.states.backToExplore}
            </Button>
          }
        />
        <TabBar active={from} />
      </div>
    )
  }

  return <TrailDetails trail={trail} from={from} />
}

function TrailDetails({ trail, from }: { trail: TrailType; from: TabKey }) {
  const titleRef = usePage(trail.name)
  const navigate = useNavigate()
  const { preferences, trips, planTrip, markVisited, showToast, restoreTrips } = useApp()

  const [photosOpen, setPhotosOpen] = useState(false)
  const [shareOpen, setShareOpen] = useState(false)
  const [dayOpen, setDayOpen] = useState(false)

  const match = matchTrail(trail, preferences)
  const planned = nextPlannedFor(trips, trail.id)
  const mostlyCloudy =
    trail.forecast.filter((hour) => hour.sky !== 'sunny').length > trail.forecast.length / 2

  function plan(date: string) {
    const before = trips
    setDayOpen(false)
    const tripId = planTrip(trail.id, date)
    showToast(t.trips.plannedToast(trail.name, plannedWhen(date)), () => restoreTrips(before))
    navigate(`/trips?show=planned&trip=${tripId}`)
  }

  function visit() {
    const before = trips
    markVisited(trail.id)
    showToast(t.trips.visitedToast(trail.name), () => restoreTrips(before))
    navigate('/trips?show=visited')
  }

  return (
    <div className="min-h-dvh pb-[calc(var(--tabbar)+72px+env(safe-area-inset-bottom,0px))]">
      <div className="relative">
        <Photo
          kind={trail.photos[0]}
          alt={t.trail.photoOf(trail.name, 1)}
          className="h-[286px] w-full"
          compact
        />
        <span
          aria-hidden
          className="absolute inset-0 bg-gradient-to-b from-[rgb(10_18_14/0.35)] via-transparent to-[rgb(10_18_14/0.35)]"
        />
        <div className="absolute inset-x-0 top-0 flex items-center justify-between px-5 pt-5">
          <button
            type="button"
            onClick={() => navigate(-1)}
            className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink shadow-card hover:bg-white-hover active:bg-white-press"
          >
            <ArrowLeft size={22} weight="light" aria-hidden />
            <span className="sr-only">{t.trail.back}</span>
          </button>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setShareOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink shadow-card hover:bg-white-hover active:bg-white-press"
            >
              <ShareNetwork size={22} weight="light" aria-hidden />
              <span className="sr-only">{t.trail.share}</span>
            </button>
            <SaveButton trail={trail} on="photo" />
          </div>
        </div>
        <p className="absolute bottom-4 left-5 inline-flex items-center gap-1.5 rounded-full bg-surface px-3 py-2 text-label font-semibold text-green shadow-card">
          <Sparkle size={16} weight="light" aria-hidden />
          {match.reason}
        </p>
      </div>

      <main id="main" className="px-side pt-6">
        <p className="text-label font-bold tracking-[0.03em] text-green">{trail.park}</p>
        <h1 ref={titleRef} tabIndex={-1} className="mt-1 text-title font-bold text-ink outline-offset-4">
          {trail.name}
        </h1>
        <p className="mt-2 flex flex-wrap items-center gap-y-1 text-label text-ink-soft">
          <Rating trail={trail} />
          <span>, {t.trail.away(trail.awayKm)}</span>
        </p>

        <div className="mt-5">
          <StatRow trail={trail} />
        </div>

        <section className="mt-8" aria-labelledby="look-ahead">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="look-ahead" className="text-section font-bold text-ink">
              {t.trail.lookAhead}
            </h2>
            <span className="text-label font-semibold text-green">{t.routeName[trail.route]}</span>
          </div>
          <TrailMap
            route={trail.route}
            routeTag={routeTag(trail)}
            className="mt-3 h-[196px] w-full rounded-[20px]"
          />
        </section>

        <section className="mt-8" aria-labelledby="skies">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="skies" className="text-section font-bold text-ink">
              {mostlyCloudy ? t.trail.skiesCloudy : t.trail.skies}
            </h2>
            <span className="text-label text-ink-soft">{t.trail.today(monthDay(todayISO()))}</span>
          </div>
          <div className="mt-3">
            <WeatherRow forecast={trail.forecast} />
          </div>
        </section>

        <section className="mt-8" aria-labelledby="about">
          <h2 id="about" className="text-section font-bold text-ink">
            {trail.heading}
          </h2>
          <p className="mt-2 text-body text-ink-soft">{trail.description}</p>
          <ul className="mt-3 flex flex-wrap gap-x-2 gap-y-1 text-label font-semibold text-green">
            <li>{trail.facts.shape},</li>
            <li>{trail.facts.outdoors},</li>
            <li>{trail.facts.dogs}</li>
          </ul>
        </section>

        <section className="mt-8" aria-labelledby="views">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="views" className="text-section font-bold text-ink">
              {t.trail.views}
            </h2>
            <button
              type="button"
              onClick={() => setPhotosOpen(true)}
              className="min-h-[44px] rounded-[10px] px-1 text-label font-semibold text-green underline underline-offset-4"
            >
              {t.trail.seeAll(trail.photos.length)}
            </button>
          </div>
          <ul className="mt-3 grid grid-cols-3 gap-3">
            {trail.photos.slice(0, 3).map((photo, index) => (
              <li key={`${photo}-${index}`}>
                <Photo
                  kind={photo}
                  alt={t.trail.photoOf(trail.name, index + 1)}
                  className="aspect-[3/4] w-full rounded-[14px]"
                  compact
                />
              </li>
            ))}
          </ul>
        </section>

        <div className="mt-8">
          <Button tone="white" onClick={visit}>
            {t.trail.markVisited}
          </Button>
        </div>

        <p className="mt-6 text-label text-ink-soft">{t.app.sampleData}</p>
      </main>

      {/* The next step stays in sight, above the tabs. */}
      <div className="fixed inset-x-0 bottom-[calc(var(--tabbar)+env(safe-area-inset-bottom,0px))] z-20 border-t border-rule bg-page/95 px-4 py-2.5 backdrop-blur">
        <div className="mx-auto max-w-[520px]">
          {planned ? (
            <Button tone="orange" onClick={() => navigate('/trips?show=planned')}>
              {t.trail.plannedFor(plannedWhen(planned.date))}
            </Button>
          ) : (
            <Button tone="orange" onClick={() => setDayOpen(true)}>
              {t.trail.plan}
            </Button>
          )}
        </div>
      </div>

      <PickDayPopup
        open={dayOpen}
        onClose={() => setDayOpen(false)}
        trail={trail}
        onConfirm={plan}
      />

      <Popup
        open={photosOpen}
        onClose={() => setPhotosOpen(false)}
        title={t.photos.title}
        description={t.photos.subtitle(trail.name)}
        size="tall"
      >
        <ul className="flex flex-col gap-3">
          {trail.photos.map((photo, index) => (
            <li key={`${photo}-${index}`}>
              <Photo
                kind={photo}
                alt={t.trail.photoOf(trail.name, index + 1)}
                className="aspect-[16/10] w-full rounded-[14px]"
              />
            </li>
          ))}
        </ul>
        <Button tone="white" onClick={() => setPhotosOpen(false)}>
          {t.photos.back}
        </Button>
      </Popup>

      <SharePopup open={shareOpen} onClose={() => setShareOpen(false)} trail={trail} />

      <TabBar active={from} />
    </div>
  )
}

function routeTag(trail: TrailType): string {
  if (trail.route === 'out-and-back' || trail.route === 'ascent') return t.routeTag.return(trail.km)
  if (trail.route === 'ridge-line' || trail.route === 'shore') return t.routeTag.route(trail.km)
  return t.routeTag.loop(trail.km)
}

function SharePopup({
  open,
  onClose,
  trail,
}: {
  open: boolean
  onClose: () => void
  trail: TrailType
}) {
  const { showToast } = useApp()
  const link = `${window.location.origin}/trail/${trail.id}`

  async function copy() {
    try {
      await navigator.clipboard.writeText(link)
      showToast(t.share.copied)
    } catch {
      showToast(t.share.copyFailed)
    }
    onClose()
  }

  return (
    <Popup open={open} onClose={onClose} title={t.share.title(trail.name)} description={t.share.body}>
      <div>
        <p className="text-body font-bold text-ink">{trail.park}</p>
        <p className="mt-1 flex flex-wrap items-center text-body text-ink">
          <span>
            {trail.km} km, {t.levels[trail.level]},&nbsp;
          </span>
          <Rating trail={trail} reviews={false} />
        </p>
      </div>
      <a
        href={`mailto:?subject=${encodeURIComponent(t.share.emailSubject(trail.name))}&body=${encodeURIComponent(
          t.share.emailBody(trail.name, link),
        )}`}
        onClick={onClose}
        className="flex min-h-[52px] w-full items-center justify-center rounded-[14px] bg-green px-5 text-body font-bold text-surface transition-colors duration-150 hover:bg-green-hover active:bg-green-press"
      >
        {t.share.email}
      </a>
      <Button tone="white" onClick={copy}>
        {t.share.copy}
      </Button>
      <Button tone="white" onClick={onClose}>
        {t.share.done}
      </Button>
    </Popup>
  )
}
