import { useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import { Photo } from '../components/Photo'
import { Popup } from '../components/Popup'
import { usePage } from '../components/usePage'
import { useApp } from '../state/AppState'
import { t } from '../i18n'

export function Welcome() {
  const titleRef = usePage(t.app.tagline)
  const navigate = useNavigate()
  const { account, startDemo } = useApp()
  const [loginOpen, setLoginOpen] = useState(false)

  /** Someone who has already started goes straight to Explore. */
  if (account !== 'none') return <Navigate to="/explore" replace />

  return (
    <div className="relative flex min-h-dvh flex-col">
      <Photo kind="welcome" alt={t.welcome.photoAlt} className="absolute inset-0 h-full w-full" compact />
      <span
        aria-hidden
        className="absolute inset-0 bg-gradient-to-b from-[rgb(10_18_14/0.7)] via-[rgb(10_18_14/0.15)] to-[rgb(10_18_14/0.9)]"
      />

      <header className="relative px-side pt-8">
        <Logo on="photo" />
      </header>

      <main id="main" className="relative mt-auto px-side pb-10 pt-16">
        <p className="flex items-center gap-3 text-label font-semibold tracking-[0.04em] text-surface">
          <span aria-hidden className="block h-[3px] w-6 rounded-full bg-orange" />
          {t.welcome.eyebrow}
        </p>
        <h1
          ref={titleRef}
          tabIndex={-1}
          className="mt-4 max-w-[12ch] text-[clamp(2.75rem,11.5vw,3.5rem)] font-bold leading-[1.05] tracking-[-0.03em] text-surface outline-offset-4"
        >
          {t.welcome.headline}
        </h1>
        <p className="mt-4 max-w-[36ch] text-body text-surface">{t.welcome.blurb}</p>

        <div className="mt-8 flex flex-col gap-3">
          <Button tone="orange" onClick={() => navigate('/preferences')}>
            {t.welcome.getStarted}
          </Button>
          <Button tone="glass" onClick={() => setLoginOpen(true)}>
            {t.welcome.logIn}
          </Button>
        </div>
      </main>

      <Popup
        open={loginOpen}
        onClose={() => setLoginOpen(false)}
        title={t.login.title}
        description={t.login.body}
      >
        <p className="text-body font-bold text-ink">{t.login.account}</p>
        <Button
          tone="green"
          onClick={() => {
            setLoginOpen(false)
            startDemo()
            navigate('/explore')
          }}
        >
          {t.login.continue}
        </Button>
        <Button tone="white" onClick={() => setLoginOpen(false)}>
          {t.login.back}
        </Button>
      </Popup>
    </div>
  )
}
