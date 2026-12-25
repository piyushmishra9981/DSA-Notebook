/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import {
  isMasteredStatus,
  normalizeStatusKey,
  SR_INTERVALS,
  STATUS_META,
} from '../data/curriculumMeta.js'
import { QUESTIONS } from '../data/questions.js'
import {
  addDaysToDateKey,
  computeMcqAnalytics,
  computeOverallStats,
  computePhaseStats,
  computeStreaks,
  getContinueLearningTarget,
  getLocalDateKey,
  getQuestionEntry,
  getSelfAssessment,
  getWeeklyActivitySeries,
  isInterviewReadyEligible,
} from '../utils/progress.js'
import {
  clearPersistedState,
  createDefaultState,
  loadPersistedState,
  savePersistedState,
} from '../utils/storage.js'

const ProgressContext = createContext(null)

export function ProgressProvider({ children }) {
  const [state, setState] = useState(() => loadPersistedState())
  const [toasts, setToasts] = useState([])
  const toastCounter = useRef(0)

  useEffect(() => {
    savePersistedState(state)
  }, [state])

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id))
  }, [])

  const pushToast = useCallback((message, tone = 'info') => {
    toastCounter.current += 1
    const id = `toast-${toastCounter.current}`
    setToasts((prev) => [...prev.slice(-3), { id, message, tone }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((item) => item.id !== id))
    }, 3400)
  }, [])

  const setQuestionStatus = useCallback(
    (questionId, rawNextStatus) => {
      const nextStatus = normalizeStatusKey(rawNextStatus)
      if (!STATUS_META[nextStatus]) return false

      let blocked = false
      const nowIso = new Date().toISOString()
      const todayKey = getLocalDateKey()

      setState((prev) => {
        // Gate Interview Ready strictly behind independent solving + all 3 self-assessments!
        if (nextStatus === 'interview_ready') {
          const sa = getSelfAssessment(prev.selfAssessments, questionId)
          if (!isInterviewReadyEligible(sa)) {
            blocked = true
            return prev
          }
        }

        const currentEntry = getQuestionEntry(prev.questionProgress, questionId)
        if (currentEntry.status === nextStatus) return prev

        const wasMastered = isMasteredStatus(currentEntry.status)
        const isNowMastered = isMasteredStatus(nextStatus)

        const nextActivityLog = { ...prev.activityLog }
        if (!wasMastered && isNowMastered) {
          nextActivityLog[todayKey] = Number(nextActivityLog[todayKey] || 0) + 1
        } else if (wasMastered && !isNowMastered) {
          const completedDateKey = currentEntry.completedAt
            ? getLocalDateKey(new Date(currentEntry.completedAt))
            : todayKey
          const decremented = Math.max(0, Number(nextActivityLog[completedDateKey] || 0) - 1)
          if (decremented === 0) delete nextActivityLog[completedDateKey]
          else nextActivityLog[completedDateKey] = decremented
        }

        // Auto-schedule revision when explicitly flagged Needs Revision
        const nextSchedule = { ...prev.revisionSchedule }
        if (nextStatus === 'needs_revision' && !nextSchedule[questionId]) {
          nextSchedule[questionId] = {
            stageIndex: 0,
            nextDueDate: todayKey,
            lastReviewedAt: null,
            history: [],
          }
        }

        return {
          ...prev,
          lastActiveQuestionId: questionId,
          updatedAt: nowIso,
          activityLog: nextActivityLog,
          revisionSchedule: nextSchedule,
          questionProgress: {
            ...prev.questionProgress,
            [questionId]: {
              ...currentEntry,
              status: nextStatus,
              completedAt: isNowMastered ? currentEntry.completedAt || nowIso : null,
              updatedAt: nowIso,
            },
          },
        }
      })

      if (blocked) {
        pushToast(
          'Complete all 3 self-assessment checks in Practice to unlock Interview Ready!',
          'error'
        )
        return false
      }

      pushToast(
        `Marked as ${STATUS_META[nextStatus].label}`,
        isMasteredStatus(nextStatus) ? 'success' : 'info'
      )
      return true
    },
    [pushToast]
  )

  const updateSelfAssessment = useCallback((questionId, patch) => {
    setState((prev) => {
      const current = getSelfAssessment(prev.selfAssessments, questionId)
      return {
        ...prev,
        updatedAt: new Date().toISOString(),
        selfAssessments: {
          ...prev.selfAssessments,
          [questionId]: { ...current, ...patch },
        },
      }
    })
  }, [])

  const scheduleRevision = useCallback(
    (questionId, stageIndex = 0) => {
      const clampedStage = Math.max(0, Math.min(SR_INTERVALS.length - 1, stageIndex))
      const interval = SR_INTERVALS[clampedStage]
      const todayKey = getLocalDateKey()
      const nextDueDate = addDaysToDateKey(todayKey, interval.days)
      const nowIso = new Date().toISOString()

      setState((prev) => {
        const existing = prev.revisionSchedule?.[questionId] || { history: [] }
        return {
          ...prev,
          updatedAt: nowIso,
          revisionSchedule: {
            ...prev.revisionSchedule,
            [questionId]: {
              stageIndex: clampedStage,
              nextDueDate,
              lastReviewedAt: existing.lastReviewedAt || null,
              history: existing.history || [],
            },
          },
        }
      })

      pushToast(`Revision scheduled: ${interval.label} (${nextDueDate})`, 'success')
    },
    [pushToast]
  )

  const completeRevisionReview = useCallback(
    (questionId) => {
      const todayKey = getLocalDateKey()
      const nowIso = new Date().toISOString()
      let nextLabel = ''

      setState((prev) => {
        const existing = prev.revisionSchedule?.[questionId] || { stageIndex: 0, history: [] }
        const nextStage = Math.min(SR_INTERVALS.length - 1, (existing.stageIndex ?? 0) + 1)
        const interval = SR_INTERVALS[nextStage]
        nextLabel = interval.label
        const nextDueDate = addDaysToDateKey(todayKey, interval.days)

        const nextActivityLog = {
          ...prev.activityLog,
          [todayKey]: Number(prev.activityLog?.[todayKey] || 0) + 1,
        }

        return {
          ...prev,
          updatedAt: nowIso,
          activityLog: nextActivityLog,
          revisionSchedule: {
            ...prev.revisionSchedule,
            [questionId]: {
              stageIndex: nextStage,
              nextDueDate,
              lastReviewedAt: nowIso,
              history: [
                ...(existing.history || []),
                { reviewedAt: nowIso, stage: nextStage, label: interval.label },
              ],
            },
          },
        }
      })

      pushToast(`Reviewed! Next review: ${nextLabel}`, 'success')
    },
    [pushToast]
  )

  const recordTestResult = useCallback(
    (result) => {
      const entry = {
        id: `test-${Date.now()}`,
        submittedAt: new Date().toISOString(),
        ...result,
      }
      setState((prev) => ({
        ...prev,
        testHistory: [entry, ...(prev.testHistory || [])].slice(0, 50),
        updatedAt: entry.submittedAt,
      }))
      pushToast(`Test submitted: ${result.score}/${result.total} (${result.accuracy}%)`, 'success')
      return entry
    },
    [pushToast]
  )

  const addMistakeNote = useCallback(
    ({ questionId, topic, mistake, correctedLogic }) => {
      const entry = {
        id: `mistake-${Date.now()}`,
        questionId,
        topic: topic?.trim() || 'General',
        mistake: mistake.trim(),
        correctedLogic: correctedLogic.trim(),
        createdAt: new Date().toISOString(),
      }
      setState((prev) => ({
        ...prev,
        mistakeNotebook: [entry, ...(prev.mistakeNotebook || [])],
        updatedAt: entry.createdAt,
      }))
      pushToast('Saved to Mistake Notebook', 'success')
    },
    [pushToast]
  )

  const deleteMistakeNote = useCallback(
    (id) => {
      setState((prev) => ({
        ...prev,
        mistakeNotebook: (prev.mistakeNotebook || []).filter((item) => item.id !== id),
        updatedAt: new Date().toISOString(),
      }))
      pushToast('Mistake entry removed', 'info')
    },
    [pushToast]
  )

  const toggleBookmark = useCallback(
    (questionId) => {
      const nowIso = new Date().toISOString()
      let nextBookmarked = false

      setState((prev) => {
        const currentEntry = getQuestionEntry(prev.questionProgress, questionId)
        nextBookmarked = !currentEntry.bookmarked
        return {
          ...prev,
          updatedAt: nowIso,
          questionProgress: {
            ...prev.questionProgress,
            [questionId]: {
              ...currentEntry,
              bookmarked: nextBookmarked,
              updatedAt: nowIso,
            },
          },
        }
      })

      pushToast(nextBookmarked ? 'Added to bookmarks' : 'Removed from bookmarks', 'info')
    },
    [pushToast]
  )

  const updateQuestionNote = useCallback((questionId, note) => {
    const nowIso = new Date().toISOString()
    setState((prev) => {
      const currentEntry = getQuestionEntry(prev.questionProgress, questionId)
      return {
        ...prev,
        lastActiveQuestionId: questionId,
        updatedAt: nowIso,
        questionProgress: {
          ...prev.questionProgress,
          [questionId]: {
            ...currentEntry,
            note,
            updatedAt: nowIso,
          },
        },
      }
    })
  }, [])

  const updateQuestionConfidence = useCallback((questionId, confidence) => {
    const nowIso = new Date().toISOString()
    const clamped = Math.max(0, Math.min(5, Number(confidence) || 0))
    setState((prev) => {
      const currentEntry = getQuestionEntry(prev.questionProgress, questionId)
      return {
        ...prev,
        updatedAt: nowIso,
        questionProgress: {
          ...prev.questionProgress,
          [questionId]: {
            ...currentEntry,
            confidence: clamped,
            updatedAt: nowIso,
          },
        },
      }
    })
  }, [])

  const setLastActiveQuestion = useCallback((questionId) => {
    setState((prev) => {
      if (prev.lastActiveQuestionId === questionId) return prev
      return { ...prev, lastActiveQuestionId: questionId }
    })
  }, [])

  const setDailyGoal = useCallback(
    (goal) => {
      const clamped = Math.max(1, Math.min(20, Math.round(Number(goal) || 1)))
      setState((prev) => ({
        ...prev,
        dailyGoal: clamped,
        updatedAt: new Date().toISOString(),
      }))
      pushToast(`Daily goal set to ${clamped} question${clamped === 1 ? '' : 's'}`, 'success')
    },
    [pushToast]
  )

  const toggleSidebar = useCallback(() => {
    setState((prev) => ({ ...prev, sidebarCollapsed: !prev.sidebarCollapsed }))
  }, [])

  const updatePreferences = useCallback(
    (patch) => {
      setState((prev) => ({
        ...prev,
        preferences: { ...prev.preferences, ...patch },
        updatedAt: new Date().toISOString(),
      }))
      pushToast('Preferences saved', 'success')
    },
    [pushToast]
  )

  const resetAllProgress = useCallback(() => {
    clearPersistedState()
    setState((prev) => ({
      ...createDefaultState(),
      sidebarCollapsed: prev.sidebarCollapsed,
      preferences: prev.preferences,
    }))
    pushToast('All progress reset to zero', 'info')
  }, [pushToast])

  const importStateData = useCallback(
    (imported) => {
      if (!imported || typeof imported !== 'object') {
        pushToast('Invalid backup file format', 'error')
        return false
      }
      const defaults = createDefaultState()
      const validIds = new Set(QUESTIONS.map((q) => q.id))
      const sanitizedProgress = {}
      if (imported.questionProgress && typeof imported.questionProgress === 'object') {
        for (const [id, value] of Object.entries(imported.questionProgress)) {
          if (validIds.has(id) && value && typeof value === 'object') {
            sanitizedProgress[id] = value
          }
        }
      }

      setState({
        ...defaults,
        questionProgress: sanitizedProgress,
        activityLog:
          imported.activityLog && typeof imported.activityLog === 'object'
            ? imported.activityLog
            : {},
        testHistory: Array.isArray(imported.testHistory) ? imported.testHistory : [],
        mistakeNotebook: Array.isArray(imported.mistakeNotebook) ? imported.mistakeNotebook : [],
        revisionSchedule:
          imported.revisionSchedule && typeof imported.revisionSchedule === 'object'
            ? imported.revisionSchedule
            : {},
        selfAssessments:
          imported.selfAssessments && typeof imported.selfAssessments === 'object'
            ? imported.selfAssessments
            : {},
        dailyGoal:
          Number.isFinite(Number(imported.dailyGoal)) && Number(imported.dailyGoal) >= 1
            ? Math.min(20, Math.round(Number(imported.dailyGoal)))
            : defaults.dailyGoal,
        lastActiveQuestionId:
          typeof imported.lastActiveQuestionId === 'string' &&
          validIds.has(imported.lastActiveQuestionId)
            ? imported.lastActiveQuestionId
            : null,
        preferences: {
          ...defaults.preferences,
          ...(imported.preferences && typeof imported.preferences === 'object'
            ? imported.preferences
            : {}),
        },
        updatedAt: new Date().toISOString(),
      })

      pushToast('Progress backup imported successfully', 'success')
      return true
    },
    [pushToast]
  )

  const getQuestionState = useCallback(
    (questionId) => getQuestionEntry(state.questionProgress, questionId),
    [state.questionProgress]
  )

  const getQuestionSelfAssessment = useCallback(
    (questionId) => getSelfAssessment(state.selfAssessments, questionId),
    [state.selfAssessments]
  )

  const derived = useMemo(() => {
    const overall = computeOverallStats(state.questionProgress)
    const phaseStats = computePhaseStats(state.questionProgress)
    const streaks = computeStreaks(state.activityLog)
    const weeklyActivity = getWeeklyActivitySeries(state.activityLog)
    const mcqStats = computeMcqAnalytics(state.testHistory)
    const todayKey = getLocalDateKey()
    const completedToday = Number(state.activityLog?.[todayKey] || 0)
    const dailyGoalPct =
      state.dailyGoal > 0 ? Math.min(100, Math.round((completedToday / state.dailyGoal) * 100)) : 0
    const continueLearning = getContinueLearningTarget(
      state.questionProgress,
      state.lastActiveQuestionId
    )
    const totalWeeklyCompleted = weeklyActivity.reduce((acc, day) => acc + day.count, 0)

    // Spaced repetition summaries
    const scheduleEntries = Object.entries(state.revisionSchedule || {})
    const dueToday = scheduleEntries.filter(([, s]) => s.nextDueDate === todayKey).map(([id]) => id)
    const overdue = scheduleEntries.filter(([, s]) => s.nextDueDate < todayKey).map(([id]) => id)
    const totalReviewsLogged = scheduleEntries.reduce(
      (sum, [, s]) => sum + (s.history?.length || 0),
      0
    )

    return {
      overall,
      phaseStats,
      streaks,
      weeklyActivity,
      mcqStats,
      completedToday,
      dailyGoalPct,
      continueLearning,
      totalWeeklyCompleted,
      dueToday,
      overdue,
      totalReviewsLogged,
    }
  }, [
    state.questionProgress,
    state.activityLog,
    state.dailyGoal,
    state.lastActiveQuestionId,
    state.testHistory,
    state.revisionSchedule,
  ])

  const value = useMemo(
    () => ({
      state,
      ...derived,
      toasts,
      dismissToast,
      pushToast,
      getQuestionState,
      getQuestionSelfAssessment,
      setQuestionStatus,
      updateSelfAssessment,
      scheduleRevision,
      completeRevisionReview,
      recordTestResult,
      addMistakeNote,
      deleteMistakeNote,
      toggleBookmark,
      updateQuestionNote,
      updateQuestionConfidence,
      setLastActiveQuestion,
      setDailyGoal,
      toggleSidebar,
      updatePreferences,
      resetAllProgress,
      importStateData,
    }),
    [
      state,
      derived,
      toasts,
      dismissToast,
      pushToast,
      getQuestionState,
      getQuestionSelfAssessment,
      setQuestionStatus,
      updateSelfAssessment,
      scheduleRevision,
      completeRevisionReview,
      recordTestResult,
      addMistakeNote,
      deleteMistakeNote,
      toggleBookmark,
      updateQuestionNote,
      updateQuestionConfidence,
      setLastActiveQuestion,
      setDailyGoal,
      toggleSidebar,
      updatePreferences,
      resetAllProgress,
      importStateData,
    ]
  )

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>
}

export function useProgress() {
  const ctx = useContext(ProgressContext)
  if (!ctx) throw new Error('useProgress must be used within a ProgressProvider')
  return ctx
}
