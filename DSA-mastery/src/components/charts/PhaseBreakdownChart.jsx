import { useNavigate } from 'react-router-dom'

export default function PhaseBreakdownChart({ phaseStats = [] }) {
  const navigate = useNavigate()

  return (
    <div className="space-y-3">
      {phaseStats.map((phase) => (
        <button
          key={phase.id}
          type="button"
          onClick={() => navigate(`/questions?phase=${phase.id}`)}
          className="w-full text-left group rounded-xl p-2.5 -mx-2.5 hover:bg-slate-800/45 transition-colors cursor-pointer"
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="size-2.5 rounded-full shrink-0"
                style={{ backgroundColor: phase.colorHex }}
                aria-hidden="true"
              />
              <span className="text-xs sm:text-sm font-medium text-slate-200 group-hover:text-white truncate">
                {String(phase.order).padStart(2, '0')}. {phase.title}
              </span>
            </div>
            <div className="flex items-center gap-2 shrink-0 text-xs tabular-nums">
              <span className="text-slate-400">
                {phase.completed}/{phase.total}
              </span>
              <span className="font-semibold text-slate-200 w-9 text-end">
                {phase.percentage}%
              </span>
            </div>
          </div>

          <div className="h-2.5 w-full rounded-full bg-slate-800/90 overflow-hidden flex">
            {phase.completed > 0 && (
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${(phase.completed / phase.total) * 100}%`,
                  backgroundColor: '#10b981',
                }}
              />
            )}
            {phase.inProgress > 0 && (
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${(phase.inProgress / phase.total) * 100}%`,
                  backgroundColor: '#3b82f6',
                }}
              />
            )}
            {phase.needsRevision > 0 && (
              <div
                className="h-full transition-all duration-500"
                style={{
                  width: `${(phase.needsRevision / phase.total) * 100}%`,
                  backgroundColor: '#f59e0b',
                }}
              />
            )}
          </div>
        </button>
      ))}
    </div>
  )
}
