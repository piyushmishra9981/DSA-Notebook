export default function DpTableRenderer({ state }) {
  const { mode = '1d' } = state

  if (mode === '2d') {
    const { rowLabels = [], colLabels = [], table = [], activeCell = '', depCells = [] } = state
    const depSet = new Set(depCells)

    return (
      <div className="overflow-x-auto pb-2 flex justify-center">
        <table className="border-separate border-spacing-1.5 font-mono text-xs sm:text-sm">
          <thead>
            <tr>
              <th className="w-10" />
              {colLabels.map((lbl, c) => (
                <th key={c} className="w-12 h-8 text-center text-[11px] font-bold text-slate-400">
                  {lbl}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.map((row, r) => (
              <tr key={r}>
                <th className="h-11 text-end pe-2 text-[11px] font-bold text-slate-400">
                  {rowLabels[r] ?? r}
                </th>
                {row.map((val, c) => {
                  const key = `${r},${c}`
                  const isAct = key === activeCell
                  const isDep = depSet.has(key)
                  return (
                    <td
                      key={key}
                      className={`w-12 h-11 rounded-xl border-2 text-center font-bold transition-all duration-300 ${
                        isAct
                          ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100 scale-105'
                          : isDep
                            ? 'bg-blue-500/25 border-blue-400 text-blue-100'
                            : 'bg-slate-900 border-slate-700/80 text-slate-200'
                      }`}
                    >
                      {val ?? '·'}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )
  }

  const { labels = [], values = [], active = [], deps = [] } = state
  const actSet = new Set(active)
  const depSet = new Set(deps)

  return (
    <div className="overflow-x-auto pb-2">
      <div className="flex flex-wrap items-start justify-center gap-2 px-1">
        {values.map((val, i) => {
          const isAct = actSet.has(i)
          const isDep = depSet.has(i)
          return (
            <div key={i} className="flex flex-col items-center gap-1 min-w-[46px]">
              <span className="font-mono text-[10px] text-slate-400 font-medium">
                {labels[i] ?? i}
              </span>
              <div
                className={`min-w-[46px] h-12 px-2 rounded-xl border-2 flex items-center justify-center font-mono text-sm font-bold transition-all duration-300 ${
                  isAct
                    ? 'bg-emerald-500/25 border-emerald-400 text-emerald-100 shadow-[0_0_16px_-4px_rgba(16,185,129,0.5)]'
                    : isDep
                      ? 'bg-blue-500/25 border-blue-400 text-blue-100'
                      : val === null
                        ? 'bg-slate-950/60 border-slate-800 text-slate-600'
                        : 'bg-slate-900 border-slate-700 text-slate-200'
                }`}
              >
                {val === null ? '?' : val}
              </div>
              <span className="font-mono text-[9px] text-slate-500">dp[{i}]</span>
            </div>
          )
        })}
      </div>
    </div>
  )
}
