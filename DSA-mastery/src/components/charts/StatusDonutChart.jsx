export default function StatusDonutChart({
  completed = 0,
  inProgress = 0,
  needsRevision = 0,
  notStarted = 120,
  total = 120,
  size = 168,
}) {
  const strokeWidth = 18
  const radius = (size - strokeWidth) / 2
  const circumference = 2 * Math.PI * radius
  const center = size / 2

  const segments = [
    { key: 'completed', label: 'Completed', count: completed, color: '#10b981' },
    { key: 'inProgress', label: 'In Progress', count: inProgress, color: '#3b82f6' },
    { key: 'needsRevision', label: 'Needs Revision', count: needsRevision, color: '#f59e0b' },
    { key: 'notStarted', label: 'Not Started', count: notStarted, color: '#334155' },
  ]

  const cumulative = segments.reduce((acc, seg) => {
    const prev = acc.length > 0 ? acc[acc.length - 1].end : 0
    const len = total > 0 ? (seg.count / total) * circumference : 0
    acc.push({ ...seg, len, offset: prev, end: prev + len })
    return acc
  }, [])

  const pct = total > 0 ? Math.round((completed / total) * 100) : 0

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6">
      <div className="relative shrink-0" style={{ width: size, height: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 block">
          <circle
            cx={center}
            cy={center}
            r={radius}
            fill="none"
            stroke="rgba(30, 41, 59, 0.7)"
            strokeWidth={strokeWidth}
          />
          {cumulative.map((seg) =>
            seg.count > 0 ? (
              <circle
                key={seg.key}
                cx={center}
                cy={center}
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={strokeWidth}
                strokeDasharray={`${seg.len} ${circumference}`}
                strokeDashoffset={-seg.offset}
                style={{ transition: 'stroke-dasharray 500ms ease, stroke-dashoffset 500ms ease' }}
              />
            ) : null
          )}
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-3xl font-extrabold text-slate-100 tabular-nums">{pct}%</span>
          <span className="text-xs text-slate-400">mastered</span>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-1 gap-3 w-full min-w-0">
        {segments.map((seg) => (
          <div key={seg.key} className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2 min-w-0">
              <span
                className="size-2.5 rounded-full shrink-0"
                style={{ backgroundColor: seg.color }}
                aria-hidden="true"
              />
              <span className="text-xs sm:text-sm text-slate-300 truncate">{seg.label}</span>
            </div>
            <span className="text-sm font-bold text-slate-100 tabular-nums shrink-0">
              {seg.count}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
