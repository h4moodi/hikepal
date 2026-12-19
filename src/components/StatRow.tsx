import { ChartBar, Clock, Mountains, Path } from '@phosphor-icons/react'
import type { Trail } from '../data/types'
import { t } from '../i18n'

/** The white row of four facts on a trail page. */
export function StatRow({ trail }: { trail: Trail }) {
  const stats = [
    { Icon: Path, value: `${trail.km} km`, label: t.trail.stats.distance },
    { Icon: Mountains, value: `${trail.climbM} m`, label: t.trail.stats.elevation },
    { Icon: Clock, value: t.trail.hours(trail.hours), label: t.trail.stats.duration },
    { Icon: ChartBar, value: t.levels[trail.level], label: t.trail.stats.difficulty },
  ]

  return (
    <ul className="flex items-stretch justify-between gap-1 rounded-[20px] bg-surface px-2 py-4 shadow-card">
      {stats.map(({ Icon, value, label }) => (
        <li key={label} className="flex flex-1 flex-col items-center gap-1.5 px-1 text-center">
          <Icon size={24} weight="light" className="text-green" aria-hidden />
          <span className="text-label font-bold text-ink">{value}</span>
          <span className="text-label text-ink-soft">{label}</span>
        </li>
      ))}
    </ul>
  )
}
