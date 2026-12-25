import { makeStep } from './stepHelper.js'

/* 21. Valid Palindrome */
export function traceValidPalindrome() {
  const s = 'A man, a plan!'
  const cleaned = s.split('')
  let l = 0
  let r = cleaned.length - 1
  const steps = []

  for (let guard = 0; guard < 20 && l < r; guard += 1) {
    while (l < r && !/[a-zA-Z0-9]/.test(cleaned[l])) l += 1
    while (l < r && !/[a-zA-Z0-9]/.test(cleaned[r])) r -= 1
    if (l >= r) break
    const match = cleaned[l].toLowerCase() === cleaned[r].toLowerCase()
    steps.push(
      makeStep({
        title: match ? `Compare '${cleaned[l]}' == '${cleaned[r]}'` : `Mismatch '${cleaned[l]}' != '${cleaned[r]}'`,
        what: `Skipping spaces/punctuation landed on left=${l} ('${cleaned[l]}') and right=${r} ('${cleaned[r]}').`,
        why: 'Lowercase comparison checks palindrome symmetry in-place in O(1) space.',
        changed: `left=${l}, right=${r}`,
        observe: match ? 'Characters match — keep shrinking inward!' : 'Not a palindrome → return false immediately!',
        next: match ? 'Move left++ and right--.' : 'Stop and return false.',
        vars: { left: l, right: r, match: String(match) },
        state: {
          renderer: 'array',
          items: cleaned,
          pointers: { L: l, R: r },
          active: [l, r],
          found: match ? [l, r] : [],
        },
      })
    )
    if (!match) break
    l += 1
    r -= 1
  }

  return { inputLabel: 's = "A man, a plan!"', steps }
}

/* 22. Two Sum II — Sorted */
export function traceTwoSumII() {
  const nums = [2, 7, 11, 15]
  const target = 9
  let l = 0
  let r = nums.length - 1
  const steps = []

  while (l < r) {
    const sum = nums[l] + nums[r]
    const cmp = sum === target ? 'MATCH!' : sum > target ? 'Too BIG → R--' : 'Too SMALL → L++'
    steps.push(
      makeStep({
        title: `${nums[l]} + ${nums[r]} = ${sum} (${cmp})`,
        what: sum === target ? `Found target! 1-based answer = [${l + 1}, ${r + 1}].` : `Compare sum ${sum} vs target ${target}.`,
        why: 'Sorted order tells us EXACTLY which pointer to move.',
        changed: `L=${l}, R=${r}, sum=${sum}`,
        observe: sum === target ? 'Both matching pointers glow green!' : 'Range shrinks by 1 every step.',
        next: sum === target ? 'Return 1-indexed pair!' : sum > target ? 'Decrement R.' : 'Increment L.',
        hinglish: 'Sum bada hai toh bada number (Right) chhodo; chhota hai toh Left badhao.',
        vars: { L: l, R: r, sum, target },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { L: l, R: r },
          active: sum === target ? [] : [l, r],
          found: sum === target ? [l, r] : [],
        },
      })
    )
    if (sum === target) break
    if (sum > target) r -= 1
    else l += 1
  }

  return { inputLabel: 'numbers = [2, 7, 11, 15], target = 9', steps }
}

/* 23. 3Sum */
export function traceThreeSum() {
  const nums = [-4, -1, -1, 0, 1, 2]
  const steps = []
  const res = []

  for (let i = 0; i < nums.length - 2; i += 1) {
    if (i > 0 && nums[i] === nums[i - 1]) {
      steps.push(
        makeStep({
          title: `Skip duplicate anchor i=${i} (${nums[i]})`,
          what: `nums[${i}] equals nums[${i - 1}], already explored.`,
          why: 'Prevents duplicate triplets in output.',
          changed: `skip i=${i}`,
          observe: 'Clean deduplication without a Set.',
          next: 'Move anchor i forward.',
          vars: { i, anchor: nums[i], found: res.length },
          state: { renderer: 'array', items: nums, pointers: { i }, active: [i] },
        })
      )
      continue
    }
    let l = i + 1
    let r = nums.length - 1
    while (l < r) {
      const s = nums[i] + nums[l] + nums[r]
      if (s === 0) {
        res.push(`[${nums[i]},${nums[l]},${nums[r]}]`)
        steps.push(
          makeStep({
            title: `Triplet Found: [${nums[i]}, ${nums[l]}, ${nums[r]}]`,
            what: `${nums[i]} + ${nums[l]} + ${nums[r]} = 0!`,
            why: 'Fix one anchor, then run Two Sum II on the rest.',
            changed: `found = ${res.join(' ')}`,
            observe: 'All 3 indices glow green.',
            next: 'Shrink both L & R and skip duplicates.',
            vars: { i, L: l, R: r, sum: 0, triplets: res.length },
            state: { renderer: 'array', items: nums, pointers: { i, L: l, R: r }, found: [i, l, r] },
          })
        )
        l += 1
        r -= 1
      } else {
        steps.push(
          makeStep({
            title: `i=${i}, L=${l}, R=${r}: sum = ${s}`,
            what: s < 0 ? 'Sum too negative → advance L++.' : 'Sum too positive → decrease R--.',
            why: 'Sorted array lets us adjust sum deterministically.',
            changed: s < 0 ? 'L++' : 'R--',
            observe: `Triplets collected so far: ${res.length}.`,
            next: 'Check next pair.',
            vars: { i, L: l, R: r, sum: s, triplets: res.length },
            state: { renderer: 'array', items: nums, pointers: { i, L: l, R: r }, active: [l, r], selected: [i] },
          })
        )
        if (s < 0) l += 1
        else r -= 1
      }
    }
  }

  return { inputLabel: 'sorted = [-4, -1, -1, 0, 1, 2]', steps }
}

/* 24. Container With Most Water */
export function traceContainerWater() {
  const h = [1, 8, 6, 2, 5, 4, 8, 3, 7]
  let l = 0
  let r = h.length - 1
  let best = 0
  let bestPair = [0, 0]
  const steps = []

  while (l < r) {
    const area = Math.min(h[l], h[r]) * (r - l)
    if (area > best) {
      best = area
      bestPair = [l, r]
    }
    const moveLeft = h[l] < h[r]
    steps.push(
      makeStep({
        title: `Area(${l}, ${r}) = ${area} (Best: ${best})`,
        what: `min(${h[l]}, ${h[r]}) × width(${r - l}) = ${area}. ${moveLeft ? 'Left wall is shorter → L++.' : 'Right wall is shorter/equal → R--.'}`,
        why: 'Moving the taller wall can NEVER beat current height cap while width shrinks!',
        changed: `best=${best}, move ${moveLeft ? 'L++' : 'R--'}`,
        observe: 'Green highlights the best pair seen so far.',
        next: 'Shrink width from the shorter side.',
        hinglish: 'Paani chhoti deewar se hi bahega — isliye chhoti side ko andar lao!',
        vars: { L: l, R: r, width: r - l, area, best },
        state: {
          renderer: 'array',
          items: h,
          mode: 'bars',
          pointers: { L: l, R: r },
          active: [l, r],
          found: bestPair,
        },
      })
    )
    if (moveLeft) l += 1
    else r -= 1
  }

  return { inputLabel: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]', steps }
}

/* 25. Trapping Rain Water */
export function traceTrapRainWater() {
  const h = [0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]
  let l = 0
  let r = h.length - 1
  let lMax = 0
  let rMax = 0
  let water = 0
  const steps = []

  while (l < r) {
    lMax = Math.max(lMax, h[l])
    rMax = Math.max(rMax, h[r])
    if (lMax <= rMax) {
      const gained = lMax - h[l]
      water += gained
      steps.push(
        makeStep({
          title: `Add ${gained} unit(s) at L=${l} (Total: ${water})`,
          what: `leftMax(${lMax}) <= rightMax(${rMax}), so water above bar ${l} is strictly capped by leftMax.`,
          why: 'We do NOT need to inspect every far bar once rightMax >= leftMax!',
          changed: `water=${water}, L=${l + 1}`,
          observe: `Total trapped water rises to ${water}.`,
          next: 'Advance L++.',
          vars: { L: l, R: r, lMax, rMax, water },
          state: {
            renderer: 'array',
            items: h,
            mode: 'bars',
            pointers: { L: l, R: r },
            found: gained > 0 ? [l] : [],
            active: [l],
          },
        })
      )
      l += 1
    } else {
      const gained = rMax - h[r]
      water += gained
      steps.push(
        makeStep({
          title: `Add ${gained} unit(s) at R=${r} (Total: ${water})`,
          what: `rightMax(${rMax}) < leftMax(${lMax}), so water above bar ${r} is capped by rightMax.`,
          why: 'Water always fills to min(maxLeft, maxRight).',
          changed: `water=${water}, R=${r - 1}`,
          observe: `Total trapped water is ${water}.`,
          next: 'Move R--.',
          vars: { L: l, R: r, lMax, rMax, water },
          state: {
            renderer: 'array',
            items: h,
            mode: 'bars',
            pointers: { L: l, R: r },
            found: gained > 0 ? [r] : [],
            active: [r],
          },
        })
      )
      r -= 1
    }
  }

  return { inputLabel: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]', steps }
}

/* 26. Remove Duplicates II (at most 2) */
export function traceRemoveDuplicatesII() {
  const arr = [1, 1, 1, 2, 2, 3]
  let w = 2
  const steps = []

  for (let r = 2; r < arr.length; r += 1) {
    if (arr[r] !== arr[w - 2]) {
      arr[w] = arr[r]
      steps.push(
        makeStep({
          title: `Keep ${arr[r]} at write=${w}`,
          what: `arr[${r}] != arr[write-2] (${arr[w - 2]}), so copying avoids creating 3 identical values!`,
          why: 'Golden rule: accept iff value differs from element K=2 slots behind write.',
          changed: `arr[${w}]=${arr[r]}, write=${w + 1}`,
          observe: `Clean front [0..${w}] has at most 2 copies per number.`,
          next: 'Advance read.',
          vars: { read: r, write: w + 1, 'arr[w-2]': arr[w - 2] },
          state: {
            renderer: 'array',
            items: [...arr],
            pointers: { w, r },
            found: Array.from({ length: w + 1 }, (_, k) => k),
          },
        })
      )
      w += 1
    } else {
      steps.push(
        makeStep({
          title: `Skip 3rd copy of ${arr[r]}`,
          what: `arr[${r}] equals arr[${w - 2}], so keeping it would make 3 copies!`,
          why: 'Preserves at-most-2 constraint in-place.',
          changed: `skip read=${r}`,
          observe: 'write waits at index ' + w + '.',
          next: 'Advance read.',
          vars: { read: r, write: w, 'arr[w-2]': arr[w - 2] },
          state: {
            renderer: 'array',
            items: [...arr],
            pointers: { w, r },
            active: [r],
            found: Array.from({ length: w }, (_, k) => k),
          },
        })
      )
    }
  }

  return { inputLabel: 'nums = [1, 1, 1, 2, 2, 3]', steps }
}

/* 27. Longest Substring Without Repeating Characters */
export function traceLongestUniqueSubstring() {
  const s = 'abcabcbb'.split('')
  const last = {}
  let l = 0
  let best = 0
  let bestRange = []
  const steps = []

  for (let r = 0; r < s.length; r += 1) {
    const ch = s[r]
    let jumped = false
    if (Object.prototype.hasOwnProperty.call(last, ch) && last[ch] >= l) {
      l = last[ch] + 1
      jumped = true
    }
    last[ch] = r
    if (r - l + 1 > best) {
      best = r - l + 1
      bestRange = Array.from({ length: best }, (_, k) => l + k)
    }
    const winRange = Array.from({ length: r - l + 1 }, (_, k) => l + k)
    steps.push(
      makeStep({
        title: jumped ? `Duplicate '${ch}' → jump L to ${l}` : `Expand window with '${ch}'`,
        what: jumped
          ? `'${ch}' already inside window — jumped left past old copy to maintain uniqueness.`
          : `'${ch}' is unique inside current window [L..R].`,
        why: 'Sliding window updates in O(1) per character instead of restarting.',
        changed: `L=${l}, R=${r}, best=${best}`,
        observe: `Window "${s.slice(l, r + 1).join('')}" has length ${r - l + 1}.`,
        next: r < s.length - 1 ? `Expand R to ${r + 1}.` : `Done! Best length = ${best}.`,
        hinglish: 'Jaise hi duplicate dikha, rubber band ka Left sidha purane duplicate ke aage jump!',
        vars: { L: l, R: r, ch, winLen: r - l + 1, best },
        state: {
          renderer: 'array',
          items: s,
          pointers: { L: l, R: r },
          selected: winRange,
          found: bestRange,
          auxTitle: 'Last Seen Index Map',
          auxEntries: Object.entries(last).map(([k, v]) => ({ key: k, value: String(v), active: k === ch })),
        },
      })
    )
  }

  return { inputLabel: 's = "abcabcbb"', steps }
}

/* 28. Maximum Average Subarray I */
export function traceMaxAverageSubarray() {
  const nums = [1, 12, -5, -6, 50, 3]
  const k = 4
  let sum = nums.slice(0, k).reduce((a, b) => a + b, 0)
  let maxSum = sum
  let bestStart = 0
  const steps = [
    makeStep({
      title: `Initial Window [0..3]: sum = ${sum}`,
      what: `First fixed window of size k=${k} sums to ${sum} (avg ${(sum / k).toFixed(2)}).`,
      why: 'Compute first window once, then slide in O(1) per step.',
      changed: `sum=${sum}, maxSum=${maxSum}`,
      observe: 'Blue highlights current 4-element window.',
      next: 'Slide right: add index 4, drop index 0.',
      vars: { k, sum, maxSum, avg: (maxSum / k).toFixed(2) },
      state: { renderer: 'array', items: nums, pointers: { L: 0, R: 3 }, selected: [0, 1, 2, 3], found: [0, 1, 2, 3] },
    }),
  ]

  for (let i = k; i < nums.length; i += 1) {
    sum += nums[i] - nums[i - k]
    if (sum > maxSum) {
      maxSum = sum
      bestStart = i - k + 1
    }
    const win = Array.from({ length: k }, (_, idx) => i - k + 1 + idx)
    steps.push(
      makeStep({
        title: `Slide Window → +${nums[i]} - (${nums[i - k]}) = ${sum}`,
        what: `Window [${win[0]}..${win[k - 1]}] sum = ${sum} (avg ${(sum / k).toFixed(2)}).`,
        why: 'Avoids re-adding the 3 overlapping middle elements!',
        changed: `sum=${sum}, maxSum=${maxSum}`,
        observe: `Best average so far = ${(maxSum / k).toFixed(2)}.`,
        next: i < nums.length - 1 ? 'Slide one slot right.' : `Done! Max avg = ${(maxSum / k).toFixed(2)}.`,
        vars: { added: nums[i], dropped: nums[i - k], sum, maxSum, bestAvg: (maxSum / k).toFixed(2) },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { L: win[0], R: i },
          selected: win,
          found: Array.from({ length: k }, (_, idx) => bestStart + idx),
        },
      })
    )
  }

  return { inputLabel: 'nums = [1, 12, -5, -6, 50, 3], k = 4', steps }
}

/* 29. Minimum Size Subarray Sum */
export function traceMinSizeSubarray() {
  const nums = [2, 3, 1, 2, 4, 3]
  const target = 7
  let l = 0
  let sum = 0
  let minLen = Infinity
  let bestWin = []
  const steps = []

  for (let r = 0; r < nums.length; r += 1) {
    sum += nums[r]
    steps.push(
      makeStep({
        title: `Expand R=${r}: add ${nums[r]} → sum = ${sum}`,
        what: `Window [${l}..${r}] now sums to ${sum}.`,
        why: 'All positive values mean expanding strictly increases sum.',
        changed: `R=${r}, sum=${sum}`,
        observe: sum >= target ? 'Target reached! Time to shrink L.' : 'Still below target — keep expanding.',
        next: sum >= target ? 'Shrink L while sum >= 7.' : 'Expand R next.',
        vars: { L: l, R: r, sum, target, minLen: minLen === Infinity ? '∞' : minLen },
        state: { renderer: 'array', items: nums, pointers: { L: l, R: r }, selected: Array.from({ length: r - l + 1 }, (_, k) => l + k), found: bestWin },
      })
    )

    while (sum >= target) {
      const len = r - l + 1
      if (len < minLen) {
        minLen = len
        bestWin = Array.from({ length: len }, (_, k) => l + k)
      }
      steps.push(
        makeStep({
          title: `Valid (sum=${sum} >= 7)! Record len=${len} & Shrink L`,
          what: `Trim nums[${l}] (${nums[l]}) from left edge to hunt for an even shorter valid window.`,
          why: 'In minimum-window problems, we shrink WHILE valid!',
          changed: `minLen=${minLen}, L=${l + 1}`,
          observe: `Green highlights shortest valid window found (${minLen}).`,
          next: 'Check if window remains >= target.',
          vars: { L: l + 1, R: r, sum: sum - nums[l], target, minLen },
          state: { renderer: 'array', items: nums, pointers: { L: l, R: r }, found: bestWin },
        })
      )
      sum -= nums[l]
      l += 1
    }
  }

  return { inputLabel: 'target = 7, nums = [2, 3, 1, 2, 4, 3]', steps }
}

/* 30. Permutation in String */
export function tracePermInString() {
  const s1 = 'ab'
  const s2 = 'eidbaooo'.split('')
  const need = { a: 1, b: 1 }
  const steps = []

  for (let r = 0; r <= s2.length - s1.length; r += 1) {
    const win = s2.slice(r, r + 2)
    const count = {}
    win.forEach((c) => { count[c] = (count[c] || 0) + 1 })
    const match = count.a === 1 && count.b === 1
    steps.push(
      makeStep({
        title: match ? `Permutation Match "${win.join('')}"!` : `Slide Window "${win.join('')}"`,
        what: `Compare character frequencies of "${win.join('')}" with target "${s1}".`,
        why: 'Two strings are permutations iff their character count maps match identically.',
        changed: `window = [${r}..${r + 1}]`,
        observe: match ? 'Exact frequency match found → return true!' : 'Frequencies do not match; slide right.',
        next: match ? 'Done!' : 'Slide window 1 step right.',
        vars: { L: r, R: r + 1, target: s1, match: String(match) },
        state: {
          renderer: 'array',
          items: s2,
          pointers: { L: r, R: r + 1 },
          selected: match ? [] : [r, r + 1],
          found: match ? [r, r + 1] : [],
          auxTitle: 'Window vs Need Freq',
          auxEntries: Object.entries(need).map(([k, v]) => ({ key: k, value: `${count[k] || 0} / ${v}`, active: count[k] === v })),
        },
      })
    )
    if (match) break
  }

  return { inputLabel: 's1 = "ab", s2 = "eidbaooo"', steps }
}

/* 31. Find All Anagrams in a String */
export function traceFindAnagrams() {
  const p = 'abc'
  const s = 'cbaebabacd'.split('')
  const hits = []
  const steps = []

  for (let l = 0; l <= s.length - 3; l += 1) {
    const win = s.slice(l, l + 3)
    const key = [...win].sort().join('')
    const match = key === 'abc'
    if (match) hits.push(l)
    steps.push(
      makeStep({
        title: match ? `Anagram Found at Start Index ${l}!` : `Check "${win.join('')}" at index ${l}`,
        what: `Window "${win.join('')}" ${match ? 'matches' : 'does not match'} anagram frequencies of "${p}".`,
        why: 'Unlike Permutation in String, we keep scanning to collect EVERY match.',
        changed: match ? `hits = [${hits.join(', ')}]` : `slide to ${l + 1}`,
        observe: `Collected start indices: [${hits.join(', ')}].`,
        next: l < s.length - 3 ? 'Slide window right.' : `Done! Result = [${hits.join(', ')}].`,
        vars: { L: l, R: l + 2, hits: `[${hits.join(',')}]` },
        state: {
          renderer: 'array',
          items: s,
          pointers: { L: l, R: l + 2 },
          selected: match ? [] : [l, l + 1, l + 2],
          found: match ? [l, l + 1, l + 2] : hits,
        },
      })
    )
  }

  return { inputLabel: 's = "cbaebabacd", p = "abc"', steps }
}

/* 32. Minimum Window Substring */
export function traceMinWindowSubstring() {
  const s = 'ADOBECODEBANC'.split('')
  const need = { A: 1, B: 1, C: 1 }
  const win = {}
  let have = 0
  const req = 3
  let l = 0
  let best = Infinity
  let bestRange = []
  const steps = []

  for (let r = 0; r < s.length; r += 1) {
    const c = s[r]
    win[c] = (win[c] || 0) + 1
    if (need[c] && win[c] === need[c]) have += 1

    if (have === req) {
      while (have === req) {
        if (r - l + 1 < best) {
          best = r - l + 1
          bestRange = Array.from({ length: best }, (_, k) => l + k)
        }
        steps.push(
          makeStep({
            title: `Valid Window "${s.slice(l, r + 1).join('')}" (len ${r - l + 1})`,
            what: `have=${have}/${req}! Trim left char '${s[l]}' to find shortest cover.`,
            why: 'Record answer while valid, then aggressively shrink left edge.',
            changed: `best=${best}, L=${l + 1}`,
            observe: `Best window so far: "${bestRange.map((i) => s[i]).join('')}" (len ${best}).`,
            next: 'Shrink left and re-check have == required.',
            vars: { L: l, R: r, have: `${have}/${req}`, best },
            state: {
              renderer: 'array',
              items: s,
              pointers: { L: l, R: r },
              selected: Array.from({ length: r - l + 1 }, (_, k) => l + k),
              found: bestRange,
              auxTitle: 'Need Counts',
              auxEntries: Object.entries(need).map(([k, v]) => ({ key: k, value: `${win[k] || 0}/${v}`, active: (win[k] || 0) >= v })),
            },
          })
        )
        const out = s[l]
        win[out] -= 1
        if (need[out] && win[out] < need[out]) have -= 1
        l += 1
      }
    } else if (need[c]) {
      steps.push(
        makeStep({
          title: `Expand R=${r}: found target '${c}' (${have}/${req})`,
          what: `Added '${c}' into window counts.`,
          why: 'Keep expanding until ALL required counts are satisfied.',
          changed: `win['${c}']=${win[c]}, have=${have}`,
          observe: `Still need ${req - have} more unique char(s).`,
          next: 'Expand R right.',
          vars: { L: l, R: r, have: `${have}/${req}`, best: best === Infinity ? '∞' : best },
          state: {
            renderer: 'array',
            items: s,
            pointers: { L: l, R: r },
            selected: Array.from({ length: r - l + 1 }, (_, k) => l + k),
            found: bestRange,
          },
        })
      )
    }
  }

  return { inputLabel: 's = "ADOBECODEBANC", t = "ABC"', steps }
}
