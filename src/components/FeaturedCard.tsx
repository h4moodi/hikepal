import { Link } from 'react-router-dom'
import { Star } from '@phosphor-icons/react'
import type { Trail } from '../data/types'
import type { Match } from '../lib/prefs'
import { Photo } from './Photo'
import { t } from '../i18n'

/** The big photo cards in "Topics for you". */
export function FeaturedCard({ trail, match }: { trail: Trail; match: Match }) {
  return (
    <Link
      to={`/trail/${trail.id}`}
      state={{ from: 'explore' }}
      className="relative block h-[192px] w-[248px] shrink-0 overflow-hidden rounded-[20px] shadow-card"
    >
      <Photo kind={trail.photos[0]} alt={t.trail.photoOf(trail.name, 1)} className="h-full w-full" compact />
      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-t from-[rgb(10_18_14/0.92)] via-[rgb(10_18_14/0.45)] to-transparent"
      />
      <span className="absolute inset-x-4 bottom-4 block text-surface">
        <span className="block text-label font-semibold text-surface">{match.reason}</span>
        <span className="mt-1 block text-section font-bold">{trail.name}</span>
        <span className="mt-1 flex items-center gap-2 text-label">
          <span>
            {trail.km} km, {t.levels[trail.level]}
          </span>
          <span className="inline-flex items-center gap-1">
            <Star size={16} weight="fill" aria-hidden />
            {trail.rating}
          </span>
        </span>
      </span>
    </Link>
  )
}
