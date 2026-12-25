import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Flame, Menu, Search, Target } from 'lucide-react'
import { FLAT_NAV_ITEMS } from '../../data/navigation.js'
import { PLATFORM_META } from '../../data/curriculumMeta.js'
import { useProgress } from '../../context/ProgressContext.jsx'

export default function TopBar({ onOpenDrawer, drawerOpen }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { streaks, completedToday, state } = useProgress()
  const [quickQuery, setQuickQuery] = useState('')

  const currentNav =
    FLAT_NAV_ITEMS.find((item) =>
      item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
    ) || FLAT_NAV_ITEMS[0]

  const handleQuickSearch = (event) => {
    event.preventDefault()
    const trimmed = quickQuery.trim()
    navigate(trimmed ? `/questions?q=${encodeURIComponent(trimmed)}` : '/questions')
  }

  return (
    <header className="sticky top-0 z-20 h-16 shrink-0 bg-[#050a18]/80 backdrop-blur-xl border-b border-slate-800/70">
      <div className="h-full flex items-center justify-between gap-3 px-3 sm:px-6 max-w-[1680px] mx-auto">
        {/* Left: mobile drawer button + page heading */}
        <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenDrawer}
            aria-label="Open navigation menu"
            aria-expanded={drawerOpen}
            aria-controls="mobile-nav-drawer"
            className="lg:hidden size-9 rounded-xl border border-slate-800 bg-slate-900/70 flex items-center justify-center text-slate-200 hover:bg-slate-800 transition-colors shrink-0"
          >
            <Menu className="size-5" aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <h1 className="text-base sm:text-lg font-bold text-slate-100 leading-tight truncate">
              {currentNav?.label || PLATFORM_META.name}
            </h1>
            <p className="hidden sm:block text-xs text-slate-400 truncate">
              {PLATFORM_META.partLabel} · {PLATFORM_META.totalPhases} Phases ·{' '}
              {PLATFORM_META.totalQuestions} Questions
            </p>
          </div>
        </div>

        {/* Right: quick search + live streak & daily goal pills */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <form onSubmit={handleQuickSearch} className="hidden md:flex items-center relative">
            <Search
              className="size-4 text-slate-400 absolute start-3 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={quickQuery}
              onChange={(e) => setQuickQuery(e.target.value)}
              placeholder="Search questions, phases..."
              aria-label="Quick search questions"
              className="w-48 lg:w-64 h-9 ps-9 pe-3 rounded-xl bg-slate-900/80 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-500 focus:border-blue-400/60 focus:outline-none transition-colors"
            />
          </form>

          <button
            type="button"
            onClick={() => navigate('/analytics')}
            title="Study streak"
            className="flex items-center gap-1.5 h-9 px-2.5 sm:px-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-colors text-xs sm:text-sm font-semibold text-slate-200 tabular-nums"
          >
            <Flame
              className={`size-4 shrink-0 ${
                streaks.currentStreak > 0 ? 'text-amber-400' : 'text-slate-500'
              }`}
              aria-hidden="true"
            />
            <span>{streaks.currentStreak}</span>
            <span className="hidden xl:inline text-xs font-medium text-slate-400">day streak</span>
          </button>

          <button
            type="button"
            onClick={() => navigate('/')}
            title="Daily goal progress"
            className="hidden sm:flex items-center gap-1.5 h-9 px-3 rounded-xl bg-slate-900/80 border border-slate-800 hover:border-blue-400/40 transition-colors text-xs sm:text-sm font-semibold text-slate-200 tabular-nums"
          >
            <Target className="size-4 text-blue-400 shrink-0" aria-hidden="true" />
            <span>
              {completedToday}/{state.dailyGoal}
            </span>
          </button>
        </div>
      </div>
    </header>
  )
}
