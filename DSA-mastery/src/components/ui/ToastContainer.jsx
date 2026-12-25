import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react'
import { useProgress } from '../../context/ProgressContext.jsx'

const TONE_MAP = {
  success: {
    wrap: 'border-emerald-500/35 bg-[#0a1820]/95 text-emerald-100',
    icon: CheckCircle2,
    iconClass: 'text-emerald-400',
  },
  error: {
    wrap: 'border-rose-500/35 bg-[#1b0e18]/95 text-rose-100',
    icon: AlertCircle,
    iconClass: 'text-rose-400',
  },
  info: {
    wrap: 'border-blue-500/30 bg-[#0b152a]/95 text-slate-100',
    icon: Info,
    iconClass: 'text-blue-400',
  },
}

export default function ToastContainer() {
  const { toasts, dismissToast } = useProgress()
  if (toasts.length === 0) return null

  return (
    <div
      className="fixed bottom-4 end-4 z-50 flex flex-col gap-2 max-w-[calc(100dvw-2rem)] sm:max-w-sm"
      role="status"
      aria-live="polite"
    >
      {toasts.map((toast) => {
        const config = TONE_MAP[toast.tone] || TONE_MAP.info
        const Icon = config.icon
        return (
          <div
            key={toast.id}
            className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border shadow-xl backdrop-blur-xl text-sm ${config.wrap}`}
          >
            <Icon className={`size-4 shrink-0 ${config.iconClass}`} aria-hidden="true" />
            <span className="flex-1 min-w-0 truncate">{toast.message}</span>
            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-slate-400 hover:text-white transition-colors shrink-0"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>
        )
      })}
    </div>
  )
}
