import { useNavigate } from 'react-router-dom'
import { Compass } from '@phosphor-icons/react'
import { Button } from '../components/Button'
import { Logo } from '../components/Logo'
import { usePage } from '../components/usePage'
import { t } from '../i18n'

export function NotFound() {
  const titleRef = usePage(t.notFound.title)
  const navigate = useNavigate()

  return (
    <div className="min-h-dvh px-side pt-8">
      <Logo />
      <main id="main" className="mt-16 text-center">
        <Compass size={44} weight="light" className="mx-auto text-green" aria-hidden />
        <h1 ref={titleRef} tabIndex={-1} className="mt-4 text-title font-bold text-ink outline-offset-4">
          {t.notFound.title}
        </h1>
        <p className="mx-auto mt-2 max-w-[34ch] text-body text-ink-soft">{t.notFound.body}</p>
        <div className="mx-auto mt-6 max-w-[280px]">
          <Button tone="green" onClick={() => navigate('/explore')}>
            {t.states.backToExplore}
          </Button>
        </div>
      </main>
    </div>
  )
}
