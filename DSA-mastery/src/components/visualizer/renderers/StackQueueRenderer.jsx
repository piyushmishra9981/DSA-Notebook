export default function StackQueueRenderer({ state }) {
  const { mode = 'stack', input = [], activeIdx = -1, container = [] } = state
  const isStack = mode === 'stack'

  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start min-w-0">
      {/* Input Stream */}
      {input.length > 0 && (
        <div className="md:col-span-7 space-y-2.5">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Input Stream / Operations
          </p>
          <div className="flex flex-wrap gap-2">
            {input.map((item, idx) => (
              <span
                key={idx}
                className={`px-3 py-2 rounded-xl border font-mono text-xs sm:text-sm font-bold transition-all ${
                  idx === activeIdx
                    ? 'bg-amber-500/20 border-amber-400 text-amber-100 scale-105'
                    : idx < activeIdx
                      ? 'bg-slate-800/45 border-slate-700/60 text-slate-500'
                      : 'bg-slate-900 border-slate-700 text-slate-200'
                }`}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Stack or Queue container */}
      <div className={`${input.length > 0 ? 'md:col-span-5' : 'md:col-span-12'} space-y-2.5`}>
        <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
          {isStack ? 'Stack (LIFO — Top on top)' : 'Queue / Deque (FIFO — Front left)'}
        </p>

        {isStack ? (
          <div className="min-h-[150px] rounded-2xl border-2 border-t-0 border-blue-500/40 bg-slate-950/70 p-3 flex flex-col-reverse gap-2 justify-start">
            {container.length === 0 ? (
              <p className="text-xs text-slate-500 text-center my-auto italic">Empty Stack</p>
            ) : (
              container.map((val, i) => {
                const isTop = i === container.length - 1
                return (
                  <div
                    key={i}
                    className={`px-3 py-2 rounded-xl border font-mono text-xs sm:text-sm font-bold text-center transition-all ${
                      isTop
                        ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                        : 'bg-slate-900 border-slate-700 text-slate-200'
                    }`}
                  >
                    {val} {isTop && <span className="text-[10px] text-emerald-300 ms-1">(TOP)</span>}
                  </div>
                )
              })
            )}
          </div>
        ) : (
          <div className="min-h-[76px] rounded-2xl border-y-2 border-blue-500/40 bg-slate-950/70 p-3 flex flex-wrap items-center gap-2">
            {container.length === 0 ? (
              <p className="text-xs text-slate-500 italic mx-auto">Empty Queue</p>
            ) : (
              container.map((val, i) => (
                <div
                  key={i}
                  className={`px-3 py-2 rounded-xl border font-mono text-xs sm:text-sm font-bold transition-all ${
                    i === 0
                      ? 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
                      : 'bg-slate-900 border-slate-700 text-slate-200'
                  }`}
                >
                  {val} {i === 0 && <span className="text-[10px] text-emerald-300 ms-1">(FRONT)</span>}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
