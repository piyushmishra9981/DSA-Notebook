import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ChevronDown, Clock, Layers, Sparkles } from 'lucide-react'
import { useProgress } from '../context/ProgressContext.jsx'
import { getQuestionsByPhase } from '../data/questions.js'
import { DIFFICULTY_META, STATUS_META, UPCOMING_MODULES } from '../data/curriculumMeta.js'
import { getIconComponent } from '../utils/icons.js'
import Card from '../components/ui/Card.jsx'
import Badge from '../components/ui/Badge.jsx'
import Button from '../components/ui/Button.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'

export default function RoadmapPage() {
  const { phaseStats, overall, getQuestionState } = useProgress()
  const [expandedPhaseId, setExpandedPhaseId] = useState(phaseStats[0]?.id || null)

  const totalHours = phaseStats.reduce((sum, phase) => sum + phase.estimatedHours, 0)

  const togglePhase = (phaseId) => {
    setExpandedPhaseId((current) => (current === phaseId ? null : phaseId))
  }

  return (
    <div className="space-y-6 sm:space-y-7 min-w-0">
      {/* Header */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <Badge variant="violet">Structured 11-Phase Path</Badge>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            DSA Roadmap
          </h2>
          <p className="text-sm text-slate-400 max-w-2xl">
            Follow a battle-tested progression from Arrays &amp; Hashing to Greedy &amp; Dynamic Programming. Every phase tracks your exact mastery progress.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          <div className="surface-card rounded-xl px-3.5 py-2 flex items-center gap-2 tabular-nums">
            <Layers className="size-4 text-blue-400" aria-hidden="true" />
            <span className="font-semibold text-slate-100">{phaseStats.length} Phases</span>
          </div>
          <div className="surface-card rounded-xl px-3.5 py-2 flex items-center gap-2 tabular-nums">
            <Clock className="size-4 text-violet-400" aria-hidden="true" />
            <span className="font-semibold text-slate-100">~{totalHours} Hours</span>
          </div>
          <div className="surface-card rounded-xl px-3.5 py-2 flex items-center gap-2 tabular-nums">
            <span className="size-2 rounded-full bg-emerald-400" />
            <span className="font-semibold text-slate-100">
              {overall.completed}/{overall.total} Done
            </span>
          </div>
        </div>
      </section>

      {/* Timeline Phases */}
      <section className="relative space-y-4">
        {/* Vertical connector line on desktop */}
        <div
          className="hidden md:block absolute start-[27px] top-6 bottom-6 w-px bg-gradient-to-b from-blue-500/40 via-violet-500/30 to-slate-800"
          aria-hidden="true"
        />

        {phaseStats.map((phase) => {
          const Icon = getIconComponent(phase.icon)
          const isExpanded = expandedPhaseId === phase.id
          const phaseQuestions = isExpanded ? getQuestionsByPhase(phase.id) : []

          return (
            <div key={phase.id} className="relative flex gap-4 min-w-0">
              {/* Timeline node */}
              <div className="hidden md:flex flex-col items-center shrink-0 pt-5">
                <div
                  className="size-14 rounded-2xl border border-slate-700/80 bg-[#0b1224] flex flex-col items-center justify-center shadow-lg z-10"
                  style={{ color: phase.colorHex }}
                >
                  <Icon className="size-5" aria-hidden="true" />
                  <span className="text-[10px] font-bold text-slate-400 mt-0.5 tabular-nums">
                    P{String(phase.order).padStart(2, '0')}
                  </span>
                </div>
              </div>

              {/* Phase card */}
              <Card className="flex-1 overflow-hidden min-w-0">
                <button
                  type="button"
                  onClick={() => togglePhase(phase.id)}
                  aria-expanded={isExpanded}
                  className="w-full text-left p-4 sm:p-5 hover:bg-slate-800/25 transition-colors cursor-pointer"
                >
                  <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className="md:hidden size-10 rounded-xl border border-slate-700/80 bg-slate-900/80 flex items-center justify-center shrink-0"
                        style={{ color: phase.colorHex }}
                      >
                        <Icon className="size-5" aria-hidden="true" />
                      </div>
                      <div className="space-y-1.5 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            Phase {String(phase.order).padStart(2, '0')}
                          </span>
                          <Badge variant="slate" className="tabular-nums">
                            {phase.questionCount} questions
                          </Badge>
                          <Badge variant="slate" className="tabular-nums">
                            ~{phase.estimatedHours}h
                          </Badge>
                        </div>
                        <h3 className="text-base sm:text-lg font-bold text-slate-100">
                          {phase.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-slate-400 max-w-2xl leading-relaxed">
                          {phase.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between lg:justify-end gap-4 shrink-0 lg:w-56">
                      <div className="flex-1 space-y-1.5 min-w-[120px]">
                        <div className="flex items-center justify-between text-xs tabular-nums">
                          <span className="text-slate-300">
                            {phase.completed}/{phase.total} solved
                          </span>
                          <span className="font-bold" style={{ color: phase.colorHex }}>
                            {phase.percentage}%
                          </span>
                        </div>
                        <ProgressBar
                          value={phase.completed}
                          max={phase.total}
                          color={phase.colorHex}
                          heightClass="h-1.5"
                          label={`${phase.title} progress`}
                        />
                      </div>

                      <ChevronDown
                        className={`size-5 text-slate-400 transition-transform duration-200 shrink-0 ${
                          isExpanded ? 'rotate-180 text-blue-300' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </button>

                {/* Expandable details */}
                {isExpanded && (
                  <div className="border-t border-slate-800/80 bg-[#080f20]/70 p-4 sm:p-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-xs font-medium text-slate-400 me-1">Focus areas:</span>
                        {phase.focusAreas.map((area) => (
                          <Badge key={area} variant="blue">
                            {area}
                          </Badge>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <Link to={`/questions?phase=${phase.id}`}>
                          <Button variant="secondary" size="sm">
                            Open All {phase.questionCount}
                            <ArrowRight className="size-3.5" aria-hidden="true" />
                          </Button>
                        </Link>
                      </div>
                    </div>

                    {/* Question Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2.5">
                      {phaseQuestions.map((q) => {
                        const entry = getQuestionState(q.id)
                        const meta = STATUS_META[entry.status] || STATUS_META.not_started
                        const diffMeta = DIFFICULTY_META[q.difficulty] || DIFFICULTY_META.medium
                        return (
                          <Link
                            key={q.id}
                            to={`/practice/${q.id}`}
                            className="group rounded-xl border border-slate-800 bg-slate-900/70 hover:border-blue-400/40 p-3 transition-colors min-w-0 flex flex-col gap-1.5"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="font-mono text-[11px] font-semibold text-blue-300 tabular-nums">
                                #{String(q.number).padStart(3, '0')}
                              </span>
                              <div className="flex items-center gap-1.5">
                                <span
                                  className={`text-[10px] font-semibold px-1.5 py-0 rounded border ${diffMeta.badgeClass}`}
                                >
                                  {diffMeta.label}
                                </span>
                                <span
                                  className={`size-2 rounded-full ${meta.dotClass}`}
                                  title={meta.label}
                                />
                              </div>
                            </div>
                            <p className="text-xs font-semibold text-slate-100 group-hover:text-blue-200 line-clamp-2 leading-snug">
                              {q.title}
                            </p>
                            <p className="text-[11px] text-slate-500 truncate mt-auto">
                              {q.pattern}
                            </p>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}
              </Card>
            </div>
          )
        })}
      </section>

      {/* Future Parts 2-6 Architecture Preview */}
      <section className="space-y-3 pt-2">
        <div className="flex items-center gap-2">
          <Sparkles className="size-4 text-violet-400" aria-hidden="true" />
          <h3 className="text-base sm:text-lg font-bold text-slate-100">
            Included Learning Modules
          </h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {UPCOMING_MODULES.map((mod) => (
            <Card key={mod.id} className="p-4 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <Badge variant={mod.status === 'completed' ? 'emerald' : 'violet'}>
                  {mod.part}
                </Badge>
                <span className="text-[11px] text-slate-500 font-medium">
                  {mod.status === 'completed' ? 'Complete' : 'Ready to integrate'}
                </span>
              </div>
              <h4 className="text-sm font-bold text-slate-100">{mod.title}</h4>
              <p className="text-xs text-slate-400 leading-relaxed">{mod.description}</p>
            </Card>
          ))}
        </div>
      </section>
    </div>
  )
}
