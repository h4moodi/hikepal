import { useEffect, useId, useRef, type ReactNode } from 'react'

interface Props {
  open: boolean
  onClose: () => void
  title: string
  description?: string
  children: ReactNode
  /** Wider popups, such as the photo preview. */
  size?: 'normal' | 'tall'
}

/**
 * One shared dialog, built on the native `<dialog>`: the browser handles the
 * backdrop, Escape, and giving focus back to the button that opened it.
 */
export function Popup({ open, onClose, title, description, children, size = 'normal' }: Props) {
  const ref = useRef<HTMLDialogElement>(null)
  const headingRef = useRef<HTMLHeadingElement>(null)
  const titleId = useId()
  const descriptionId = useId()

  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) {
      dialog.showModal()
      headingRef.current?.focus()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  return (
    <dialog
      ref={ref}
      onClose={onClose}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      className="m-auto w-full max-w-[420px] bg-transparent px-[18px]"
    >
      <div
        className={[
          'rounded-[28px] bg-page p-6 shadow-float',
          size === 'tall' ? 'max-h-[82dvh] overflow-y-auto' : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        <h2
          id={titleId}
          ref={headingRef}
          tabIndex={-1}
          className="text-popup font-bold text-ink outline-offset-4"
        >
          {title}
        </h2>
        {description ? (
          <p id={descriptionId} className="mt-2 text-label text-ink-soft">
            {description}
          </p>
        ) : null}
        <div className="mt-5 flex flex-col gap-3">{children}</div>
      </div>
    </dialog>
  )
}
