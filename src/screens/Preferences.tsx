import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Cloud, Sun, SunHorizon } from '@phosphor-icons/react'
import { Button } from '../components/Button'
import { ChoiceGroup, DistanceSlider, PhotoChoice } from '../components/Choice'
import { usePage } from '../components/usePage'
import { LEVELS, OUTDOORS, SKY_CHOICES, type SkyChoice } from '../lib/prefs'
import type { Level, Outdoor, PhotoKey } from '../data/types'
import { useApp } from '../state/AppState'
import { t } from '../i18n'

const OUTDOOR_PHOTOS: Record<Outdoor, PhotoKey> = {
  forest: 'redwoods',
  mountain: 'ridge',
  lake: 'lake',
  coast: 'coast',
  desert: 'desert',
}

const SKY_ICONS: Record<SkyChoice, React.ReactNode> = {
  sunny: <Sun size={20} weight="light" aria-hidden />,
  cloudy: <Cloud size={20} weight="light" aria-hidden />,
  any: <SunHorizon size={20} weight="light" aria-hidden />,
}

export function Preferences() {
  const titleRef = usePage(t.preferences.title)
  const navigate = useNavigate()
  const [params] = useSearchParams()
  const { preferences, setPreferences, account, startGuest, showToast } = useApp()

  /** Opened from a filter button, so leaving must change nothing. */
  const editing = params.get('from') === 'filter'
  const [draft, setDraft] = useState(preferences)

  function leave() {
    navigate(-1)
  }

  function apply() {
    setPreferences(draft)
    if (account === 'none') startGuest()
    if (editing) {
      showToast(t.preferences.saved)
      navigate(-1)
    } else {
      navigate('/explore')
    }
  }

  function skip() {
    if (editing) {
      leave()
      return
    }
    if (account === 'none') startGuest()
    navigate('/explore')
  }

  return (
    <div className="min-h-dvh pb-10">
      <header className="flex items-center justify-between gap-2 px-side pt-5">
        <button
          type="button"
          onClick={leave}
          className="flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-white-hover active:bg-white-press"
        >
          <ArrowLeft size={22} weight="light" aria-hidden />
          <span className="sr-only">{t.preferences.back}</span>
        </button>
        <p className="text-label font-bold tracking-[0.03em] text-green">{t.preferences.eyebrow}</p>
        <button
          type="button"
          onClick={skip}
          className="flex min-h-[44px] items-center rounded-[10px] px-2 text-body text-ink-soft hover:text-ink"
        >
          {editing ? t.preferences.cancel : t.preferences.skip}
        </button>
      </header>

      <main id="main" className="px-side pt-4">
        <h1
          ref={titleRef}
          tabIndex={-1}
          className="max-w-[16ch] text-title font-bold text-ink outline-offset-4"
        >
          {t.preferences.title}
        </h1>
        <p className="mt-2 text-body text-ink-soft">{t.preferences.blurb}</p>

        <div className="mt-7 flex flex-col gap-7">
          <DistanceSlider
            value={draft.maxKm}
            onChange={(maxKm) => setDraft((current) => ({ ...current, maxKm }))}
          />

          <ChoiceGroup
            name="pace"
            legend={t.preferences.paceHeading}
            value={draft.pace}
            onChange={(pace: Level) => setDraft((current) => ({ ...current, pace }))}
            options={LEVELS.map((level) => ({ value: level, label: t.levels[level] }))}
          />

          <PhotoChoice
            legend={t.preferences.outdoorsHeading}
            hint={t.preferences.outdoorsHint}
            values={draft.outdoors}
            onToggle={(kind: Outdoor) =>
              setDraft((current) => ({
                ...current,
                outdoors: current.outdoors.includes(kind)
                  ? current.outdoors.filter((o) => o !== kind)
                  : [...current.outdoors, kind],
              }))
            }
            options={OUTDOORS.map((kind) => ({
              value: kind,
              label: t.outdoors[kind],
              photo: OUTDOOR_PHOTOS[kind],
            }))}
          />

          <ChoiceGroup
            name="sky"
            legend={t.preferences.skyHeading}
            value={draft.sky}
            onChange={(sky: SkyChoice) => setDraft((current) => ({ ...current, sky }))}
            options={SKY_CHOICES.map((choice) => ({
              value: choice,
              label: choice === 'any' ? t.sky.any : t.sky[choice],
              icon: SKY_ICONS[choice],
            }))}
          />
        </div>

        <div className="mt-9">
          <Button tone="green" onClick={apply}>
            {t.preferences.submit}
          </Button>
          <p className="mt-3 text-center text-label text-ink-soft">{t.preferences.footnote}</p>
        </div>
      </main>
    </div>
  )
}
