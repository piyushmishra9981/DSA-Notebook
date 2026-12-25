export default function IntervalsRenderer({ state }) {
  const { raw = [], merged = [], activeIdx = -1 } = state
  const maxEnd = Math.max(1, ...raw.map((r) => r[1]), ...merged.map((m) => m[1]))

  return (
    <div className="space-y-5 min-w-0">
      <div className="space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
          Input Intervals
        </p>
        <div className="space-y-2">
          {raw.map(([s, e], i) => {
            const left = (s / maxEnd) * 100
            const width = Math.max(8, ((e - s) / maxEnd) * 100)
            const isAct = i === activeIdx
            return (
              <div key={i} className="relative h-8 rounded-lg bg-slate-950/70 border border-slate-800/80 overflow-hidden">
                <div
                  className={`absolute top-1 bottom-1 rounded-md border flex items-center justify-center font-mono text-[11px] font-bold transition-all duration-300 ${
                    isAct
                      ? 'bg-amber-500/25 border-amber-400 text-amber-100'
                      : 'bg-blue-500/20 border-blue-400/50 text-blue-200'
                  }`}
                  style={{ left: `${left}%`, width: `${Math.min(100 - left, width)}%` }}
                >
                  [{s},{e}]
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {merged.length > 0 && (
        <div className="space-y-2 pt-2 border-t border-slate-800/70">
          <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
            Result / Kept Intervals
          </p>
          <div className="space-y-2">
            {merged.map(([s, e], i) => {
              const left = (s / maxEnd) * 100
              const width = Math.max(8, ((e - s) / maxEnd) * 100)
              return (
                <div key={i} className="relative h-8 rounded-lg bg-slate-950/70 border border-slate-800/80 overflow-hidden">
                  <div
                    className="absolute top-1 bottom-1 rounded-md border bg-emerald-500/25 border-emerald-400 text-emerald-100 flex items-center justify-center font-mono text-[11px] font-bold transition-all duration-300"
                    style={{ left: `${left}%`, width: `${Math.min(100 - left, width)}%` }}
                  >
                    [{s},{e}]
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
