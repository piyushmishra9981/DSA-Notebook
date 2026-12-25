import { ArrowRight, RotateCcw } from 'lucide-react'

export default function LinkedListRenderer({ state }) {
  const { nodes = [], links = [], pointers = {}, active = [], selected = [], found = [], cycleTo = null } = state
  const activeSet = new Set(active)
  const selectedSet = new Set(selected)
  const foundSet = new Set(found)

  const ptrByIdx = {}
  for (const [label, idx] of Object.entries(pointers)) {
    if (idx === null || idx === undefined || idx < 0 || idx >= nodes.length) continue
    if (!ptrByIdx[idx]) ptrByIdx[idx] = []
    ptrByIdx[idx].push(label)
  }

  const getTone = (idx) => {
    if (foundSet.has(idx)) return 'bg-emerald-500/20 border-emerald-400 text-emerald-100'
    if (activeSet.has(idx)) return 'bg-amber-500/20 border-amber-400 text-amber-100'
    if (selectedSet.has(idx)) return 'bg-blue-500/20 border-blue-400 text-blue-100'
    return 'bg-slate-900 border-slate-700 text-slate-100'
  }

  return (
    <div className="space-y-4 min-w-0">
      <div className="overflow-x-auto pb-2">
        <div className="flex items-center justify-center gap-2 min-w-max mx-auto pt-3 px-2">
          {nodes.map((val, idx) => {
            const tags = ptrByIdx[idx] || []
            const nextTarget = links[idx]
            return (
              <div key={idx} className="flex items-center gap-2">
                <div className="flex flex-col items-center gap-1.5">
                  <div className="min-h-[20px] flex gap-1">
                    {tags.map((t) => (
                      <span
                        key={t}
                        className="px-1.5 py-0.5 rounded bg-violet-500/25 border border-violet-400/40 text-[10px] font-bold text-violet-200 leading-none"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <div className={`flex items-stretch rounded-xl border-2 overflow-hidden transition-all duration-300 ${getTone(idx)}`}>
                    <div className="w-11 h-11 flex items-center justify-center font-mono font-bold text-base">
                      {val}
                    </div>
                    <div className="w-6 border-s border-current/25 flex items-center justify-center bg-slate-950/40 text-[10px] font-mono">
                      •
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-slate-500">n{idx}</span>
                </div>

                {idx < nodes.length - 1 ? (
                  <div className="flex flex-col items-center text-blue-400 pt-2">
                    <ArrowRight className="size-4" aria-hidden="true" />
                    <span className="text-[9px] font-mono text-slate-500">
                      {nextTarget === null ? '∅' : `→n${nextTarget}`}
                    </span>
                  </div>
                ) : (
                  <div className="flex items-center gap-1 pt-2 font-mono text-xs text-slate-400">
                    <ArrowRight className="size-4 text-slate-500" aria-hidden="true" />
                    {cycleTo !== null ? (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px]">
                        <RotateCcw className="size-3" aria-hidden="true" />
                        loops to n{cycleTo} ({nodes[cycleTo]})
                      </span>
                    ) : (
                      <span>NULL</span>
                    )}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
