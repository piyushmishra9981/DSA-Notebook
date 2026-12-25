import { MCQS_PART_A } from './partA.js'
import { MCQS_PART_B } from './partB.js'
import { MCQS_PART_C } from './partC.js'

/**
 * Complete 165-MCQ Assessment Bank (15 unique MCQs × 11 phases).
 */
export const ALL_MCQS = [...MCQS_PART_A, ...MCQS_PART_B, ...MCQS_PART_C]

export function getMcqsByPhase(phaseId) {
  return ALL_MCQS.filter((m) => m.phaseId === phaseId)
}
