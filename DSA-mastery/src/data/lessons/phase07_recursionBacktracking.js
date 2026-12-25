/**
 * Phase 7 — Recursion + Backtracking (Questions 71–78)
 */
export const PHASE_07_LESSONS = {
  'rb-01': {
    title: 'Subsets',
    difficulty: 'medium',
    pattern: 'Pick / Skip Backtracking',
    tags: ['Backtracking', 'Recursion', 'Must-Do'],
    complexity: { time: 'O(n × 2ⁿ)', space: 'O(n) stack' },
    sampleIO: {
      input: 'nums = [1, 2, 3]',
      output: '[[], [1], [2], [3], [1,2], [1,3], [2,3], [1,2,3]]',
      explain: 'Total 2³ = 8 subsets (power set).',
    },
    introduction:
      'Generate the entire Power Set — every possible subset of distinct numbers, from empty [] up to the full array!',
    whatItAsks:
      'Return all 2ⁿ unique subsets in any order.',
    realLifeExample:
      'Listing all possible topping combinations on a pizza order.',
    prerequisites: ['Recursion basics', 'Copy path to result'],
    fundamentalRefs: [
      {
        refId: 'backtracking',
        howItHelps:
          'At index i you have 2 clean branches: INCLUDE nums[i] (recurse i+1, then pop) OR SKIP nums[i] (recurse i+1).',
      },
      {
        refId: 'recursion',
        howItHelps:
          'Call stack naturally remembers which index we are deciding on and restores path cleanly upon return.',
      },
    ],
    terminology: [
      { term: 'Power Set', meaning: 'Set of all subsets of n elements; always has exactly 2ⁿ members.' },
    ],
    whyNeeded:
      'Pure gateway into EVERY backtracking problem — once you see the pick/skip tree, all of Phase 7 unlocks!',
    patternClues: [
      'Generate ALL subsets / combinations',
    ],
    logicExplanation: [
      'Push current path into result at every call (for loop version) OR at base case i == n (pick/skip version).',
      'Option A: recurse(i+1) after path.push_back(nums[i]), then path.pop_back().',
      'Option B: recurse(i+1) without picking nums[i].',
    ],
    mistakesAndEdgeCases: [
      'Forgetting path.pop_back() after recursion — pollutes sibling branches!',
      'Not including the empty subset [].',
    ],
    interviewRelevance:
      'First question asked in backtracking rounds; be able to draw the full recursion tree.',
  },
  'rb-02': {
    title: 'Subsets II',
    difficulty: 'medium',
    pattern: 'Sort + Skip Sibling Duplicates',
    tags: ['Backtracking', 'Deduplication'],
    complexity: { time: 'O(n × 2ⁿ)', space: 'O(n) stack' },
    sampleIO: {
      input: 'nums = [1, 2, 2]',
      output: '[[], [1], [2], [1,2], [2,2], [1,2,2]]',
      explain: 'Avoids generating duplicate [1, 2] or [2] subsets.',
    },
    introduction:
      'Same as Subsets — except input CAN contain duplicates, and output must contain NO duplicate subsets!',
    whatItAsks:
      'Return the unique power set without duplicate combinations.',
    realLifeExample:
      'Generating unique gift baskets when you have multiple identical chocolates.',
    prerequisites: ['Subsets I', 'Sorting before backtracking'],
    fundamentalRefs: [
      {
        refId: 'backtracking',
        howItHelps:
          'Sort first so duplicates sit together. Inside the for-loop starting at start, skip if i > start && nums[i] == nums[i-1]!',
      },
    ],
    terminology: [
      { term: 'i > start vs i > 0', meaning: 'i == start ALLOWS picking the second 2 deeper in the SAME branch ([2,2]). i > start skips choosing it as a duplicate sibling!' },
    ],
    whyNeeded:
      'Teaches the golden deduplication rule shared across Subsets II AND Combination Sum II!',
    patternClues: [
      'Generate unique subsets/combos from input WITH duplicates',
    ],
    logicExplanation: [
      'Sort nums ascending first.',
      'In backtrack(start): record current path immediately.',
      'Loop i from start to n-1: if i > start && nums[i] == nums[i-1], continue.',
      'Push nums[i], recurse(i + 1), pop_back.',
    ],
    mistakesAndEdgeCases: [
      'Writing i > 0 instead of i > start — accidentally bans legitimate subset [2, 2]!',
      'Forgetting to sort nums before running the skip rule.',
    ],
    interviewRelevance:
      'Interviewers specifically probe whether you understand i > start!',
  },
  'rb-03': {
    title: 'Permutations',
    difficulty: 'medium',
    pattern: 'Backtracking with Used Array',
    tags: ['Backtracking', 'Permutations', 'Top Interview'],
    complexity: { time: 'O(n × n!)', space: 'O(n)' },
    sampleIO: {
      input: 'nums = [1, 2, 3]',
      output: '[[1,2,3],[1,3,2],[2,1,3],[2,3,1],[3,1,2],[3,2,1]]',
      explain: 'Total 3! = 6 orderings where order MATTERS.',
    },
    introduction:
      'Unlike subsets where order doesn’t matter, permutations count EVERY distinct ordering of all n numbers.',
    whatItAsks:
      'Return all n! permutations of an array of distinct integers.',
    realLifeExample:
      'Exploring all seating arrangements or route orders across delivery stops.',
    prerequisites: ['Backtracking basics', 'Boolean used[] array'],
    fundamentalRefs: [
      {
        refId: 'backtracking',
        howItHelps:
          'Unlike subsets (which advance start = i+1), permutations loop i from 0..n-1 every time and mark used[i] = true while exploring, then restore false on backtrack!',
      },
    ],
    terminology: [
      { term: 'Permutation vs Subset', meaning: 'Subsets pick elements ignoring order; permutations arrange ALL elements where order matters.' },
    ],
    whyNeeded:
      'Essential complement to subsets/combinations — teaches used-state tracking.',
    patternClues: [
      'All possible orderings / arrangements of distinct items',
    ],
    logicExplanation: [
      'Base case: if path.size() == n, save path and return.',
      'Loop i from 0 to n-1: if used[i] continue.',
      'Choose: used[i] = true, path.push_back(nums[i]).',
      'Explore: backtrack().',
      'Unchoose: path.pop_back(), used[i] = false.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to reset used[i] = false when unwinding.',
      'Passing start = i+1 like Subsets (misses backward orderings like [2,1]!).',
    ],
    interviewRelevance:
      'Expect follow-up: "Do it without extra used[] array using in-place swaps!"',
  },
  'rb-04': {
    title: 'Combination Sum',
    difficulty: 'medium',
    pattern: 'Unbounded Pick Backtracking',
    tags: ['Backtracking', 'Combinations', 'Top Interview'],
    complexity: { time: 'Exponential (pruned)', space: 'O(target / minVal)' },
    sampleIO: {
      input: 'candidates = [2, 3, 6, 7], target = 7',
      output: '[[2, 2, 3], [7]]',
      explain: '2 can be reused multiple times to sum to 7.',
    },
    introduction:
      'Find every unique combination of candidates that adds up to target — and you are allowed to REUSE any number unlimited times!',
    whatItAsks:
      'Return all unique combinations summing to target (order inside combo doesn’t matter).',
    realLifeExample:
      'Listing all ways to make exact change using unlimited coins of fixed denominations.',
    prerequisites: ['Subsets backtracking', 'Pruning negative remainders'],
    fundamentalRefs: [
      {
        refId: 'backtracking',
        howItHelps:
          'When picking candidates[i], recurse with the SAME index i (not i+1!) so reuse is allowed, while starting loops at start prevents duplicate permutations like [2,3] vs [3,2]!',
      },
    ],
    terminology: [
      { term: 'Pruning', meaning: 'Stopping early whenever remaining target drops below 0 (since all candidates are positive).' },
    ],
    whyNeeded:
      'Teaches unbounded reuse inside backtracking — the exact conceptual bridge to Coin Change DP!',
    patternClues: [
      'All combinations summing to target with unlimited reuse',
    ],
    logicExplanation: [
      'Base case: if rem == 0, push path and return; if rem < 0, return.',
      'Loop i from start to n-1:',
      'Push candidates[i], recurse(i, rem - candidates[i]) (notice same i!), then pop_back.',
    ],
    mistakesAndEdgeCases: [
      'Recursing with 0 instead of i -> produces duplicate combos [2,2,3] AND [2,3,2]!',
      'Missing rem < 0 stop -> infinite recursion stack overflow!',
    ],
    interviewRelevance:
      'Top-tier backtracking interview question. Pair cleanly with Combination Sum II.',
  },
  'rb-05': {
    title: 'Combination Sum II',
    difficulty: 'medium',
    pattern: 'Sort + Single-Use + Skip Duplicates',
    tags: ['Backtracking', 'Deduplication'],
    complexity: { time: 'O(2ⁿ)', space: 'O(n)' },
    sampleIO: {
      input: 'candidates = [10,1,2,7,6,1,5], target = 8',
      output: '[[1,1,6],[1,2,5],[1,7],[2,6]]',
      explain: 'Each array element can be used AT MOST once; no duplicate combos.',
    },
    introduction:
      'Same goal as Combination Sum — EXCEPT each element can be used ONLY ONCE, and the input array can contain duplicate numbers.',
    whatItAsks:
      'Return all unique combinations summing to target using each position at most once.',
    realLifeExample:
      'Picking unique item bundles from an inventory containing duplicate stock entries to match an exact budget.',
    prerequisites: ['Subsets II skip rule', 'Combination Sum I'],
    fundamentalRefs: [
      {
        refId: 'backtracking',
        howItHelps:
          'Combine i + 1 (single use) with sorting + if (i > start && c[i] == c[i-1]) continue (no duplicate combos). Bonus: break early when c[i] > rem!',
      },
    ],
    terminology: [
      { term: 'Sorted Break Pruning', meaning: 'Since array is sorted ascending, if c[i] > rem, all later elements are even bigger -> break loop!' },
    ],
    whyNeeded:
      'Tests combining ALL core backtracking techniques cleanly in one function.',
    patternClues: [
      'Single-use combinations summing to target + duplicate input values',
    ],
    logicExplanation: [
      'Sort candidates ascending.',
      'If rem == 0 save path & return.',
      'Loop i from start to n-1: if i > start && c[i] == c[i-1] continue; if c[i] > rem break.',
      'Push c[i], recurse(i + 1, rem - c[i]), pop_back.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting break pruning -> TLE on large duplicate arrays like [1,1,1,1,1...].',
      'Passing i instead of i + 1 (accidentally reuses same element).',
    ],
    interviewRelevance:
      'Directly tests whether you truly grasped i > start deduplication.',
  },
  'rb-06': {
    title: 'Letter Combinations of a Phone Number',
    difficulty: 'medium',
    pattern: 'Multi-Way Branching DFS',
    tags: ['Backtracking', 'String', 'Hash Map'],
    complexity: { time: 'O(4ⁿ × n)', space: 'O(n)' },
    sampleIO: {
      input: 'digits = "23"',
      output: '["ad","ae","af","bd","be","bf","cd","ce","cf"]',
      explain: '2 maps to abc, 3 maps to def -> 3 × 3 = 9 combinations.',
    },
    introduction:
      'Remember classic phone keypad T9 typing? Given digits 2–9, return every possible letter string they could represent.',
    whatItAsks:
      'Return all Cartesian-product letter combinations for the input digit string.',
    realLifeExample:
      'Generating vanity phone word suggestions or expanding multi-choice template tokens.',
    prerequisites: ['String mapping array', 'Backtracking depth = digits.size()'],
    fundamentalRefs: [
      {
        refId: 'backtracking',
        howItHelps:
          'At recursion level idx, loop over the 3–4 letters mapped to digits[idx], append, recurse idx+1, and pop back.',
      },
    ],
    terminology: [
      { term: 'Cartesian Product', meaning: 'Every choice from slot 1 paired with every choice from slot 2, etc.' },
    ],
    whyNeeded:
      'Shows backtracking isn’t only binary pick/skip — branching factor can vary per level (3 letters vs 4 letters for 7 and 9)!',
    patternClues: [
      'Fixed-length output picking 1 option from each position’s list',
    ],
    logicExplanation: [
      'If digits is empty return [] (NOT [""]!).',
      'Map "2"->"abc", ..., "9"->"wxyz".',
      'If idx == digits.size(): push current string and return.',
      'Loop ch in mapping[digits[idx]]: push ch, recurse idx+1, pop ch.',
    ],
    mistakesAndEdgeCases: [
      'Returning [""] instead of [] for empty input digits = "".',
      'Forgetting digits 7 ("pqrs") and 9 ("wxyz") have 4 letters instead of 3!',
    ],
    interviewRelevance:
      'Friendly, approachable backtracking interview warm-up.',
  },
  'rb-07': {
    title: 'Generate Parentheses',
    difficulty: 'medium',
    pattern: 'Constrained Backtracking',
    tags: ['Backtracking', 'Recursion', 'Top Interview'],
    complexity: { time: 'O(Catalan(n) × n)', space: 'O(n)' },
    sampleIO: {
      input: 'n = 3',
      output: '["((()))","(()())","(())()","()(())","()()()"]',
      explain: 'All 5 valid balanced combinations of 3 pairs.',
    },
    introduction:
      'Generate EVERY well-formed string containing exactly n pairs of parentheses "(" and ")"!',
    whatItAsks:
      'Return all valid balanced parenthesis strings of length 2n.',
    realLifeExample:
      'Synthesizing valid nested expression trees or syntax test fixtures.',
    prerequisites: ['Valid Parentheses intuition', 'Backtracking with counters'],
    fundamentalRefs: [
      {
        refId: 'backtracking',
        howItHelps:
          'Only add "(" when open < n. Only add ")" when close < open! Those two tiny guards guarantee 100% of generated strings are valid — zero post-filtering needed!',
      },
    ],
    terminology: [
      { term: 'Validity Guard', meaning: 'Never allow close > open at any prefix, otherwise an unmatched ")" ruins the string forever.' },
    ],
    whyNeeded:
      'Generating all 2^(2n) strings and validating later wastes tons of time. Constraint-pruned backtracking creates valid answers only.',
    patternClues: [
      'Generate all valid structures obeying prefix balance rules',
    ],
    logicExplanation: [
      'Base case: if path.size() == 2 * n, save path and return.',
      'If open < n: append "(", recurse(open+1, close), pop.',
      'If close < open: append ")", recurse(open, close+1), pop.',
    ],
    mistakesAndEdgeCases: [
      'Checking close < n instead of close < open (creates invalid ")(" strings!).',
    ],
    interviewRelevance:
      'Classic Meta/Google/Amazon favorite testing smart pruning conditions.',
  },
  'rb-08': {
    title: 'Word Search',
    difficulty: 'medium',
    pattern: 'Grid DFS Backtracking',
    tags: ['Backtracking', 'Matrix', 'DFS', 'Top Interview'],
    complexity: { time: 'O(m × n × 3ᴸ)', space: 'O(L)' },
    sampleIO: {
      input: 'board = [["A","B","C","E"],["S","F","C","S"],["A","D","E","E"]], word = "ABCCED"',
      output: 'true',
      explain: 'Path winds right→right→down→down→left matching every letter without reusing a cell.',
    },
    introduction:
      'Check whether a word can be traced across adjacent horizontal/vertical cells of a 2D letter board without reusing any cell twice!',
    whatItAsks:
      'Return true if word exists along a simple 4-directional path in the grid.',
    realLifeExample:
      'Solving Boggle / Word Hunt puzzle boards and path constraint checks.',
    prerequisites: ['2D grid 4-direction DFS', 'Restore state on backtrack'],
    fundamentalRefs: [
      {
        refId: 'backtracking',
        howItHelps:
          'Temporarily mark current cell as visited (e.g. "#"), explore 4 neighbors for index+1, then RESTORE the original character when returning so other paths can use it!',
      },
    ],
    terminology: [
      { term: 'In-Place Visited Marker', meaning: 'Temporarily replacing board[r][c] with "#" saves allocating an extra visited matrix.' },
    ],
    whyNeeded:
      'Crucial bridge between Backtracking (must UNMARK visited!) and Graph DFS (leaves visited permanently marked!).',
    patternClues: [
      'Trace a target sequence on a 2D grid without reusing cells in same path',
    ],
    logicExplanation: [
      'Loop every cell (r, c): if board[r][c] == word[0], launch dfs(r, c, 0).',
      'Inside dfs(r, c, idx): if idx == word.size() return true.',
      'Bounds/mismatch guard: return false if out of grid or board[r][c] != word[idx].',
      'Save ch = board[r][c], set board[r][c] = "#", check 4 directions (idx+1), restore board[r][c] = ch.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to restore board[r][c] = ch after a failed branch — silently blocks valid paths through that cell later!',
      'Using permanent visited array like Number of Islands (WRONG here!).',
    ],
    interviewRelevance:
      'Super common interview question testing the exact difference between Graph DFS and Backtracking.',
  },
}
