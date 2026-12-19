import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'
import { Toast } from './components/Toast'
import { Explore } from './screens/Explore'
import { MapScreen } from './screens/MapScreen'
import { NotFound } from './screens/NotFound'
import { Preferences } from './screens/Preferences'
import { Profile } from './screens/Profile'
import { Trail } from './screens/Trail'
import { Trips } from './screens/Trips'
import { Welcome } from './screens/Welcome'
import { t } from './i18n'

export function App() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[10px] focus:bg-surface focus:px-4 focus:py-3 focus:text-body focus:font-bold focus:text-green focus:shadow-float"
      >
        {t.app.skipToContent}
      </a>
      <TellTheOuterPage />
      <Routes>
        <Route path="/" element={<Welcome />} />
        <Route path="/preferences" element={<Preferences />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/trail/:id" element={<Trail />} />
        <Route path="/map" element={<MapScreen />} />
        <Route path="/trips" element={<Trips />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Toast />
    </>
  )
}

/** Inside the phone frame, keep the outer address bar and tab title in step. */
function TellTheOuterPage() {
  const location = useLocation()
  const base = import.meta.env.BASE_URL.replace(/\/$/, '')

  useEffect(() => {
    if (window.self === window.top) return
    const send = () =>
      window.parent.postMessage(
        {
          source: 'hikepal',
          path: `${base}${location.pathname}${location.search}`,
          title: document.title,
        },
        window.location.origin,
      )
    send()
    const timer = window.setTimeout(send, 60)
    return () => window.clearTimeout(timer)
  }, [location])

  return null
}
