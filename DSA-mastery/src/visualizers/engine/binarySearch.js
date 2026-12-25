import { makeStep } from './stepHelper.js'

/* 33. Classic Binary Search */
export function traceBinarySearch() {
  const nums = [-1, 0, 3, 5, 9, 12]
  const target = 9
  let l = 0, r = nums.length - 1
  const steps = []

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2)
    const val = nums[mid]
    const hit = val === target
    steps.push(
      makeStep({
        title: hit ? `Found ${target} at index ${mid}!` : `Check mid=${mid} (val=${val})`,
        what: hit ? `nums[${mid}] equals target ${target}!` : val < target ? `${val} < ${target} → discard LEFT half [0..${mid}].` : `${val} > ${target} → discard RIGHT half [${mid}..end].`,
        why: 'Each comparison eliminates half the remaining search space → O(log n).',
        changed: `low=${l}, mid=${mid}, high=${r}`,
        observe: 'Gray cells are eliminated; green marks match!',
        next: hit ? 'Return index ' + mid : val < target ? `Set low = ${mid + 1}` : `Set high = ${mid - 1}`,
        hinglish: 'Mid se compare karo aur ek hi jhatke mein aadha array discard!',
        vars: { low: l, mid, high: r, 'nums[mid]': val, target },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { L: l, M: mid, H: r },
          visited: nums.map((_, idx) => (idx < l || idx > r ? idx : -1)).filter((v) => v >= 0),
          active: hit ? [] : [mid],
          found: hit ? [mid] : [],
        },
      })
    )
    if (hit) break
    if (val < target) l = mid + 1
    else r = mid - 1
  }

  return { inputLabel: 'nums = [-1, 0, 3, 5, 9, 12], target = 9', steps }
}

/* 34. Search Insert Position */
export function traceSearchInsert() {
  const nums = [1, 3, 5, 6]
  const target = 2
  let l = 0, r = nums.length - 1
  const steps = []

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2)
    steps.push(
      makeStep({
        title: `mid=${mid} (val=${nums[mid]}) vs target=${target}`,
        what: nums[mid] < target ? `${nums[mid]} < ${target} → move low to ${mid + 1}.` : `${nums[mid]} >= ${target} → move high to ${mid - 1}.`,
        why: 'When loop ends, low automatically lands at the exact insertion index!',
        changed: `low=${l}, mid=${mid}, high=${r}`,
        observe: 'Notice how search narrows straight onto index 1.',
        next: 'Continue binary search.',
        vars: { low: l, mid, high: r, target },
        state: { renderer: 'array', items: nums, pointers: { L: l, M: mid, H: r }, active: [mid] },
      })
    )
    if (nums[mid] < target) l = mid + 1
    else r = mid - 1
  }
  steps.push(
    makeStep({
      title: `Loop Ended → Insert at index ${l}!`,
      what: `low (${l}) crossed high (${r}). Returning low = ${l} keeps array sorted!`,
      why: 'Inserting 2 between 1 and 3 produces [1, 2, 3, 5, 6].',
      changed: `return ${l}`,
      observe: `Index ${l} highlights green.`,
      next: 'Complete!',
      vars: { low: l, high: r, insertIndex: l },
      state: { renderer: 'array', items: nums, pointers: { ans: l }, found: [l] },
    })
  )

  return { inputLabel: 'nums = [1, 3, 5, 6], target = 2', steps }
}

/* 35. First and Last Position */
export function traceFirstLastPosition() {
  const nums = [5, 7, 7, 8, 8, 10]
  const target = 8
  const steps = []

  const run = (findFirst) => {
    let l = 0, r = nums.length - 1, ans = -1
    while (l <= r) {
      const mid = l + Math.floor((r - l) / 2)
      const hit = nums[mid] === target
      if (hit) ans = mid
      steps.push(
        makeStep({
          title: `${findFirst ? 'Find FIRST' : 'Find LAST'}: mid=${mid} (${nums[mid]})`,
          what: hit ? `Match! Save ans=${mid} and keep pushing ${findFirst ? 'LEFT' : 'RIGHT'}!` : 'Keep searching for target 8.',
          why: 'Do NOT stop at first match — bias left/right to guarantee O(log n)!',
          changed: `ans=${ans}, low=${l}, high=${r}`,
          observe: `Green marks best ${findFirst ? 'left' : 'right'} boundary seen so far.`,
          next: 'Continue until low > high.',
          vars: { pass: findFirst ? 'FIRST' : 'LAST', low: l, mid, high: r, ans },
          state: { renderer: 'array', items: nums, pointers: { L: l, M: mid, H: r }, active: [mid], found: ans >= 0 ? [ans] : [] },
        })
      )
      if (hit) { if (findFirst) r = mid - 1; else l = mid + 1 }
      else if (nums[mid] < target) l = mid + 1
      else r = mid - 1
    }
  }
  run(true)
  run(false)

  return { inputLabel: 'nums = [5, 7, 7, 8, 8, 10], target = 8', steps }
}

/* 36. Search in Rotated Sorted Array */
export function traceSearchRotated() {
  const nums = [4, 5, 6, 7, 0, 1, 2]
  const target = 0
  let l = 0, r = nums.length - 1
  const steps = []

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2)
    const leftSorted = nums[l] <= nums[mid]
    const hit = nums[mid] === target
    steps.push(
      makeStep({
        title: hit ? `Found ${target} at index ${mid}!` : `${leftSorted ? 'LEFT' : 'RIGHT'} half is sorted!`,
        what: hit ? `Target located at index ${mid}.` : `Check whether target ${target} lies inside sorted half [${leftSorted ? `${nums[l]}..${nums[mid]}` : `${nums[mid]}..${nums[r]}`}].`,
        why: 'Cutting any rotated sorted array ALWAYS leaves at least one cleanly sorted half!',
        changed: `L=${l}, M=${mid}, H=${r}`,
        observe: hit ? 'Exact target matched!' : 'Discard the impossible half immediately.',
        next: hit ? 'Done!' : 'Continue binary search.',
        vars: { L: l, M: mid, H: r, leftSorted: String(leftSorted), target },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { L: l, M: mid, H: r },
          selected: leftSorted ? Array.from({ length: mid - l + 1 }, (_, k) => l + k) : Array.from({ length: r - mid + 1 }, (_, k) => mid + k),
          found: hit ? [mid] : [],
        },
      })
    )
    if (hit) break
    if (leftSorted) {
      if (target >= nums[l] && target < nums[mid]) r = mid - 1
      else l = mid + 1
    } else {
      if (target > nums[mid] && target <= nums[r]) l = mid + 1
      else r = mid - 1
    }
  }

  return { inputLabel: 'nums = [4,5,6,7,0,1,2], target = 0', steps }
}

/* 37. Find Minimum in Rotated Sorted Array */
export function traceMinRotated() {
  const nums = [3, 4, 5, 1, 2]
  let l = 0, r = nums.length - 1
  const steps = []

  while (l < r) {
    const mid = l + Math.floor((r - l) / 2)
    const dropRight = nums[mid] > nums[r]
    steps.push(
      makeStep({
        title: dropRight ? `mid(${nums[mid]}) > right(${nums[r]}) → drop is RIGHT` : `mid(${nums[mid]}) <= right(${nums[r]}) → min at mid or LEFT`,
        what: dropRight ? `Set low = mid + 1 (${mid + 1}).` : `Keep mid as candidate: high = mid (${mid}).`,
        why: 'Never discard mid when nums[mid] <= nums[r] — mid itself might be the minimum!',
        changed: `L=${l}, M=${mid}, H=${r}`,
        observe: 'Converges directly to the rotation drop point.',
        next: 'Repeat while low < high.',
        vars: { L: l, M: mid, H: r },
        state: { renderer: 'array', items: nums, pointers: { L: l, M: mid, H: r }, active: [mid] },
      })
    )
    if (dropRight) l = mid + 1
    else r = mid
  }
  steps.push(
    makeStep({
      title: `Minimum Found: ${nums[l]} at index ${l}!`,
      what: `low == high == ${l}.`,
      why: 'O(log n) convergence complete.',
      changed: `ans = ${nums[l]}`,
      observe: 'Green marks the minimum element.',
      next: 'Complete!',
      vars: { minIndex: l, minValue: nums[l] },
      state: { renderer: 'array', items: nums, pointers: { ans: l }, found: [l] },
    })
  )

  return { inputLabel: 'nums = [3, 4, 5, 1, 2]', steps }
}

/* 38. Find Peak Element */
export function traceFindPeak() {
  const nums = [1, 2, 1, 3, 5, 6, 4]
  let l = 0, r = nums.length - 1
  const steps = []

  while (l < r) {
    const mid = l + Math.floor((r - l) / 2)
    const rising = nums[mid] < nums[mid + 1]
    steps.push(
      makeStep({
        title: rising ? `Slope RISING (${nums[mid]} < ${nums[mid + 1]}) → go RIGHT` : `Slope FALLING (${nums[mid]} > ${nums[mid + 1]}) → peak LEFT/MID`,
        what: rising ? `Climbing uphill guarantees a peak exists in [${mid + 1}..${r}].` : `Peak must lie in [${l}..${mid}].`,
        why: 'Binary search works on local slopes — array doesn’t need to be globally sorted!',
        changed: `L=${l}, M=${mid}, H=${r}`,
        observe: 'Always follow the uphill direction.',
        next: rising ? `low = ${mid + 1}` : `high = ${mid}`,
        vars: { L: l, M: mid, H: r, rising: String(rising) },
        state: { renderer: 'array', items: nums, mode: 'bars', pointers: { L: l, M: mid, H: r }, active: [mid, mid + 1] },
      })
    )
    if (rising) l = mid + 1
    else r = mid
  }
  steps.push(
    makeStep({
      title: `Peak Reached at index ${l} (value ${nums[l]})!`,
      what: 'Converged cleanly onto a valid local peak.',
      why: 'Strictly higher than both neighbors.',
      changed: `peak = ${l}`,
      observe: 'Green bar is a peak!',
      next: 'Complete!',
      vars: { peakIdx: l, peakVal: nums[l] },
      state: { renderer: 'array', items: nums, mode: 'bars', found: [l] },
    })
  )

  return { inputLabel: 'nums = [1, 2, 1, 3, 5, 6, 4]', steps }
}

/* 39. Sqrt(x) */
export function traceSqrtX() {
  const x = 10
  const candidates = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  let l = 1, r = 10, ans = 1
  const steps = []

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2)
    const ok = mid * mid <= x
    if (ok) ans = mid
    steps.push(
      makeStep({
        title: `Test mid=${mid}: ${mid}² = ${mid * mid} ${ok ? '<= 10 ✓' : '> 10 ✗'}`,
        what: ok ? `Valid! Save ans=${mid} and try larger.` : `Too big! Discard ${mid}..${r}.`,
        why: 'Searching answer range [1..x] directly in O(log x) time.',
        changed: `ans=${ans}, low=${l}, high=${r}`,
        observe: 'Green marks largest valid integer floor(√10).',
        next: 'Continue halving answer space.',
        vars: { x, low: l, mid, high: r, ans },
        state: {
          renderer: 'array',
          items: candidates,
          pointers: { L: l - 1, M: mid - 1, H: r - 1 },
          active: [mid - 1],
          found: [ans - 1],
        },
      })
    )
    if (ok) l = mid + 1
    else r = mid - 1
  }

  return { inputLabel: 'x = 10 (expected floor √10 = 3)', steps }
}

/* 40. Koko Eating Bananas */
export function traceKokoBananas() {
  const piles = [3, 6, 7, 11]
  const h = 8
  const speeds = Array.from({ length: 11 }, (_, i) => i + 1)
  let l = 1, r = 11, ans = 11
  const steps = []

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2)
    const hours = piles.reduce((s, p) => s + Math.ceil(p / mid), 0)
    const ok = hours <= h
    if (ok) ans = mid
    steps.push(
      makeStep({
        title: `Speed k=${mid} → takes ${hours}h (${ok ? 'OK ✓' : 'TOO SLOW ✗'})`,
        what: `Sum of ceil(pile / ${mid}) = ${hours} hours vs limit ${h}.`,
        why: 'Monotonic feasibility: [NO, NO, NO, YES, YES...] → binary search lands on FIRST YES!',
        changed: `ans=${ans}, low=${l}, high=${r}`,
        observe: 'Green highlights fastest valid minimal speed found.',
        next: ok ? 'Try slower speed (high = mid - 1).' : 'Try faster speed (low = mid + 1).',
        hinglish: 'Speed k pe time pe khatam? Haan toh aur dheere try karo!',
        vars: { speed: mid, hours, limit: h, feasible: String(ok), best: ans },
        state: {
          renderer: 'array',
          items: speeds,
          pointers: { L: l - 1, M: mid - 1, H: r - 1 },
          active: [mid - 1],
          found: [ans - 1],
        },
      })
    )
    if (ok) r = mid - 1
    else l = mid + 1
  }

  return { inputLabel: 'piles = [3, 6, 7, 11], h = 8', steps }
}

/* 41. Capacity To Ship Packages Within D Days */
export function traceShipPackages() {
  const weights = [1, 2, 3, 4, 5]
  const daysLimit = 3
  const caps = [5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
  let l = 5, r = 15, ans = 15
  const steps = []

  const neededDays = (cap) => {
    let d = 1, load = 0
    for (const w of weights) {
      if (load + w > cap) { d += 1; load = 0 }
      load += w
    }
    return d
  }

  while (l <= r) {
    const mid = l + Math.floor((r - l) / 2)
    const d = neededDays(mid)
    const ok = d <= daysLimit
    if (ok) ans = mid
    steps.push(
      makeStep({
        title: `Capacity=${mid} → needs ${d} days (${ok ? 'FITS ✓' : 'EXCEEDS ✗'})`,
        what: `Tight bounds start at low=max(weights)=5 up to high=sum(weights)=15.`,
        why: 'Greedy conveyor check verifies feasibility in O(n) inside binary search.',
        changed: `best=${ans}`,
        observe: 'Green marks smallest valid ship capacity.',
        next: ok ? 'Try smaller capacity.' : 'Increase capacity.',
        vars: { cap: mid, daysUsed: d, limit: daysLimit, bestCap: ans },
        state: {
          renderer: 'array',
          items: caps,
          pointers: { M: mid - 5 },
          active: [mid - 5],
          found: [ans - 5],
        },
      })
    )
    if (ok) r = mid - 1
    else l = mid + 1
  }

  return { inputLabel: 'weights = [1,2,3,4,5], days = 3', steps }
}

/* 42. Median of Two Sorted Arrays */
export function traceMedianTwoSorted() {
  const a = [1, 3, 8]
  const b = [7, 9, 10, 11]
  const m = a.length, n = b.length
  const half = Math.floor((m + n + 1) / 2)
  let l = 0, r = m
  const steps = []

  while (l <= r) {
    const c1 = l + Math.floor((r - l) / 2)
    const c2 = half - c1
    const l1 = c1 === 0 ? -Infinity : a[c1 - 1]
    const r1 = c1 === m ? Infinity : a[c1]
    const l2 = c2 === 0 ? -Infinity : b[c2 - 1]
    const r2 = c2 === n ? Infinity : b[c2]
    const ok = l1 <= r2 && l2 <= r1

    steps.push(
      makeStep({
        title: ok ? `Valid Partition Cut! Median = ${Math.max(l1, l2)}` : `Try cut1=${c1}, cut2=${c2}`,
        what: `Left1=${l1 === -Infinity ? '-∞' : l1} vs Right2=${r2 === Infinity ? '∞' : r2}; Left2=${l2 === -Infinity ? '-∞' : l2} vs Right1=${r1 === Infinity ? '∞' : r1}.`,
        why: 'We binary search only the smaller array without ever merging!',
        changed: `cut1=${c1}, cut2=${c2}`,
        observe: ok ? `Total left half holds (m+n+1)/2 = ${half} elements cleanly!` : 'Adjust partition cut left/right.',
        next: ok ? `Done! Odd total length → median = max(l1, l2) = ${Math.max(l1, l2)}.` : l1 > r2 ? 'Move cut1 left.' : 'Move cut1 right.',
        vars: { cut1: c1, cut2: c2, l1: String(l1), r2: String(r2), l2: String(l2), r1: String(r1) },
        state: {
          renderer: 'array',
          items: a,
          pointers: { cut: Math.min(a.length - 1, Math.max(0, c1 - 1)) },
          found: ok ? Array.from({ length: c1 }, (_, k) => k) : [],
          auxTitle: 'Second Array Partition (b)',
          auxEntries: b.map((v, idx) => ({ key: `b[${idx}]`, value: String(v), active: idx < c2 })),
        },
      })
    )
    if (ok) break
    if (l1 > r2) r = c1 - 1
    else l = c1 + 1
  }

  return { inputLabel: 'a = [1, 3, 8], b = [7, 9, 10, 11]', steps }
}
