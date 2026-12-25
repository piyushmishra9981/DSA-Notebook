import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

/**
 * Clean dark C++17 code block with line numbers, safe horizontal scrolling, and copy button.
 */
export default function CodeBlock({ code = '', title = 'C++17 Solution', language = 'C++17' }) {
  const [copied, setCopied] = useState(false)
  const lines = code.trimEnd().split('\n')

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Fallback ignored on restricted clipboards
    }
  }

  return (
    <div className="rounded-2xl overflow-hidden border border-slate-700/80 bg-[#060b17] min-w-0">
      <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-slate-900/90 border-b border-slate-800">
        <div className="flex items-center gap-2 min-w-0">
          <span className="size-2.5 rounded-full bg-rose-500/80" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-amber-400/80" aria-hidden="true" />
          <span className="size-2.5 rounded-full bg-emerald-400/80" aria-hidden="true" />
          <span className="ms-1 text-xs font-semibold text-slate-300 truncate">{title}</span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <span className="text-[10px] font-mono font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-blue-500/15 border border-blue-400/25 text-blue-300">
            {language}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 h-7 px-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-200 transition-colors cursor-pointer"
            aria-label="Copy code"
          >
            {copied ? (
              <>
                <Check className="size-3.5 text-emerald-400" aria-hidden="true" />
                <span className="text-emerald-300">Copied</span>
              </>
            ) : (
              <>
                <Copy className="size-3.5" aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>
      </div>

      <div className="overflow-x-auto p-3.5 sm:p-4">
        <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-slate-100 m-0">
          <code>
            {lines.map((line, i) => (
              <div key={i} className="table-row hover:bg-slate-800/35">
                <span className="table-cell select-none pe-4 text-end text-[11px] text-slate-600 tabular-nums align-top">
                  {i + 1}
                </span>
                <span className="table-cell whitespace-pre text-slate-100">
                  {line || ' '}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>
    </div>
  )
}
