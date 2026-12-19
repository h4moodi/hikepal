import { useApp } from '../state/AppState'
import { t } from '../i18n'

/** One polite message at a time, with Undo for eight seconds. */
export function Toast() {
  const { toast, dismissToast } = useApp()

  return (
    <div
      role="status"
      aria-live="polite"
      className="toast-dock pointer-events-none fixed inset-x-0 z-40 flex justify-center px-side"
    >
      {toast ? (
        <div
          key={toast.id}
          className="pointer-events-auto flex w-full max-w-[420px] items-center gap-3 rounded-[14px] bg-ink px-4 py-3 text-surface shadow-float"
        >
          <p className="flex-1 text-label">{toast.text}</p>
          {toast.undo ? (
            <button
              type="button"
              onClick={() => {
                toast.undo?.()
                dismissToast()
              }}
              className="min-h-[44px] rounded-[10px] px-3 text-label font-bold text-surface underline underline-offset-4"
            >
              {t.trips.undo}
            </button>
          ) : null}
        </div>
      ) : null}
    </div>
  )
}
