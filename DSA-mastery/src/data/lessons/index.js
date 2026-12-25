import { FUNDAMENTALS } from './fundamentals.js'
import { PHASE_01_LESSONS } from './phase01_arraysHashing.js'
import { PHASE_02_LESSONS } from './phase02_twoPointers.js'
import { PHASE_03_LESSONS } from './phase03_binarySearch.js'
import { PHASE_04_LESSONS } from './phase04_strings.js'
import { PHASE_05_LESSONS } from './phase05_linkedList.js'
import { PHASE_06_LESSONS } from './phase06_stackQueue.js'
import { PHASE_07_LESSONS } from './phase07_recursionBacktracking.js'
import { PHASE_08_LESSONS } from './phase08_binaryTreeBst.js'
import { PHASE_09_LESSONS } from './phase09_heapPq.js'
import { PHASE_10_LESSONS } from './phase10_graphs.js'
import { PHASE_11_LESSONS } from './phase11_greedyDp.js'

export const ALL_LESSONS = {
  ...PHASE_01_LESSONS,
  ...PHASE_02_LESSONS,
  ...PHASE_03_LESSONS,
  ...PHASE_04_LESSONS,
  ...PHASE_05_LESSONS,
  ...PHASE_06_LESSONS,
  ...PHASE_07_LESSONS,
  ...PHASE_08_LESSONS,
  ...PHASE_09_LESSONS,
  ...PHASE_10_LESSONS,
  ...PHASE_11_LESSONS,
}

export function getLessonForQuestion(questionId) {
  return ALL_LESSONS[questionId] || null
}

/**
 * Hydrates fundamentalRefs with full 6-part guides from FUNDAMENTALS.
 */
export function resolveFundamentals(lesson) {
  if (!lesson?.fundamentalRefs) return []
  return lesson.fundamentalRefs
    .map((ref) => {
      const base = FUNDAMENTALS[ref.refId]
      if (!base) return null
      return {
        ...base,
        howItHelps: ref.howItHelps || base.baseRole,
      }
    })
    .filter(Boolean)
}
