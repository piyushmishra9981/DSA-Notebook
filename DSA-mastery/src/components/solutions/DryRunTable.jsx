import { Eye } from 'lucide-react'

/**
 * Responsive horizontal-scroll dry-run table with optional link to Interactive Visualizer.
 */
export default function DryRunTable({ dryRun, title = 'Step-by-Step Dry Run', onOpenVisualizer }) {
  if (!dryRun?.headers?.length || !dryRun?.rows?.length) return null

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-950/65 overflow-hidden min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-slate-900/80 border-b border-slate-800">
        <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">{title}</p>
        {onOpenVisualizer && (
          <button
            type="button"
            onClick={onOpenVisualizer}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 hover:text-emerald-200 cursor-pointer"
          >
            <Eye className="size-3.5" aria-hidden="true" />
            Watch live animation
          </button>
        )}
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse font-mono text-xs min-w-[440px]">
          <thead>
            <tr className="bg-slate-900/50 border-b border-slate-800">
              {dryRun.headers.map((h, i) => (
                <th
                  key={i}
                  className="px-3 py-2 text-[11px] font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap"
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {dryRun.rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b border-slate-800/60 last:border-b-0 hover:bg-slate-800/25"
              >
                {row.map((cell, cIdx) => (
                  <td key={cIdx} className="px-3 py-2 text-slate-200 align-top whitespace-nowrap">
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {dryRun.finalOutput && (
        <div className="px-4 py-2 bg-emerald-500/10 border-t border-emerald-500/20 text-xs font-mono text-emerald-200">
          <strong>Final Output:</strong> {dryRun.finalOutput}
        </div>
      )}
    </div>
  )
}
