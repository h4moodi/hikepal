import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CaretRight, Heart } from '@phosphor-icons/react'
import { Button } from '../components/Button'
import { Photo } from '../components/Photo'
import { Popup } from '../components/Popup'
import { TabBar } from '../components/TabBar'
import { EmptyState } from '../components/States'
import { usePage } from '../components/usePage'
import { trailById } from '../data/trails'
import { useApp } from '../state/AppState'
import { t } from '../i18n'

export function Profile() {
  const titleRef = usePage(t.profile.title)
  const navigate = useNavigate()
  const { account, saved, totals, logOut, resetEverything, showToast } = useApp()
  const [resetOpen, setResetOpen] = useState(false)

  const savedTrails = saved.map((id) => trailById(id)).filter((trail) => trail !== undefined)

  return (
    <div className="min-h-dvh pb-tabbar">
      <main id="main" className="px-side pt-6">
        <h1 ref={titleRef} tabIndex={-1} className="text-title font-bold text-ink outline-offset-4">
          {t.profile.title}
        </h1>
        <p className="mt-2 text-body text-ink-soft">{t.profile.blurb}</p>

        <section className="mt-6 rounded-[20px] bg-surface p-5 shadow-card">
          <h2 className="text-section font-bold text-ink">
            {account === 'demo' ? t.profile.demoName : t.profile.guestName}
          </h2>
          <p className="mt-1 text-body font-semibold text-green">
            {t.profile.totals(totals.trails, totals.km)}
          </p>
          <div className="mt-4 flex flex-col gap-3">
            <Button tone="green" onClick={() => navigate('/preferences?from=filter')}>
              {t.profile.preferences}
            </Button>
            <Button tone="white" onClick={() => navigate('/trips')}>
              {t.profile.trips}
            </Button>
          </div>
        </section>

        <section className="mt-8" aria-labelledby="saved-heading">
          <div className="flex items-baseline justify-between gap-3">
            <h2 id="saved-heading" className="text-section font-bold text-ink">
              {t.profile.savedHeading}
            </h2>
            <span className="text-label font-semibold text-green">
              {t.profile.savedCount(savedTrails.length)}
            </span>
          </div>

          {savedTrails.length === 0 ? (
            <div className="mt-3">
              <EmptyState
                title={t.profile.noSavedTitle}
                body={t.profile.noSaved}
                icon={<Heart size={36} weight="light" className="mx-auto" />}
              />
            </div>
          ) : (
            <ul className="mt-3 flex flex-col gap-3">
              {savedTrails.map((trail) => (
                <li key={trail.id}>
                  <button
                    type="button"
                    onClick={() => navigate(`/trail/${trail.id}`, { state: { from: 'profile' } })}
                    className="flex w-full items-center gap-3 rounded-[20px] border border-rule bg-surface p-3 text-left hover:bg-white-hover active:bg-white-press"
                  >
                    <Photo
                      kind={trail.photos[0]}
                      alt=""
                      className="h-[56px] w-[56px] shrink-0 rounded-[14px]"
                      compact
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-body font-bold text-ink">{trail.name}</span>
                      <span className="block text-label text-ink-soft">
                        {trail.park}, {trail.km} km
                      </span>
                    </span>
                    <CaretRight size={20} weight="light" className="shrink-0 text-ink-soft" aria-hidden />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <p className="mt-8 text-label text-ink-soft">{t.app.sampleData}</p>

        <div className="mt-6 flex flex-col gap-3">
          <Button tone="white" onClick={() => setResetOpen(true)}>
            {t.profile.reset}
          </Button>
          <Button
            tone="white"
            onClick={() => {
              logOut()
              navigate('/')
            }}
          >
            {t.profile.logOut}
          </Button>
          <p className="text-center text-label text-ink-soft">{t.profile.logOutHint}</p>
        </div>
      </main>

      <Popup
        open={resetOpen}
        onClose={() => setResetOpen(false)}
        title={t.profile.resetTitle}
        description={t.profile.resetBody}
      >
        <Button
          tone="green"
          onClick={() => {
            setResetOpen(false)
            resetEverything()
            showToast(t.profile.resetDone)
            navigate('/')
          }}
        >
          {t.profile.resetConfirm}
        </Button>
        <Button tone="white" onClick={() => setResetOpen(false)}>
          {t.profile.resetCancel}
        </Button>
      </Popup>

      <TabBar active="profile" />
    </div>
  )
}
