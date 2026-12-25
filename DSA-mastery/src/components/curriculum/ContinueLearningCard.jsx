import { Link } from 'react-router-dom'
import { ArrowRight, PlayCircle, Sparkles } from 'lucide-react'
import { getPhaseById } from '../../data/phases.js'
import { STATUS_META } from '../../data/curriculumMeta.js'
import Badge from '../ui/Badge.jsx'
import Button from '../ui/Button.jsx'

export default function ContinueLearningCard({ target, overallCompleted }) {
  if (!target?.question) return null
  const { question, entry, reason } = target
  const phase = getPhaseById(question.phaseId)
  const statusMeta = STATUS_META[entry.status] || STATUS_META.not_started

  return (
    <div className="relative overflow-hidden surface-card rounded-2xl p-5 sm:p-6 border border-blue-500/20">
      {/* Ambient gradient glow */}
      <div
        className="pointer-events-none absolute -top-20 -end-16 size-60 rounded-full bg-violet-500/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -start-12 size-60 rounded-full bg-blue-500/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-3 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="blue">
              <Sparkles className="size-3" aria-hidden="true" />
              Continue Learning
            </Badge>
            <span className="text-xs font-medium text-slate-400">{reason}</span>
            <span className={`inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] font-medium ${statusMeta.badgeClass}`}>
              <span className={`size-1.5 rounded-full ${statusMeta.dotClass}`} />
              {statusMeta.label}
            </span>
          </div>

          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-blue-300/90">
              Phase {String(phase?.order || 1).padStart(2, '0')} · {question.phaseTitle}
            </p>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 leading-snug">
              {overallCompleted === 0
                ? `Start with #${String(question.number).padStart(3, '0')} · ${question.title}`
                : `Resume #${String(question.number).padStart(3, '0')} · ${question.title}`}
            </h2>
            <p className="text-sm text-slate-400 max-w-2xl leading-relaxed">
              {overallCompleted === 0
                ? `${question.lesson?.introduction || `Learn ${question.title} in ${question.phaseTitle}.`}`
                : `Pattern focus: ${question.pattern} · Question #${String(question.number).padStart(3, '0')} of 120.`}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link to={`/practice/${question.id}`}>
            <Button variant="primary" size="lg">
              <PlayCircle className="size-4" aria-hidden="true" />
              {overallCompleted === 0 ? 'Start Learning' : 'Continue Learning'}
            </Button>
          </Link>
          <Link to="/roadmap">
            <Button variant="secondary" size="lg">
              View Roadmap
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
