import { useState } from 'react'
import { ClipboardCheck, Clock, History, MessageSquareQuote, Play, Trophy } from 'lucide-react'
import { useProgress } from '../context/ProgressContext.jsx'
import { ALL_MCQS, getMcqsByPhase } from '../data/mcqs/index.js'
import { getIconComponent } from '../utils/icons.js'
import { formatRelativeDate } from '../utils/progress.js'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import McqTestRunner from '../components/mcq/McqTestRunner.jsx'
import InterviewPracticePanel from '../components/mcq/InterviewPracticePanel.jsx'

export default function McqTestsPage() {
  const { state, phaseStats, mcqStats, recordTestResult } = useProgress()
  const [tab, setTab] = useState('tests') // 'tests' | 'interview' | 'history'
  const [activePhaseId, setActivePhaseId] = useState(null)

  const activePhase = activePhaseId ? phaseStats.find((p) => p.id === activePhaseId) : null

  if (activePhase) {
    return (
      <McqTestRunner
        phase={activePhase}
        questions={getMcqsByPhase(activePhase.id)}
        onComplete={recordTestResult}
        onExit={() => setActivePhaseId(null)}
      />
    )
  }

  return (
    <div className="space-y-6 min-w-0">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="emerald">165 Unique MCQs Live · 15 Per Phase</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            MCQ Tests &amp; Interview Prep
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl">
            Take timed 15-minute assessments with wrong-option explanations, weak-topic detection, and attempt-first interview flashcards.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-xs sm:text-sm tabular-nums">
          <div className="surface-card rounded-xl px-3.5 py-2 flex items-center gap-2">
            <ClipboardCheck className="size-4 text-blue-400" aria-hidden="true" />
            <span className="text-slate-300">
              Attempts: <strong className="text-slate-100">{mcqStats.testsTaken}</strong>
            </span>
          </div>
          <div className="surface-card rounded-xl px-3.5 py-2 flex items-center gap-2">
            <Trophy className="size-4 text-amber-400" aria-hidden="true" />
            <span className="text-slate-300">
              Accuracy: <strong className="text-slate-100">{mcqStats.overallAccuracy}%</strong>
            </span>
          </div>
        </div>
      </section>

      {/* Mode Switch Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {[
          { id: 'tests', label: `Phase Tests (${ALL_MCQS.length})`, icon: ClipboardCheck },
          { id: 'interview', label: 'Interview Practice', icon: MessageSquareQuote },
          { id: 'history', label: `Test History (${state.testHistory.length})`, icon: History },
        ].map((t) => {
          const Icon = t.icon
          const selected = tab === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setTab(t.id)}
              className={`shrink-0 inline-flex items-center gap-2 h-9 px-4 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                selected
                  ? 'brand-gradient-bg text-white border-blue-400/30 shadow-sm'
                  : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
              {t.label}
            </button>
          )
        })}
      </div>

      {tab === 'tests' && (
        <section className="responsive-phase-grid">
          {phaseStats.map((phase) => {
            const Icon = getIconComponent(phase.icon)
            const best = mcqStats.bestByPhase[phase.id]
            return (
              <Card key={phase.id} className="p-4 sm:p-5 flex flex-col gap-3.5 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div
                    className="size-10 rounded-xl border border-slate-700/80 bg-slate-900/80 flex items-center justify-center shrink-0"
                    style={{ color: phase.colorHex }}
                  >
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  {best ? (
                    <Badge variant={best.accuracy >= 70 ? 'emerald' : 'amber'}>
                      Best: {best.accuracy}%
                    </Badge>
                  ) : (
                    <Badge variant="slate">Not taken</Badge>
                  )}
                </div>

                <div className="space-y-1 min-w-0">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Phase {String(phase.order).padStart(2, '0')} · 15 MCQs
                  </p>
                  <h4 className="text-sm sm:text-[15px] font-bold text-slate-100 truncate">
                    {phase.title}
                  </h4>
                </div>

                <div className="mt-auto pt-3 border-t border-slate-800/70 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1 text-xs text-slate-400 tabular-nums">
                    <Clock className="size-3.5" aria-hidden="true" />
                    15 min
                  </span>
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => setActivePhaseId(phase.id)}
                  >
                    <Play className="size-3.5" aria-hidden="true" />
                    {best ? 'Retake' : 'Start Test'}
                  </Button>
                </div>
              </Card>
            )
          })}
        </section>
      )}

      {tab === 'interview' && <InterviewPracticePanel />}

      {tab === 'history' &&
        (state.testHistory.length > 0 ? (
          <div className="space-y-3">
            {state.testHistory.map((h) => (
              <Card key={h.id} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="space-y-1 min-w-0">
                  <p className="text-sm font-bold text-slate-100 truncate">{h.phaseTitle}</p>
                  <p className="text-xs text-slate-400 tabular-nums">
                    {formatRelativeDate(h.submittedAt)}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2.5 tabular-nums">
                  <Badge variant={h.accuracy >= 70 ? 'emerald' : 'amber'}>
                    {h.score}/{h.total} ({h.accuracy}%)
                  </Badge>
                  <Button variant="secondary" size="sm" onClick={() => setActivePhaseId(h.phaseId)}>
                    Retake
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={History}
            title="No tests completed yet"
            description="Start any of the 11 phase assessments (15 MCQs each) to track your real score, accuracy, and weak topics here."
            action={
              <Button variant="primary" onClick={() => setTab('tests')}>
                Choose a Phase Test
              </Button>
            }
          />
        ))}
    </div>
  )
}
