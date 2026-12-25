import { useEffect, useId, useRef } from 'react'
import { AlertTriangle } from 'lucide-react'
import Button from './Button.jsx'

/**
 * Accessible confirmation modal built on native <dialog>.
 * Uses showModal() for native inert backdrop, focus containment, Esc dismissal, and focus return.
 */
export default function ConfirmModal({
  open,
  title,
  description,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (open && !dialog.open) {
      dialog.showModal()
    } else if (!open && dialog.open) {
      dialog.close()
    }
  }, [open])

  const handleClose = () => {
    const dialog = dialogRef.current
    if (!dialog) return
    const result = dialog.returnValue
    dialog.returnValue = ''
    if (result === 'confirm') {
      onConfirm?.()
    } else {
      onCancel?.()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className="app-modal"
      onClose={handleClose}
      onClick={(event) => {
        const dialog = dialogRef.current
        if (!dialog || event.target !== dialog) return
        const rect = dialog.getBoundingClientRect()
        const outside =
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        if (outside) dialog.close('cancel')
      }}
    >
      <div className="surface-card rounded-2xl p-6 space-y-5 border border-slate-700/80 shadow-2xl">
        <div className="flex items-start gap-3.5">
          <div
            className={`size-10 rounded-xl border flex items-center justify-center shrink-0 ${
              variant === 'danger'
                ? 'bg-rose-500/15 border-rose-500/30 text-rose-400'
                : 'bg-blue-500/15 border-blue-500/30 text-blue-400'
            }`}
          >
            <AlertTriangle className="size-5" aria-hidden="true" />
          </div>
          <div className="space-y-1 min-w-0">
            <h1 id={titleId} className="text-lg font-bold text-slate-100">
              {title}
            </h1>
            <p className="text-sm text-slate-400 leading-relaxed">{description}</p>
          </div>
        </div>

        <form method="dialog" className="flex flex-wrap items-center justify-end gap-2.5">
          <Button type="submit" value="cancel" variant="secondary" autoFocus>
            {cancelLabel}
          </Button>
          <Button type="submit" value="confirm" variant={variant === 'danger' ? 'danger' : 'primary'}>
            {confirmLabel}
          </Button>
        </form>
      </div>
    </dialog>
  )
}
