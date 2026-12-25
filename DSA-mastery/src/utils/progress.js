import { isMasteredStatus, normalizeStatusKey } from '../data/curriculumMeta.js'
import { PHASES } from '../data/phases.js'
import { QUESTIONS } from '../data/questions.js'

export function getLocalDateKey(date = new Date()) {
  const year = date.getFullYear()
  const month = String(date.getMonth() + 1).padStart(2, '0')
  const day = String(date.getDate()).padStart(2, '0')
  return `${year}-${month}-${day}`
}

export function addDaysToDateKey(dateKey, days) {
  const d = new Date(`${dateKey}T00:00:00`)
  d.setDate(d.getDate() + days)
  return getLocalDateKey(d)
}

export function getQuestionEntry(questionProgress, questionId) {
  const entry = questionProgress?.[questionId]
  return {
    status: normalizeStatusKey(entry?.status),
    bookmarked: Boolean(entry?.bookmarked),
    note: typeof entry?.note === 'string' ? entry.note : '',
    confidence: Number.isFinite(Number(entry?.confidence)) ? Number(entry.confidence) : 0,
    completedAt: entry?.completedAt || null,
    updatedAt: entry?.updatedAt || null,
  }
}

export function getSelfAssessment(selfAssessments, questionId) {
  const sa = selfAssessments?.[questionId]
  return {
    solvedWithoutHints: Boolean(sa?.solvedWithoutHints),
    explainedApproach: Boolean(sa?.explainedApproach),
    knowsComplexity: Boolean(sa?.knowsComplexity),
  }
}

export function isInterviewReadyEligible(sa) {
  return Boolean(sa?.solvedWithoutHints && sa?.explainedApproach && sa?.knowsComplexity)
}

export function computeOverallStats(questionProgress) {
  let completed = 0
  let solvedIndependently = 0
  let interviewReady = 0
  let learning = 0
  let understood = 0
  let needsRevision = 0
  let notStarted = 0
  let bookmarked = 0
  let withNotes = 0

  for (const question of QUESTIONS) {
    const entry = getQuestionEntry(questionProgress, question.id)
    if (entry.status === 'interview_ready') {
      interviewReady += 1
      completed += 1
    } else if (entry.status === 'solved_independently') {
      solvedIndependently += 1
      completed += 1
    } else if (entry.status === 'understood') {
      understood += 1
    } else if (entry.status === 'learning') {
      learning += 1
    } else if (entry.status === 'needs_revision') {
      needsRevision += 1
    } else {
      notStarted += 1
    }

    if (entry.bookmarked) bookmarked += 1
    if (entry.note.trim().length > 0) withNotes += 1
  }

  const total = QUESTIONS.length
  const studied = total - notStarted
  const remaining = total - completed
  const completionPct = total > 0 ? Math.round((completed / total) * 100) : 0

  return {
    total,
    studied,
    completed,
    solvedIndependently,
    interviewReady,
    understood,
    learning,
    inProgress: learning + understood,
    remaining,
    needsRevision,
    notStarted,
    bookmarked,
    withNotes,
    completionPct,
  }
}

export function computePhaseStats(questionProgress) {
  return PHASES.map((phase) => {
    const phaseQuestions = QUESTIONS.filter((q) => q.phaseId === phase.id)
    let completed = 0
    let inProgress = 0
    let needsRevision = 0
    let bookmarked = 0

    for (const q of phaseQuestions) {
      const entry = getQuestionEntry(questionProgress, q.id)
      if (isMasteredStatus(entry.status)) completed += 1
      else if (entry.status === 'learning' || entry.status === 'understood') inProgress += 1
      else if (entry.status === 'needs_revision') needsRevision += 1
      if (entry.bookmarked) bookmarked += 1
    }

    const total = phaseQuestions.length
    const remaining = total - completed
    const notStarted = total - completed - inProgress - needsRevision
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0

    return {
      ...phase,
      completed,
      inProgress,
      needsRevision,
      notStarted,
      bookmarked,
      remaining,
      total,
      percentage,
    }
  })
}

export function computeStreaks(activityLog = {}) {
  const activeDates = Object.entries(activityLog)
    .filter(([, count]) => Number(count) > 0)
    .map(([dateKey]) => dateKey)
    .sort()

  if (activeDates.length === 0) {
    return { currentStreak: 0, longestStreak: 0, totalActiveDays: 0 }
  }

  const activeSet = new Set(activeDates)
  const cursor = new Date()
  let currentStreak = 0

  if (!activeSet.has(getLocalDateKey(cursor))) {
    cursor.setDate(cursor.getDate() - 1)
  }

  while (activeSet.has(getLocalDateKey(cursor))) {
    currentStreak += 1
    cursor.setDate(cursor.getDate() - 1)
  }

  let longestStreak = 1
  let run = 1
  for (let i = 1; i < activeDates.length; i += 1) {
    const prev = new Date(`${activeDates[i - 1]}T00:00:00`)
    const curr = new Date(`${activeDates[i]}T00:00:00`)
    const diffDays = Math.round((curr - prev) / 86400000)
    if (diffDays === 1) {
      run += 1
      if (run > longestStreak) longestStreak = run
    } else if (diffDays > 1) {
      run = 1
    }
  }

  return {
    currentStreak,
    longestStreak,
    totalActiveDays: activeDates.length,
  }
}

export function getWeeklyActivitySeries(activityLog = {}) {
  const weekdayFormatter = new Intl.DateTimeFormat('en-US', { weekday: 'short' })
  const dateFormatter = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric' })
  const today = new Date()
  const series = []

  for (let offset = 6; offset >= 0; offset -= 1) {
    const d = new Date(today)
    d.setDate(today.getDate() - offset)
    const key = getLocalDateKey(d)
    const rawCount = Number(activityLog?.[key] || 0)
    const count = rawCount > 0 ? rawCount : 0

    series.push({
      dateKey: key,
      day: weekdayFormatter.format(d),
      fullDate: dateFormatter.format(d),
      count,
      isToday: offset === 0,
    })
  }

  return series
}

export function getContinueLearningTarget(questionProgress, lastActiveQuestionId) {
  if (lastActiveQuestionId) {
    const lastQuestion = QUESTIONS.find((q) => q.id === lastActiveQuestionId)
    if (lastQuestion) {
      const entry = getQuestionEntry(questionProgress, lastQuestion.id)
      if (!isMasteredStatus(entry.status)) {
        return { question: lastQuestion, entry, reason: 'Recently active' }
      }
    }
  }

  const learningQuestion = QUESTIONS.find((q) => {
    const st = getQuestionEntry(questionProgress, q.id).status
    return st === 'learning' || st === 'understood'
  })
  if (learningQuestion) {
    return {
      question: learningQuestion,
      entry: getQuestionEntry(questionProgress, learningQuestion.id),
      reason: 'In progress',
    }
  }

  const revisionQuestion = QUESTIONS.find(
    (q) => getQuestionEntry(questionProgress, q.id).status === 'needs_revision'
  )
  if (revisionQuestion) {
    return {
      question: revisionQuestion,
      entry: getQuestionEntry(questionProgress, revisionQuestion.id),
      reason: 'Queued for revision',
    }
  }

  const nextQuestion =
    QUESTIONS.find((q) => getQuestionEntry(questionProgress, q.id).status === 'not_started') ||
    QUESTIONS[0]

  return {
    question: nextQuestion,
    entry: getQuestionEntry(questionProgress, nextQuestion.id),
    reason: 'Up next in roadmap',
  }
}

export function computeMcqAnalytics(testHistory = []) {
  if (!testHistory.length) {
    return {
      testsTaken: 0,
      totalAnswered: 0,
      totalCorrect: 0,
      overallAccuracy: 0,
      bestByPhase: {},
      weakestPhases: [],
    }
  }

  let totalAnswered = 0
  let totalCorrect = 0
  const bestByPhase = {}
  const phaseAgg = {}

  for (const t of testHistory) {
    totalAnswered += t.total || 0
    totalCorrect += t.score || 0
    if (!bestByPhase[t.phaseId] || t.accuracy > bestByPhase[t.phaseId].accuracy) {
      bestByPhase[t.phaseId] = { accuracy: t.accuracy, score: t.score, total: t.total }
    }
    if (!phaseAgg[t.phaseId]) {
      phaseAgg[t.phaseId] = { phaseId: t.phaseId, title: t.phaseTitle, correct: 0, total: 0 }
    }
    phaseAgg[t.phaseId].correct += t.score || 0
    phaseAgg[t.phaseId].total += t.total || 0
  }

  const weakestPhases = Object.values(phaseAgg)
    .map((p) => ({
      ...p,
      accuracy: p.total > 0 ? Math.round((p.correct / p.total) * 100) : 0,
    }))
    .sort((a, b) => a.accuracy - b.accuracy)

  return {
    testsTaken: testHistory.length,
    totalAnswered,
    totalCorrect,
    overallAccuracy: totalAnswered > 0 ? Math.round((totalCorrect / totalAnswered) * 100) : 0,
    bestByPhase,
    weakestPhases,
  }
}

export function formatRelativeDate(isoString) {
  if (!isoString) return 'Not yet updated'
  const date = new Date(isoString)
  if (Number.isNaN(date.getTime())) return 'Not yet updated'
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}
