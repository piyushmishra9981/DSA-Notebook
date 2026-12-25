import { useState } from 'react'
import {
  AlertTriangle,
  BookOpen,
  BookmarkCheck,
  Briefcase,
  ChevronDown,
  Clock,
  Code2,
  Compass,
  Lightbulb,
  Zap,
} from 'lucide-react'
import { BIG_O_GUIDE, getSolutionForQuestion } from '../../data/solutions/index.js'
import Badge from '../ui/Badge.jsx'
import CodeBlock from './CodeBlock.jsx'
import DryRunTable from './DryRunTable.jsx'

function LineByLineList({ items = [] }) {
  if (!items.length) return null
  return (
    <div className="rounded-xl bg-slate-950/60 border border-slate-800/80 p-3.5 space-y-2">
      <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
        Line-by-Line Code Explanation
      </p>
      <ul className="space-y-1.5 text-xs sm:text-sm">
        {items.map(([lines, desc], idx) => (
          <li key={idx} className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-3">
            <span className="font-mono text-[11px] font-bold text-violet-300 shrink-0 min-w-[68px]">
              {lines}
            </span>
            <span className="text-slate-300 leading-relaxed">{desc}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function SolutionsPanel({ question, onOpenTab }) {
  const sol = getSolutionForQuestion(question?.id)
  const [revealedHints, setRevealedHints] = useState(0)
  const [showBigO, setShowBigO] = useState(false)
  const [approachView, setApproachView] = useState('both') // 'brute' | 'optimal' | 'both'

  if (!sol) {
    return (
      <div className="py-10 text-center text-sm text-slate-400">
        C++17 solution for this question is not loaded.
      </div>
    )
  }

  const lesson = question.lesson || {}

  return (
    <div className="space-y-6 min-w-0">
      {/* Section Header + Approach Switch */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="emerald">C++17 Verified</Badge>
          <Badge variant="blue">Brute Force + Optimal</Badge>
          <Badge variant="violet">Dry Runs &amp; Interview Script</Badge>
        </div>

        <div className="inline-flex rounded-xl bg-slate-900/90 border border-slate-800 p-1 w-fit">
          {[
            { id: 'both', label: 'Both' },
            { id: 'brute', label: 'Brute Force' },
            { id: 'optimal', label: 'Optimized' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setApproachView(opt.id)}
              className={`h-7 px-3 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                approachView === opt.id
                  ? 'brand-gradient-bg text-white shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {/* A. Problem Understanding */}
      <section className="rounded-2xl bg-slate-900/55 border border-slate-800/80 p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2 text-blue-300">
          <BookOpen className="size-4.5" aria-hidden="true" />
          <h3 className="text-sm sm:text-base font-bold text-slate-100">
            A. Problem Understanding
          </h3>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">{lesson.whatItAsks || lesson.introduction}</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
          {lesson.sampleIO && (
            <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-1">
              <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-500">
                Sample Example
              </p>
              <p className="text-slate-200 break-words">In: {lesson.sampleIO.input}</p>
              <p className="text-emerald-300 break-words">Out: {lesson.sampleIO.output}</p>
            </div>
          )}
          <div className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-1">
            <p className="text-[10px] font-sans font-bold uppercase tracking-wider text-slate-500">
              Typical Constraints
            </p>
            <p className="text-amber-200 break-words">{sol.constraints}</p>
          </div>
        </div>
      </section>

      {/* B. Problem-Solving Thinking + Progressive Hints */}
      <section className="rounded-2xl bg-slate-900/55 border border-slate-800/80 p-4 sm:p-5 space-y-3.5">
        <div className="flex items-center gap-2 text-violet-300">
          <Compass className="size-4.5" aria-hidden="true" />
          <h3 className="text-sm sm:text-base font-bold text-slate-100">
            B. How to Think &amp; Progressive Hints
          </h3>
        </div>
        <p className="text-sm text-slate-300 leading-relaxed">
          <strong className="text-slate-100">Observe first:</strong> {sol.thinking.observeFirst}
        </p>

        <div className="space-y-2">
          {sol.thinking.hints.map((hint, idx) => {
            const isOpen = idx < revealedHints
            return (
              <div
                key={idx}
                className="rounded-xl border border-slate-800 bg-slate-950/60 overflow-hidden"
              >
                {isOpen ? (
                  <div className="px-3.5 py-2.5 text-xs sm:text-sm text-amber-100 bg-amber-500/10 flex items-start gap-2">
                    <Lightbulb className="size-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
                    <span>
                      <strong className="text-amber-200">Hint {idx + 1}:</strong> {hint}
                    </span>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => setRevealedHints(idx + 1)}
                    className="w-full px-3.5 py-2.5 text-left text-xs font-semibold text-blue-300 hover:bg-slate-800/40 flex items-center justify-between cursor-pointer"
                  >
                    <span>Reveal Hint {idx + 1} (try thinking first!)</span>
                    <ChevronDown className="size-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </section>

      {/* C. Brute Force Approach */}
      {(approachView === 'both' || approachView === 'brute') && (
        <section className="rounded-2xl border border-amber-500/25 bg-amber-500/[0.04] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Code2 className="size-5 text-amber-300" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold text-slate-100">
                C. Brute Force Approach
              </h3>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <Badge variant="amber">Time: {sol.brute.time}</Badge>
              <Badge variant="slate">Space: {sol.brute.space}</Badge>
            </div>
          </div>

          <p className="text-sm text-slate-300 leading-relaxed">{sol.brute.overview}</p>

          <ol className="space-y-1.5 text-sm text-slate-200 list-decimal list-inside">
            {sol.brute.steps.map((s, i) => (
              <li key={i} className="leading-relaxed">{s}</li>
            ))}
          </ol>

          <CodeBlock code={sol.brute.code} title={`${question.title} — Brute Force`} />
          <LineByLineList items={sol.brute.lineByLine} />
          <DryRunTable dryRun={sol.brute.dryRun} title="Brute Force Dry Run" />

          <div className="rounded-xl bg-rose-500/10 border border-rose-500/25 p-3 text-xs sm:text-sm text-rose-200">
            <strong>Why this is inefficient:</strong> {sol.brute.whySlow}
          </div>
        </section>
      )}

      {/* D. Optimized Approach */}
      {(approachView === 'both' || approachView === 'optimal') && (
        <section className="rounded-2xl border border-emerald-500/30 bg-emerald-500/[0.04] p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Zap className="size-5 text-emerald-400" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold text-slate-100">
                D. Optimized Approach: {sol.optimal.name}
              </h3>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <Badge variant="emerald">Time: {sol.optimal.time}</Badge>
              <Badge variant="blue">Space: {sol.optimal.space}</Badge>
            </div>
          </div>

          <div className="rounded-xl bg-blue-500/10 border border-blue-400/25 p-3 text-xs sm:text-sm text-blue-100 leading-relaxed">
            <strong>How to discover the optimization:</strong> {sol.optimal.discovery}
          </div>

          <ol className="space-y-1.5 text-sm text-slate-200 list-decimal list-inside">
            {sol.optimal.steps.map((s, i) => (
              <li key={i} className="leading-relaxed">{s}</li>
            ))}
          </ol>

          <CodeBlock code={sol.optimal.code} title={`${question.title} — Optimized (${sol.optimal.name})`} />
          <LineByLineList items={sol.optimal.lineByLine} />
          <DryRunTable
            dryRun={sol.optimal.dryRun}
            title="Optimized Dry Run"
            onOpenVisualizer={() => onOpenTab?.('visual')}
          />
        </section>
      )}

      {/* E. Complexity Comparison + Beginner Big-O Guide */}
      <section className="rounded-2xl bg-slate-900/55 border border-slate-800/80 p-4 sm:p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Clock className="size-4.5 text-blue-300" aria-hidden="true" />
            <h3 className="text-sm sm:text-base font-bold text-slate-100">
              E. Complexity Comparison
            </h3>
          </div>
          <button
            type="button"
            onClick={() => setShowBigO((v) => !v)}
            className="text-xs font-semibold text-blue-300 hover:text-blue-200 cursor-pointer"
          >
            {showBigO ? 'Hide' : 'Show'} Beginner Big-O Guide
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[400px]">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="py-2 pe-3 font-semibold">Approach</th>
                <th className="py-2 px-3 font-semibold">Time Complexity</th>
                <th className="py-2 px-3 font-semibold">Space Complexity</th>
              </tr>
            </thead>
            <tbody className="font-mono text-xs sm:text-[13px]">
              <tr className="border-b border-slate-800/60">
                <td className="py-2.5 pe-3 font-sans font-semibold text-amber-300">Brute Force</td>
                <td className="py-2.5 px-3 text-slate-200">{sol.brute.time}</td>
                <td className="py-2.5 px-3 text-slate-200">{sol.brute.space}</td>
              </tr>
              <tr>
                <td className="py-2.5 pe-3 font-sans font-semibold text-emerald-300">
                  Optimized ({sol.optimal.name})
                </td>
                <td className="py-2.5 px-3 text-emerald-200 font-bold">{sol.optimal.time}</td>
                <td className="py-2.5 px-3 text-blue-200 font-bold">{sol.optimal.space}</td>
              </tr>
            </tbody>
          </table>
        </div>

        {showBigO && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 pt-2">
            {BIG_O_GUIDE.map((item) => (
              <div
                key={item.notation}
                className="rounded-xl bg-slate-950/70 border border-slate-800 p-3 space-y-1"
              >
                <p className="font-mono text-xs font-bold text-blue-300">{item.notation}</p>
                <p className="text-[11px] font-semibold text-slate-200">{item.name}</p>
                <p className="text-xs text-slate-400 leading-relaxed">{item.explain}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* F. Edge Cases & G. Interview Preparation */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <section className="rounded-2xl bg-slate-900/55 border border-slate-800/80 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-rose-300">
            <AlertTriangle className="size-4.5" aria-hidden="true" />
            <h3 className="text-sm sm:text-base font-bold text-slate-100">
              F. Edge Cases &amp; Mistakes
            </h3>
          </div>
          <ul className="space-y-2 text-xs sm:text-sm text-slate-300">
            {sol.edgeCases.map((ec, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="mt-1.5 size-1.5 rounded-full bg-rose-400 shrink-0" />
                <span className="leading-relaxed">{ec}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl bg-slate-900/55 border border-slate-800/80 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-blue-300">
            <Briefcase className="size-4.5" aria-hidden="true" />
            <h3 className="text-sm sm:text-base font-bold text-slate-100">
              G. Interview Preparation
            </h3>
          </div>
          <div className="rounded-xl bg-blue-500/10 border border-blue-400/25 p-3 text-xs sm:text-sm text-slate-100 italic leading-relaxed">
            &ldquo;{sol.interview.script}&rdquo;
          </div>
          <div className="space-y-1.5 text-xs text-slate-300">
            <p>
              <strong className="text-violet-300">Follow-ups:</strong>{' '}
              {sol.interview.followUps.join(' · ')}
            </p>
            <p>
              <strong className="text-amber-300">When NOT to use:</strong>{' '}
              {sol.interview.whenNotToUse}
            </p>
          </div>
        </section>
      </div>

      {/* H. Remember This Forever */}
      <section className="rounded-2xl border border-violet-500/30 bg-gradient-to-br from-violet-500/[0.08] via-[#0b1224] to-blue-500/[0.06] p-4 sm:p-5 space-y-3">
        <div className="flex items-center gap-2 text-amber-300">
          <BookmarkCheck className="size-5" aria-hidden="true" />
          <h3 className="text-base font-bold text-slate-100">H. Remember This Forever</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
              Core Observation
            </p>
            <p className="text-slate-200 leading-relaxed">{sol.remember.coreObservation}</p>
          </div>
          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              One-Line Logic Summary
            </p>
            <p className="text-slate-200 leading-relaxed">{sol.remember.oneLiner}</p>
          </div>
          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
              Formula / Key Technique
            </p>
            <p className="font-mono text-xs text-violet-200 leading-relaxed">{sol.remember.formula}</p>
          </div>
          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-rose-300">
              Classic Trap to Avoid
            </p>
            <p className="text-rose-200 leading-relaxed">{sol.remember.trap}</p>
          </div>
        </div>
      </section>
    </div>
  )
}
