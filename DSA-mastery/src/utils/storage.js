import { PLATFORM_META } from '../data/curriculumMeta.js'

/**
 * Clean zero-progress default state (Parts 1–5).
 */
export function createDefaultState() {
  return {
    schemaVersion: PLATFORM_META.schemaVersion,
    questionProgress: {},
    activityLog: {},
    testHistory: [],
    mistakeNotebook: [],
    revisionSchedule: {},
    selfAssessments: {},
    dailyGoal: 3,
    sidebarCollapsed: false,
    lastActiveQuestionId: null,
    preferences: {
      learnerName: 'Placement 2029 Aspirant',
      targetPlacementYear: '2029',
      preferredLanguage: 'C++',
      showPlaceholderBadges: true,
      compactMode: false,
      streakReminders: true,
    },
    updatedAt: null,
  }
}

export function loadPersistedState() {
  const defaults = createDefaultState()
  if (typeof window === 'undefined' || !window.localStorage) return defaults

  try {
    const raw = window.localStorage.getItem(PLATFORM_META.storageKey)
    if (!raw) return defaults

    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return defaults

    return {
      ...defaults,
      ...parsed,
      schemaVersion: PLATFORM_META.schemaVersion,
      questionProgress:
        parsed.questionProgress && typeof parsed.questionProgress === 'object'
          ? parsed.questionProgress
          : {},
      activityLog:
        parsed.activityLog && typeof parsed.activityLog === 'object' ? parsed.activityLog : {},
      testHistory: Array.isArray(parsed.testHistory) ? parsed.testHistory : [],
      mistakeNotebook: Array.isArray(parsed.mistakeNotebook) ? parsed.mistakeNotebook : [],
      revisionSchedule:
        parsed.revisionSchedule && typeof parsed.revisionSchedule === 'object'
          ? parsed.revisionSchedule
          : {},
      selfAssessments:
        parsed.selfAssessments && typeof parsed.selfAssessments === 'object'
          ? parsed.selfAssessments
          : {},
      dailyGoal:
        Number.isFinite(Number(parsed.dailyGoal)) && Number(parsed.dailyGoal) >= 1
          ? Math.min(20, Math.round(Number(parsed.dailyGoal)))
          : defaults.dailyGoal,
      sidebarCollapsed: Boolean(parsed.sidebarCollapsed),
      lastActiveQuestionId:
        typeof parsed.lastActiveQuestionId === 'string' ? parsed.lastActiveQuestionId : null,
      preferences: {
        ...defaults.preferences,
        ...(parsed.preferences && typeof parsed.preferences === 'object'
          ? parsed.preferences
          : {}),
      },
    }
  } catch {
    return defaults
  }
}

export function savePersistedState(state) {
  if (typeof window === 'undefined' || !window.localStorage) return false
  try {
    window.localStorage.setItem(PLATFORM_META.storageKey, JSON.stringify(state))
    return true
  } catch {
    return false
  }
}

export function clearPersistedState() {
  if (typeof window === 'undefined' || !window.localStorage) return
  try {
    window.localStorage.removeItem(PLATFORM_META.storageKey)
  } catch {
    // ignore
  }
}

export function exportStateAsJson(state) {
  const payload = JSON.stringify(
    {
      exportedAt: new Date().toISOString(),
      platform: PLATFORM_META.fullTitle,
      ...state,
    },
    null,
    2
  )
  const blob = new Blob([payload], { type: 'application/json' })
  const url = URL.createObjectURL(blob)
  const anchor = document.createElement('a')
  anchor.href = url
  anchor.download = `dsa-mastery-backup-${new Date().toISOString().slice(0, 10)}.json`
  document.body.appendChild(anchor)
  anchor.click()
  anchor.remove()
  URL.revokeObjectURL(url)
}
