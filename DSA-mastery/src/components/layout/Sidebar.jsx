import { NavLink } from 'react-router-dom'
import { ChevronLeft, ChevronRight, GraduationCap } from 'lucide-react'
import { NAV_SECTIONS } from '../../data/navigation.js'
import { PLATFORM_META } from '../../data/curriculumMeta.js'
import { useProgress } from '../../context/ProgressContext.jsx'
import { getIconComponent } from '../../utils/icons.js'

export default function Sidebar() {
  const { state, overall, toggleSidebar } = useProgress()
  const collapsed = state.sidebarCollapsed

  return (
    <aside
      aria-label="Primary sidebar navigation"
      className={`hidden lg:flex flex-col shrink-0 sticky top-0 h-dvh bg-[#070d1d]/95 border-e border-slate-800/80 backdrop-blur-xl transition-[width] duration-200 ease-out z-30 ${
        collapsed ? 'w-[76px]' : 'w-[260px]'
      }`}
    >
      {/* Brand header */}
      <div
        className={`flex items-center h-16 px-4 border-b border-slate-800/70 ${
          collapsed ? 'justify-center' : 'justify-between gap-2'
        }`}
      >
        <NavLink
          to="/"
          className="flex items-center gap-3 min-w-0 focus-visible:rounded-lg"
          aria-label="DSA Mastery home"
        >
          <div className="size-9 rounded-xl brand-gradient-bg flex items-center justify-center shrink-0 shadow-lg shadow-blue-500/20">
            <GraduationCap className="size-5 text-white" aria-hidden="true" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-sm font-bold text-slate-100 leading-tight truncate">
                {PLATFORM_META.name}
              </p>
              <p className="text-[11px] font-medium text-blue-300/90 leading-tight truncate">
                {PLATFORM_META.tagline}
              </p>
            </div>
          )}
        </NavLink>

        {!collapsed && (
          <button
            type="button"
            onClick={toggleSidebar}
            className="size-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 transition-colors shrink-0"
            aria-label="Collapse sidebar"
            title="Collapse sidebar"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Expand button when collapsed */}
      {collapsed && (
        <div className="flex justify-center pt-3">
          <button
            type="button"
            onClick={toggleSidebar}
            className="size-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-100 hover:bg-slate-800/70 transition-colors"
            aria-label="Expand sidebar"
            title="Expand sidebar"
          >
            <ChevronRight className="size-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Navigation links */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-6 overscroll-contain">
        {NAV_SECTIONS.map((section) => (
          <div key={section.label} className="space-y-1.5">
            {!collapsed && (
              <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                {section.label}
              </p>
            )}
            <ul className="space-y-1">
              {section.items.map((item) => {
                const Icon = getIconComponent(item.icon)
                return (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.end}
                      title={collapsed ? item.label : undefined}
                      className={({ isActive }) =>
                        `group relative flex items-center rounded-xl text-sm font-medium transition-all duration-150 ${
                          collapsed ? 'justify-center p-2.5' : 'gap-3 px-3 py-2.5'
                        } ${
                          isActive
                            ? 'bg-gradient-to-r from-blue-500/20 to-violet-500/15 text-white border border-blue-400/25 shadow-sm shadow-blue-500/10'
                            : 'text-slate-400 border border-transparent hover:text-slate-100 hover:bg-slate-800/55'
                        }`
                      }
                    >
                      {({ isActive }) => (
                        <>
                          <Icon
                            className={`size-[18px] shrink-0 transition-colors ${
                              isActive
                                ? 'text-blue-300'
                                : 'text-slate-400 group-hover:text-slate-200'
                            }`}
                            aria-hidden="true"
                          />
                          {!collapsed && <span className="truncate">{item.label}</span>}
                          {!collapsed && item.to === '/revision' && overall.needsRevision > 0 && (
                            <span className="ms-auto rounded-full bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 text-[11px] font-semibold text-amber-300 tabular-nums">
                              {overall.needsRevision}
                            </span>
                          )}
                        </>
                      )}
                    </NavLink>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Bottom progress mini-card */}
      <div className="p-3 border-t border-slate-800/70">
        {collapsed ? (
          <NavLink
            to="/analytics"
            title={`Overall Progress: ${overall.completed}/${overall.total}`}
            className="flex flex-col items-center justify-center rounded-xl bg-slate-900/70 border border-slate-800/80 py-2.5 hover:border-blue-400/35 transition-colors"
          >
            <span className="text-xs font-bold text-blue-300 tabular-nums">
              {overall.completionPct}%
            </span>
          </NavLink>
        ) : (
          <div className="rounded-xl bg-slate-900/75 border border-slate-800/80 p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-medium text-slate-300">Overall Mastery</span>
              <span className="text-xs font-bold text-blue-300 tabular-nums">
                {overall.completionPct}%
              </span>
            </div>
            <div
              className="h-2 w-full rounded-full bg-slate-800 overflow-hidden"
              role="progressbar"
              aria-valuenow={overall.completionPct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Overall DSA progress"
            >
              <div
                className="h-full rounded-full brand-gradient-bg transition-all duration-300"
                style={{ width: `${overall.completionPct}%` }}
              />
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 tabular-nums">
              <span>{overall.completed} solved</span>
              <span>{overall.remaining} left</span>
            </div>
          </div>
        )}
      </div>
    </aside>
  )
}
