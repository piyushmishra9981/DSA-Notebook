import { PHASES } from './phases.js'
import { getLessonForQuestion } from './lessons/index.js'

/**
 * Exact 120 structured DSA Mastery questions across all 11 curriculum phases.
 * Part 2 populates real titles, numbering, difficulty, tags, complexity, and rich beginner lessons
 * while keeping identical IDs (`ah-01`..`dp-14`) so all Part 1 localStorage progress stays intact.
 *
 * Extensible slots reserved for:
 * - Part 3: Interactive algorithm visualizations (`visualization`)
 * - Part 4: Complete brute-force & optimized C++ solutions (`cppExplanation`)
 * - Part 5–6: MCQ checkpoints (`mcqs`) & spaced-repetition revision metadata
 */

const buildQuestion = (phase, indexInPhase, globalIndex) => {
  const paddedSlot = String(indexInPhase).padStart(2, '0')
  const paddedNum = String(globalIndex).padStart(3, '0')
  const id = `${phase.code.toLowerCase()}-${paddedSlot}`
  const lessonData = getLessonForQuestion(id)

  return {
    // Core identity (unchanged IDs preserve Part 1 localStorage progress!)
    id,
    number: globalIndex,
    globalSlot: globalIndex,
    slotCode: `DSA-${paddedNum}`,
    phaseId: phase.id,
    phaseOrder: phase.order,
    phaseTitle: phase.title,
    phaseCode: phase.code,
    phaseSlot: indexInPhase,

    // Real Part 2 curriculum metadata
    title: lessonData?.title || `${phase.shortTitle} · Question ${globalIndex}`,
    isPlaceholder: !lessonData,
    pendingContentPart: lessonData ? null : 'Part 2',
    difficulty: lessonData?.difficulty || 'medium',
    pattern: lessonData?.pattern || phase.focusAreas[(indexInPhase - 1) % phase.focusAreas.length],
    tags: lessonData?.tags || [],
    externalUrl: null,

    // Full beginner-friendly lesson payload (Part 2)
    lesson: lessonData || null,
    complexity: lessonData?.complexity || {
      time: null,
      space: null,
    },

    // Future-ready Part 3–6 slots
    visualization: null,
    cppExplanation: null,
    mcqs: [],
    hints: [],
  }
}

export const QUESTIONS = (() => {
  const list = []
  let globalIndex = 1

  for (const phase of PHASES) {
    for (let i = 1; i <= phase.questionCount; i += 1) {
      list.push(buildQuestion(phase, i, globalIndex))
      globalIndex += 1
    }
  }

  return list
})()

export const QUESTION_MAP = Object.fromEntries(QUESTIONS.map((q) => [q.id, q]))

export const getQuestionById = (questionId) => QUESTION_MAP[questionId] || null

export const getQuestionsByPhase = (phaseId) =>
  QUESTIONS.filter((question) => question.phaseId === phaseId)

export const getAdjacentQuestions = (questionId) => {
  const index = QUESTIONS.findIndex((q) => q.id === questionId)
  if (index === -1) return { prev: null, next: null, index: -1 }
  return {
    prev: index > 0 ? QUESTIONS[index - 1] : null,
    next: index < QUESTIONS.length - 1 ? QUESTIONS[index + 1] : null,
    index,
  }
}
