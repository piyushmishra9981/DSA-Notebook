export default function HeapRenderer({ state }) {
  const { items = [], heapType = 'Heap', input = [], activeInputIdx = -1 } = state

  // Layout binary heap array indices as a tree inside viewBox 0..100
  const getCoords = (i) => {
    const level = Math.floor(Math.log2(i + 1))
    const posInLevel = i - (2 ** level - 1)
    const countInLevel = 2 ** level
    const x = ((posInLevel + 0.5) / countInLevel) * 100
    const y = 20 + level * 32
    return { x, y }
  }

  return (
    <div className="space-y-4 min-w-0">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
        {/* Binary Tree View */}
        <div className="md:col-span-7 rounded-xl bg-slate-950/60 border border-slate-800 p-3 space-y-1">
          <p className="text-[11px] font-bold uppercase tracking-wider text-violet-300 text-center">
            {heapType} — Tree View
          </p>
          {items.length === 0 ? (
            <p className="text-xs text-slate-500 text-center py-10 italic">Empty Heap</p>
          ) : (
            <svg viewBox="0 0 100 100" className="w-full h-44 block">
              {items.map((_, i) => {
                if (i === 0) return null
                const parent = Math.floor((i - 1) / 2)
                const p = getCoords(parent)
                const c = getCoords(i)
                return (
                  <line
                    key={`e-${i}`}
                    x1={p.x}
                    y1={p.y}
                    x2={c.x}
                    y2={c.y}
                    stroke="rgba(148,163,184,0.4)"
                    strokeWidth="1"
                  />
                )
              })}
              {items.map((val, i) => {
                const { x, y } = getCoords(i)
                const isRoot = i === 0
                return (
                  <g key={`n-${i}`}>
                    <circle
                      cx={x}
                      cy={y}
                      r={String(val).length > 3 ? 9 : 7.5}
                      fill={isRoot ? 'rgba(16,185,129,0.28)' : 'rgba(59,130,246,0.2)'}
                      stroke={isRoot ? '#34d399' : '#60a5fa'}
                      strokeWidth="1.2"
                    />
                    <text
                      x={x}
                      y={y + 0.5}
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="#f8fafc"
                      fontSize={String(val).length > 4 ? '3.4' : '4.5'}
                      fontWeight="700"
                      fontFamily="JetBrains Mono, monospace"
                    >
                      {val}
                    </text>
                  </g>
                )
              })}
            </svg>
          )}
        </div>

        {/* Underlying Array View */}
        <div className="md:col-span-5 space-y-4">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
              Underlying Array (Root at [0])
            </p>
            <div className="flex flex-wrap gap-2">
              {items.map((val, i) => (
                <div
                  key={i}
                  className={`px-3 py-2 rounded-xl border font-mono text-xs font-bold flex flex-col items-center ${
                    i === 0
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                      : 'bg-slate-900 border-slate-700 text-slate-200'
                  }`}
                >
                  <span>{val}</span>
                  <span className="text-[9px] text-slate-400">idx {i}</span>
                </div>
              ))}
            </div>
          </div>

          {input.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-slate-800/70">
              <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Input Stream
              </p>
              <div className="flex flex-wrap gap-1.5">
                {input.map((v, i) => (
                  <span
                    key={i}
                    className={`px-2 py-1 rounded-lg border font-mono text-xs ${
                      i === activeInputIdx
                        ? 'bg-amber-500/20 border-amber-400 text-amber-100 font-bold'
                        : i < activeInputIdx
                          ? 'bg-slate-800/50 border-slate-700 text-slate-500'
                          : 'bg-slate-900 border-slate-800 text-slate-300'
                    }`}
                  >
                    {v}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
