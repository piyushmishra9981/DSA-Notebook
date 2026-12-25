import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import { AppIcon } from '../../utils/icons.js'
import ProgressBar from '../ui/ProgressBar.jsx'

export default function PhaseCard({ phase, showDescription = false }) {
  return (
    <Link
      to={`/questions?phase=${phase.id}`}
      className={`group relative surface-card-interactive rounded-2xl p-4 sm:p-5 flex flex-col gap-3.5 overflow-hidden min-w-0 ${phase.borderAccent}`}
    >
      {/* Subtle top-corner color glow */}
      <div
        className={`pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${phase.gradientClass}`}
        aria-hidden="true"
      />

      <div className="relative flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          <div
            className="size-10 rounded-xl border border-slate-700/70 bg-slate-900/75 flex items-center justify-center shrink-0"
            style={{ color: phase.colorHex }}
          >
            <AppIcon name={phase.icon} className="size-5" />
          </div>
          <div className="min-w-0">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Phase {String(phase.order).padStart(2, '0')}
            </span>
            <h3 className="text-sm sm:text-[15px] font-bold text-slate-100 leading-snug truncate group-hover:text-white">
              {phase.title}
            </h3>
          </div>
        </div>

        <ArrowUpRight
          className="size-4 text-slate-500 group-hover:text-blue-300 transition-colors shrink-0 mt-1"
          aria-hidden="true"
        />
      </div>

      {showDescription && (
        <p className="relative text-xs text-slate-400 leading-relaxed line-clamp-2">
          {phase.description}
        </p>
      )}

      <div className="relative mt-auto space-y-2 pt-1">
        <div className="flex items-center justify-between gap-2 text-xs tabular-nums">
          <span className="text-slate-300 font-medium">
            {phase.completed} / {phase.total} solved
          </span>
          <span className="font-bold" style={{ color: phase.colorHex }}>
            {phase.percentage}%
          </span>
        </div>

        <ProgressBar
          value={phase.completed}
          max={phase.total}
          color={phase.colorHex}
          heightClass="h-1.5"
          label={`${phase.title} progress`}
        />

        <div className="flex items-center justify-between gap-2 text-[11px] text-slate-500 tabular-nums">
          <span>{phase.remaining} remaining</span>
          {phase.needsRevision > 0 ? (
            <span className="text-amber-300/90 font-medium">{phase.needsRevision} to revise</span>
          ) : phase.inProgress > 0 ? (
            <span className="text-blue-300/90 font-medium">{phase.inProgress} in progress</span>
          ) : (
            <span>~{phase.estimatedHours}h est.</span>
          )}
        </div>
      </div>
    </Link>
  )
}
