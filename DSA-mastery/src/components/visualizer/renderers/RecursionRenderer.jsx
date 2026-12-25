export default function RecursionRenderer({ state }) {
  const { callStack = [], path = [], results = [] } = state

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 min-w-0">
      {/* Call Stack */}
      <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
          Recursion Call Stack
        </p>
        <div className="flex flex-col-reverse gap-1.5">
          {callStack.map((frame, i) => (
            <div
              key={i}
              className={`px-2.5 py-1.5 rounded-lg border font-mono text-xs ${
                i === callStack.length - 1
                  ? 'bg-amber-500/20 border-amber-400 text-amber-100 font-bold'
                  : 'bg-slate-900 border-slate-800 text-slate-300'
              }`}
            >
              {frame}
            </div>
          ))}
        </div>
      </div>

      {/* Active Path */}
      <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
          Current Decision Path
        </p>
        <div className="flex flex-wrap gap-1.5">
          {path.length === 0 ? (
            <span className="text-xs font-mono text-slate-500 italic">[ ] (empty path)</span>
          ) : (
            path.map((item, i) => (
              <span
                key={i}
                className="px-2.5 py-1 rounded-lg bg-blue-500/20 border border-blue-400/50 font-mono text-xs font-bold text-blue-100"
              >
                {item}
              </span>
            ))
          )}
        </div>
      </div>

      {/* Collected Results */}
      <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3.5 space-y-2">
        <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
          Collected Answers ({results.length})
        </p>
        <div className="flex flex-wrap gap-1.5 max-h-36 overflow-y-auto">
          {results.length === 0 ? (
            <span className="text-xs text-slate-500 italic">None saved yet</span>
          ) : (
            results.map((item, i) => (
              <span
                key={i}
                className="px-2 py-0.5 rounded-md bg-emerald-500/15 border border-emerald-500/35 font-mono text-[11px] text-emerald-200"
              >
                {item}
              </span>
            ))
          )}
        </div>
      </div>
    </div>
  )
}
