export default function ArrayRenderer({ state }) {
  const {
    items = [],
    mode = 'boxes',
    pointers = {},
    active = [],
    selected = [],
    visited = [],
    found = [],
    auxTitle,
    auxEntries = [],
  } = state

  const activeSet = new Set(active)
  const selectedSet = new Set(selected)
  const visitedSet = new Set(visited)
  const foundSet = new Set(found)

  const pointerTagsByIdx = {}
  for (const [label, idx] of Object.entries(pointers)) {
    if (idx === null || idx === undefined || idx < 0 || idx >= items.length) continue
    if (!pointerTagsByIdx[idx]) pointerTagsByIdx[idx] = []
    pointerTagsByIdx[idx].push(label)
  }

  const maxBarVal = Math.max(1, ...items.map((v) => Math.abs(Number(v) || 0)))

  const getToneClass = (idx) => {
    if (foundSet.has(idx)) return 'bg-emerald-500/20 border-emerald-400 text-emerald-100 shadow-[0_0_16px_-4px_rgba(16,185,129,0.55)]'
    if (activeSet.has(idx)) return 'bg-amber-500/20 border-amber-400 text-amber-100 shadow-[0_0_16px_-4px_rgba(245,158,11,0.55)]'
    if (selectedSet.has(idx)) return 'bg-blue-500/20 border-blue-400 text-blue-100 shadow-[0_0_16px_-4px_rgba(59,130,246,0.45)]'
    if (visitedSet.has(idx)) return 'bg-slate-800/50 border-slate-700/60 text-slate-400'
    return 'bg-slate-900/90 border-slate-700/80 text-slate-100'
  }

  return (
    <div className="space-y-5 min-w-0">
      {/* Main Array / Bar View */}
      <div className="overflow-x-auto pb-2">
        {mode === 'bars' ? (
          <div className="flex items-end justify-center gap-2 sm:gap-3 min-h-[168px] pt-8 pb-2 px-2 min-w-max mx-auto">
            {items.map((val, idx) => {
              const num = Math.max(0, Number(val) || 0)
              const heightPx = num === 0 ? 12 : Math.max(24, Math.round((num / maxBarVal) * 120))
              const tags = pointerTagsByIdx[idx] || []
              return (
                <div key={idx} className="flex flex-col items-center gap-1.5 min-w-[34px]">
                  <div className="h-5 flex items-center justify-center gap-0.5">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 rounded bg-violet-500/25 border border-violet-400/40 text-[10px] font-bold text-violet-200 leading-none"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`w-8 sm:w-10 rounded-t-lg border-2 flex items-start justify-center pt-1 text-xs font-bold tabular-nums transition-all duration-300 ${getToneClass(idx)}`}
                    style={{ height: `${heightPx}px` }}
                  >
                    {val}
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 tabular-nums">{idx}</span>
                </div>
              )
            })}
          </div>
        ) : (
          <div className="flex flex-wrap items-start justify-center gap-2 sm:gap-2.5 pt-2 px-1">
            {items.map((val, idx) => {
              const tags = pointerTagsByIdx[idx] || []
              return (
                <div key={idx} className="flex flex-col items-center gap-1 min-w-[44px] sm:min-w-[52px]">
                  <div className="min-h-[20px] flex flex-wrap items-center justify-center gap-0.5">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 rounded bg-violet-500/25 border border-violet-400/40 text-[10px] font-bold text-violet-200 leading-none"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div
                    className={`min-w-[44px] sm:min-w-[52px] h-12 sm:h-14 px-2.5 rounded-xl border-2 flex items-center justify-center font-mono text-sm sm:text-base font-bold transition-all duration-300 ${getToneClass(idx)}`}
                  >
                    {val === ' ' ? '␣' : val}
                  </div>
                  <span className="font-mono text-[10px] text-slate-500 tabular-nums">{idx}</span>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* Optional Auxiliary HashMap / HashSet / Output Table */}
      {auxEntries.length > 0 && (
        <div className="rounded-xl bg-slate-950/65 border border-slate-800/80 p-3.5 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
            {auxTitle || 'Auxiliary State'}
          </p>
          <div className="flex flex-wrap gap-2">
            {auxEntries.map((entry) => (
              <div
                key={entry.key}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg border font-mono text-xs transition-all ${
                  entry.active
                    ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200'
                    : 'bg-slate-900 border-slate-800 text-slate-300'
                }`}
              >
                <span className="text-slate-400">{entry.key}</span>
                <span className="text-slate-600">→</span>
                <span className="font-bold">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
