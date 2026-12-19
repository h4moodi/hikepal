import { useEffect, useRef } from 'react'
import { t } from '../i18n'

/**
 * Moving to a new screen puts focus on its title and renames the tab, so the
 * outer page and a copied link always match what is on screen.
 */
export function usePage(title: string) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    document.title = `${title}, ${t.app.name}`
  }, [title])

  useEffect(() => {
    ref.current?.focus({ preventScroll: true })
  }, [])

  return ref
}
