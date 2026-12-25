import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  RotateCcw,
  Send,
  XCircle,
} from 'lucide-react'
import { DIFFICULTY_META } from '../../data/curriculumMeta.js'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'
import Card from '../ui/Card.jsx'

const TEST_DURATION_SECONDS = 15 * 60

function formatTime(sec) {
  const s = Math.max(0, sec)
  const m = String(Math.floor(s / 60)).padStart(2, '0')
  const rem = String(s % 60).padStart(2, '0')
  return `${m}:${rem}`
}

export default function McqTestRunner({ phase, questions, onComplete, onExit }) {
  const [idx, setIdx] = useState(0)
  const [answers, setAnswers] = useState({})
  const [flagged, setFlagged] = useState({})
  const [remainingSec, setRemainingSec] = useState(TEST_DURATION_SECONDS)
  const [submitted, setSubmitted] = useState(false)
  const submittedRef = useRef(false)

  const submitTest = useCallback(() => {
    if (submittedRef.current) return
    submittedRef.current = true
    setSubmitted(true)

    let score = 0
    const categoryTotals = {}
    for (const q of questions) {
      if (!categoryTotals[q.category]) {
        categoryTotals[q.category] = { total: 0, correct: 0 }
      }
      categoryTotals[q.category].total += 1
      if (answers[q.id] === q.correctIndex) {
        score += 1
        categoryTotals[q.category].correct += 1
      }
    }

    const total = questions.length
    const accuracy = total > 0 ? Math.round((score / total) * 100) : 0
    const weakCategories = Object.entries(categoryTotals)
      .map(([cat, v]) => ({ category: cat, accuracy: Math.round((v.correct / v.total) * 100), ...v }))
      .filter((c) => c.accuracy < 70)
      .sort((a, b) => a.accuracy - b.accuracy)

    onComplete?.({
      phaseId: phase.id,
      phaseTitle: phase.title,
      score,
      total,
      accuracy,
      timeUsedSec: TEST_DURATION_SECONDS - remainingSec,
      weakCategories,
    })
  }, [answers, onComplete, phase.id, phase.title, questions, remainingSec])

  useEffect(() => {
    if (submitted) return undefined
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer)
          return 0
        }
        return prev - 1
      })
    }, 1000)
    return () => window.clearInterval(timer)
  }, [submitted])

  useEffect(() => {
    if (remainingSec === 0 && !submitted) {
      submitTest()
    }
  }, [remainingSec, submitted, submitTest])

  const resultsSummary = useMemo(() => {
    if (!submitted) return null
    let score = 0
    const catMap = {}
    for (const q of questions) {
      if (!catMap[q.category]) catMap[q.category] = { correct: 0, total: 0 }
      catMap[q.category].total += 1
      if (answers[q.id] === q.correctIndex) {
        score += 1
        catMap[q.category].correct += 1
      }
    }
    const accuracy = questions.length ? Math.round((score / questions.length) * 100) : 0
    const weak = Object.entries(catMap)
      .map(([category, v]) => ({ category, ...v, pct: Math.round((v.correct / v.total) * 100) }))
      .filter((c) => c.pct < 70)
      .sort((a, b) => a.pct - b.pct)
    return { score, total: questions.length, accuracy, weak }
  }, [submitted, questions, answers])

  const current = questions[idx]
  if (!current) return null

  const answeredCount = Object.keys(answers).length
  const flaggedCount = Object.values(flagged).filter(Boolean).length

  if (submitted && resultsSummary) {
    return (
      <div className="space-y-6 min-w-0">
        {/* Score Summary Card */}
        <Card className="p-5 sm:p-6 border border-blue-500/30 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <Badge variant={resultsSummary.accuracy >= 70 ? 'emerald' : 'amber'}>
                Test Completed
              </Badge>
              <h3 className="text-xl sm:text-2xl font-extrabold text-slate-100">
                {phase.title} — Results
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 tabular-nums">
                Time taken: {formatTime(TEST_DURATION_SECONDS - remainingSec)} · Saved to Test History
              </p>
            </div>

            <div className="flex items-center gap-4 tabular-nums">
              <div className="text-center">
                <p className="text-3xl font-extrabold text-emerald-300">
                  {resultsSummary.score}/{resultsSummary.total}
                </p>
                <p className="text-xs text-slate-400">Score</p>
              </div>
              <div className="h-10 w-px bg-slate-800" />
              <div className="text-center">
                <p className="text-3xl font-extrabold text-blue-300">
                  {resultsSummary.accuracy}%
                </p>
                <p className="text-xs text-slate-400">Accuracy</p>
              </div>
            </div>
          </div>

          {resultsSummary.weak.length > 0 && (
            <div className="rounded-xl bg-amber-500/10 border border-amber-500/25 p-3.5 space-y-1.5">
              <p className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                <AlertCircle className="size-4" aria-hidden="true" />
                Weak Areas Identified (&lt;70%)
              </p>
              <div className="flex flex-wrap gap-2">
                {resultsSummary.weak.map((w) => (
                  <Badge key={w.category} variant="amber">
                    {w.category}: {w.correct}/{w.total} ({w.pct}%)
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-2.5">
            <Button variant="primary" size="sm" onClick={onExit}>
              Back to All Phase Tests
            </Button>
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                submittedRef.current = false
                setAnswers({})
                setFlagged({})
                setIdx(0)
                setRemainingSec(TEST_DURATION_SECONDS)
                setSubmitted(false)
              }}
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Retake Test
            </Button>
          </div>
        </Card>

        {/* Detailed Question-by-Question Review */}
        <div className="space-y-4">
          <h4 className="text-base sm:text-lg font-bold text-slate-100">
            Detailed Explanations &amp; Wrong-Option Analysis
          </h4>

          {questions.map((q, qIdx) => {
            const picked = answers[q.id]
            const isCorrect = picked === q.correctIndex
            const unanswered = picked === undefined

            return (
              <Card key={q.id} className="p-4 sm:p-5 space-y-3.5">
                <div className="flex flex-wrap items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs font-bold text-blue-300">Q{qIdx + 1}</span>
                    <Badge variant="violet">{q.category}</Badge>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        DIFFICULTY_META[q.difficulty]?.badgeClass || ''
                      }`}
                    >
                      {q.difficulty}
                    </span>
                  </div>
                  <Badge variant={isCorrect ? 'emerald' : unanswered ? 'slate' : 'rose'}>
                    {isCorrect ? 'Correct' : unanswered ? 'Unanswered' : 'Incorrect'}
                  </Badge>
                </div>

                <p className="text-sm font-semibold text-slate-100 leading-relaxed">{q.question}</p>

                <div className="space-y-2">
                  {q.options.map((opt, oIdx) => {
                    const correctOpt = oIdx === q.correctIndex
                    const userPicked = oIdx === picked
                    return (
                      <div
                        key={oIdx}
                        className={`rounded-xl border p-3 text-xs sm:text-sm space-y-1 ${
                          correctOpt
                            ? 'bg-emerald-500/12 border-emerald-400/50 text-emerald-100'
                            : userPicked
                              ? 'bg-rose-500/12 border-rose-400/50 text-rose-100'
                              : 'bg-slate-950/60 border-slate-800 text-slate-300'
                        }`}
                      >
                        <div className="flex items-start gap-2">
                          {correctOpt ? (
                            <CheckCircle2 className="size-4 text-emerald-400 shrink-0 mt-0.5" aria-hidden="true" />
                          ) : userPicked ? (
                            <XCircle className="size-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                          ) : (
                            <span className="size-4 rounded-full border border-slate-600 shrink-0 mt-0.5" />
                          )}
                          <span className="font-medium">{opt}</span>
                        </div>
                        {!correctOpt && q.wrongReasons?.[oIdx] && (
                          <p className="ps-6 text-xs text-slate-400">
                            Why wrong: {q.wrongReasons[oIdx]}
                          </p>
                        )}
                      </div>
                    )
                  })}
                </div>

                <div className="rounded-xl bg-blue-500/10 border border-blue-400/25 p-3 text-xs sm:text-sm text-blue-100 leading-relaxed">
                  <strong>Explanation:</strong> {q.explanation}
                </div>
              </Card>
            )
          })}
        </div>
      </div>
    )
  }

  const diffMeta = DIFFICULTY_META[current.difficulty] || DIFFICULTY_META.medium
  const isFlagged = Boolean(flagged[current.id])

  return (
    <div className="space-y-5 min-w-0">
      {/* Sticky Test Header */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-300">
            {phase.title} · MCQ Assessment
          </p>
          <p className="text-xs text-slate-400 tabular-nums">
            Answered: {answeredCount}/{questions.length} · Marked: {flaggedCount}
          </p>
        </div>

        <div className="flex items-center gap-2.5">
          <div
            className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-xl border font-mono text-sm font-bold tabular-nums ${
              remainingSec <= 60
                ? 'bg-rose-500/15 border-rose-400/40 text-rose-200'
                : 'bg-slate-900 border-slate-700 text-slate-100'
            }`}
          >
            <Clock className="size-4 text-blue-400" aria-hidden="true" />
            {formatTime(remainingSec)}
          </div>
          <Button variant="primary" size="sm" onClick={submitTest}>
            <Send className="size-3.5" aria-hidden="true" />
            Submit
          </Button>
        </div>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Main Question Card */}
        <Card className="lg:col-span-8 p-5 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 text-blue-300 tabular-nums">
                Q{idx + 1} / {questions.length}
              </span>
              <Badge variant="violet">{current.category}</Badge>
              <span
                className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${diffMeta.badgeClass}`}
              >
                {diffMeta.label}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setFlagged((prev) => ({ ...prev, [current.id]: !prev[current.id] }))}
              aria-pressed={isFlagged}
              className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                isFlagged
                  ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                  : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              <Flag className="size-3.5" fill={isFlagged ? 'currentColor' : 'none'} aria-hidden="true" />
              {isFlagged ? 'Marked' : 'Mark for Review'}
            </button>
          </div>

          <h3 className="text-base sm:text-lg font-bold text-slate-100 leading-relaxed">
            {current.question}
          </h3>

          <div className="space-y-2.5" role="radiogroup" aria-label="Answer options">
            {current.options.map((opt, oIdx) => {
              const selected = answers[current.id] === oIdx
              return (
                <button
                  key={oIdx}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => setAnswers((prev) => ({ ...prev, [current.id]: oIdx }))}
                  className={`w-full text-left p-3.5 rounded-xl border text-sm flex items-start gap-3 transition-all cursor-pointer ${
                    selected
                      ? 'bg-blue-500/20 border-blue-400/60 text-white shadow-sm'
                      : 'bg-slate-950/60 border-slate-800 text-slate-300 hover:border-slate-600 hover:text-slate-100'
                  }`}
                >
                  <span
                    className={`size-6 rounded-lg border font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                      selected
                        ? 'bg-blue-500 border-blue-400 text-white'
                        : 'bg-slate-900 border-slate-700 text-slate-400'
                    }`}
                  >
                    {String.fromCharCode(65 + oIdx)}
                  </span>
                  <span className="leading-relaxed">{opt}</span>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-slate-800">
            <Button
              variant="secondary"
              size="sm"
              disabled={idx === 0}
              onClick={() => setIdx((i) => Math.max(0, i - 1))}
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              Previous
            </Button>

            <Button variant="ghost" size="sm" onClick={onExit}>
              Cancel Test
            </Button>

            {idx < questions.length - 1 ? (
              <Button
                variant="primary"
                size="sm"
                onClick={() => setIdx((i) => Math.min(questions.length - 1, i + 1))}
              >
                Next
                <ChevronRight className="size-4" aria-hidden="true" />
              </Button>
            ) : (
              <Button variant="primary" size="sm" onClick={submitTest}>
                Submit Test
              </Button>
            )}
          </div>
        </Card>

        {/* Question Palette */}
        <Card className="lg:col-span-4 p-4 space-y-3.5">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-400">
            Question Navigator
          </p>
          <div className="grid grid-cols-5 gap-2">
            {questions.map((q, qIdx) => {
              const isCurr = qIdx === idx
              const isAns = answers[q.id] !== undefined
              const isFlg = Boolean(flagged[q.id])
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => setIdx(qIdx)}
                  className={`h-9 rounded-lg border font-mono text-xs font-bold cursor-pointer transition-all tabular-nums ${
                    isCurr
                      ? 'ring-2 ring-blue-400 bg-blue-500/25 border-blue-400 text-white'
                      : isFlg
                        ? 'bg-amber-500/20 border-amber-400/50 text-amber-200'
                        : isAns
                          ? 'bg-emerald-500/20 border-emerald-400/40 text-emerald-200'
                          : 'bg-slate-950/70 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  {qIdx + 1}
                </button>
              )
            })}
          </div>
          <div className="pt-2 border-t border-slate-800 grid grid-cols-2 gap-1.5 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-emerald-500/60" /> Answered
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-amber-500/60" /> Review
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-blue-500/60" /> Current
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="size-2.5 rounded-sm bg-slate-700" /> Unanswered
            </span>
          </div>
        </Card>
      </div>
    </div>
  )
}
