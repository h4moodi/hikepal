import { StrictMode, useEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import '@fontsource/inter/400.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import './styles.css'
import { App } from './App'
import { PhoneFrame } from './frame/PhoneFrame'
import { AppProvider } from './state/AppState'

/** A roomy screen with a mouse or trackpad gets the phone frame. */
const DESKTOP = '(min-width: 900px) and (min-height: 640px) and (pointer: fine)'

function Root() {
  const insideFrame = window.self !== window.top
  const [desktop, setDesktop] = useState(() => window.matchMedia(DESKTOP).matches)

  useEffect(() => {
    const query = window.matchMedia(DESKTOP)
    const onChange = (event: MediaQueryListEvent) => setDesktop(event.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  if (desktop && !insideFrame) return <PhoneFrame />

  return (
    <AppProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <App />
      </BrowserRouter>
    </AppProvider>
  )
}

createRoot(document.getElementById('root') as HTMLElement).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
