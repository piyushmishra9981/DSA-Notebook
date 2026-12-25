import {
  AlertTriangle,
  BookOpenCheck,
  Briefcase,
  CheckCircle2,
  Compass,
  FlaskConical,
  HelpCircle,
  Layers,
  Lightbulb,
  ListChecks,
  Puzzle,
  Sparkles,
  Target,
  Zap,
} from 'lucide-react'
import { resolveFundamentals } from '../../data/lessons/index.js'
import Badge from '../ui/Badge.jsx'

function SectionBlock({ icon: Icon, iconTone = 'text-blue-300 bg-blue-500/15 border-blue-500/25', title, subtitle, children }) {
  return (
    <section className="rounded-2xl bg-slate-900/55 border border-slate-800/80 p-4 sm:p-5 space-y-3.5 min-w-0">
      <div className="flex items-start gap-3">
        <div className={`size-9 rounded-xl border flex items-center justify-center shrink-0 ${iconTone}`}>
          <Icon className="size-4.5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <h3 className="text-sm sm:text-base font-bold text-slate-100 leading-snug">{title}</h3>
          {subtitle && <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  )
}

export default function LessonContent({ question, onOpenTab }) {
  const lesson = question?.lesson
  if (!lesson) {
    return (
      <div className="py-10 text-center space-y-2">
        <p className="text-sm text-slate-400">Lesson content for this question is not available yet.</p>
      </div>
    )
  }

  const fundamentals = resolveFundamentals(lesson)

  return (
    <div className="space-y-5 min-w-0">
      {/* 1. Simple Problem Introduction & What It Asks */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SectionBlock
          icon={BookOpenCheck}
          iconTone="text-blue-300 bg-blue-500/15 border-blue-500/25"
          title="Simple Problem Introduction"
          subtitle="Beginner-friendly overview"
        >
          <p className="text-sm text-slate-300 leading-relaxed">{lesson.introduction}</p>
        </SectionBlock>

        <SectionBlock
          icon={Target}
          iconTone="text-violet-300 bg-violet-500/15 border-violet-500/25"
          title="What the Question Asks"
          subtitle="Your exact goal & return contract"
        >
          <p className="text-sm text-slate-300 leading-relaxed">{lesson.whatItAsks}</p>
        </SectionBlock>
      </div>

      {/* Sample Input / Output Example */}
      {lesson.sampleIO && (
        <div className="rounded-2xl bg-[#070d1e] border border-blue-500/20 p-4 sm:p-5 space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-blue-300">
            <FlaskConical className="size-4" aria-hidden="true" />
            Example Walkthrough
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs sm:text-sm font-mono">
            <div className="rounded-xl bg-slate-900/90 border border-slate-800 p-3 min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-slate-500 font-sans font-semibold mb-1">
                Input
              </p>
              <p className="text-slate-100 break-words">{lesson.sampleIO.input}</p>
            </div>
            <div className="rounded-xl bg-slate-900/90 border border-emerald-500/25 p-3 min-w-0">
              <p className="text-[11px] uppercase tracking-wider text-emerald-400/90 font-sans font-semibold mb-1">
                Output
              </p>
              <p className="text-emerald-200 break-words">{lesson.sampleIO.output}</p>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
            <span className="font-semibold text-blue-300">Why:</span> {lesson.sampleIO.explain}
          </p>
        </div>
      )}

      {/* 2. Real-Life Example + Prerequisites */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        <div className="lg:col-span-7">
          <SectionBlock
            icon={Compass}
            iconTone="text-emerald-300 bg-emerald-500/15 border-emerald-500/25"
            title="Real-Life Example & Application"
            subtitle="Where this idea actually lives outside interviews"
          >
            <p className="text-sm text-slate-300 leading-relaxed">{lesson.realLifeExample}</p>
          </SectionBlock>
        </div>

        <div className="lg:col-span-5">
          <SectionBlock
            icon={ListChecks}
            iconTone="text-sky-300 bg-sky-500/15 border-sky-500/25"
            title="Required Prerequisites"
            subtitle="Make sure you know these first"
          >
            <ul className="space-y-2">
              {lesson.prerequisites.map((item) => (
                <li key={item} className="flex items-start gap-2 text-sm text-slate-300">
                  <CheckCircle2 className="size-4 text-sky-400 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </SectionBlock>
        </div>
      </div>

      {/* 3. Deep 6-Part Fundamental Concepts */}
      {fundamentals.length > 0 && (
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="size-5 text-violet-400" aria-hidden="true" />
              <h3 className="text-base sm:text-lg font-bold text-slate-100">
                Fundamental Concepts Deep-Dive
              </h3>
            </div>
            <Badge variant="violet">6-Part Beginner Guide + Hinglish Intuition</Badge>
          </div>

          <div className="space-y-4">
            {fundamentals.map((concept) => (
              <div
                key={concept.id}
                className="rounded-2xl border border-violet-500/25 bg-gradient-to-br from-violet-500/[0.07] via-[#0b1224] to-blue-500/[0.06] p-4 sm:p-6 space-y-4"
              >
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                  <h4 className="text-base sm:text-lg font-bold text-slate-100">{concept.title}</h4>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-200 bg-amber-500/12 border border-amber-500/25 rounded-full px-3 py-1 w-fit">
                    <Sparkles className="size-3.5 text-amber-300 shrink-0" aria-hidden="true" />
                    {concept.hinglishTag}
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 text-sm">
                  <div className="rounded-xl bg-slate-900/75 border border-slate-800/80 p-3.5 space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-300">
                      1. What It Is
                    </p>
                    <p className="text-slate-300 leading-relaxed">{concept.whatItIs}</p>
                  </div>

                  <div className="rounded-xl bg-slate-900/75 border border-slate-800/80 p-3.5 space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-violet-300">
                      2. Why It Exists
                    </p>
                    <p className="text-slate-300 leading-relaxed">{concept.whyItExists}</p>
                  </div>

                  <div className="rounded-xl bg-slate-900/75 border border-slate-800/80 p-3.5 space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-cyan-300">
                      3. How It Works
                    </p>
                    <p className="text-slate-300 leading-relaxed">{concept.howItWorks}</p>
                  </div>

                  <div className="rounded-xl bg-slate-900/75 border border-slate-800/80 p-3.5 space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
                      4. Real-Life Analogy
                    </p>
                    <p className="text-slate-300 leading-relaxed">{concept.analogy}</p>
                  </div>

                  <div className="rounded-xl bg-slate-900/75 border border-slate-800/80 p-3.5 space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-emerald-300">
                      5. Small Example
                    </p>
                    <p className="text-slate-300 font-mono text-xs sm:text-[13px] leading-relaxed">
                      {concept.smallExample}
                    </p>
                  </div>

                  <div className="rounded-xl bg-blue-500/10 border border-blue-400/30 p-3.5 space-y-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-blue-200">
                      6. How It Solves {question.title}
                    </p>
                    <p className="text-slate-100 leading-relaxed">{concept.howItHelps}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 4. Terminology */}
      {lesson.terminology?.length > 0 && (
        <SectionBlock
          icon={HelpCircle}
          iconTone="text-cyan-300 bg-cyan-500/15 border-cyan-500/25"
          title="Important Terminology"
          subtitle="Key terms explained simply"
        >
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {lesson.terminology.map((item) => (
              <div
                key={item.term}
                className="rounded-xl bg-slate-950/65 border border-slate-800/80 p-3 space-y-1"
              >
                <dt className="text-xs font-bold text-cyan-300">{item.term}</dt>
                <dd className="text-xs text-slate-300 leading-relaxed">{item.meaning}</dd>
              </div>
            ))}
          </dl>
        </SectionBlock>
      )}

      {/* 5. Why Concept Is Needed & Pattern Clues */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SectionBlock
          icon={Zap}
          iconTone="text-amber-300 bg-amber-500/15 border-amber-500/25"
          title="Why This Concept Is Needed"
          subtitle="Brute-force bottleneck vs optimal insight"
        >
          <p className="text-sm text-slate-300 leading-relaxed">{lesson.whyNeeded}</p>
        </SectionBlock>

        <SectionBlock
          icon={Puzzle}
          iconTone="text-violet-300 bg-violet-500/15 border-violet-500/25"
          title="Pattern Recognition Clues"
          subtitle="Spot this pattern fast inside an interview"
        >
          <ul className="space-y-2">
            {lesson.patternClues.map((clue) => (
              <li key={clue} className="flex items-start gap-2 text-sm text-slate-300">
                <span className="mt-2 size-1.5 rounded-full bg-violet-400 shrink-0" />
                <span>{clue}</span>
              </li>
            ))}
          </ul>
        </SectionBlock>
      </div>

      {/* 6. Beginner-Friendly Step-by-Step Logic */}
      <SectionBlock
        icon={Lightbulb}
        iconTone="text-emerald-300 bg-emerald-500/15 border-emerald-500/25"
        title="Beginner-Friendly Logic Explanation"
        subtitle="Walk through the algorithm mentally step by step"
      >
        <ol className="space-y-2.5">
          {lesson.logicExplanation.map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3 rounded-xl bg-slate-950/60 border border-slate-800/75 p-3 text-sm text-slate-200 leading-relaxed"
            >
              <span className="size-6 rounded-lg bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs font-bold flex items-center justify-center shrink-0 tabular-nums mt-0.5">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </SectionBlock>

      {/* 7. Common Mistakes & Interview Relevance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <SectionBlock
          icon={AlertTriangle}
          iconTone="text-rose-300 bg-rose-500/15 border-rose-500/25"
          title="Common Mistakes & Edge Cases"
          subtitle="Traps that cause Wrong Answer or TLE"
        >
          <ul className="space-y-2">
            {lesson.mistakesAndEdgeCases.map((mistake) => (
              <li key={mistake} className="flex items-start gap-2 text-sm text-slate-300 leading-relaxed">
                <AlertTriangle className="size-4 text-rose-400 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{mistake}</span>
              </li>
            ))}
          </ul>
        </SectionBlock>

        <SectionBlock
          icon={Briefcase}
          iconTone="text-blue-300 bg-blue-500/15 border-blue-500/25"
          title="Interview Relevance"
          subtitle="Placement focus & common follow-ups"
        >
          <p className="text-sm text-slate-300 leading-relaxed">{lesson.interviewRelevance}</p>
        </SectionBlock>
      </div>

      {/* Ready for Part 3 & Part 4 quick links */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
        <button
          type="button"
          onClick={() => onOpenTab?.('visual')}
          className="text-left rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] hover:border-emerald-400/50 p-3.5 transition-colors cursor-pointer"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
            Interactive Lab
          </p>
          <p className="text-sm font-bold text-slate-100 mt-0.5">Open Interactive Visualizer →</p>
          <p className="text-xs text-slate-400 mt-0.5">Step through real algorithm state changes with Play/Pause.</p>
        </button>

        <button
          type="button"
          onClick={() => onOpenTab?.('cpp')}
          className="text-left rounded-xl border border-violet-500/35 bg-violet-500/[0.07] hover:border-violet-400/60 p-3.5 transition-colors cursor-pointer"
        >
          <p className="text-[11px] font-semibold uppercase tracking-wider text-violet-300">
            C++17 Master Guide
          </p>
          <p className="text-sm font-bold text-slate-100 mt-0.5">Open C++17 Brute &amp; Optimal Solutions →</p>
          <p className="text-xs text-slate-400 mt-0.5">Complete C++17 code, dry runs, Big-O &amp; interview scripts.</p>
        </button>
      </div>
    </div>
  )
}
