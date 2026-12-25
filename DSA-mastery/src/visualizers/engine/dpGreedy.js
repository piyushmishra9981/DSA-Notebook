import { makeStep } from './stepHelper.js'

/* 107. Assign Cookies */
export function traceAssignCookies() {
  const greed = [1, 2, 3]
  const cookies = [1, 1, 2]
  let i = 0, j = 0
  const steps = []
  while (i < greed.length && j < cookies.length) {
    const ok = cookies[j] >= greed[i]
    steps.push(
      makeStep({
        title: ok ? `Cookie ${cookies[j]} satisfies Child ${greed[i]} ✓` : `Cookie ${cookies[j]} too small for ${greed[i]}`,
        what: ok ? `Matched! Advance both i & j.` : `Skip tiny cookie ${cookies[j]}; try next bigger cookie.`,
        why: 'Always give smallest sufficient cookie to least-greedy child!',
        changed: `satisfied = ${ok ? i + 1 : i}`,
        observe: 'Never waste big cookies on easy kids.',
        next: 'Continue two-pointer scan.',
        vars: { childIdx: i, cookieIdx: j, satisfied: ok ? i + 1 : i },
        state: { renderer: 'array', items: cookies, pointers: { c: j }, found: ok ? [j] : [], active: ok ? [] : [j], auxTitle: 'Child Greed (sorted)', auxEntries: greed.map((g, idx) => ({ key: `child ${idx}`, value: `>= ${g}`, active: idx < (ok ? i + 1 : i) })) },
      })
    )
    if (ok) i += 1
    j += 1
  }
  return { inputLabel: 'greed=[1,2,3], cookies=[1,1,2]', steps }
}

/* 108. Jump Game */
export function traceJumpGame() {
  const nums = [2, 3, 1, 1, 4]
  let far = 0
  const steps = []
  for (let i = 0; i < nums.length; i += 1) {
    far = Math.max(far, i + nums[i])
    steps.push(
      makeStep({
        title: far >= nums.length - 1 ? `Reachable! farthest = ${far} >= 4 ✓` : `i=${i}: max reach = ${far}`,
        what: `From index ${i} (jump ${nums[i]}), farthest reachable becomes max(${far}, ${i + nums[i]}) = ${far}.`,
        why: 'Greedy reach horizon runs in O(n) / O(1) vs O(n²) DP!',
        changed: `farthest = ${far}`,
        observe: far >= nums.length - 1 ? 'Finish line reached!' : 'Keep expanding horizon.',
        next: far >= nums.length - 1 ? 'Return true!' : 'Move i forward.',
        vars: { i, 'nums[i]': nums[i], farthest: far },
        state: { renderer: 'array', items: nums, pointers: { i }, found: Array.from({ length: Math.min(nums.length, far + 1) }, (_, k) => k) },
      })
    )
    if (far >= nums.length - 1) break
  }
  return { inputLabel: 'nums = [2, 3, 1, 1, 4]', steps }
}

/* 109. Jump Game II */
export function traceJumpGameII() {
  const nums = [2, 3, 1, 1, 4]
  let jumps = 0, currEnd = 0, far = 0
  const steps = []
  for (let i = 0; i < nums.length - 1; i += 1) {
    far = Math.max(far, i + nums[i])
    const jumped = i === currEnd
    if (jumped) { jumps += 1; currEnd = far }
    steps.push(
      makeStep({
        title: jumped ? `Commit Jump #${jumps} → currEnd = ${currEnd}` : `Explore inside Jump #${jumps} layer`,
        what: `farthest=${far}, currEnd=${currEnd}, jumps=${jumps}.`,
        why: 'Acts like implicit BFS layers without any queue!',
        changed: `jumps=${jumps}, currEnd=${currEnd}`,
        observe: 'Green range marks everything reachable in current jump count.',
        next: i < nums.length - 2 ? 'Next index.' : `Done! Min jumps = ${jumps}.`,
        vars: { i, far, currEnd, jumps },
        state: { renderer: 'array', items: nums, pointers: { i }, found: Array.from({ length: Math.min(nums.length, currEnd + 1) }, (_, k) => k) },
      })
    )
  }
  return { inputLabel: 'nums = [2, 3, 1, 1, 4] (min = 2 jumps)', steps }
}

/* 110. Non-overlapping Intervals */
export function traceNonOverlappingIntervals() {
  const sorted = [[1, 2], [2, 3], [1, 3], [3, 4]]
  let prevEnd = 2, removed = 0
  const kept = [[1, 2]]
  const steps = [
    makeStep({ title: 'Sort by END time → keep [1,2]', what: 'Earliest finish leaves maximum free room for remaining intervals!', why: 'Activity Selection greedy rule.', changed: 'prevEnd=2', observe: 'Green kept interval finishes at 2.', next: 'Check [2,3].', vars: { prevEnd, removed }, state: { renderer: 'intervals', raw: sorted, merged: [...kept], activeIdx: 0 } }),
  ]
  for (let i = 1; i < sorted.length; i += 1) {
    const [s, e] = sorted[i]
    if (s < prevEnd) {
      removed += 1
      steps.push(makeStep({ title: `CLASH [${s},${e}] (start < ${prevEnd}) → REMOVE`, what: `Drop [${s},${e}]; keep earlier-ending interval!`, why: 'Removing the later-ending clash preserves max room.', changed: `removed=${removed}`, observe: 'Total removals incremented.', next: 'Next interval.', vars: { curr: `[${s},${e}]`, prevEnd, removed }, state: { renderer: 'intervals', raw: sorted, merged: [...kept], activeIdx: i } }))
    } else {
      prevEnd = e
      kept.push([s, e])
      steps.push(makeStep({ title: `No Clash [${s},${e}] → KEEP`, what: `Touching/after ${s} >= prevEnd, update prevEnd = ${e}.`, why: 'Optimal greedy choice.', changed: `prevEnd=${e}`, observe: `Kept ${kept.length} clean intervals.`, next: 'Next interval.', vars: { curr: `[${s},${e}]`, prevEnd, removed }, state: { renderer: 'intervals', raw: sorted, merged: [...kept], activeIdx: i } }))
    }
  }
  return { inputLabel: '[[1,2],[2,3],[3,4],[1,3]] (remove 1)', steps }
}

/* 111. Climbing Stairs — 1D DP */
export function traceClimbingStairs() {
  const n = 5
  const dp = [1, 1, null, null, null, null]
  const steps = []
  for (let i = 2; i <= n; i += 1) {
    dp[i] = dp[i - 1] + dp[i - 2]
    steps.push(
      makeStep({
        title: `dp[${i}] = dp[${i - 1}] + dp[${i - 2}] = ${dp[i]}`,
        what: `Reach step ${i} from step ${i - 1} (${dp[i - 1]}) or step ${i - 2} (${dp[i - 2]}).`,
        why: 'DP stores subproblem answers instead of recomputing O(2ⁿ) recursion!',
        changed: `dp[${i}] = ${dp[i]}`,
        observe: 'Blue cells feed into the active green cell.',
        next: i < n ? `Fill dp[${i + 1}].` : `Done! ${dp[n]} distinct ways!`,
        hinglish: 'Pichle 2 steps ki sticky notes padh lo aur jodo — dobara calculate karne ki zaroorat nahi!',
        vars: { i, 'dp[i-2]': dp[i - 2], 'dp[i-1]': dp[i - 1], 'dp[i]': dp[i] },
        state: { renderer: 'dp', mode: '1d', labels: ['0', '1', '2', '3', '4', '5'], values: [...dp], active: [i], deps: [i - 1, i - 2] },
      })
    )
  }
  return { inputLabel: 'n = 5 stairs (ans = 8 ways)', steps }
}

/* 112. House Robber — Take / Skip 1D DP */
export function traceHouseRobber() {
  const nums = [2, 7, 9, 3, 1]
  const dp = [2, 7, null, null, null]
  const steps = [
    makeStep({ title: 'Base Cases: dp[0]=2, dp[1]=max(2,7)=7', what: 'Initialize first two houses.', why: 'dp[i] = best cash from houses [0..i] without robbing neighbors.', changed: 'dp=[2,7]', observe: 'Compare take vs skip at house 2 next.', next: 'Compute dp[2].', vars: { i: 1, dp0: 2, dp1: 7 }, state: { renderer: 'dp', mode: '1d', labels: nums.map((v, i) => `H${i}:${v}`), values: [...dp], active: [0, 1], deps: [] } }),
  ]
  for (let i = 2; i < nums.length; i += 1) {
    const take = nums[i] + dp[i - 2]
    const skip = dp[i - 1]
    dp[i] = Math.max(take, skip)
    steps.push(
      makeStep({
        title: `H${i} (${nums[i]}): max(take=${take}, skip=${skip}) = ${dp[i]}`,
        what: take >= skip ? `ROB house ${i} (+dp[${i - 2}])!` : `SKIP house ${i} (keep dp[${i - 1}])!`,
        why: 'DP beats naive odd/even greedy on every array.',
        changed: `dp[${i}] = ${dp[i]}`,
        observe: `Best cash through house ${i} is ${dp[i]}.`,
        next: i < nums.length - 1 ? `Evaluate H${i + 1}.` : `Done! Max cash = ${dp[4]}!`,
        vars: { house: i, take, skip, 'dp[i]': dp[i] },
        state: { renderer: 'dp', mode: '1d', labels: nums.map((v, k) => `H${k}:${v}`), values: [...dp], active: [i], deps: [i - 1, i - 2] },
      })
    )
  }
  return { inputLabel: 'nums = [2, 7, 9, 3, 1] (ans = 12)', steps }
}

/* 113. House Robber II — Circular */
export function traceHouseRobberII() {
  return {
    inputLabel: 'Circle: nums = [2, 3, 2]',
    steps: [
      makeStep({ title: 'Run 1 (Exclude Last): [2, 3] → max = 3', what: 'Break circle by dropping house n-1.', why: 'First & last cannot both be robbed.', changed: 'case1 = 3', observe: 'Linear House Robber on [0..n-2].', next: 'Run 2 excluding house 0.', vars: { case1: 3, range: '[0..1]' }, state: { renderer: 'dp', mode: '1d', labels: ['H0:2', 'H1:3'], values: [2, 3], active: [1], deps: [] } }),
      makeStep({ title: 'Run 2 (Exclude First): [3, 2] → max = 3', what: 'Linear House Robber on [1..n-1].', why: 'Answer is max(case1, case2) = 3!', changed: 'ans = max(3, 3) = 3', observe: 'Circle broken cleanly into 2 linear runs.', next: 'Done!', vars: { case1: 3, case2: 3, answer: 3 }, state: { renderer: 'dp', mode: '1d', labels: ['H1:3', 'H2:2'], values: [3, 3], active: [0, 1], deps: [] } }),
    ],
  }
}

/* 114. Coin Change */
export function traceCoinChange() {
  const coins = [1, 3, 4]
  const amount = 6
  const dp = [0, null, null, null, null, null, null]
  const steps = []
  for (let a = 1; a <= amount; a += 1) {
    let best = Infinity
    for (const c of coins) if (c <= a && dp[a - c] + 1 < best) best = dp[a - c] + 1
    dp[a] = best
    steps.push(
      makeStep({
        title: `dp[${a}] = ${best} coin(s)`,
        what: `Tested every coin c <= ${a}: min(1 + dp[a - c]) = ${best}.`,
        why: 'On [1,3,4], target=6: Greedy picks 4+1+1 (3 coins), DP finds 3+3 (2 coins)!',
        changed: `dp[${a}] = ${best}`,
        observe: a === 6 ? 'dp[6] = 2 beats greedy!' : 'Building optimal sub-amounts bottom up.',
        next: a < amount ? `Compute dp[${a + 1}].` : 'Done! Return 2!',
        vars: { amount: a, 'dp[a]': best },
        state: { renderer: 'dp', mode: '1d', labels: ['0', '1', '2', '3', '4', '5', '6'], values: [...dp], active: [a], deps: coins.filter((c) => c <= a).map((c) => a - c) },
      })
    )
  }
  return { inputLabel: 'coins = [1, 3, 4], amount = 6 (DP=2 beats Greedy=3!)', steps }
}

/* 115. Max Sum Non-Adjacent */
export function traceMaxNonAdjacent() {
  const nums = [1, 2, 4, 9]
  const dp = [1, 2, 5, 11]
  return {
    inputLabel: 'nums = [1, 2, 4, 9] (ans = 11)',
    steps: dp.map((v, i) =>
      makeStep({
        title: `Index ${i}: dp[${i}] = ${v}`,
        what: i < 2 ? `Base case value = ${v}.` : `max(pick=${nums[i]}+dp[${i - 2}], skip=dp[${i - 1}]) = ${v}.`,
        why: 'Core pick / not-pick recurrence template.',
        changed: `dp[${i}] = ${v}`,
        observe: `Final answer sits at dp[3] = 11.`,
        next: i < 3 ? 'Move right.' : 'Complete!',
        vars: { i, 'dp[i]': v },
        state: { renderer: 'dp', mode: '1d', labels: nums.map((x, k) => `i${k}:${x}`), values: dp.map((x, k) => (k <= i ? x : null)), active: [i], deps: i >= 2 ? [i - 1, i - 2] : [] },
      })
    ),
  }
}

/* 116. Longest Increasing Subsequence */
export function traceLIS() {
  const nums = [10, 9, 2, 5, 3, 7]
  const dp = [1, 1, 1, 1, 1, 1]
  const steps = []
  for (let i = 1; i < nums.length; i += 1) {
    const deps = []
    for (let j = 0; j < i; j += 1) {
      if (nums[j] < nums[i] && dp[j] + 1 > dp[i]) {
        dp[i] = dp[j] + 1
        deps.push(j)
      }
    }
    steps.push(
      makeStep({
        title: `dp[${i}] (val=${nums[i]}) = ${dp[i]}`,
        what: `Best strictly increasing subsequence ending AT index ${i} has length ${dp[i]}.`,
        why: 'Checking earlier j < i with nums[j] < nums[i] builds chains smoothly.',
        changed: `dp[${i}] = ${dp[i]}`,
        observe: `Max so far = ${Math.max(...dp)}.`,
        next: i < nums.length - 1 ? `Check index ${i + 1}.` : `Done! LIS = ${Math.max(...dp)}!`,
        vars: { i, val: nums[i], 'dp[i]': dp[i], best: Math.max(...dp) },
        state: { renderer: 'dp', mode: '1d', labels: nums.map(String), values: dp.map((v, idx) => (idx <= i ? v : null)), active: [i], deps },
      })
    )
  }
  return { inputLabel: 'nums = [10, 9, 2, 5, 3, 7] (LIS = 3)', steps }
}

/* 117. Longest Common Subsequence — 2D DP */
export function traceLCS() {
  const a = 'abc'
  const b = 'ac'
  const dp = Array.from({ length: a.length + 1 }, () => Array(b.length + 1).fill(0))
  const steps = []
  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const match = a[i - 1] === b[j - 1]
      dp[i][j] = match ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1])
      steps.push(
        makeStep({
          title: match ? `MATCH '${a[i - 1]}' == '${b[j - 1]}' → 1 + diag = ${dp[i][j]}` : `Mismatch '${a[i - 1]}' vs '${b[j - 1]}' → max(top,left) = ${dp[i][j]}`,
          what: `Filled cell dp[${i}][${j}] = ${dp[i][j]}.`,
          why: match ? 'Matched chars extend diagonal subsequence by +1!' : 'Drop 1 char from either string and take best.',
          changed: `dp[${i}][${j}] = ${dp[i][j]}`,
          observe: 'Bottom-right cell holds final LCS length!',
          next: 'Move to next cell.',
          vars: { i, j, match: String(match), value: dp[i][j] },
          state: {
            renderer: 'dp',
            mode: '2d',
            rowLabels: ['∅', 'a', 'b', 'c'],
            colLabels: ['∅', 'a', 'c'],
            table: dp.map((r) => [...r]),
            activeCell: `${i},${j}`,
            depCells: match ? [`${i - 1},${j - 1}`] : [`${i - 1},${j}`, `${i},${j - 1}`],
          },
        })
      )
    }
  }
  return { inputLabel: 'text1 = "abc", text2 = "ac" (LCS = 2)', steps }
}

/* 118. Unique Paths — 2D Grid DP */
export function traceUniquePaths() {
  const m = 3, n = 3
  const dp = Array.from({ length: m }, () => Array(n).fill(1))
  const steps = [
    makeStep({ title: 'Base Row 0 & Col 0 filled with 1', what: 'Only 1 straight way to reach edges moving RIGHT or DOWN.', why: 'Clean base cases for 2D grid DP.', changed: 'edges = 1', observe: 'Inner cells sum top + left!', next: 'Fill (1,1).', vars: { m, n }, state: { renderer: 'dp', mode: '2d', rowLabels: ['r0', 'r1', 'r2'], colLabels: ['c0', 'c1', 'c2'], table: dp.map((r) => [...r]), activeCell: '0,0', depCells: [] } }),
  ]
  for (let r = 1; r < m; r += 1) {
    for (let c = 1; c < n; c += 1) {
      dp[r][c] = dp[r - 1][c] + dp[r][c - 1]
      steps.push(
        makeStep({
          title: `dp[${r}][${c}] = ${dp[r - 1][c]} (top) + ${dp[r][c - 1]} (left) = ${dp[r][c]}`,
          what: `Robot arrives from above or left only.`,
          why: 'Sums independent path counts.',
          changed: `dp[${r}][${c}] = ${dp[r][c]}`,
          observe: r === 2 && c === 2 ? `Final answer: 6 unique paths!` : 'Filling grid row by row.',
          next: r === 2 && c === 2 ? 'Done!' : 'Next cell.',
          vars: { r, c, paths: dp[r][c] },
          state: { renderer: 'dp', mode: '2d', rowLabels: ['r0', 'r1', 'r2'], colLabels: ['c0', 'c1', 'c2'], table: dp.map((row) => [...row]), activeCell: `${r},${c}`, depCells: [`${r - 1},${c}`, `${r},${c - 1}`] },
        })
      )
    }
  }
  return { inputLabel: '3×3 grid (ans = 6 unique paths)', steps }
}

/* 119. Partition Equal Subset Sum */
export function tracePartitionSubset() {
  const nums = [1, 5, 11, 5]
  const target = 11
  const dp = Array(target + 1).fill(false)
  dp[0] = true
  const steps = []

  for (const num of nums) {
    for (let s = target; s >= num; s -= 1) {
      if (dp[s - num]) dp[s] = true
    }
    steps.push(
      makeStep({
        title: `Process num = ${num} (loop backward ${target} → ${num})`,
        what: `Updated reachable subset sums using ${num} at most once.`,
        why: 'Looping BACKWARD enforces 0/1 rule (no reusing same element!).',
        changed: `dp[11] = ${dp[11]}`,
        observe: dp[11] ? 'target sum 11 reached → TRUE!' : 'Watch T flags spread upward.',
        next: dp[11] ? 'Done! Equal partition exists!' : 'Process next number.',
        hinglish: 'Backward loop lagane se ek element sirf EK baar use hota hai (0/1 Knapsack)!',
        vars: { num, target, 'dp[11]': String(dp[11]) },
        state: { renderer: 'dp', mode: '1d', labels: dp.map((_, i) => String(i)), values: dp.map((v) => (v ? 'T' : '·')), active: dp[11] ? [11] : [], deps: [] },
      })
    )
    if (dp[11]) break
  }
  return { inputLabel: 'nums = [1,5,11,5], total=22 → target=11', steps }
}

/* 120. Word Break */
export function traceWordBreak() {
  const s = 'leetcode'
  const dict = new Set(['leet', 'code'])
  const dp = Array(s.length + 1).fill(false)
  dp[0] = true
  const steps = [
    makeStep({ title: 'Seed dp[0] = true (empty prefix)', what: 'Dictionary = {"leet", "code"}.', why: 'dp[i] means s[0..i-1] splits cleanly into valid words.', changed: 'dp[0]=true', observe: 'Wait for indices 4 ("leet") and 8 ("code") to flip TRUE!', next: 'Scan prefixes.', vars: { i: 0, prefix: '""' }, state: { renderer: 'dp', mode: '1d', labels: ['0', ...s.split('')], values: dp.map((v) => (v ? 'T' : '·')), active: [0], deps: [] } }),
  ]

  for (let i = 1; i <= s.length; i += 1) {
    let hitJ = null
    for (let j = 0; j < i; j += 1) {
      if (dp[j] && dict.has(s.slice(j, i))) {
        dp[i] = true
        hitJ = j
        break
      }
    }
    if (dp[i]) {
      steps.push(
        makeStep({
          title: `dp[${i}] = TRUE! Matched "${s.slice(hitJ, i)}"`,
          what: `dp[${hitJ}] was TRUE AND "${s.slice(hitJ, i)}" is in dict!`,
          why: 'Valid prefix + valid dictionary word extends validity cleanly.',
          changed: `dp[${i}] = true`,
          observe: i === s.length ? 'Entire string "leetcode" segmented → TRUE!' : `Prefix "${s.slice(0, i)}" is valid.`,
          next: i === s.length ? 'Complete!' : 'Continue scanning.',
          vars: { i, matched: `"${s.slice(hitJ, i)}"`, 'dp[i]': 'TRUE' },
          state: { renderer: 'dp', mode: '1d', labels: ['0', ...s.split('')], values: dp.map((v) => (v ? 'T' : '·')), active: [i], deps: [hitJ] },
        })
      )
    }
  }
  return { inputLabel: 's = "leetcode", dict = ["leet", "code"]', steps }
}
