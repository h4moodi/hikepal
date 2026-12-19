import { Link } from 'react-router-dom'
import { Heart, Star } from '@phosphor-icons/react'
import type { Trail } from '../data/types'
import type { TabKey } from './TabBar'
import { Photo } from './Photo'
import { WeatherNow } from './Weather'
import { useApp } from '../state/AppState'
import { t } from '../i18n'

export function SaveButton({ trail, on = 'card' }: { trail: Trail; on?: 'card' | 'photo' }) {
  const { saved, toggleSaved } = useApp()
  const isSaved = saved.includes(trail.id)

  return (
    <button
      type="button"
      onClick={(event) => {
        event.preventDefault()
        event.stopPropagation()
        toggleSaved(trail.id)
      }}
      aria-pressed={isSaved}
      className={[
        'flex h-11 w-11 items-center justify-center rounded-full transition-colors duration-150',
        isSaved
          ? 'bg-green text-surface'
          : on === 'photo'
            ? 'bg-surface text-ink hover:bg-white-hover active:bg-white-press'
            : 'bg-surface text-ink shadow-card hover:bg-white-hover active:bg-white-press',
      ].join(' ')}
    >
      <Heart size={22} weight={isSaved ? 'fill' : 'light'} aria-hidden />
      <span className="sr-only">
        {isSaved ? t.trail.removeSaved(trail.name) : t.trail.saveTrail(trail.name)}
      </span>
    </button>
  )
}

export function Rating({ trail, reviews = true }: { trail: Trail; reviews?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-label">
      <Star size={18} weight="fill" className="text-star" aria-hidden />
      <span className="font-bold text-ink">{trail.rating}</span>
      {reviews ? <span className="text-ink-soft">{t.trail.reviews(trail.reviews)}</span> : null}
    </span>
  )
}

/** The card in "Trails near you". */
export function TrailCard({ trail, from = 'explore' }: { trail: Trail; from?: TabKey }) {
  return (
    <article className="relative overflow-hidden rounded-[20px] bg-surface shadow-card">
      <div className="absolute right-3 top-3 z-10">
        <SaveButton trail={trail} on="photo" />
      </div>
      <Link
        to={`/trail/${trail.id}`}
        state={{ from }}
        className="block focus-visible:outline-offset-[-3px]"
      >
        <div className="relative">
          <Photo
            kind={trail.photos[0]}
            alt={t.trail.photoOf(trail.name, 1)}
            className="aspect-[16/9] w-full"
          />
          <span className="absolute left-3 top-3 rounded-full bg-surface px-3 py-[5px] text-label font-semibold text-ink shadow-card">
            {t.levels[trail.level]}
          </span>
        </div>
        <div className="p-4">
          <h3 className="text-section font-bold text-ink">{trail.name}</h3>
          <p className="mt-1 text-label text-ink-soft">
            {trail.park}, {trail.km} km
          </p>
          <div className="mt-3 flex items-center justify-between">
            <Rating trail={trail} />
            <WeatherNow sky={trail.sky} tempC={trail.tempC} />
          </div>
        </div>
      </Link>
    </article>
  )
}
