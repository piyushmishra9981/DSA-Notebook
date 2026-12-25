import { useState } from 'react'
import { CalendarDays } from 'lucide-react'

export default function WeeklyActivityChart({ data = [], dailyGoal = 3 }) {
  const [hoveredIndex, setHoveredIndex] = useState(null)

  const maxCount = Math.max(dailyGoal, ...data.map((d) => d.count), 1)
  const totalWeek = data.reduce((sum, d) => sum + d.count, 0)
  const goalPct = Math.min(100, Math.round((dailyGoal / maxCount) * 100))

  return (
    <div className="space-y-4">
      {/* Header stats strip */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-400">
        <div className="flex items-center gap-2">
          <CalendarDays className="size-4 text-blue-400" aria-hidden="true" />
          <span>
            Last 7 days ·{' '}
            <strong className="text-slate-100 tabular-nums">{totalWeek}</strong> solved
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2 rounded-full bg-gradient-to-r from-blue-500 to-violet-500" />
            Solved
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 border-t border-dashed border-blue-400/70" />
            Goal ({dailyGoal}/day)
          </span>
        </div>
      </div>

      {/* Chart canvas */}
      <div className="relative h-44 sm:h-48 pt-6 pb-8 px-1">
        {/* Horizontal baseline grid */}
        <div className="absolute inset-x-1 top-6 bottom-8 flex flex-col justify-between pointer-events-none">
          <div className="border-t border-slate-800/70 w-full" />
          <div className="border-t border-slate-800/50 w-full" />
          <div className="border-t border-slate-800/50 w-full" />
          <div className="border-t border-slate-700/80 w-full" />
        </div>

        {/* Daily goal reference line */}
        <div
          className="absolute inset-x-1 border-t border-dashed border-blue-400/55 pointer-events-none transition-all duration-300"
          style={{ bottom: `calc(2rem + (100% - 3.5rem) * ${goalPct / 100})` }}
          aria-hidden="true"
        >
          <span className="absolute -top-4 end-0 text-[10px] font-medium text-blue-300/90 tabular-nums bg-[#0b1224]/90 px-1 rounded">
            Goal: {dailyGoal}
          </span>
        </div>

        {/* Bars */}
        <div className="relative h-full grid grid-cols-7 gap-2 sm:gap-3 items-end">
          {data.map((day, index) => {
            const heightPct = day.count > 0 ? Math.max(10, (day.count / maxCount) * 100) : 0
            const isHovered = hoveredIndex === index
            const reachedGoal = day.count >= dailyGoal && day.count > 0

            return (
              <div
                key={day.dateKey}
                className="relative h-full flex flex-col items-center justify-end group"
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
                onFocus={() => setHoveredIndex(index)}
                onBlur={() => setHoveredIndex(null)}
                tabIndex={0}
                aria-label={`${day.fullDate}: ${day.count} question${day.count === 1 ? '' : 's'} solved`}
              >
                {/* Hover Tooltip */}
                {isHovered && (
                  <div className="absolute -top-1 z-10 px-2 py-1 rounded-lg bg-slate-900 border border-slate-700 shadow-xl text-[11px] whitespace-nowrap pointer-events-none">
                    <span className="font-semibold text-slate-100 tabular-nums">{day.count}</span>
                    <span className="text-slate-400"> · {day.fullDate}</span>
                  </div>
                )}

                {/* Bar track */}
                <div className="w-full max-w-[38px] h-full flex items-end justify-center">
                  {day.count > 0 ? (
                    <div
                      className={`w-full rounded-t-lg transition-all duration-300 ${
                        reachedGoal
                          ? 'bg-gradient-to-t from-emerald-500 to-teal-300 shadow-[0_0_16px_-2px_rgba(16,185,129,0.5)]'
                          : 'bg-gradient-to-t from-blue-600 via-indigo-500 to-violet-400 shadow-[0_0_14px_-2px_rgba(59,130,246,0.45)]'
                      } ${isHovered ? 'brightness-115 scale-x-105' : ''}`}
                      style={{ height: `${heightPct}%` }}
                    />
                  ) : (
                    <div
                      className={`w-full h-1.5 rounded-full transition-colors ${
                        day.isToday
                          ? 'bg-blue-500/35'
                          : isHovered
                            ? 'bg-slate-600/70'
                            : 'bg-slate-800/90'
                      }`}
                    />
                  )}
                </div>

                {/* X-axis label */}
                <span
                  className={`absolute -bottom-6 text-[11px] font-medium tabular-nums ${
                    day.isToday ? 'text-blue-300 font-semibold' : 'text-slate-400'
                  }`}
                >
                  {day.day}
                </span>
              </div>
            )
          })}
        </div>
      </div>

      {totalWeek === 0 && (
        <p className="text-xs text-slate-400 text-center bg-slate-900/50 border border-slate-800/70 rounded-xl px-3 py-2">
          No completed questions logged this week yet. Mark a question as{' '}
          <span className="text-emerald-300 font-medium">Solved Independently</span> to start tracking your activity.
        </p>
      )}
    </div>
  )
}
