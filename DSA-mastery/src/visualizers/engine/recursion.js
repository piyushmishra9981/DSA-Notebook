import { makeStep } from './stepHelper.js'

/* Helper to build clean recursion / backtracking trace */
function traceGenericBacktrack(inputLabel, run) {
  const steps = []
  run(steps)
  return { inputLabel, steps }
}

/* 71. Subsets */
export function traceSubsets() {
  const nums = [1, 2, 3]
  const res = []
  const path = []
  return traceGenericBacktrack('nums = [1, 2, 3] (2³ = 8 subsets)', (steps) => {
    const dfs = (i) => {
      if (i === nums.length) {
        res.push(`[${path.join(',')}]`)
        steps.push(makeStep({
          title: `Base Case → Save [${path.join(', ')}]`,
          what: `Reached leaf index ${i}. Saved subset [${path.join(', ')}].`,
          why: 'Every leaf of the binary pick/skip tree yields one unique subset.',
          changed: `results (${res.length}/8)`,
          observe: 'Call stack unwinds back to previous decision.',
          next: 'Backtrack & explore remaining branch.',
          vars: { i, path: `[${path.join(',')}]`, saved: res.length },
          state: { renderer: 'recursion', callStack: [`dfs(3) → SAVE [${path.join(',')}]`], path: [...path], results: [...res] },
        }))
        return
      }
      // Pick
      path.push(nums[i])
      steps.push(makeStep({
        title: `PICK ${nums[i]} (i=${i})`,
        what: `Add ${nums[i]} to path → [${path.join(', ')}] and recurse deeper.`,
        why: 'Explore branch that INCLUDES current element.',
        changed: `path.push(${nums[i]})`,
        observe: 'Call stack grows deeper.',
        next: `Call dfs(${i + 1}).`,
        hinglish: 'Choose → Explore → Unchoose! Pehle include karo, wapas aake pop karo.',
        vars: { i, action: `PICK ${nums[i]}`, path: `[${path.join(',')}]`, saved: res.length },
        state: { renderer: 'recursion', callStack: path.map((v, idx) => `dfs(${idx}): picked ${v}`), path: [...path], results: [...res] },
      }))
      dfs(i + 1)
      path.pop()
      // Skip
      dfs(i + 1)
    }
    dfs(0)
  })
}

/* 72. Subsets II */
export function traceSubsetsII() {
  const nums = [1, 2, 2]
  const res = []
  const path = []
  return traceGenericBacktrack('nums = [1, 2, 2] (sorted, skip dup siblings)', (steps) => {
    const dfs = (start) => {
      res.push(`[${path.join(',')}]`)
      steps.push(makeStep({
        title: `Record [${path.join(', ')}] (start=${start})`,
        what: `Save current subset immediately.`,
        why: 'Sorting puts duplicates side by side so we can skip i > start duplicates.',
        changed: `results (${res.length}/6)`,
        observe: 'Only 6 unique subsets instead of 8!',
        next: `Try candidates from index ${start}.`,
        vars: { start, path: `[${path.join(',')}]`, saved: res.length },
        state: { renderer: 'recursion', callStack: [`dfs(start=${start})`], path: [...path], results: [...res] },
      }))
      for (let i = start; i < nums.length; i += 1) {
        if (i > start && nums[i] === nums[i - 1]) {
          steps.push(makeStep({
            title: `SKIP duplicate sibling ${nums[i]} (i=${i} > start=${start})`,
            what: `Same value ${nums[i]} already explored at this tree level!`,
            why: 'i > start blocks duplicate sibling branches while still allowing [2,2] deeper!',
            changed: `pruned i=${i}`,
            observe: 'Prevents duplicate subsets without a Hash Set.',
            next: 'Continue loop.',
            vars: { start, i, pruned: nums[i] },
            state: { renderer: 'recursion', callStack: [`dfs(${start}) — PRUNE i=${i}`], path: [...path], results: [...res] },
          }))
          continue
        }
        path.push(nums[i])
        dfs(i + 1)
        path.pop()
      }
    }
    dfs(0)
  })
}

/* 73. Permutations */
export function tracePermutations() {
  const nums = [1, 2, 3]
  const used = [false, false, false]
  const path = []
  const res = []
  return traceGenericBacktrack('nums = [1, 2, 3] (3! = 6 permutations)', (steps) => {
    const dfs = () => {
      if (path.length === nums.length) {
        res.push(`[${path.join(',')}]`)
        steps.push(makeStep({
          title: `Complete Permutation: [${path.join(', ')}]`,
          what: 'All 3 positions filled!',
          why: 'Order matters — [1,2,3] and [2,1,3] are both valid.',
          changed: `saved #${res.length}`,
          observe: `Total collected: ${res.length}/6.`,
          next: 'Backtrack & unmark used[].',
          vars: { path: `[${path.join(',')}]`, saved: res.length },
          state: { renderer: 'recursion', callStack: path.map((v, k) => `slot ${k}: ${v}`), path: [...path], results: [...res] },
        }))
        return
      }
      for (let i = 0; i < nums.length; i += 1) {
        if (used[i]) continue
        used[i] = true
        path.push(nums[i])
        if (steps.length < 14) {
          steps.push(makeStep({
            title: `Use ${nums[i]} (used[${i}] = true)`,
            what: `Placed ${nums[i]} at slot ${path.length - 1}.`,
            why: 'Loop always starts from 0, skipping already-used items.',
            changed: `path=[${path.join(',')}]`,
            observe: `Remaining unused: ${nums.filter((_, idx) => !used[idx]).join(', ') || 'none'}.`,
            next: 'Recurse to fill next slot.',
            vars: { picked: nums[i], used: used.map((u) => (u ? 'T' : 'F')).join('') },
            state: { renderer: 'recursion', callStack: path.map((v, k) => `slot ${k}: ${v}`), path: [...path], results: [...res] },
          }))
        }
        dfs()
        path.pop()
        used[i] = false
      }
    }
    dfs()
  })
}

/* 74. Combination Sum */
export function traceCombinationSum() {
  const c = [2, 3, 6, 7]
  const path = []
  const res = []
  return traceGenericBacktrack('candidates = [2,3,6,7], target = 7 (reuse allowed)', (steps) => {
    const dfs = (start, rem) => {
      if (rem === 0) {
        res.push(`[${path.join(',')}]`)
        steps.push(makeStep({
          title: `Exact Target Hit! [${path.join(' + ')}] = 7`,
          what: 'rem == 0 → valid combination saved!',
          why: 'Reusing same index i lets [2,2,3] happen without generating [2,3,2].',
          changed: `saved [${path.join(',')}]`,
          observe: `Total combinations: ${res.length}.`,
          next: 'Backtrack to explore next candidate.',
          vars: { rem: 0, path: `[${path.join(',')}]`, saved: res.length },
          state: { renderer: 'recursion', callStack: [`dfs(start=${start}, rem=0) ✓`], path: [...path], results: [...res] },
        }))
        return
      }
      if (rem < 0) return
      for (let i = start; i < c.length; i += 1) {
        if (c[i] > rem) break
        path.push(c[i])
        steps.push(makeStep({
          title: `Try ${c[i]} → remaining = ${rem - c[i]}`,
          what: `Picked ${c[i]}; recurse with SAME start=${i} (reuse allowed!).`,
          why: 'Keeping start=i blocks duplicate reorderings.',
          changed: `rem: ${rem} → ${rem - c[i]}`,
          observe: `Path: [${path.join(', ')}].`,
          next: `Call dfs(${i}, ${rem - c[i]}).`,
          vars: { start: i, picked: c[i], rem: rem - c[i] },
          state: { renderer: 'recursion', callStack: [`dfs(${i}, rem=${rem - c[i]})`], path: [...path], results: [...res] },
        }))
        dfs(i, rem - c[i])
        path.pop()
      }
    }
    dfs(0, 7)
  })
}

/* 75. Combination Sum II */
export function traceCombinationSumII() {
  const c = [1, 1, 2, 5, 6, 7]
  const path = []
  const res = []
  return traceGenericBacktrack('sorted = [1,1,2,5,6,7], target = 8 (single use)', (steps) => {
    const dfs = (start, rem) => {
      if (rem === 0) {
        res.push(`[${path.join(',')}]`)
        steps.push(makeStep({
          title: `Match! [${path.join(' + ')}] = 8`,
          what: 'Saved unique single-use combination.',
          why: 'Uses i+1 (no reuse) AND skips sibling duplicates.',
          changed: `saved [${path.join(',')}]`,
          observe: `Found: ${res.join(', ')}.`,
          next: 'Backtrack.',
          vars: { rem: 0, saved: res.length },
          state: { renderer: 'recursion', callStack: [`MATCH [${path.join(',')}]`], path: [...path], results: [...res] },
        }))
        return
      }
      for (let i = start; i < c.length; i += 1) {
        if (i > start && c[i] === c[i - 1]) continue
        if (c[i] > rem) break
        path.push(c[i])
        dfs(i + 1, rem - c[i])
        path.pop()
      }
    }
    dfs(0, 8)
  })
}

/* 76. Letter Combinations of a Phone Number */
export function tracePhoneLetters() {
  const digits = '23'
  const map = { 2: 'abc', 3: 'def' }
  const res = []
  const steps = []
  const dfs = (idx, str) => {
    if (idx === digits.length) {
      res.push(str)
      steps.push(makeStep({
        title: `Save "${str}"`,
        what: `Built full 2-letter combination "${str}".`,
        why: 'Multi-way branching picks 1 letter per digit.',
        changed: `results (${res.length}/9)`,
        observe: 'Backtrack to try next letter.',
        next: res.length < 9 ? 'Try next branch.' : 'All 9 complete!',
        vars: { idx, str, total: res.length },
        state: { renderer: 'recursion', callStack: [`digit 2 -> ${str[0]}`, `digit 3 -> ${str[1]}`], path: str.split(''), results: [...res] },
      }))
      return
    }
    for (const ch of map[digits[idx]]) dfs(idx + 1, str + ch)
  }
  dfs(0, '')
  return { inputLabel: 'digits = "23" (3 × 3 = 9 combos)', steps }
}

/* 77. Generate Parentheses */
export function traceGenerateParens() {
  const n = 2
  const res = []
  const steps = []
  const dfs = (open, close, s) => {
    if (s.length === 2 * n) {
      res.push(s)
      steps.push(makeStep({
        title: `Valid Pair "${s}"`,
        what: `open=${open}, close=${close} → saved valid balanced string!`,
        why: 'Guard (close < open) prevents generating ANY invalid strings.',
        changed: `results = [${res.join(', ')}]`,
        observe: 'Zero post-filtering needed.',
        next: 'Backtrack.',
        vars: { open, close, s, saved: res.length },
        state: { renderer: 'recursion', callStack: [`open=${open}, close=${close}`], path: s.split(''), results: [...res] },
      }))
      return
    }
    if (open < n) {
      steps.push(makeStep({
        title: `Add '(' (${open + 1}/${n} opens)`,
        what: `open < n, so adding '(' is safe.`,
        why: 'Keep open count <= n.',
        changed: `s = "${s}("`,
        observe: `Now open=${open + 1}, close=${close}.`,
        next: 'Recurse.',
        vars: { open: open + 1, close, s: s + '(' },
        state: { renderer: 'recursion', callStack: [`add '(' -> "${s}("`], path: (s + '(').split(''), results: [...res] },
      }))
      dfs(open + 1, close, s + '(')
    }
    if (close < open) {
      dfs(open, close + 1, s + ')')
    }
  }
  dfs(0, 0, '')
  return { inputLabel: 'n = 2 (Catalan₂ = 2 valid strings)', steps }
}

/* 78. Word Search */
export function traceWordSearch() {
  const board = [
    ['A', 'B', 'C'],
    ['S', 'F', 'C'],
    ['A', 'D', 'E'],
  ]
  const path = [
    { r: 0, c: 0, ch: 'A' },
    { r: 0, c: 1, ch: 'B' },
    { r: 0, c: 2, ch: 'C' },
    { r: 1, c: 2, ch: 'C' },
    { r: 2, c: 2, ch: 'E' },
  ]
  return {
    inputLabel: 'word = "ABCCE" on 3×3 board',
    steps: path.map((cell, i) =>
      makeStep({
        title: `Match '${cell.ch}' at (${cell.r},${cell.c})`,
        what: `Marked (${cell.r},${cell.c}) visited with '#'; explore 4 neighbors for index ${i + 1}.`,
        why: 'Backtracking restores original letter if a branch dead-ends!',
        changed: `matched = "${path.slice(0, i + 1).map((x) => x.ch).join('')}"`,
        observe: 'Green path cannot reuse any already-active cell.',
        next: i < path.length - 1 ? `Search neighbor '${path[i + 1].ch}'.` : 'Word Found → return true!',
        vars: { idx: i, row: cell.r, col: cell.c, matched: path.slice(0, i + 1).map((x) => x.ch).join('') },
        state: {
          renderer: 'matrix',
          matrix: board,
          active: [`${cell.r},${cell.c}`],
          found: path.slice(0, i).map((x) => `${x.r},${x.c}`),
        },
      })
    ),
  }
}
