import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SearchX } from 'lucide-react'
import { QUESTIONS } from '../data/questions.js'
import { PHASES } from '../data/phases.js'
import { useProgress } from '../context/ProgressContext.jsx'
import QuestionFilters from '../components/curriculum/QuestionFilters.jsx'
import QuestionRow from '../components/curriculum/QuestionRow.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import Button from '../components/ui/Button.jsx'
import Badge from '../components/ui/Badge.jsx'

export default function QuestionsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { getQuestionState, setQuestionStatus, toggleBookmark, overall } = useProgress()

  const searchQuery = searchParams.get('q') || ''
  const phaseParam = searchParams.get('phase') || 'all'
  const selectedPhase = PHASES.some((p) => p.id === phaseParam) ? phaseParam : 'all'

  const [selectedStatus, setSelectedStatus] = useState('all')
  const [selectedDifficulty, setSelectedDifficulty] = useState('all')
  const [bookmarkedOnly, setBookmarkedOnly] = useState(false)

  const handlePhaseChange = (phaseId) => {
    const nextParams = new URLSearchParams(searchParams)
    if (phaseId === 'all') nextParams.delete('phase')
    else nextParams.set('phase', phaseId)
    setSearchParams(nextParams, { replace: true })
  }

  const handleSearchChange = (value) => {
    const nextParams = new URLSearchParams(searchParams)
    if (!value.trim()) nextParams.delete('q')
    else nextParams.set('q', value)
    setSearchParams(nextParams, { replace: true })
  }

  const handleResetFilters = () => {
    setSelectedStatus('all')
    setSelectedDifficulty('all')
    setBookmarkedOnly(false)
    setSearchParams({}, { replace: true })
  }

  const difficultyCounts = useMemo(() => {
    return QUESTIONS.reduce(
      (acc, q) => {
        if (q.difficulty === 'easy') acc.easy += 1
        else if (q.difficulty === 'hard') acc.hard += 1
        else acc.medium += 1
        return acc
      },
      { easy: 0, medium: 0, hard: 0 }
    )
  }, [])

  const filteredQuestions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()

    return QUESTIONS.filter((question) => {
      const entry = getQuestionState(question.id)

      if (selectedPhase !== 'all' && question.phaseId !== selectedPhase) return false
      if (selectedDifficulty !== 'all' && question.difficulty !== selectedDifficulty) return false
      if (selectedStatus !== 'all' && entry.status !== selectedStatus) return false
      if (bookmarkedOnly && !entry.bookmarked) return false

      if (query) {
        const haystack = [
          question.id,
          question.slotCode,
          String(question.number),
          `#${String(question.number).padStart(3, '0')}`,
          question.title,
          question.phaseTitle,
          question.pattern,
          question.difficulty,
          ...(question.tags || []),
          entry.note,
        ]
          .join(' ')
          .toLowerCase()

        if (!haystack.includes(query)) return false
      }

      return true
    })
  }, [searchQuery, selectedPhase, selectedDifficulty, selectedStatus, bookmarkedOnly, getQuestionState])

  return (
    <div className="space-y-5 min-w-0">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
              All Questions
            </h2>
            <Badge variant="blue" className="tabular-nums">
              {overall.completed}/{overall.total} Solved
            </Badge>
          </div>
          <p className="text-sm text-slate-400">
            Click any question to open its full beginner-friendly learning page with Hinglish intuition &amp; edge cases.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs tabular-nums">
          <Badge variant="emerald">{difficultyCounts.easy} Easy</Badge>
          <Badge variant="amber">{difficultyCounts.medium} Medium</Badge>
          <Badge variant="rose">{difficultyCounts.hard} Hard</Badge>
        </div>
      </section>

      {/* Scrollable Phase Pill Strip */}
      <div
        className="flex items-center gap-2 overflow-x-auto pb-1.5"
        role="tablist"
        aria-label="Quick phase filter"
      >
        <button
          type="button"
          role="tab"
          aria-selected={selectedPhase === 'all'}
          onClick={() => handlePhaseChange('all')}
          className={`shrink-0 h-8 px-3 rounded-full border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
            selectedPhase === 'all'
              ? 'brand-gradient-bg text-white border-blue-400/30 shadow-sm'
              : 'bg-slate-900/70 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
          }`}
        >
          All Phases (120)
        </button>

        {PHASES.map((phase) => {
          const active = selectedPhase === phase.id
          return (
            <button
              key={phase.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => handlePhaseChange(phase.id)}
              className={`shrink-0 h-8 px-3 rounded-full border text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                active
                  ? 'bg-blue-500/20 border-blue-400/45 text-blue-200'
                  : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:bg-slate-800 hover:text-slate-200'
              }`}
            >
              {phase.shortTitle} ({phase.questionCount})
            </button>
          )
        })}
      </div>

      {/* Search & Filters */}
      <QuestionFilters
        searchQuery={searchQuery}
        onSearchChange={handleSearchChange}
        selectedPhase={selectedPhase}
        onPhaseChange={handlePhaseChange}
        selectedStatus={selectedStatus}
        onStatusChange={setSelectedStatus}
        selectedDifficulty={selectedDifficulty}
        onDifficultyChange={setSelectedDifficulty}
        bookmarkedOnly={bookmarkedOnly}
        onBookmarkedChange={setBookmarkedOnly}
        onResetFilters={handleResetFilters}
        resultCount={filteredQuestions.length}
        totalCount={QUESTIONS.length}
      />

      {/* Results list */}
      {filteredQuestions.length > 0 ? (
        <div className="space-y-2.5">
          {filteredQuestions.map((question) => (
            <QuestionRow
              key={question.id}
              question={question}
              entry={getQuestionState(question.id)}
              onStatusChange={setQuestionStatus}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          icon={SearchX}
          title="No matching questions found"
          description="Try clearing your search query or adjusting the selected phase, difficulty, status, or bookmark filters."
          action={
            <Button variant="secondary" onClick={handleResetFilters}>
              Reset all filters
            </Button>
          }
        />
      )}
    </div>
  )
}
