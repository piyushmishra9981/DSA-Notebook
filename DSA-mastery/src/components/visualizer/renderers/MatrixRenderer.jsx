export default function MatrixRenderer({ state }) {
  const { matrix = [], active = [], selected = [], visited = [], found = [], footerText } = state
  const activeSet = new Set(active)
  const selectedSet = new Set(selected)
  const visitedSet = new Set(visited)
  const foundSet = new Set(found)

  const getTone = (key) => {
    if (foundSet.has(key)) return 'bg-emerald-500/25 border-emerald-400 text-emerald-100'
    if (activeSet.has(key)) return 'bg-amber-500/25 border-amber-400 text-amber-100 scale-105'
    if (selectedSet.has(key)) return 'bg-blue-500/25 border-blue-400 text-blue-100'
    if (visitedSet.has(key)) return 'bg-slate-800/60 border-slate-700 text-slate-400'
    return 'bg-slate-900/90 border-slate-700/80 text-slate-200'
  }

  return (
    <div className="space-y-4 flex flex-col items-center min-w-0">
      <div className="overflow-x-auto max-w-full p-1">
        <div className="inline-flex flex-col gap-2">
          {matrix.map((row, r) => (
            <div key={r} className="flex items-center gap-2">
              <span className="w-5 text-[10px] font-mono text-slate-500 text-end tabular-nums">
                r{r}
              </span>
              {row.map((val, c) => {
                const key = `${r},${c}`
                return (
                  <div
                    key={key}
                    className={`size-11 sm:size-13 rounded-xl border-2 flex items-center justify-center font-mono text-sm sm:text-base font-bold transition-all duration-300 ${getTone(key)}`}
                    title={`(${r}, ${c}) = ${val}`}
                  >
                    {val}
                  </div>
                )
              })}
            </div>
          ))}
        </div>
      </div>

      {footerText && (
        <div className="px-3.5 py-2 rounded-xl bg-slate-950/70 border border-slate-800 font-mono text-xs text-blue-200 text-center max-w-full break-words">
          {footerText}
        </div>
      )}
    </div>
  )
}
