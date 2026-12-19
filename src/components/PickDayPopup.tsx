import { useEffect, useMemo, useState } from 'react'
import { Button } from './Button'
import { Popup } from './Popup'
import type { Trail } from '../data/types'
import { addDays, pickerDay, plannedWhen, today, toISODate } from '../lib/dates'
import { isPlannedOn } from '../lib/trips'
import { useApp } from '../state/AppState'
import { t } from '../i18n'

interface Props {
  open: boolean
  onClose: () => void
  trail: Trail
  /** The day already chosen, when changing a planned trip. */
  current?: string
  /** The trip being changed, so its own day is not treated as taken. */
  ignoreTripId?: string
  onConfirm: (date: string) => void
}

/** The next fourteen days, today first. */
export function PickDayPopup({ open, onClose, trail, current, ignoreTripId, onConfirm }: Props) {
  const { trips } = useApp()
  const [chosen, setChosen] = useState<string | null>(current ?? null)

  useEffect(() => {
    if (open) setChosen(current ?? null)
  }, [open, current])

  const days = useMemo(() => {
    const first = today()
    return Array.from({ length: 14 }, (_, index) => toISODate(addDays(first, index)))
  }, [])

  const others = trips.filter((trip) => trip.id !== ignoreTripId)

  return (
    <Popup open={open} onClose={onClose} title={t.pickDay.title} description={t.pickDay.body(trail.name)}>
      <ul className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 py-1">
        {days.map((iso, index) => {
          const taken = isPlannedOn(others, trail.id, iso)
          const label = pickerDay(iso)
          const selected = chosen === iso
          return (
            <li key={iso}>
              <button
                type="button"
                disabled={taken}
                aria-pressed={selected}
                onClick={() => setChosen(iso)}
                className={[
                  'flex h-[64px] w-[56px] flex-col items-center justify-center gap-0.5 rounded-[14px]',
                  'text-label transition-colors duration-150',
                  selected
                    ? 'bg-green font-bold text-surface'
                    : taken
                      ? 'cursor-not-allowed border border-rule bg-page text-ink-soft line-through'
                      : 'border border-rule bg-surface text-ink hover:bg-white-hover active:bg-white-press',
                ].join(' ')}
              >
                <span>{index === 0 ? t.pickDay.today : label.weekday}</span>
                <span className="text-body font-bold">{label.number}</span>
                <span className="sr-only">
                  {plannedWhen(iso)}
                  {taken ? `, ${t.pickDay.taken}` : ''}
                </span>
              </button>
            </li>
          )
        })}
      </ul>

      <p className="text-label text-ink-soft" id="pick-day-help">
        {chosen ? plannedWhen(chosen) : t.pickDay.chooseFirst}
      </p>

      <Button
        tone="orange"
        disabled={!chosen}
        aria-describedby="pick-day-help"
        onClick={() => {
          if (chosen) onConfirm(chosen)
        }}
      >
        {chosen ? t.pickDay.confirm(plannedWhen(chosen)) : t.pickDay.confirmEmpty}
      </Button>
      <Button tone="white" onClick={onClose}>
        {t.pickDay.cancel}
      </Button>
    </Popup>
  )
}
