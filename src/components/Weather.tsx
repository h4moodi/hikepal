import { Cloud, CloudSun, Sun } from '@phosphor-icons/react'
import type { ForecastHour, Sky } from '../data/types'
import { hourLabel } from '../lib/dates'
import { t } from '../i18n'

export function SkyIcon({ sky, size = 20 }: { sky: Sky; size?: number }) {
  const Icon = sky === 'sunny' ? Sun : sky === 'partly-cloudy' ? CloudSun : Cloud
  return <Icon size={size} weight="light" className="text-star" aria-hidden />
}

/** Icon, a word for screen readers, and a temperature. Never colour alone. */
export function WeatherNow({ sky, tempC }: { sky: Sky; tempC: number }) {
  return (
    <span className="inline-flex items-center gap-1.5 text-label text-ink">
      <SkyIcon sky={sky} />
      <span className="sr-only">{t.sky[sky]},</span>
      <span>{tempC}°</span>
    </span>
  )
}

/** Five hours on the tinted panel. */
export function WeatherRow({ forecast }: { forecast: ForecastHour[] }) {
  return (
    <ul className="flex items-stretch justify-between gap-1 rounded-[20px] bg-tint px-2 py-4">
      {forecast.map((hour) => (
        <li key={hour.offset} className="flex flex-1 flex-col items-center gap-2">
          <span className="text-label text-ink-soft">
            {hour.offset === 0 ? t.trail.now : hourLabel(hour.offset)}
          </span>
          <SkyIcon sky={hour.sky} size={26} />
          <span className="text-body font-bold text-ink">
            <span className="sr-only">{t.sky[hour.sky]}, </span>
            {hour.tempC}°
          </span>
        </li>
      ))}
    </ul>
  )
}
