import Icon from '../ui/Icon'

type Props = Readonly<{
  open: boolean
  title?: string
  message?: string
  confirmLabel?: string
  cancelLabel?: string
  confirmClassName?: string
  onConfirm?: () => Promise<void> | void
  onCancel?: () => void
}>

export default function ConfirmModal({ open, title = 'Confirm', message, confirmLabel = 'Delete', cancelLabel = 'Cancel', confirmClassName = 'bg-red-600 text-white', onConfirm, onCancel }: Props) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <button aria-hidden className="absolute inset-0 bg-black/40" onClick={onCancel} tabIndex={-1} />
      <div className="relative bg-white rounded-lg shadow-lg w-80 p-4 z-10">
        <div className="flex items-start gap-3">
          <div className="mt-1">
            <Icon name="AlertTriangle" className="h-6 w-6 text-yellow-500" />
          </div>
          <div>
            <h3 className="text-sm font-semibold">{title}</h3>
            {message ? <p className="mt-1 text-xs text-slate-600">{message}</p> : null}
          </div>
        </div>
        <div className="mt-4 flex justify-end gap-2">
          <button className="px-3 py-1 rounded bg-gray-100" onClick={onCancel}>{cancelLabel}</button>
          <button className={`px-3 py-1 rounded ${confirmClassName}`} onClick={() => { void Promise.resolve(onConfirm?.()); }}>{confirmLabel}</button>
        </div>
      </div>
    </div>
  )
}
