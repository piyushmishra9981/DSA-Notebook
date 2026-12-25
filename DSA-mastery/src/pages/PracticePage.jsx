import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  BookOpen,
  ClipboardCheck,
  Code2,
  Clock,
  Cpu,
  Eye,
  FileText,
  Star,
} from 'lucide-react'
import { getAdjacentQuestions, getQuestionById, QUESTIONS } from '../data/questions.js'
import { getPhaseById } from '../data/phases.js'
import { DIFFICULTY_META } from '../data/curriculumMeta.js'
import { useProgress } from '../context/ProgressContext.jsx'
import { formatRelativeDate } from '../utils/progress.js'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import StatusSelect from '../components/ui/StatusSelect.jsx'
import LessonContent from '../components/lesson/LessonContent.jsx'
import VisualizerPlayer from '../components/visualizer/VisualizerPlayer.jsx'
import SolutionsPanel from '../components/solutions/SolutionsPanel.jsx'
import QuestionMcqMini from '../components/mcq/QuestionMcqMini.jsx'
import { SR_INTERVALS } from '../data/curriculumMeta.js'
import { isInterviewReadyEligible } from '../utils/progress.js'

const WORKSPACE_TABS = [
  { id: 'lesson', label: 'DSA Lesson', icon: BookOpen, ready: true },
  { id: 'visual', label: 'Visualization', icon: Eye, ready: true },
  { id: 'cpp', label: 'C++17 Solutions', icon: Code2, ready: true },
  { id: 'mcq', label: 'MCQs', icon: ClipboardCheck, ready: true },
  { id: 'notes', label: 'My Notes', icon: FileText, ready: true },
]

export default function PracticePage() {
  const { questionId } = useParams()
  const navigate = useNavigate()
  const {
    continueLearning,
    getQuestionState,
    getQuestionSelfAssessment,
    setQuestionStatus,
    updateSelfAssessment,
    scheduleRevision,
    toggleBookmark,
    updateQuestionNote,
    updateQuestionConfidence,
    setLastActiveQuestion,
  } = useProgress()

  const activeQuestion =
    (questionId ? getQuestionById(questionId) : null) ||
    continueLearning?.question ||
    QUESTIONS[0]

  const phase = getPhaseById(activeQuestion.phaseId)
  const diffMeta = DIFFICULTY_META[activeQuestion.difficulty] || DIFFICULTY_META.medium
  const entry = getQuestionState(activeQuestion.id)
  const selfCheck = getQuestionSelfAssessment(activeQuestion.id)
  const readyEligible = isInterviewReadyEligible(selfCheck)
  const { prev, next, index } = getAdjacentQuestions(activeQuestion.id)

  const [activeTab, setActiveTab] = useState('lesson')

  useEffect(() => {
    setLastActiveQuestion(activeQuestion.id)
  }, [activeQuestion.id, setLastActiveQuestion])

  const handleQuickJump = (event) => {
    const nextId = event.target.value
    if (nextId) navigate(`/practice/${nextId}`)
  }

  return (
    <div className="practice-page space-y-5 min-w-0">
      {/* Top Navigation Toolbar */}
      <div className="practice-top-nav flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <Link to={`/questions?phase=${activeQuestion.phaseId}`}>
            <Button variant="ghost" size="sm">
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to List
            </Button>
          </Link>
          <span className="text-slate-600">·</span>
          <span className="text-xs font-mono text-slate-400 tabular-nums">
            Q{index + 1} / {QUESTIONS.length}
          </span>
        </div>

        <div className="practice-jump-controls flex flex-wrap items-center gap-2">
          <select
            value={activeQuestion.id}
            onChange={handleQuickJump}
            aria-label="Jump to question"
            className="practice-jump-select h-9 px-3 rounded-xl bg-slate-900/90 border border-slate-800 text-xs sm:text-sm text-slate-100 focus:border-blue-400/60 focus:outline-none max-w-[230px] sm:max-w-[300px]"
          >
            {QUESTIONS.map((q) => (
              <option key={q.id} value={q.id} className="bg-[#0b1224]">
                #{String(q.number).padStart(3, '0')} · {q.title}
              </option>
            ))}
          </select>

          <Button
            variant="secondary"
            size="sm"
            disabled={!prev}
            onClick={() => prev && navigate(`/practice/${prev.id}`)}
            aria-label="Previous question"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
          </Button>
          <Button
            variant="secondary"
            size="sm"
            disabled={!next}
            onClick={() => next && navigate(`/practice/${next.id}`)}
            aria-label="Next question"
          >
            <ArrowRight className="size-4" aria-hidden="true" />
          </Button>
        </div>
      </div>

      {/* Main Question Header Card */}
      <Card className="practice-question-card p-4 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-4">
          <div className="space-y-2.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-semibold px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-blue-300 tabular-nums">
                #{String(activeQuestion.number).padStart(3, '0')}
              </span>
              <span
                className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${diffMeta.badgeClass}`}
              >
                {diffMeta.label}
              </span>
              <Badge variant="violet">
                Phase {String(phase?.order || 1).padStart(2, '0')} · {phase?.shortTitle}
              </Badge>
              <Badge variant="blue">{activeQuestion.pattern}</Badge>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold text-slate-100 leading-tight">
              {activeQuestion.title}
            </h2>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-400">
              {activeQuestion.complexity?.time && (
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Clock className="size-3.5 text-emerald-400" aria-hidden="true" />
                  Time: <strong className="text-slate-200">{activeQuestion.complexity.time}</strong>
                </span>
              )}
              {activeQuestion.complexity?.space && (
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <Cpu className="size-3.5 text-violet-400" aria-hidden="true" />
                  Space: <strong className="text-slate-200">{activeQuestion.complexity.space}</strong>
                </span>
              )}
            </div>
          </div>

          {/* Action Controls */}
          <div className="practice-actions flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => toggleBookmark(activeQuestion.id)}
              aria-pressed={entry.bookmarked}
              className={`practice-bookmark h-9 px-3.5 rounded-xl border inline-flex items-center gap-1.5 text-sm font-medium transition-colors cursor-pointer ${
                entry.bookmarked
                  ? 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                  : 'bg-slate-900/80 border-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              <Bookmark
                className="size-4"
                fill={entry.bookmarked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              {entry.bookmarked ? 'Bookmarked' : 'Bookmark'}
            </button>

            <StatusSelect
              value={entry.status}
              onChange={(nextStatus) => setQuestionStatus(activeQuestion.id, nextStatus)}
              ariaLabel="Change current question status"
            />
          </div>
        </div>

        {/* Confidence & Metadata Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-slate-800/80">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-medium text-slate-400">Confidence level:</span>
            <div className="inline-flex items-center gap-1" role="group" aria-label="Confidence rating">
              {[1, 2, 3, 4, 5].map((level) => {
                const active = entry.confidence >= level
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() =>
                      updateQuestionConfidence(
                        activeQuestion.id,
                        entry.confidence === level ? 0 : level
                      )
                    }
                    aria-label={`Set confidence to ${level} out of 5`}
                    aria-pressed={active}
                    className={`size-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
                      active
                        ? 'bg-blue-500/20 border-blue-400/40 text-blue-300'
                        : 'bg-slate-900/70 border-slate-800 text-slate-500 hover:text-slate-300'
                    }`}
                  >
                    <Star
                      className="size-4"
                      fill={active ? 'currentColor' : 'none'}
                      aria-hidden="true"
                    />
                  </button>
                )
              })}
            </div>
          </div>

          <p className="text-xs text-slate-500 tabular-nums">
            Last updated: <span className="text-slate-400">{formatRelativeDate(entry.updatedAt)}</span>
          </p>
        </div>

        {/* Self-Assessment Gate for Interview Ready + Quick SR Schedule */}
        <div className="practice-self-assessment pt-4 border-t border-slate-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-purple-300">
              Interview Ready Self-Assessment {readyEligible ? '✓ Unlocked!' : '(Complete all 3 to unlock)'}
            </p>
            <div className="flex flex-wrap gap-3 text-xs text-slate-300">
              {[
                { key: 'solvedWithoutHints', label: 'Solved without hints' },
                { key: 'explainedApproach', label: 'Explained approach out loud' },
                { key: 'knowsComplexity', label: 'Knows Time & Space Big-O' },
              ].map((item) => (
                <label key={item.key} className="inline-flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selfCheck[item.key]}
                    onChange={(e) =>
                      updateSelfAssessment(activeQuestion.id, { [item.key]: e.target.checked })
                    }
                    className="accent-purple-500 size-4 cursor-pointer"
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="practice-sr-controls flex flex-wrap items-center gap-2 shrink-0">
            <span className="text-[11px] font-semibold text-slate-400">Schedule SR:</span>
            {SR_INTERVALS.map((sr) => (
              <button
                key={sr.stage}
                type="button"
                onClick={() => scheduleRevision(activeQuestion.id, sr.stage)}
                className="h-7 px-2 rounded-lg bg-slate-900 hover:bg-blue-500/20 border border-slate-800 hover:border-blue-400/40 text-[11px] font-medium text-slate-300 hover:text-blue-200 cursor-pointer transition-colors"
              >
                {sr.days === 0 ? 'Today' : `+${sr.days}d`}
              </button>
            ))}
          </div>
        </div>
      </Card>

      {/* Workspace Tabs */}
      <Card className="overflow-hidden">
        <div
          className="practice-tabs flex items-center gap-1 p-2 border-b border-slate-800/80 overflow-x-auto bg-slate-950/40"
          role="tablist"
          aria-label="Practice workspace panels"
        >
          {WORKSPACE_TABS.map((tab) => {
            const Icon = tab.icon
            const selected = activeTab === tab.id
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveTab(tab.id)}
                className={`shrink-0 inline-flex items-center gap-2 h-9 px-3.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  selected
                    ? 'bg-blue-500/20 text-blue-200 border border-blue-400/30'
                    : 'text-slate-400 border border-transparent hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Icon className="size-4" aria-hidden="true" />
                {tab.label}
              </button>
            )
          })}
        </div>

        <div className="p-4 sm:p-6">
          {activeTab === 'lesson' ? (
            <LessonContent question={activeQuestion} onOpenTab={setActiveTab} />
          ) : activeTab === 'visual' ? (
            <VisualizerPlayer key={activeQuestion.id} question={activeQuestion} />
          ) : activeTab === 'cpp' ? (
            <SolutionsPanel key={activeQuestion.id} question={activeQuestion} onOpenTab={setActiveTab} />
          ) : activeTab === 'mcq' ? (
            <QuestionMcqMini key={activeQuestion.id} question={activeQuestion} />
          ) : (
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-base font-bold text-slate-100">Personal Notes &amp; Approach</h3>
                  <p className="text-xs text-slate-400">
                    Automatically saved to local storage as you type. Capture intuition, edge cases, and C++ pitfalls.
                  </p>
                </div>
                <Badge variant="emerald">Auto-saved</Badge>
              </div>

              <textarea
                value={entry.note}
                onChange={(e) => updateQuestionNote(activeQuestion.id, e.target.value)}
                rows={10}
                placeholder={`Write your approach, key invariant, time/space complexity, or edge cases for ${activeQuestion.title}...`}
                aria-label="Personal notes"
                className="w-full rounded-xl bg-slate-950/75 border border-slate-800 p-4 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none leading-relaxed resize-y"
              />
            </div>
          )}
        </div>
      </Card>

      {/* Bottom Prev / Next Question Bar */}
      <div className="practice-bottom-nav flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 pt-1">
        {prev ? (
          <Link
            to={`/practice/${prev.id}`}
            className="surface-card-interactive rounded-xl p-3.5 flex items-center gap-3 sm:max-w-[48%] min-w-0"
          >
            <ArrowLeft className="size-4 text-blue-300 shrink-0" aria-hidden="true" />
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Previous · #{String(prev.number).padStart(3, '0')}
              </p>
              <p className="text-sm font-bold text-slate-100 truncate">{prev.title}</p>
            </div>
          </Link>
        ) : (
          <div />
        )}

        {next ? (
          <Link
            to={`/practice/${next.id}`}
            className="surface-card-interactive rounded-xl p-3.5 flex items-center justify-end gap-3 sm:max-w-[48%] min-w-0 ms-auto text-right"
          >
            <div className="min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold">
                Next · #{String(next.number).padStart(3, '0')}
              </p>
              <p className="text-sm font-bold text-slate-100 truncate">{next.title}</p>
            </div>
            <ArrowRight className="size-4 text-blue-300 shrink-0" aria-hidden="true" />
          </Link>
        ) : (
          <div />
        )}
      </div>
    </div>
  )
}
