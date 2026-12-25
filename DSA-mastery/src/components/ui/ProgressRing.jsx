import { useId } from 'react'

export default function ProgressRing({
  value = 0,
  size = 112,
  strokeWidth = 9,
  centerLabel,
  centerSublabel,
  accentStart = '#3b82f6',
  accentEnd = '#8b5cf6',
}) {
  const gradientId = useId()
  const clamped = Math.max(0, Math.min(100, value))
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const dashOffset = circumference - (clamped / 100) * circumference

  return (
    <div
      className="relative inline-flex items-center justify-center shrink-0"
      style={{ width: size, height: size }}
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={centerSublabel || 'Completion percentage'}
    >
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 block">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={accentStart} />
            <stop offset="100%" stopColor={accentEnd} />
          </linearGradient>
        </defs>
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="rgba(148, 163, 184, 0.14)"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={`url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{ transition: 'stroke-dashoffset 500ms ease-out' }}
        />
      </svg>

      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2">
        <span className="text-xl sm:text-2xl font-extrabold text-slate-100 tabular-nums leading-none">
          {centerLabel ?? `${clamped}%`}
        </span>
        {centerSublabel && (
          <span className="text-[11px] font-medium text-slate-400 mt-1 leading-tight">
            {centerSublabel}
          </span>
        )}
      </div>
    </div>
  )
}
