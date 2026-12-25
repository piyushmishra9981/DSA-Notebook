import { useEffect, useMemo, useState } from 'react'
import {
  ChevronLeft,
  ChevronRight,
  Gauge,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
} from 'lucide-react'
import { getVisualizationTrace } from '../../visualizers/registry.js'
import { getChangedVarKeys } from '../../visualizers/engine/stepHelper.js'
import Button from '../ui/Button.jsx'
import Badge from '../ui/Badge.jsx'
import ArrayRenderer from './renderers/ArrayRenderer.jsx'
import MatrixRenderer from './renderers/MatrixRenderer.jsx'
import IntervalsRenderer from './renderers/IntervalsRenderer.jsx'
import LinkedListRenderer from './renderers/LinkedListRenderer.jsx'
import StackQueueRenderer from './renderers/StackQueueRenderer.jsx'
import RecursionRenderer from './renderers/RecursionRenderer.jsx'
import TreeRenderer from './renderers/TreeRenderer.jsx'
import HeapRenderer from './renderers/HeapRenderer.jsx'
import GraphRenderer from './renderers/GraphRenderer.jsx'
import DpTableRenderer from './renderers/DpTableRenderer.jsx'

const SPEED_OPTIONS = [
  { label: '0.5×', ms: 2000 },
  { label: '1×', ms: 1200 },
  { label: '1.5×', ms: 800 },
  { label: '2×', ms: 500 },
]

function VisualStage({ state }) {
  switch (state?.renderer) {
    case 'matrix':
      return <MatrixRenderer state={state} />
    case 'intervals':
      return <IntervalsRenderer state={state} />
    case 'linkedList':
      return <LinkedListRenderer state={state} />
    case 'stackQueue':
      return <StackQueueRenderer state={state} />
    case 'recursion':
      return <RecursionRenderer state={state} />
    case 'tree':
      return <TreeRenderer state={state} />
    case 'heap':
      return <HeapRenderer state={state} />
    case 'graph':
      return <GraphRenderer state={state} />
    case 'dp':
      return <DpTableRenderer state={state} />
    default:
      return <ArrayRenderer state={state || {}} />
  }
}

export default function VisualizerPlayer({ question }) {
  const trace = useMemo(() => getVisualizationTrace(question?.id), [question?.id])
  const steps = trace?.steps || []
  const totalSteps = steps.length

  const [stepIdx, setStepIdx] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [speedMs, setSpeedMs] = useState(1200)

  const safeIdx = Math.min(stepIdx, Math.max(0, totalSteps - 1))

  // Playback timer with clean pause at last step and full cleanup
  useEffect(() => {
    if (!isPlaying || totalSteps <= 1) return undefined

    const timer = window.setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= totalSteps - 1) {
          setIsPlaying(false)
          return prev
        }
        return prev + 1
      })
    }, speedMs)

    return () => window.clearInterval(timer)
  }, [isPlaying, speedMs, totalSteps])

  if (!trace || totalSteps === 0) {
    return (
      <div className="py-10 text-center text-sm text-slate-400">
        No visualization configured for this question.
      </div>
    )
  }

  const currentStep = steps[safeIdx]
  const prevStep = safeIdx > 0 ? steps[safeIdx - 1] : null
  const changedVars = getChangedVarKeys(prevStep?.vars, currentStep.vars)
  const varEntries = Object.entries(currentStep.vars || {})

  const handleTogglePlay = () => {
    if (safeIdx >= totalSteps - 1) {
      setStepIdx(0)
      setIsPlaying(true)
    } else {
      setIsPlaying((p) => !p)
    }
  }

  const handlePrev = () => {
    setIsPlaying(false)
    setStepIdx((i) => Math.max(0, i - 1))
  }

  const handleNext = () => {
    setIsPlaying(false)
    setStepIdx((i) => Math.min(totalSteps - 1, i + 1))
  }

  const handleReset = () => {
    setIsPlaying(false)
    setStepIdx(0)
  }

  return (
    <div className="space-y-5 min-w-0">
      {/* Header Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="space-y-0.5 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="emerald">Interactive Step Engine</Badge>
            <span className="text-xs font-mono text-slate-400 truncate">
              Sample: {trace.inputLabel}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-100 leading-snug pt-0.5">
            {currentStep.title}
          </h3>
        </div>

        <span className="font-mono text-xs font-semibold px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700/80 text-blue-300 tabular-nums w-fit shrink-0">
          Step {safeIdx + 1} / {totalSteps}
        </span>
      </div>

      {/* Stage Area */}
      <div className="rounded-2xl bg-[#070e1f] border border-slate-800/90 p-4 sm:p-6 min-h-[210px] flex flex-col justify-center overflow-hidden">
        <VisualStage state={currentStep.state} />

        {/* Subtle Color Legend */}
        <div className="mt-5 pt-3 border-t border-slate-800/70 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] text-slate-400">
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-amber-400/80" /> Current / Active
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-blue-400/80" /> Selected / Dependency
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-emerald-400/80" /> Match / Finalized
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-violet-400/80" /> Pointer Tag
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="size-2.5 rounded-sm bg-slate-600" /> Visited / Eliminated
          </span>
        </div>
      </div>

      {/* Interactive Controls Bar */}
      <div className="rounded-2xl bg-slate-900/75 border border-slate-800 p-3.5 space-y-3">
        {/* Progress Scrubber */}
        <input
          type="range"
          min={0}
          max={Math.max(0, totalSteps - 1)}
          value={safeIdx}
          onChange={(e) => {
            setIsPlaying(false)
            setStepIdx(Number(e.target.value))
          }}
          aria-label="Step scrubber"
          className="w-full accent-blue-500 cursor-pointer"
        />

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          {/* Playback buttons */}
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={handlePrev}
              disabled={safeIdx === 0}
              aria-label="Previous step"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
              <span className="hidden xs:inline">Prev</span>
            </Button>

            <Button
              variant="primary"
              size="sm"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause animation' : 'Play animation'}
            >
              {isPlaying ? (
                <>
                  <Pause className="size-4" aria-hidden="true" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="size-4" aria-hidden="true" />
                  {safeIdx >= totalSteps - 1 ? 'Replay' : 'Play'}
                </>
              )}
            </Button>

            <Button
              variant="secondary"
              size="sm"
              onClick={handleNext}
              disabled={safeIdx >= totalSteps - 1}
              aria-label="Next step"
            >
              <span className="hidden xs:inline">Next</span>
              <ChevronRight className="size-4" aria-hidden="true" />
            </Button>

            <Button
              variant="ghost"
              size="sm"
              onClick={handleReset}
              aria-label="Reset visualization"
            >
              <RotateCcw className="size-4" aria-hidden="true" />
              Reset
            </Button>
          </div>

          {/* Speed Selector */}
          <div className="flex items-center gap-1.5 flex-wrap">
            <Gauge className="size-4 text-slate-400 me-0.5" aria-hidden="true" />
            <span className="text-xs text-slate-400 me-1">Speed:</span>
            {SPEED_OPTIONS.map((opt) => (
              <button
                key={opt.label}
                type="button"
                onClick={() => setSpeedMs(opt.ms)}
                className={`h-7 px-2.5 rounded-lg border text-xs font-medium cursor-pointer transition-colors ${
                  speedMs === opt.ms
                    ? 'bg-blue-500/20 border-blue-400/50 text-blue-200'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Highlighted Variables */}
      {varEntries.length > 0 && (
        <div className="rounded-xl bg-slate-950/65 border border-slate-800/80 p-3.5 space-y-2">
          <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
            Live Variables State <span className="text-amber-300 font-normal ms-1">(highlighted = changed)</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {varEntries.map(([key, val]) => {
              const isChanged = changedVars.has(key)
              return (
                <div
                  key={key}
                  className={`px-2.5 py-1.5 rounded-lg border font-mono text-xs transition-all ${
                    isChanged
                      ? 'bg-amber-500/15 border-amber-400/55 text-amber-100'
                      : 'bg-slate-900 border-slate-800 text-slate-300'
                  }`}
                >
                  <span className="text-slate-400">{key}</span>
                  <span className="text-slate-600 mx-1">=</span>
                  <span className="font-bold">{String(val)}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* 5-Part Teaching Breakdown */}
      <div className="rounded-2xl bg-gradient-to-br from-blue-500/[0.06] via-[#0b1224] to-violet-500/[0.06] border border-blue-500/20 p-4 sm:p-5 space-y-3.5">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-blue-300">
              1. What is happening?
            </p>
            <p className="text-slate-200 leading-relaxed">{currentStep.what}</p>
          </div>
          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-violet-300">
              2. Why is it happening?
            </p>
            <p className="text-slate-200 leading-relaxed">{currentStep.why}</p>
          </div>
          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
              3. Which variable changed?
            </p>
            <p className="text-amber-100 font-mono text-xs sm:text-[13px] leading-relaxed">
              {currentStep.changed}
            </p>
          </div>
          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1 md:col-span-1 lg:col-span-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
              4. What should you observe?
            </p>
            <p className="text-slate-200 leading-relaxed">{currentStep.observe}</p>
          </div>
          <div className="rounded-xl bg-slate-900/75 border border-slate-800 p-3 space-y-1">
            <p className="text-[11px] font-bold uppercase tracking-wider text-cyan-300">
              5. What happens next?
            </p>
            <p className="text-slate-200 leading-relaxed">{currentStep.next}</p>
          </div>
        </div>

        {currentStep.hinglish && (
          <div className="flex items-start gap-2 rounded-xl bg-amber-500/10 border border-amber-500/25 px-3.5 py-2.5 text-xs sm:text-sm text-amber-100">
            <Sparkles className="size-4 text-amber-300 shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-amber-200">Hinglish Tip:</strong> {currentStep.hinglish}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
