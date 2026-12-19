import { useId, type ReactNode } from 'react'
import { Check } from '@phosphor-icons/react'
import { Photo } from './Photo'
import type { PhotoKey } from '../data/types'
import { MAX_KM, MIN_KM } from '../lib/prefs'
import { t } from '../i18n'

interface Option<T extends string> {
  value: T
  label: string
  icon?: ReactNode
}

/** Pick one. Real radios, so the arrow keys work. */
export function ChoiceGroup<T extends string>({
  legend,
  hint,
  options,
  value,
  onChange,
  name,
}: {
  legend: string
  hint?: ReactNode
  options: Option<T>[]
  value: T
  onChange: (next: T) => void
  name: string
}) {
  return (
    <fieldset className="border-0 p-0">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <legend className="text-section font-bold text-ink">{legend}</legend>
        {hint}
      </div>
      <div className="flex gap-3">
        {options.map((option) => {
          const checked = option.value === value
          return (
            <label
              key={option.value}
              className={[
                'flex min-h-[52px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-[14px]',
                'px-3 text-body font-semibold transition-colors duration-150',
                'has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-green',
                checked
                  ? 'bg-green text-surface'
                  : 'border border-rule bg-surface text-ink hover:bg-white-hover active:bg-white-press',
              ].join(' ')}
            >
              <input
                type="radio"
                name={name}
                value={option.value}
                checked={checked}
                onChange={() => onChange(option.value)}
                className="sr-only"
              />
              {option.icon}
              <span>{option.label}</span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/** Pick a few. A chosen tile has a green outline, a green tick and a bold green label. */
export function PhotoChoice<T extends string>({
  legend,
  hint,
  options,
  values,
  onToggle,
}: {
  legend: string
  hint?: string
  options: { value: T; label: string; photo: PhotoKey }[]
  values: T[]
  onToggle: (value: T) => void
}) {
  return (
    <fieldset className="border-0 p-0">
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <legend className="text-section font-bold text-ink">{legend}</legend>
        {hint ? <span className="text-label font-semibold text-green">{hint}</span> : null}
      </div>
      <div className="grid grid-cols-3 gap-3">
        {options.map((option) => {
          const checked = values.includes(option.value)
          return (
            <label key={option.value} className="cursor-pointer text-center">
              <input
                type="checkbox"
                checked={checked}
                onChange={() => onToggle(option.value)}
                className="peer sr-only"
              />
              <span
                className={[
                  'relative block overflow-hidden rounded-[14px] transition-colors duration-150',
                  'peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-green',
                  checked ? 'ring-[3px] ring-green' : 'ring-1 ring-rule',
                ].join(' ')}
              >
                <Photo
                  kind={option.photo}
                  alt=""
                  className="aspect-[4/3] w-full"
                  compact
                />
                {checked ? (
                  <span className="absolute right-1.5 top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-green text-surface">
                    <Check size={14} weight="bold" aria-hidden />
                  </span>
                ) : null}
              </span>
              <span
                className={[
                  'mt-1.5 block text-label',
                  checked ? 'font-bold text-green' : 'text-ink-soft',
                ].join(' ')}
              >
                {option.label}
              </span>
            </label>
          )
        })}
      </div>
    </fieldset>
  )
}

/** Works by touch, mouse and arrow keys. */
export function DistanceSlider({
  value,
  onChange,
}: {
  value: number
  onChange: (next: number) => void
}) {
  const id = useId()
  const percent = ((value - MIN_KM) / (MAX_KM - MIN_KM)) * 100

  return (
    <div>
      <div className="mb-3 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-section font-bold text-ink">
          {t.preferences.distanceHeading}
        </label>
        <output htmlFor={id} className="text-section font-bold text-green">
          {t.preferences.distanceValue(value)}
        </output>
      </div>
      <div className="relative flex h-[26px] items-center">
        <span aria-hidden className="absolute inset-x-0 h-[6px] rounded-full bg-rule" />
        <span
          aria-hidden
          className="absolute h-[6px] rounded-full bg-green"
          style={{ width: `${percent}%` }}
        />
        <input
          id={id}
          type="range"
          className="distance relative z-10 h-[26px] w-full cursor-pointer"
          min={MIN_KM}
          max={MAX_KM}
          step={1}
          value={value}
          aria-label={t.preferences.distanceLabel}
          aria-valuetext={t.preferences.distanceValue(value)}
          onChange={(event) => onChange(Number(event.target.value))}
        />
      </div>
      <div className="mt-2 flex justify-between text-label text-ink-soft">
        <span>{t.preferences.distanceMin}</span>
        <span>{t.preferences.distanceMax}</span>
      </div>
    </div>
  )
}
