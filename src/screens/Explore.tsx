import { useCallback, useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { Check, Leaf, MagnifyingGlass, MapPin, SlidersHorizontal, X } from '@phosphor-icons/react'
import { Button } from '../components/Button'
import { FeaturedCard } from '../components/FeaturedCard'
import { Popup } from '../components/Popup'
import { TabBar } from '../components/TabBar'
import { TrailCard } from '../components/TrailCard'
import { EmptyState, ErrorState, Loading } from '../components/States'
import { usePage } from '../components/usePage'
import { armErrorDemo, loadTrails } from '../data/trailsApi'
import type { Trail } from '../data/types'
import { AREAS } from '../data/trails'
import { joinWords, missingOutdoors, sortByMatch } from '../lib/prefs'
import { useApp } from '../state/AppState'
import { t } from '../i18n'

type Status = 'loading' | 'ready' | 'error'
type Nearby = 'none' | 'near'

export function Explore() {
  const titleRef = usePage(t.explore.title)
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { preferences } = useApp()

  const demoError = params.get('demo') === 'error'
  const [status, setStatus] = useState<Status>('loading')
  const [trails, setTrails] = useState<Trail[]>([])
  const [query, setQuery] = useState('')
  const [area, setArea] = useState<string | null>(null)
  const [nearby, setNearby] = useState<Nearby>('none')
  const [areaOpen, setAreaOpen] = useState(false)

  const fetchTrails = useCallback(() => {
    setStatus('loading')
    loadTrails({ demoError })
      .then((result) => {
        setTrails(result)
        setStatus('ready')
      })
      .catch(() => setStatus('error'))
  }, [demoError])

  useEffect(() => {
    armErrorDemo()
    fetchTrails()
  }, [fetchTrails])

  const inArea = useMemo(
    () => (area ? trails.filter((trail) => trail.area === area) : trails),
    [trails, area],
  )

  const searching = query.trim().length > 0
  const found = useMemo(() => {
    if (!searching) return inArea
    const needle = query.trim().toLowerCase()
    return inArea.filter((trail) =>
      [trail.name, trail.park, trail.area].some((field) => field.toLowerCase().includes(needle)),
    )
  }, [inArea, query, searching])

  const ordered = useMemo(() => {
    const matched = sortByMatch(found, preferences)
    if (nearby === 'near') {
      return [...matched].sort((a, b) => a.trail.awayKm - b.trail.awayKm)
    }
    return matched
  }, [found, preferences, nearby])

  const topics = useMemo(
    () => sortByMatch(inArea, preferences).slice(0, 3),
    [inArea, preferences],
  )

  const missing = useMemo(() => missingOutdoors(inArea, preferences), [inArea, preferences])

  return (
    <div className="min-h-dvh pb-tabbar">
      <header className="flex items-center justify-between gap-3 px-side pt-5">
        <button
          type="button"
          onClick={() => setAreaOpen(true)}
          className="flex min-h-[44px] items-center gap-1.5 rounded-[10px] pr-2 text-body font-semibold text-green"
        >
          <MapPin size={20} weight="fill" aria-hidden />
          <span>{area ?? t.area.all}</span>
          <span aria-hidden className="text-ink-soft">
            ▾
          </span>
          <span className="sr-only">{t.explore.areaLabel(area ?? t.area.all)}</span>
        </button>
        <button
          type="button"
          onClick={() => navigate('/preferences?from=filter')}
          className="flex h-11 w-11 items-center justify-center rounded-full bg-surface text-ink shadow-card hover:bg-white-hover active:bg-white-press"
        >
          <SlidersHorizontal size={20} weight="light" aria-hidden />
          <span className="sr-only">{t.explore.filter}</span>
        </button>
      </header>

      <main id="main" className="pt-4">
        <div className="px-side">
          <h1
            ref={titleRef}
            tabIndex={-1}
            className="text-balance text-title font-bold text-ink outline-offset-4"
          >
            {t.explore.title}
          </h1>
          <p className="mt-2 text-body text-ink-soft">{t.explore.blurb}</p>

          <div className="relative mt-5">
            <MagnifyingGlass
              size={20}
              weight="light"
              aria-hidden
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-soft"
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={t.explore.searchPlaceholder}
              aria-label={t.explore.searchLabel}
              className="h-[52px] w-full rounded-[14px] border border-rule bg-surface pl-11 pr-12 text-body text-ink placeholder:text-ink-soft"
            />
            {searching ? (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-1.5 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full text-ink hover:bg-white-hover active:bg-white-press"
              >
                <X size={18} weight="bold" aria-hidden />
                <span className="sr-only">{t.explore.clearSearch}</span>
              </button>
            ) : null}
          </div>

          <div className="mt-3 flex gap-3">
            <button
              type="button"
              onClick={() => setNearby((current) => (current === 'near' ? 'none' : 'near'))}
              aria-pressed={nearby === 'near'}
              className={[
                'flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-[14px] px-3 text-body font-semibold transition-colors duration-150',
                nearby === 'near'
                  ? 'bg-green text-surface'
                  : 'border border-rule bg-surface text-ink hover:bg-white-hover active:bg-white-press',
              ].join(' ')}
            >
              {nearby === 'near' ? <Check size={18} weight="bold" aria-hidden /> : null}
              {t.explore.nearMe}
            </button>
            <button
              type="button"
              onClick={() => setAreaOpen(true)}
              aria-pressed={area !== null}
              className={[
                'flex min-h-[52px] flex-1 items-center justify-center gap-2 rounded-[14px] px-3 text-body font-semibold transition-colors duration-150',
                area !== null
                  ? 'bg-green text-surface'
                  : 'border border-rule bg-surface text-ink hover:bg-white-hover active:bg-white-press',
              ].join(' ')}
            >
              {area !== null ? <Check size={18} weight="bold" aria-hidden /> : null}
              {area ?? t.explore.chooseArea}
            </button>
          </div>
          {nearby === 'near' ? (
            <p className="mt-2 text-label text-ink-soft">{t.explore.nearMeHint}</p>
          ) : null}
        </div>

        {status === 'loading' ? <Loading /> : null}
        {status === 'error' ? <ErrorState onRetry={fetchTrails} /> : null}

        {status === 'ready' ? (
          <>
            {searching ? (
              <p role="status" className="px-side pt-6 text-label font-semibold text-green">
                {t.explore.results(ordered.length)}
              </p>
            ) : (
              <section className="pt-7" aria-labelledby="topics-heading">
                <h2 id="topics-heading" className="px-side text-section font-bold text-ink">
                  {t.explore.topics}
                </h2>
                <ul className="no-scrollbar mt-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-side pb-1">
                  {topics.map(({ trail, match }) => (
                    <li key={trail.id} className="snap-start">
                      <FeaturedCard trail={trail} match={match} />
                    </li>
                  ))}
                  <li aria-hidden className="w-1 shrink-0" />
                </ul>
              </section>
            )}

            <section className="px-side pt-7" aria-labelledby="near-heading">
              <div className="flex items-baseline justify-between gap-3">
                <h2 id="near-heading" className="text-section font-bold text-ink">
                  {t.explore.nearYou}
                </h2>
                <span className="text-label font-semibold text-green">
                  {t.explore.count(ordered.length)}
                </span>
              </div>

              {missing.length > 0 && !searching ? (
                <p className="mt-3 rounded-[14px] bg-tint px-4 py-3 text-label text-green-ink">
                  {t.explore.noneOfKind(joinWords(missing.map((kind) => t.outdoors[kind].toLowerCase())))}
                </p>
              ) : null}

              {ordered.length === 0 ? (
                <div className="mt-4">
                  {searching ? (
                    <EmptyState
                      title={t.explore.nothingFound(query.trim())}
                      body={t.explore.nothingFoundBody}
                      icon={<MagnifyingGlass size={36} weight="light" className="mx-auto" />}
                      action={
                        <Button tone="green" onClick={() => setQuery('')}>
                          {t.explore.clearSearch}
                        </Button>
                      }
                    />
                  ) : (
                    <EmptyState
                      title={t.explore.emptyArea(area ?? t.area.all)}
                      body={t.explore.nothingFoundBody}
                      action={
                        <Button tone="green" onClick={() => setArea(null)}>
                          {t.explore.emptyAreaAction}
                        </Button>
                      }
                    />
                  )}
                </div>
              ) : (
                <ul className="mt-4 flex flex-col gap-4">
                  {ordered.map(({ trail }) => (
                    <li key={trail.id}>
                      <TrailCard trail={trail} from="explore" />
                    </li>
                  ))}
                </ul>
              )}

              <p className="mt-6 flex items-center justify-center gap-2 text-center text-label text-ink-soft">
                <Leaf size={18} weight="light" className="text-green" aria-hidden />
                {t.explore.footer}
              </p>
            </section>
          </>
        ) : null}
      </main>

      <Popup
        open={areaOpen}
        onClose={() => setAreaOpen(false)}
        title={t.area.title}
        description={t.area.body}
      >
        <AreaOption
          label={`${t.area.all}, ${t.area.allHint}`}
          chosen={area === null}
          onChoose={() => {
            setArea(null)
            setAreaOpen(false)
          }}
        />
        {AREAS.map((name) => (
          <AreaOption
            key={name}
            label={name}
            chosen={area === name}
            onChoose={() => {
              setArea(name)
              setAreaOpen(false)
            }}
          />
        ))}
        <Button tone="white" onClick={() => setAreaOpen(false)}>
          {t.area.cancel}
        </Button>
      </Popup>

      <TabBar active="explore" />
    </div>
  )
}

function AreaOption({
  label,
  chosen,
  onChoose,
}: {
  label: string
  chosen: boolean
  onChoose: () => void
}) {
  return (
    <button
      type="button"
      onClick={onChoose}
      className={[
        'flex min-h-[52px] w-full items-center justify-center gap-2 rounded-[14px] px-4 text-body font-bold transition-colors duration-150',
        chosen
          ? 'bg-green text-surface'
          : 'border border-rule bg-surface text-green hover:bg-white-hover active:bg-white-press',
      ].join(' ')}
    >
      {chosen ? <Check size={18} weight="bold" aria-hidden /> : null}
      {label}
      {chosen ? <span className="sr-only">, {t.area.chosen}</span> : null}
    </button>
  )
}
