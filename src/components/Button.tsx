import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { CircleNotch } from '@phosphor-icons/react'

export type ButtonTone = 'orange' | 'green' | 'white' | 'glass'

const TONES: Record<ButtonTone, string> = {
  /** Orange means committing to something. Never white text on orange. */
  orange:
    'bg-orange text-ink hover:bg-orange-hover active:bg-orange-press disabled:bg-orange/50 disabled:text-ink/60',
  green:
    'bg-green text-surface hover:bg-green-hover active:bg-green-press disabled:bg-green/40 disabled:text-surface',
  white:
    'bg-surface text-green border border-rule hover:bg-white-hover active:bg-white-press active:text-green-press disabled:text-ink-soft',
  glass:
    'on-photo bg-surface/15 text-surface border border-surface/70 backdrop-blur-sm hover:bg-surface/25 active:bg-surface/35',
}

interface Props extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: ButtonTone
  busy?: boolean
  full?: boolean
  children: ReactNode
}

export function Button({
  tone = 'green',
  busy = false,
  full = true,
  className = '',
  children,
  disabled,
  ...rest
}: Props) {
  return (
    <button
      type="button"
      {...rest}
      disabled={disabled || busy}
      aria-busy={busy || undefined}
      className={[
        'inline-flex min-h-[52px] items-center justify-center gap-2 rounded-[14px] px-5',
        'text-body font-bold transition-colors duration-150',
        'disabled:cursor-not-allowed',
        full ? 'w-full' : '',
        TONES[tone],
        className,
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {busy ? <CircleNotch size={20} weight="bold" className="animate-spin" aria-hidden /> : null}
      {children}
    </button>
  )
}
