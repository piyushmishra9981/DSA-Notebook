/**
 * Platform metadata, 6-stage mastery statuses, spaced-repetition intervals, and module registry.
 */

export const PLATFORM_META = {
  name: 'DSA Mastery',
  tagline: 'Placement 2029',
  fullTitle: 'DSA Mastery — Placement 2029',
  partLabel: 'Complete Edition · 165 MCQs',
  totalPhases: 11,
  totalQuestions: 120,
  totalMcqs: 165,
  storageKey: 'dsa_mastery_state_v1',
  schemaVersion: 2,
}

export const DIFFICULTY_META = {
  easy: {
    key: 'easy',
    label: 'Easy',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  },
  medium: {
    key: 'medium',
    label: 'Medium',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  },
  hard: {
    key: 'hard',
    label: 'Hard',
    badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  },
}

export const DIFFICULTY_ORDER = ['easy', 'medium', 'hard']

/**
 * 6-Stage Mastery Statuses (Part 5).
 * Backward compatible: legacy 'in_progress' -> 'learning', 'completed' -> 'solved_independently'.
 */
export const QUESTION_STATUS = {
  NOT_STARTED: 'not_started',
  LEARNING: 'learning',
  UNDERSTOOD: 'understood',
  NEEDS_REVISION: 'needs_revision',
  SOLVED_INDEPENDENTLY: 'solved_independently',
  INTERVIEW_READY: 'interview_ready',
  // Legacy aliases retained so existing imports keep working cleanly
  IN_PROGRESS: 'learning',
  COMPLETED: 'solved_independently',
}

export const STATUS_META = {
  not_started: {
    key: 'not_started',
    label: 'Not Started',
    shortLabel: 'Todo',
    color: '#64748b',
    badgeClass: 'bg-slate-500/15 text-slate-300 border-slate-500/25',
    dotClass: 'bg-slate-400',
  },
  learning: {
    key: 'learning',
    label: 'Learning',
    shortLabel: 'Learning',
    color: '#3b82f6',
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
    dotClass: 'bg-blue-400',
  },
  understood: {
    key: 'understood',
    label: 'Understood',
    shortLabel: 'Understood',
    color: '#06b6d4',
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
    dotClass: 'bg-cyan-400',
  },
  needs_revision: {
    key: 'needs_revision',
    label: 'Needs Revision',
    shortLabel: 'Revise',
    color: '#f59e0b',
    badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    dotClass: 'bg-amber-400',
  },
  solved_independently: {
    key: 'solved_independently',
    label: 'Solved Independently',
    shortLabel: 'Solved',
    color: '#10b981',
    badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    dotClass: 'bg-emerald-400',
  },
  interview_ready: {
    key: 'interview_ready',
    label: 'Interview Ready',
    shortLabel: 'Ready',
    color: '#a855f7',
    badgeClass: 'bg-purple-500/15 text-purple-200 border-purple-400/35',
    dotClass: 'bg-purple-400',
  },
}

export const STATUS_ORDER = [
  'not_started',
  'learning',
  'understood',
  'needs_revision',
  'solved_independently',
  'interview_ready',
]

export function normalizeStatusKey(raw) {
  if (raw === 'in_progress') return 'learning'
  if (raw === 'completed') return 'solved_independently'
  return STATUS_META[raw] ? raw : 'not_started'
}

export function isMasteredStatus(status) {
  const s = normalizeStatusKey(status)
  return s === 'solved_independently' || s === 'interview_ready'
}

/**
 * Exact Spaced Repetition intervals in days:
 * Same day (0), 1 day, 3 days, 7 days, 14 days, 30 days.
 */
export const SR_INTERVALS = [
  { stage: 0, days: 0, label: 'Same day' },
  { stage: 1, days: 1, label: 'After 1 day' },
  { stage: 2, days: 3, label: 'After 3 days' },
  { stage: 3, days: 7, label: 'After 7 days' },
  { stage: 4, days: 14, label: 'After 14 days' },
  { stage: 5, days: 30, label: 'After 30 days' },
]

export const UPCOMING_MODULES = [
  {
    id: 'curriculum-content',
    part: 'Part 2 · Live',
    title: 'All 120 Questions & Deep Beginner Lessons',
    description: 'Exact 1–120 numbering, difficulty tags, real-life analogies, 6-part fundamentals with Hinglish intuition, clues, and edge cases.',
    status: 'completed',
  },
  {
    id: 'visualizations',
    part: 'Part 3 · Live',
    title: 'Interactive Algorithm Visualizations',
    description: 'Real step-by-step visualizers for all 120 questions across arrays, pointers, trees, heaps, graphs, and DP.',
    status: 'completed',
  },
  {
    id: 'cpp-explanations',
    part: 'Part 4 · Live',
    title: 'Brute-Force & Optimized C++17 Solutions',
    description: 'All 120 questions with C++17 code, progressive hints, dry-run tables, Big-O comparisons, edge cases, and interview scripts.',
    status: 'completed',
  },
  {
    id: 'mcq-revision',
    part: 'Part 5 · Live',
    title: '165 MCQs, Interview Mode & Smart Revision',
    description: 'Timed phase-wise MCQ assessments, spaced repetition (0/1/3/7/14/30d), mistake notebook, and 6-stage mastery tracking.',
    status: 'completed',
  },
]
