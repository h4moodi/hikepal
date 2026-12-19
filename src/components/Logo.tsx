import { t } from '../i18n'

/** A thin outlined mountain with two peaks, next to the name in bold. */
export function Logo({ on = 'light', size = 28 }: { on?: 'light' | 'photo'; size?: number }) {
  const colour = on === 'photo' ? 'text-surface' : 'text-green'
  return (
    <span className={`inline-flex items-center gap-2 ${colour}`}>
      <svg
        width={size}
        height={size * 0.72}
        viewBox="0 0 40 29"
        fill="none"
        aria-hidden
        focusable="false"
      >
        <path
          d="M2 26 L13 8 L19 18 M16 26 L26 5 L38 26 Z"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
        <path d="M2 26 H38" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
      <span
        className={`text-[22px] font-bold tracking-[-0.02em] ${on === 'photo' ? 'text-surface' : 'text-ink'}`}
      >
        {t.app.name}
      </span>
    </span>
  )
}
