import { Link } from 'react-router-dom'
import {
  ArrowRight,
  BookOpenCheck,
  CheckCircle2,
  CircleDashed,
  Flame,
  Minus,
  Plus,
  Target,
  TrendingUp,
} from 'lucide-react'
import { useProgress } from '../context/ProgressContext.jsx'
import Card from '../components/ui/Card.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import ProgressBar from '../components/ui/ProgressBar.jsx'
import ProgressRing from '../components/ui/ProgressRing.jsx'
import WeeklyActivityChart from '../components/charts/WeeklyActivityChart.jsx'
import PhaseCard from '../components/curriculum/PhaseCard.jsx'
import ContinueLearningCard from '../components/curriculum/ContinueLearningCard.jsx'

export default function DashboardPage() {
  const {
    state,
    overall,
    phaseStats,
    streaks,
    weeklyActivity,
    completedToday,
    dailyGoalPct,
    continueLearning,
    setDailyGoal,
  } = useProgress()

  return (
    <div className="space-y-6 sm:space-y-7 min-w-0">
      {/* Page Greeting */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1 min-w-0">
          <p className="text-xs font-semibold uppercase tracking-wider text-blue-300/90">
            Welcome back, {state.preferences.learnerName}
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            DSA Mastery <span className="brand-gradient-text">Overview</span>
          </h2>
          <p className="text-sm text-slate-400">
            Track your progress across 11 structured phases and 120 curated placement questions.
          </p>
        </div>

        <Link
          to="/questions"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-blue-300 hover:text-blue-200 transition-colors shrink-0"
        >
          Browse all 120 questions
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </section>

      {/* Primary KPI Grid */}
      <section
        aria-label="Key progress metrics"
        className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4"
      >
        <StatCard
          label="Total Questions"
          value={overall.total}
          subtext="Across 11 core DSA phases"
          icon={BookOpenCheck}
          tone="blue"
          footer={
            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/70 tabular-nums">
              <span>{overall.inProgress} in progress</span>
              <span>{overall.needsRevision} to revise</span>
            </div>
          }
        />

        <StatCard
          label="Completed"
          value={overall.completed}
          subtext={`${overall.completionPct}% of curriculum mastered`}
          icon={CheckCircle2}
          tone="emerald"
          footer={
            <ProgressBar
              value={overall.completed}
              max={overall.total}
              color="#10b981"
              heightClass="h-1.5"
              label="Completed questions progress"
            />
          }
        />

        <StatCard
          label="Remaining"
          value={overall.remaining}
          subtext={`${overall.notStarted} not yet started`}
          icon={CircleDashed}
          tone="violet"
          footer={
            <ProgressBar
              value={overall.remaining}
              max={overall.total}
              color="#8b5cf6"
              heightClass="h-1.5"
              label="Remaining questions ratio"
            />
          }
        />

        <StatCard
          label="Study Streak"
          value={`${streaks.currentStreak}d`}
          subtext={`Longest streak: ${streaks.longestStreak} day${streaks.longestStreak === 1 ? '' : 's'}`}
          icon={Flame}
          tone="amber"
          footer={
            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-slate-800/70 tabular-nums">
              <span>Active days: {streaks.totalActiveDays}</span>
              <span>{streaks.currentStreak > 0 ? 'Keep going!' : 'Start today'}</span>
            </div>
          }
        />
      </section>

      {/* Continue Learning Hero */}
      <ContinueLearningCard target={continueLearning} overallCompleted={overall.completed} />

      {/* Progress Ring + Daily Goal + Weekly Activity */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5">
        {/* Overall Progress & Daily Goal column */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col gap-4 sm:gap-5 min-w-0">
          {/* Overall Progress Ring Card */}
          <Card className="p-5 flex items-center gap-5">
            <ProgressRing
              value={overall.completionPct}
              size={112}
              strokeWidth={9}
              centerLabel={`${overall.completionPct}%`}
              centerSublabel="Overall"
            />
            <div className="space-y-2 min-w-0 flex-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                <TrendingUp className="size-3.5 text-blue-400" aria-hidden="true" />
                Overall Progress
              </div>
              <p className="text-lg font-bold text-slate-100 tabular-nums">
                {overall.completed}{' '}
                <span className="text-sm font-medium text-slate-400">/ {overall.total} solved</span>
              </p>
              <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-400 tabular-nums">
                <span>
                  <strong className="text-blue-300">{overall.inProgress}</strong> active
                </span>
                <span>
                  <strong className="text-amber-300">{overall.needsRevision}</strong> revise
                </span>
                <span>
                  <strong className="text-slate-300">{overall.bookmarked}</strong> saved
                </span>
              </div>
            </div>
          </Card>

          {/* Daily Learning Goal Card */}
          <Card className="p-5 flex-1 flex flex-col justify-between gap-4">
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <Target className="size-3.5 text-violet-400" aria-hidden="true" />
                  Daily Learning Goal
                </div>
                <p className="text-xl font-bold text-slate-100 tabular-nums">
                  {completedToday}{' '}
                  <span className="text-sm font-medium text-slate-400">
                    / {state.dailyGoal} today
                  </span>
                </p>
              </div>

              {/* Quick goal adjuster */}
              <div className="inline-flex items-center rounded-xl bg-slate-900/90 border border-slate-800 shrink-0">
                <button
                  type="button"
                  onClick={() => setDailyGoal(state.dailyGoal - 1)}
                  disabled={state.dailyGoal <= 1}
                  aria-label="Decrease daily goal"
                  className="size-8 flex items-center justify-center text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  <Minus className="size-3.5" aria-hidden="true" />
                </button>
                <span className="w-7 text-center text-xs font-bold text-slate-100 tabular-nums">
                  {state.dailyGoal}
                </span>
                <button
                  type="button"
                  onClick={() => setDailyGoal(state.dailyGoal + 1)}
                  disabled={state.dailyGoal >= 20}
                  aria-label="Increase daily goal"
                  className="size-8 flex items-center justify-center text-slate-300 hover:text-white disabled:opacity-40 cursor-pointer"
                >
                  <Plus className="size-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <ProgressBar
                value={completedToday}
                max={state.dailyGoal}
                heightClass="h-2.5"
                label="Daily learning goal progress"
              />
              <div className="flex items-center justify-between text-xs text-slate-400 tabular-nums">
                <span>{dailyGoalPct}% of today&apos;s target</span>
                <span>
                  {completedToday >= state.dailyGoal
                    ? 'Goal achieved!'
                    : `${state.dailyGoal - completedToday} more to hit goal`}
                </span>
              </div>
            </div>
          </Card>
        </div>

        {/* Weekly Activity Chart */}
        <Card className="lg:col-span-7 xl:col-span-8 p-5 sm:p-6 flex flex-col justify-between gap-4 min-w-0">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-100">Weekly Activity</h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Daily completed questions over the past 7 days
              </p>
            </div>
            <Link
              to="/analytics"
              className="text-xs font-semibold text-blue-300 hover:text-blue-200 inline-flex items-center gap-1"
            >
              Full analytics
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>

          <WeeklyActivityChart data={weeklyActivity} dailyGoal={state.dailyGoal} />
        </Card>
      </section>

      {/* 11 Phase Progress Cards */}
      <section aria-labelledby="phases-heading" className="space-y-4">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <h3 id="phases-heading" className="text-lg sm:text-xl font-bold text-slate-100">
              Curriculum Phases <span className="text-slate-400 font-medium text-base">(11)</span>
            </h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Exact total: {overall.total} questions across Arrays, Graphs, DP, and core placement topics.
            </p>
          </div>

          <Link
            to="/roadmap"
            className="text-xs sm:text-sm font-semibold text-blue-300 hover:text-blue-200 inline-flex items-center gap-1"
          >
            Open Roadmap
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="responsive-phase-grid">
          {phaseStats.map((phase) => (
            <PhaseCard key={phase.id} phase={phase} />
          ))}
        </div>
      </section>
    </div>
  )
}
