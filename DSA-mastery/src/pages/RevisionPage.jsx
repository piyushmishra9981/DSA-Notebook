import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  AlertCircle,
  Bookmark,
  CalendarClock,
  CheckCircle2,
  History,
  NotebookPen,
  Plus,
  RotateCcw,
  Trash2,
} from 'lucide-react'
import { QUESTIONS } from '../data/questions.js'
import { SR_INTERVALS } from '../data/curriculumMeta.js'
import { useProgress } from '../context/ProgressContext.jsx'
import { formatRelativeDate, getLocalDateKey } from '../utils/progress.js'
import QuestionRow from '../components/curriculum/QuestionRow.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import Button from '../components/ui/Button.jsx'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'

export default function RevisionPage() {
  const {
    state,
    overall,
    dueToday,
    overdue,
    getQuestionState,
    setQuestionStatus,
    toggleBookmark,
    scheduleRevision,
    completeRevisionReview,
    addMistakeNote,
    deleteMistakeNote,
  } = useProgress()

  const [activeTab, setActiveTab] = useState('due')
  const [mQuestionId, setMQuestionId] = useState(QUESTIONS[0].id)
  const [mTopic, setMTopic] = useState('')
  const [mMistake, setMMistake] = useState('')
  const [mFix, setMFix] = useState('')

  const todayKey = getLocalDateKey()

  const dueItems = useMemo(
    () => dueToday.map((id) => QUESTIONS.find((q) => q.id === id)).filter(Boolean),
    [dueToday]
  )
  const overdueItems = useMemo(
    () => overdue.map((id) => QUESTIONS.find((q) => q.id === id)).filter(Boolean),
    [overdue]
  )
  const weakItems = useMemo(
    () => QUESTIONS.filter((q) => getQuestionState(q.id).status === 'needs_revision'),
    [getQuestionState]
  )
  const bookmarkedItems = useMemo(
    () => QUESTIONS.filter((q) => getQuestionState(q.id).bookmarked),
    [getQuestionState]
  )

  const reviewHistory = useMemo(() => {
    const entries = []
    for (const [qId, sched] of Object.entries(state.revisionSchedule || {})) {
      const q = QUESTIONS.find((x) => x.id === qId)
      if (!q) continue
      for (const h of sched.history || []) {
        entries.push({ ...h, question: q, nextDueDate: sched.nextDueDate })
      }
    }
    return entries.sort((a, b) => (b.reviewedAt > a.reviewedAt ? 1 : -1))
  }, [state.revisionSchedule])

  const handleSaveMistake = (e) => {
    e.preventDefault()
    if (!mMistake.trim() || !mFix.trim()) return
    addMistakeNote({
      questionId: mQuestionId,
      topic: mTopic,
      mistake: mMistake,
      correctedLogic: mFix,
    })
    setMTopic('')
    setMMistake('')
    setMFix('')
  }

  const tabs = [
    { id: 'due', label: 'Due Today', count: dueItems.length, icon: CalendarClock },
    { id: 'overdue', label: 'Overdue', count: overdueItems.length, icon: AlertCircle },
    { id: 'weak', label: 'Weak Concepts', count: weakItems.length, icon: RotateCcw },
    { id: 'mistakes', label: 'Mistake Notebook', count: state.mistakeNotebook.length, icon: NotebookPen },
    { id: 'bookmarked', label: 'Bookmarked', count: bookmarkedItems.length, icon: Bookmark },
    { id: 'history', label: 'History', count: reviewHistory.length, icon: History },
  ]

  return (
    <div className="space-y-6 min-w-0">
      {/* Header */}
      <section className="space-y-1">
        <Badge variant="violet">Spaced Repetition: 0 · 1 · 3 · 7 · 14 · 30 Days</Badge>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
          Smart Revision Center
        </h2>
        <p className="text-sm text-slate-400">
          Review due problems on schedule, log mistakes &amp; corrected logic, and revisit weak concepts before interviews.
        </p>
      </section>

      {/* Tabs Strip */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const selected = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`shrink-0 inline-flex items-center gap-2 h-9 px-3.5 rounded-xl border text-xs sm:text-sm font-semibold cursor-pointer transition-colors whitespace-nowrap ${
                selected
                  ? 'brand-gradient-bg text-white border-blue-400/30 shadow-sm'
                  : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Icon className="size-4" aria-hidden="true" />
              <span>{tab.label}</span>
              <span className="rounded-full bg-slate-950/50 px-1.5 py-0.5 text-[11px] tabular-nums">
                {tab.count}
              </span>
            </button>
          )
        })}
      </div>

      {/* Due Today / Overdue with SR Controls */}
      {(activeTab === 'due' || activeTab === 'overdue') && (() => {
        const list = activeTab === 'due' ? dueItems : overdueItems
        if (!list.length) {
          return (
            <EmptyState
              icon={CalendarClock}
              title={activeTab === 'due' ? 'Nothing due today!' : 'Zero overdue revisions'}
              description="Flag any question as 'Needs Revision' or schedule a spaced-repetition review inside Practice to populate your queue."
              action={
                <Link to="/questions">
                  <Button variant="primary">Browse All 120 Questions</Button>
                </Link>
              }
            />
          )
        }
        return (
          <div className="space-y-3">
            {list.map((q) => {
              const sched = state.revisionSchedule[q.id]
              const stageInfo = SR_INTERVALS[sched?.stageIndex ?? 0] || SR_INTERVALS[0]
              return (
                <Card key={q.id} className="p-4 flex flex-col md:flex-row md:items-center justify-between gap-3">
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs text-blue-300 font-bold">
                        #{String(q.number).padStart(3, '0')}
                      </span>
                      <Link
                        to={`/practice/${q.id}`}
                        className="text-sm font-bold text-slate-100 hover:text-blue-300 truncate"
                      >
                        {q.title}
                      </Link>
                      <Badge variant={sched?.nextDueDate < todayKey ? 'rose' : 'amber'}>
                        Due: {sched?.nextDueDate}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-400">
                      Current interval: <strong className="text-slate-200">{stageInfo.label}</strong>
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <Button
                      variant="primary"
                      size="sm"
                      onClick={() => completeRevisionReview(q.id)}
                    >
                      <CheckCircle2 className="size-3.5" aria-hidden="true" />
                      Mark Reviewed
                    </Button>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => scheduleRevision(q.id, 0)}
                    >
                      Reset to Today
                    </Button>
                  </div>
                </Card>
              )
            })}
          </div>
        )
      })()}

      {/* Weak Concepts */}
      {activeTab === 'weak' &&
        (weakItems.length > 0 ? (
          <div className="space-y-2.5">
            {weakItems.map((q) => (
              <QuestionRow
                key={q.id}
                question={q}
                entry={getQuestionState(q.id)}
                onStatusChange={setQuestionStatus}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={RotateCcw}
            title="No weak concepts flagged yet"
            description={`Currently tracking ${overall.needsRevision} flagged items. Mark any tricky question as "Needs Revision" to pin it here.`}
            action={
              <Link to="/questions">
                <Button variant="secondary">Explore Questions</Button>
              </Link>
            }
          />
        ))}

      {/* Bookmarked */}
      {activeTab === 'bookmarked' &&
        (bookmarkedItems.length > 0 ? (
          <div className="space-y-2.5">
            {bookmarkedItems.map((q) => (
              <QuestionRow
                key={q.id}
                question={q}
                entry={getQuestionState(q.id)}
                onStatusChange={setQuestionStatus}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={Bookmark}
            title="No bookmarked questions yet"
            description="Bookmark high-yield patterns to review right before placement interviews."
          />
        ))}

      {/* Mistake Notebook */}
      {activeTab === 'mistakes' && (
        <div className="space-y-5">
          <Card className="p-5 space-y-4">
            <h3 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Plus className="size-4 text-blue-400" aria-hidden="true" />
              Log a Mistake &amp; Corrected Logic
            </h3>
            <form onSubmit={handleSaveMistake} className="space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <select
                  value={mQuestionId}
                  onChange={(e) => setMQuestionId(e.target.value)}
                  aria-label="Linked question"
                  className="h-10 px-3 rounded-xl bg-slate-900 border border-slate-800 text-xs sm:text-sm text-slate-100"
                >
                  {QUESTIONS.map((q) => (
                    <option key={q.id} value={q.id} className="bg-[#0b1224]">
                      #{String(q.number).padStart(3, '0')} · {q.title}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={mTopic}
                  onChange={(e) => setMTopic(e.target.value)}
                  placeholder="Topic / Trap (e.g., Off-by-one, Overflow)"
                  className="h-10 px-3 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500"
                />
              </div>

              <textarea
                value={mMistake}
                onChange={(e) => setMMistake(e.target.value)}
                rows={2}
                required
                placeholder="What mistake did I make?"
                className="w-full rounded-xl bg-slate-950/70 border border-slate-800 p-3 text-sm text-slate-100 placeholder:text-slate-500"
              />
              <textarea
                value={mFix}
                onChange={(e) => setMFix(e.target.value)}
                rows={2}
                required
                placeholder="Corrected logic / rule to remember next time..."
                className="w-full rounded-xl bg-slate-950/70 border border-slate-800 p-3 text-sm text-slate-100 placeholder:text-slate-500"
              />
              <Button type="submit" variant="primary" size="sm">
                Save to Mistake Notebook
              </Button>
            </form>
          </Card>

          {state.mistakeNotebook.length > 0 ? (
            <div className="space-y-3">
              {state.mistakeNotebook.map((m) => {
                const q = QUESTIONS.find((x) => x.id === m.questionId)
                return (
                  <Card key={m.id} className="p-4 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        {q && (
                          <Link
                            to={`/practice/${q.id}`}
                            className="text-sm font-bold text-blue-300 hover:underline"
                          >
                            #{String(q.number).padStart(3, '0')} · {q.title}
                          </Link>
                        )}
                        <Badge variant="amber">{m.topic}</Badge>
                      </div>
                      <button
                        type="button"
                        onClick={() => deleteMistakeNote(m.id)}
                        aria-label="Delete mistake entry"
                        className="text-slate-500 hover:text-rose-400 cursor-pointer"
                      >
                        <Trash2 className="size-4" aria-hidden="true" />
                      </button>
                    </div>
                    <p className="text-xs sm:text-sm text-rose-200">
                      <strong>Mistake:</strong> {m.mistake}
                    </p>
                    <p className="text-xs sm:text-sm text-emerald-200">
                      <strong>Corrected Logic:</strong> {m.correctedLogic}
                    </p>
                  </Card>
                )
              })}
            </div>
          ) : (
            <EmptyState
              icon={NotebookPen}
              title="No mistakes recorded yet"
              description="Logging your bugs and corrected mental models is one of the fastest ways to stop repeating errors in interviews."
            />
          )}
        </div>
      )}

      {/* Revision History */}
      {activeTab === 'history' &&
        (reviewHistory.length > 0 ? (
          <div className="space-y-2.5">
            {reviewHistory.map((h, i) => (
              <Card key={i} className="p-4 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <Link
                    to={`/practice/${h.question.id}`}
                    className="text-sm font-bold text-slate-100 hover:text-blue-300"
                  >
                    #{String(h.question.number).padStart(3, '0')} · {h.question.title}
                  </Link>
                  <p className="text-xs text-slate-400">{formatRelativeDate(h.reviewedAt)}</p>
                </div>
                <Badge variant="emerald">Advanced → {h.label}</Badge>
              </Card>
            ))}
          </div>
        ) : (
          <EmptyState
            icon={History}
            title="No review history yet"
            description="Complete spaced-repetition reviews from Due Today to build your revision history."
          />
        ))}
    </div>
  )
}
