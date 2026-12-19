import { Link } from 'react-router-dom'
import { Backpack, Compass, MapTrifold, User } from '@phosphor-icons/react'
import { t } from '../i18n'

export type TabKey = 'explore' | 'map' | 'trips' | 'profile'

const TABS: { key: TabKey; to: string; label: string; Icon: typeof Compass }[] = [
  { key: 'explore', to: '/explore', label: t.tabs.explore, Icon: Compass },
  { key: 'map', to: '/map', label: t.tabs.map, Icon: MapTrifold },
  { key: 'trips', to: '/trips', label: t.tabs.trips, Icon: Backpack },
  { key: 'profile', to: '/profile', label: t.tabs.profile, Icon: User },
]

export function TabBar({ active }: { active: TabKey }) {
  return (
    <nav
      aria-label={t.app.name}
      data-tabbar
      className="fixed inset-x-0 bottom-0 z-30 border-t border-rule bg-surface pb-[env(safe-area-inset-bottom,0px)]"
    >
      <ul className="mx-auto flex max-w-[520px] items-stretch justify-around">
        {TABS.map(({ key, to, label, Icon }) => {
          const current = key === active
          return (
            <li key={key} className="flex-1">
              <Link
                to={to}
                aria-current={current ? 'page' : undefined}
                className={[
                  'flex min-h-[56px] flex-col items-center justify-center gap-1 px-2 py-2',
                  'text-label transition-colors duration-150',
                  current ? 'font-bold text-green' : 'font-normal text-ink-soft',
                ].join(' ')}
              >
                <Icon size={24} weight={current ? 'fill' : 'light'} aria-hidden />
                <span>{label}</span>
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
