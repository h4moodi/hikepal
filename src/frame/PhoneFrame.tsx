import { useEffect, useRef } from 'react'
import { Logo } from '../components/Logo'
import { t } from '../i18n'

/**
 * On a computer the app is shown at its real size inside a phone, never scaled
 * down. The address bar and the tab title of this outer page follow the app
 * inside, so a refresh or a copied link opens the same screen.
 */
export function PhoneFrame() {
  const frameRef = useRef<HTMLIFrameElement>(null)
  const start = useRef(`${window.location.pathname}${window.location.search}`)

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.origin !== window.location.origin) return
      const data = event.data as { source?: string; path?: string; title?: string } | null
      if (!data || data.source !== 'hikepal') return
      if (typeof data.path === 'string' && data.path !== `${window.location.pathname}${window.location.search}`) {
        window.history.replaceState(null, '', data.path)
      }
      if (typeof data.title === 'string') document.title = data.title
    }
    window.addEventListener('message', onMessage)
    return () => window.removeEventListener('message', onMessage)
  }, [])

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-6 bg-tint px-6 py-10">
      <div className="text-center">
        <div className="flex justify-center">
          <Logo />
        </div>
        <p className="mt-2 max-w-[44ch] text-label text-ink-soft">{t.frame.note}</p>
      </div>

      <div
        className="relative w-[414px] shrink-0 rounded-[52px] bg-ink p-3 shadow-float"
        style={{ height: 'min(912px, calc(100dvh - 150px))' }}
      >
        <div className="flex h-full w-full flex-col overflow-hidden rounded-[40px] bg-page">
          <StatusBar />
          <iframe
            ref={frameRef}
            title={t.frame.label}
            src={start.current}
            className="w-full flex-1 border-0"
          />
        </div>
      </div>
    </div>
  )
}

function StatusBar() {
  return (
    <div
      aria-hidden
      className="flex h-11 w-full shrink-0 items-center justify-between bg-page px-6 pt-1 text-ink"
    >
      <span className="text-label font-semibold">9:41</span>
      <span className="flex items-center gap-1.5">
        <svg width="18" height="12" viewBox="0 0 18 12" fill="currentColor">
          <rect x="0" y="8" width="3" height="4" rx="1" />
          <rect x="5" y="6" width="3" height="6" rx="1" />
          <rect x="10" y="3" width="3" height="9" rx="1" />
          <rect x="15" y="0" width="3" height="12" rx="1" />
        </svg>
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none" stroke="currentColor" strokeWidth="1.6">
          <path d="M1 4.2 C 5 0.6, 11 0.6, 15 4.2" strokeLinecap="round" />
          <path d="M3.6 7 C 6.2 4.8, 9.8 4.8, 12.4 7" strokeLinecap="round" />
          <circle cx="8" cy="9.8" r="1.2" fill="currentColor" stroke="none" />
        </svg>
        <svg width="26" height="13" viewBox="0 0 26 13" fill="none">
          <rect x="0.6" y="0.6" width="22" height="11.8" rx="3.4" stroke="currentColor" strokeOpacity="0.5" />
          <rect x="2.4" y="2.4" width="16" height="8.2" rx="2.2" fill="currentColor" />
          <path d="M24.4 4.6 v4" stroke="currentColor" strokeOpacity="0.5" strokeWidth="2" strokeLinecap="round" />
        </svg>
      </span>
    </div>
  )
}
