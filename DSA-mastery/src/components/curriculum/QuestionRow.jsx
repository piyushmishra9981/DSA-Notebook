import { Link } from 'react-router-dom'
import { Bookmark, ChevronRight, FileText } from 'lucide-react'
import StatusSelect from '../ui/StatusSelect.jsx'
import { DIFFICULTY_META } from '../../data/curriculumMeta.js'
import { getPhaseById } from '../../data/phases.js'

export default function QuestionRow({
  question,
  entry,
  onStatusChange,
  onToggleBookmark,
}) {
  const phase = getPhaseById(question.phaseId)
  const diffMeta = DIFFICULTY_META[question.difficulty] || DIFFICULTY_META.medium
  const hasNote = entry.note.trim().length > 0

  return (
    <div className="group surface-card rounded-xl p-3.5 sm:px-4 sm:py-3.5 hover:border-blue-400/30 transition-colors flex flex-col md:flex-row md:items-center gap-3 min-w-0">
      {/* Left: Question number + title + difficulty + phase/pattern */}
      <div className="flex items-start sm:items-center gap-3 flex-1 min-w-0">
        <span
          className="font-mono text-[11px] font-semibold px-2 py-1 rounded-lg bg-slate-900/90 border border-slate-800 text-blue-300 shrink-0 tabular-nums"
          title={`Question #${question.number}`}
        >
          #{String(question.number).padStart(3, '0')}
        </span>

        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-2 min-w-0">
            <Link
              to={`/practice/${question.id}`}
              className="text-sm font-semibold text-slate-100 hover:text-blue-300 transition-colors truncate max-w-full"
            >
              {question.title}
            </Link>

            <span
              className={`inline-flex items-center rounded-full border px-2 py-0 text-[10px] font-semibold leading-5 ${diffMeta.badgeClass}`}
            >
              {diffMeta.label}
            </span>

            {hasNote && (
              <span
                className="inline-flex items-center gap-1 text-[11px] text-slate-400"
                title="Has personal notes"
              >
                <FileText className="size-3.5 text-blue-400" aria-hidden="true" />
                <span className="sr-only">Has notes</span>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5 min-w-0">
              <span
                className="size-2 rounded-full shrink-0"
                style={{ backgroundColor: phase?.colorHex || '#3b82f6' }}
                aria-hidden="true"
              />
              <span className="truncate">{question.phaseTitle}</span>
            </span>
            <span className="text-slate-600 hidden sm:inline">·</span>
            <span className="text-slate-400 truncate">{question.pattern}</span>
            {question.complexity?.time && (
              <>
                <span className="text-slate-600 hidden lg:inline">·</span>
                <span className="hidden lg:inline font-mono text-[11px] text-slate-500">
                  {question.complexity.time}
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Right: Bookmark, status selector, and Learn CTA */}
      <div className="flex items-center justify-between md:justify-end gap-2 shrink-0 pt-2 md:pt-0 border-t md:border-t-0 border-slate-800/70">
        <button
          type="button"
          onClick={() => onToggleBookmark(question.id)}
          aria-label={entry.bookmarked ? 'Remove bookmark' : 'Bookmark question'}
          aria-pressed={entry.bookmarked}
          className={`size-8 rounded-lg border flex items-center justify-center transition-colors cursor-pointer ${
            entry.bookmarked
              ? 'bg-amber-500/15 border-amber-500/35 text-amber-300'
              : 'bg-slate-900/70 border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
          }`}
        >
          <Bookmark
            className="size-4"
            fill={entry.bookmarked ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>

        <StatusSelect
          value={entry.status}
          onChange={(nextStatus) => onStatusChange(question.id, nextStatus)}
          ariaLabel={`Status for ${question.title}`}
          compact
        />

        <Link
          to={`/practice/${question.id}`}
          aria-label={`Learn ${question.title}`}
          className="inline-flex items-center gap-1 h-8 px-2.5 rounded-lg bg-slate-800/75 hover:bg-blue-600/25 border border-slate-700/70 hover:border-blue-400/40 text-xs font-medium text-slate-200 hover:text-blue-200 transition-colors"
        >
          <span>Learn</span>
          <ChevronRight className="size-3.5" aria-hidden="true" />
        </Link>
      </div>
    </div>
  )
}
