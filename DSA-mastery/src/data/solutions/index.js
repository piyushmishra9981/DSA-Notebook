import { PHASE_01_SOLUTIONS } from './phase01_arraysHashing.js'
import { PHASE_02_SOLUTIONS } from './phase02_twoPointers.js'
import { PHASE_03_SOLUTIONS } from './phase03_binarySearch.js'
import { PHASE_04_SOLUTIONS } from './phase04_strings.js'
import { PHASE_05_SOLUTIONS } from './phase05_linkedList.js'
import { PHASE_06_SOLUTIONS } from './phase06_stackQueue.js'
import { PHASE_07_SOLUTIONS } from './phase07_recursionBacktracking.js'
import { PHASE_08_SOLUTIONS } from './phase08_binaryTreeBst.js'
import { PHASE_09_SOLUTIONS } from './phase09_heapPq.js'
import { PHASE_10_SOLUTIONS } from './phase10_graphs.js'
import { PHASE_11_SOLUTIONS } from './phase11_greedyDp.js'

export const ALL_SOLUTIONS = {
  ...PHASE_01_SOLUTIONS,
  ...PHASE_02_SOLUTIONS,
  ...PHASE_03_SOLUTIONS,
  ...PHASE_04_SOLUTIONS,
  ...PHASE_05_SOLUTIONS,
  ...PHASE_06_SOLUTIONS,
  ...PHASE_07_SOLUTIONS,
  ...PHASE_08_SOLUTIONS,
  ...PHASE_09_SOLUTIONS,
  ...PHASE_10_SOLUTIONS,
  ...PHASE_11_SOLUTIONS,
}

export function getSolutionForQuestion(questionId) {
  return ALL_SOLUTIONS[questionId] || null
}

/**
 * Beginner-friendly Big-O reference guide shown interactively on every solution panel.
 */
export const BIG_O_GUIDE = [
  { notation: 'O(1)', name: 'Constant Time', explain: 'Instant work regardless of input size (e.g., array index access or hash lookup).' },
  { notation: 'O(log n)', name: 'Logarithmic', explain: 'Cuts input in half every step (Binary Search). 1,000,000 items → ~20 checks!' },
  { notation: 'O(n)', name: 'Linear', explain: 'Single clean scan across all elements once. Gold standard for most array problems.' },
  { notation: 'O(n log n)', name: 'Linearithmic', explain: 'Cost of sorting or pushing n items through a heap. Usually fast enough for n ≤ 10⁵.' },
  { notation: 'O(n²)', name: 'Quadratic', explain: 'Nested loop comparing every pair. Fine for n ≤ 2,000, times out (TLE) for n ≥ 10⁵.' },
  { notation: 'Auxiliary Space', name: 'Extra Memory', explain: 'Memory allocated by your algorithm besides the input itself (maps, stacks, DP arrays).' },
]
