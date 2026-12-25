import { useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { GraduationCap, X } from 'lucide-react'
import { NAV_SECTIONS } from '../../data/navigation.js'
import { PLATFORM_META } from '../../data/curriculumMeta.js'
import { useProgress } from '../../context/ProgressContext.jsx'
import { getIconComponent } from '../../utils/icons.js'

/**
 * Accessible mobile navigation drawer built on native <dialog> + scroll-snap swipe gesture.
 */
export default function MobileDrawer({ open, onClose }) {
  const dialogRef = useRef(null)
  const scrollerRef = useRef(null)
  const sheetRef = useRef(null)
  const { overall } = useProgress()
  const isClosingRef = useRef(false)

  useEffect(() => {
    const dialog = dialogRef.current
    const scroller = scrollerRef.current
    const sheet = sheetRef.current
    if (!dialog || !scroller || !sheet) return

    const supportsScrollTimeline =
      typeof CSS !== 'undefined' && CSS.supports?.('animation-timeline: scroll()')

    const handleScrollFallback = () => {
      if (!sheet.offsetWidth) return
      const ratio = Math.max(0, Math.min(1, 1 - scroller.scrollLeft / sheet.offsetWidth))
      dialog.style.setProperty('--drawer-backdrop', String(ratio))
    }

    if (!supportsScrollTimeline) {
      scroller.addEventListener('scroll', handleScrollFallback, { passive: true })
    }

    const visibleThreshold = Math.max(0.001, 1 / (window.innerWidth || 360))
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
        if (!entry) return
        if (entry.intersectionRatio < visibleThreshold && dialog.open && isClosingRef.current) {
          dialog.close()
          isClosingRef.current = false
          onClose()
        } else if (entry.intersectionRatio < visibleThreshold && dialog.open && !isClosingRef.current) {
          // User swiped the drawer completely shut
          dialog.close()
          onClose()
        }
      },
      { root: dialog, threshold: [visibleThreshold, 1] }
    )

    observer.observe(sheet)

    return () => {
      observer.disconnect()
      if (!supportsScrollTimeline) {
        scroller.removeEventListener('scroll', handleScrollFallback)
      }
    }
  }, [onClose])

  useEffect(() => {
    const dialog = dialogRef.current
    const scroller = scrollerRef.current
    if (!dialog || !scroller) return

    const openDrawer = async () => {
      if (dialog.open) return
      isClosingRef.current = false
      dialog.showModal()

      const supportsInitialTarget =
        typeof CSS !== 'undefined' && CSS.supports?.('scroll-initial-target', 'nearest')

      if (!supportsInitialTarget) {
        scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'instant' })
        await new Promise((resolve) =>
          requestAnimationFrame(() => requestAnimationFrame(resolve))
        )
      }

      if (dialog.open) {
        scroller.scrollTo({ left: 0, behavior: 'auto' })
      }
    }

    const closeDrawer = () => {
      if (!dialog.open) return
      isClosingRef.current = true
      scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' })
      // Fallback close timer if scroll doesn't trigger observer quickly (e.g. reduced motion)
      window.setTimeout(() => {
        if (dialog.open && isClosingRef.current) {
          dialog.close()
          isClosingRef.current = false
          onClose()
        }
      }, 360)
    }

    if (open) {
      openDrawer()
    } else if (dialog.open) {
      closeDrawer()
    }
  }, [open, onClose])

  const requestClose = () => {
    const dialog = dialogRef.current
    const scroller = scrollerRef.current
    if (!dialog || !scroller || !dialog.open) {
      onClose()
      return
    }
    isClosingRef.current = true
    scroller.scrollTo({ left: scroller.offsetWidth, behavior: 'auto' })
    window.setTimeout(() => {
      if (dialog.open && isClosingRef.current) {
        dialog.close()
        isClosingRef.current = false
        onClose()
      }
    }, 360)
  }

  const handleBackdropClick = (event) => {
    if (sheetRef.current && !sheetRef.current.contains(event.target)) {
      requestClose()
    }
  }

  const handleCancel = (event) => {
    if (event.cancelable) {
      event.preventDefault()
      requestClose()
    } else {
      onClose()
    }
  }

  return (
    <dialog
      ref={dialogRef}
      id="mobile-nav-drawer"
      aria-label="Navigation menu"
      className="mobile-drawer lg:hidden"
      onClick={handleBackdropClick}
      onCancel={handleCancel}
    >
      <div ref={scrollerRef} className="mobile-drawer-scroller">
        <div ref={sheetRef} className="mobile-drawer-sheet">
          {/* Header */}
          <div className="flex items-center justify-between gap-2 h-16 px-4 border-b border-slate-800/80 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="size-9 rounded-xl brand-gradient-bg flex items-center justify-center shrink-0">
                <GraduationCap className="size-5 text-white" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-sm font-bold text-slate-100 leading-tight truncate">
                  {PLATFORM_META.name}
                </p>
                <p className="text-[11px] font-medium text-blue-300/90 leading-tight truncate">
                  {PLATFORM_META.tagline}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={requestClose}
              autoFocus
              aria-label="Close navigation menu"
              className="size-9 rounded-xl flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors shrink-0"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </div>

          {/* Nav items */}
          <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            {NAV_SECTIONS.map((section) => (
              <div key={section.label} className="space-y-1.5">
                <p className="px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
                  {section.label}
                </p>
                <ul className="space-y-1">
                  {section.items.map((item) => {
                    const Icon = getIconComponent(item.icon)
                    return (
                      <li key={item.to}>
                        <NavLink
                          to={item.to}
                          end={item.end}
                          onClick={requestClose}
                          className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                              isActive
                                ? 'bg-gradient-to-r from-blue-500/20 to-violet-500/15 text-white border border-blue-400/25'
                                : 'text-slate-300 border border-transparent hover:bg-slate-800/60 hover:text-white'
                            }`
                          }
                        >
                          <Icon className="size-[18px] shrink-0 text-blue-300/80" aria-hidden="true" />
                          <span className="truncate">{item.label}</span>
                          {item.to === '/revision' && overall.needsRevision > 0 && (
                            <span className="ms-auto rounded-full bg-amber-500/20 border border-amber-500/30 px-2 py-0.5 text-[11px] font-semibold text-amber-300 tabular-nums">
                              {overall.needsRevision}
                            </span>
                          )}
                        </NavLink>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
          </nav>

          {/* Footer progress */}
          <div className="p-4 border-t border-slate-800/80 shrink-0">
            <div className="rounded-xl bg-slate-900/80 border border-slate-800 p-3 space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-300 font-medium">Progress</span>
                <span className="font-bold text-blue-300 tabular-nums">
                  {overall.completed}/{overall.total} ({overall.completionPct}%)
                </span>
              </div>
              <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                <div
                  className="h-full rounded-full brand-gradient-bg transition-all duration-300"
                  style={{ width: `${overall.completionPct}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  )
}
