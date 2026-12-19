import type { ReactNode } from 'react'
import { ArrowClockwise, Compass, WarningCircle } from '@phosphor-icons/react'
import { Button } from './Button'
import { t } from '../i18n'

/** A grey block that stands in for something still on its way. */
export function Skeleton({ className = '' }: { className?: string }) {
  return <div className={`animate-pulse rounded-[14px] bg-rule ${className}`} aria-hidden />
}

/** Loading always says what it is doing. */
export function Loading({ what = t.states.loading }: { what?: string }) {
  return (
    <div className="px-side py-6">
      <p role="status" className="text-label text-ink-soft">
        {what}
      </p>
      <div className="mt-4 flex flex-col gap-4">
        <Skeleton className="h-[52px]" />
        <Skeleton className="h-[188px] rounded-[20px]" />
        <Skeleton className="h-[188px] rounded-[20px]" />
      </div>
    </div>
  )
}

export function ErrorState({
  title = t.states.errorTitle,
  body = t.states.errorBody,
  onRetry,
}: {
  title?: string
  body?: string
  onRetry: () => void
}) {
  return (
    <div className="px-side py-10 text-center">
      <WarningCircle size={40} weight="light" className="mx-auto text-error" aria-hidden />
      <h2 className="mt-3 text-section font-bold text-ink">{title}</h2>
      <p className="mx-auto mt-2 max-w-[32ch] text-label text-ink-soft">{body}</p>
      <div className="mx-auto mt-5 max-w-[280px]">
        <Button tone="green" onClick={onRetry}>
          <ArrowClockwise size={20} weight="bold" aria-hidden />
          {t.states.tryAgain}
        </Button>
      </div>
    </div>
  )
}

export function EmptyState({
  title,
  body,
  action,
  icon,
}: {
  title: string
  body: string
  action?: ReactNode
  icon?: ReactNode
}) {
  return (
    <div className="rounded-[20px] border border-dashed border-rule bg-surface px-5 py-8 text-center">
      <div className="mx-auto text-green" aria-hidden>
        {icon ?? <Compass size={36} weight="light" className="mx-auto" />}
      </div>
      <h3 className="mt-3 text-section font-bold text-ink">{title}</h3>
      <p className="mx-auto mt-2 max-w-[34ch] text-label text-ink-soft">{body}</p>
      {action ? <div className="mx-auto mt-5 max-w-[260px]">{action}</div> : null}
    </div>
  )
}
