import { Bookmark, Filter, Search, X } from 'lucide-react'
import { PHASES } from '../../data/phases.js'
import {
  DIFFICULTY_META,
  DIFFICULTY_ORDER,
  STATUS_META,
  STATUS_ORDER,
} from '../../data/curriculumMeta.js'

export default function QuestionFilters({
  searchQuery,
  onSearchChange,
  selectedPhase,
  onPhaseChange,
  selectedStatus,
  onStatusChange,
  selectedDifficulty,
  onDifficultyChange,
  bookmarkedOnly,
  onBookmarkedChange,
  onResetFilters,
  resultCount,
  totalCount,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedPhase !== 'all' ||
    selectedStatus !== 'all' ||
    selectedDifficulty !== 'all' ||
    bookmarkedOnly

  return (
    <div className="surface-card rounded-2xl p-4 space-y-3.5">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        {/* Search */}
        <div className="relative md:col-span-4">
          <Search
            className="size-4 text-slate-400 absolute start-3 top-1/2 -translate-y-1/2 pointer-events-none"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search title, #number, pattern, notes..."
            aria-label="Search questions"
            className="w-full h-10 ps-9 pe-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none transition-colors"
          />
        </div>

        {/* Phase dropdown */}
        <div className="md:col-span-3">
          <select
            value={selectedPhase}
            onChange={(e) => onPhaseChange(e.target.value)}
            aria-label="Filter by phase"
            className="w-full h-10 px-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:border-blue-400/60 focus:outline-none cursor-pointer"
          >
            <option value="all" className="bg-[#0b1224]">
              All 11 Phases (120)
            </option>
            {PHASES.map((phase) => (
              <option key={phase.id} value={phase.id} className="bg-[#0b1224]">
                {String(phase.order).padStart(2, '0')}. {phase.title} ({phase.questionCount})
              </option>
            ))}
          </select>
        </div>

        {/* Difficulty dropdown */}
        <div className="md:col-span-2">
          <select
            value={selectedDifficulty}
            onChange={(e) => onDifficultyChange(e.target.value)}
            aria-label="Filter by difficulty"
            className="w-full h-10 px-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:border-blue-400/60 focus:outline-none cursor-pointer"
          >
            <option value="all" className="bg-[#0b1224]">
              All Levels
            </option>
            {DIFFICULTY_ORDER.map((key) => (
              <option key={key} value={key} className="bg-[#0b1224]">
                {DIFFICULTY_META[key].label}
              </option>
            ))}
          </select>
        </div>

        {/* Status dropdown */}
        <div className="md:col-span-3">
          <select
            value={selectedStatus}
            onChange={(e) => onStatusChange(e.target.value)}
            aria-label="Filter by status"
            className="w-full h-10 px-3 rounded-xl bg-slate-900/90 border border-slate-800 text-sm text-slate-100 focus:border-blue-400/60 focus:outline-none cursor-pointer"
          >
            <option value="all" className="bg-[#0b1224]">
              All Statuses
            </option>
            {STATUS_ORDER.map((key) => (
              <option key={key} value={key} className="bg-[#0b1224]">
                {STATUS_META[key].label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bottom filter toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex flex-wrap items-center gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs text-slate-400">
            <Filter className="size-3.5" aria-hidden="true" />
            Showing{' '}
            <strong className="text-slate-100 tabular-nums">{resultCount}</strong> of{' '}
            <strong className="text-slate-100 tabular-nums">{totalCount}</strong> questions
          </span>

          <button
            type="button"
            onClick={() => onBookmarkedChange(!bookmarkedOnly)}
            aria-pressed={bookmarkedOnly}
            className={`inline-flex items-center gap-1.5 h-8 px-3 rounded-lg border text-xs font-medium transition-colors cursor-pointer ${
              bookmarkedOnly
                ? 'bg-amber-500/15 border-amber-500/35 text-amber-300'
                : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            <Bookmark
              className="size-3.5"
              fill={bookmarkedOnly ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            Bookmarked only
          </button>
        </div>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg text-xs font-medium text-blue-300 hover:text-blue-200 hover:bg-blue-500/10 transition-colors cursor-pointer"
          >
            <X className="size-3.5" aria-hidden="true" />
            Clear filters
          </button>
        )}
      </div>
    </div>
  )
}
