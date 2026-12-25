import { Link } from 'react-router-dom'
import {
  Activity,
  Award,
  Bookmark,
  CheckCircle2,
  ClipboardCheck,
  Flame,
  RotateCcw,
  TrendingUp,
} from 'lucide-react'
import { useProgress } from '../context/ProgressContext.jsx'
import { formatRelativeDate } from '../utils/progress.js'
import Card from '../components/ui/Card.jsx'
import StatCard from '../components/ui/StatCard.jsx'
import WeeklyActivityChart from '../components/charts/WeeklyActivityChart.jsx'
import StatusDonutChart from '../components/charts/StatusDonutChart.jsx'
import PhaseBreakdownChart from '../components/charts/PhaseBreakdownChart.jsx'
import Button from '../components/ui/Button.jsx'
import Badge from '../components/ui/Badge.jsx'

export default function AnalyticsPage() {
  const {
    state,
    overall,
    phaseStats,
    streaks,
    weeklyActivity,
    mcqStats,
    dueToday,
    overdue,
    totalReviewsLogged,
  } = useProgress()

  const weakestByRevision = [...phaseStats]
    .filter((p) => p.needsRevision > 0)
    .sort((a, b) => b.needsRevision - a.needsRevision)

  return (
    <div className="space-y-6 min-w-0">
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-100 tracking-tight">
            Analytics &amp; Mastery Insights
          </h2>
          <p className="text-sm text-slate-400">
            Real metrics derived solely from your persisted learning progress, MCQ tests, and revision reviews.
          </p>
        </div>

        <Link to="/mcq">
          <Button variant="secondary" size="sm">
            Take MCQ Test
          </Button>
        </Link>
      </section>

      {/* Primary KPI Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <StatCard
          label="Total Studied"
          value={`${overall.studied}`}
          subtext={`${overall.total - overall.studied} not started yet`}
          icon={TrendingUp}
          tone="blue"
        />
        <StatCard
          label="Solved Independently"
          value={`${overall.completed}`}
          subtext={`${overall.interviewReady} Interview Ready`}
          icon={CheckCircle2}
          tone="emerald"
        />
        <StatCard
          label="MCQ Accuracy"
          value={`${mcqStats.overallAccuracy}%`}
          subtext={`${mcqStats.testsTaken} test${mcqStats.testsTaken === 1 ? '' : 's'} taken`}
          icon={ClipboardCheck}
          tone="violet"
        />
        <StatCard
          label="Study Streak"
          value={`${streaks.currentStreak}d`}
          subtext={`Longest: ${streaks.longestStreak}d · ${totalReviewsLogged} reviews`}
          icon={Flame}
          tone="amber"
        />
      </section>

      {/* Charts Row */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <Card className="lg:col-span-7 p-5 sm:p-6 space-y-4">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-100">Daily &amp; Weekly Activity</h3>
            <p className="text-xs sm:text-sm text-slate-400">
              Goal: {state.dailyGoal} / day · Active days: {streaks.totalActiveDays}
            </p>
          </div>
          <WeeklyActivityChart data={weeklyActivity} dailyGoal={state.dailyGoal} />
        </Card>

        <Card className="lg:col-span-5 p-5 sm:p-6 space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-base sm:text-lg font-bold text-slate-100">Mastery Distribution</h3>
            <p className="text-xs sm:text-sm text-slate-400">
              6-stage progress across {overall.total} questions
            </p>
          </div>
          <div className="my-auto py-2">
            <StatusDonutChart
              completed={overall.completed}
              inProgress={overall.inProgress}
              needsRevision={overall.needsRevision}
              notStarted={overall.notStarted}
              total={overall.total}
            />
          </div>
        </Card>
      </section>

      {/* Phase Breakdown + Weak Topics & Revision */}
      <section className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        <Card className="xl:col-span-8 p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-100">Phase-Wise Mastery</h3>
              <p className="text-xs sm:text-sm text-slate-400">
                Click any phase to jump straight to its question list
              </p>
            </div>
            <Activity className="size-4 text-blue-400" aria-hidden="true" />
          </div>
          <PhaseBreakdownChart phaseStats={phaseStats} />
        </Card>

        <div className="xl:col-span-4 flex flex-col gap-4">
          <Card className="p-5 space-y-3">
            <div className="flex items-center gap-2 text-amber-300">
              <RotateCcw className="size-5" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-100">Revision Status</h3>
            </div>
            <div className="grid grid-cols-3 gap-2 tabular-nums text-center">
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-2.5">
                <p className="text-lg font-bold text-amber-300">{dueToday.length}</p>
                <p className="text-[10px] text-slate-400">Due Today</p>
              </div>
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-2.5">
                <p className="text-lg font-bold text-rose-300">{overdue.length}</p>
                <p className="text-[10px] text-slate-400">Overdue</p>
              </div>
              <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-2.5">
                <p className="text-lg font-bold text-emerald-300">{totalReviewsLogged}</p>
                <p className="text-[10px] text-slate-400">Completed</p>
              </div>
            </div>
            <Link to="/revision">
              <Button variant="secondary" size="sm" className="w-full">
                Open Smart Revision
              </Button>
            </Link>
          </Card>

          <Card className="p-5 space-y-3">
            <div className="flex items-center gap-2 text-rose-300">
              <Award className="size-5" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-100">Weakest Topics</h3>
            </div>
            {mcqStats.weakestPhases.length > 0 || weakestByRevision.length > 0 ? (
              <div className="space-y-2 text-xs">
                {mcqStats.weakestPhases.slice(0, 3).map((wp) => (
                  <div key={wp.phaseId} className="flex items-center justify-between gap-2">
                    <span className="text-slate-300 truncate">{wp.title}</span>
                    <Badge variant={wp.accuracy >= 70 ? 'emerald' : 'amber'}>
                      {wp.accuracy}% MCQ
                    </Badge>
                  </div>
                ))}
                {weakestByRevision.slice(0, 3).map((wp) => (
                  <div key={`r-${wp.id}`} className="flex items-center justify-between gap-2">
                    <span className="text-slate-300 truncate">{wp.title}</span>
                    <Badge variant="rose">{wp.needsRevision} to revise</Badge>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 leading-relaxed">
                Complete MCQ tests or flag tough questions as Needs Revision to surface your weakest topics automatically.
              </p>
            )}
          </Card>

          <Card className="p-5 space-y-2">
            <div className="flex items-center gap-2 text-blue-300">
              <Bookmark className="size-4" aria-hidden="true" />
              <h3 className="text-sm font-bold text-slate-100">Saved &amp; Notes</h3>
            </div>
            <p className="text-xs text-slate-400 tabular-nums">
              {overall.bookmarked} bookmarked · {overall.withNotes} notes · {state.mistakeNotebook.length} logged mistakes
            </p>
          </Card>
        </div>
      </section>

      {/* Test Performance History Table */}
      <Card className="p-5 sm:p-6 space-y-3">
        <h3 className="text-base sm:text-lg font-bold text-slate-100">Test Performance History</h3>
        {state.testHistory.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[440px]">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400">
                  <th className="py-2 pe-3 font-semibold">Phase</th>
                  <th className="py-2 px-3 font-semibold">Score</th>
                  <th className="py-2 px-3 font-semibold">Accuracy</th>
                  <th className="py-2 px-3 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {state.testHistory.map((t) => (
                  <tr key={t.id} className="border-b border-slate-800/60 last:border-b-0">
                    <td className="py-2.5 pe-3 font-medium text-slate-200">{t.phaseTitle}</td>
                    <td className="py-2.5 px-3 font-mono text-slate-200 tabular-nums">
                      {t.score}/{t.total}
                    </td>
                    <td className="py-2.5 px-3">
                      <Badge variant={t.accuracy >= 70 ? 'emerald' : 'amber'}>{t.accuracy}%</Badge>
                    </td>
                    <td className="py-2.5 px-3 text-slate-400 tabular-nums">
                      {formatRelativeDate(t.submittedAt)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="text-sm text-slate-400">
            No test attempts recorded yet. Take a phase MCQ test to populate your real performance history.
          </p>
        )}
      </Card>
    </div>
  )
}
