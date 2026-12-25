import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, XCircle } from 'lucide-react'
import { getMcqsByPhase } from '../../data/mcqs/index.js'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'

export default function QuestionMcqMini({ question }) {
  const phaseMcqs = useMemo(() => getMcqsByPhase(question.phaseId).slice(0, 3), [question.phaseId])
  const [picks, setPicks] = useState({})

  return (
    <div className="space-y-5 min-w-0">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h3 className="text-base font-bold text-slate-100">
            Quick Concept Check — {question.phaseTitle}
          </h3>
          <p className="text-xs text-slate-400">
            Test your understanding with 3 MCQs from this phase, or take the full timed 15-question assessment.
          </p>
        </div>
        <Link to="/mcq">
          <Button variant="primary" size="sm">
            Full 15-MCQ Test <ArrowRight className="size-3.5" aria-hidden="true" />
          </Button>
        </Link>
      </div>

      <div className="space-y-4">
        {phaseMcqs.map((m, idx) => {
          const picked = picks[m.id]
          const answered = picked !== undefined
          return (
            <div key={m.id} className="rounded-2xl bg-slate-950/60 border border-slate-800 p-4 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold text-blue-300">Q{idx + 1}</span>
                <Badge variant="violet">{m.category}</Badge>
              </div>
              <p className="text-sm font-semibold text-slate-100">{m.question}</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {m.options.map((opt, oIdx) => {
                  const isCorrect = oIdx === m.correctIndex
                  const isPick = oIdx === picked
                  let style = 'bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-600'
                  if (answered) {
                    if (isCorrect) style = 'bg-emerald-500/15 border-emerald-400/50 text-emerald-100'
                    else if (isPick) style = 'bg-rose-500/15 border-rose-400/50 text-rose-100'
                  }
                  return (
                    <button
                      key={oIdx}
                      type="button"
                      onClick={() => setPicks((prev) => ({ ...prev, [m.id]: oIdx }))}
                      className={`text-left p-3 rounded-xl border text-xs sm:text-sm flex items-start gap-2 cursor-pointer transition-colors ${style}`}
                    >
                      {answered && isCorrect && (
                        <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      {answered && isPick && !isCorrect && (
                        <XCircle className="size-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                      <span>{opt}</span>
                    </button>
                  )
                })}
              </div>
              {answered && (
                <p className="text-xs text-blue-200 bg-blue-500/10 border border-blue-400/25 rounded-xl p-3 leading-relaxed">
                  <strong>Explanation:</strong> {m.explanation}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
