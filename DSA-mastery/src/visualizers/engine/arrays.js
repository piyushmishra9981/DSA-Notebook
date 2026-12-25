import { makeStep } from './stepHelper.js'

/* 1. Two Sum — Hash Map Complement */
export function traceTwoSum() {
  const nums = [2, 7, 11, 15]
  const target = 9
  const map = {}
  const steps = []

  steps.push(
    makeStep({
      title: 'Start with empty Hash Map',
      what: `We want two indices whose values sum to target = ${target}.`,
      why: 'Hash Map lets us check for the missing partner in O(1) instead of rescanning the whole array.',
      changed: 'seen = {}, target = 9',
      observe: 'All array cells are unvisited; map is empty.',
      next: 'Inspect index i = 0 (value 2).',
      hinglish: 'Ek diary (seen map) kholi hai jisme har value ka index likhenge.',
      vars: { target, i: '-', need: '-', found: 'No' },
      state: { renderer: 'array', items: nums, pointers: {}, auxTitle: 'Hash Map (value → index)', auxEntries: [] },
    })
  )

  for (let i = 0; i < nums.length; i += 1) {
    const val = nums[i]
    const need = target - val
    const hit = Object.prototype.hasOwnProperty.call(map, need)

    if (hit) {
      const matchIdx = map[need]
      steps.push(
        makeStep({
          title: `Match Found at [${matchIdx}, ${i}]!`,
          what: `Current nums[${i}] = ${val}. Needed partner = ${target} - ${val} = ${need}. Found ${need} in map at index ${matchIdx}!`,
          why: 'Checking BEFORE inserting guarantees we never reuse the exact same element twice.',
          changed: `found = [${matchIdx}, ${i}]`,
          observe: `Both indices ${matchIdx} (value ${nums[matchIdx]}) and ${i} (value ${val}) highlight green!`,
          next: 'Algorithm complete — return [0, 1].',
          hinglish: `${need} diary mein pehle se index ${matchIdx} pe mil gaya — sidha answer!`,
          vars: { target, i, val, need, found: `[${matchIdx}, ${i}]` },
          state: {
            renderer: 'array',
            items: nums,
            pointers: { i },
            found: [matchIdx, i],
            auxTitle: 'Hash Map (value → index)',
            auxEntries: Object.entries(map).map(([k, v]) => ({ key: k, value: String(v), active: Number(k) === need })),
          },
        })
      )
      break
    }

    steps.push(
      makeStep({
        title: `Check need = ${need} (Miss)`,
        what: `At i = ${i}, value = ${val}. Missing partner is ${need}. It is NOT in the map yet.`,
        why: 'We record this value after checking so future elements can pair with it.',
        changed: `seen[${val}] = ${i}`,
        observe: `Entry (${val} → ${i}) is added to the Hash Map.`,
        next: `Move i to ${i + 1}.`,
        vars: { target, i, val, need, found: 'No' },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i },
          visited: Array.from({ length: i }, (_, k) => k),
          active: [i],
          auxTitle: 'Hash Map (value → index)',
          auxEntries: Object.entries({ ...map, [val]: i }).map(([k, v]) => ({
            key: k,
            value: String(v),
            active: Number(k) === val,
          })),
        },
      })
    )
    map[val] = i
  }

  return { inputLabel: 'nums = [2, 7, 11, 15], target = 9', steps }
}

/* 2. Contains Duplicate — Hash Set */
export function traceContainsDuplicate() {
  const nums = [1, 2, 3, 1]
  const seen = new Set()
  const steps = []

  steps.push(
    makeStep({
      title: 'Initialize empty Hash Set',
      what: 'Create an empty Hash Set to remember unique numbers we encounter.',
      why: 'Membership check takes O(1) average time.',
      changed: 'seen = {}',
      observe: 'Zero elements processed so far.',
      next: 'Scan index 0.',
      vars: { i: '-', duplicate: 'false', setSize: 0 },
      state: { renderer: 'array', items: nums, pointers: {}, auxTitle: 'Hash Set (seen)', auxEntries: [] },
    })
  )

  for (let i = 0; i < nums.length; i += 1) {
    const val = nums[i]
    if (seen.has(val)) {
      steps.push(
        makeStep({
          title: `Duplicate Detected: ${val}!`,
          what: `nums[${i}] = ${val} is ALREADY inside the Hash Set!`,
          why: 'We can stop early the instant a repeat appears.',
          changed: 'duplicate = true',
          observe: `Value ${val} glows green/matched because seen already contains it.`,
          next: 'Return true immediately.',
          hinglish: 'Ye number pehle bhi aaya tha — turant true return!',
          vars: { i, val, duplicate: 'true', setSize: seen.size },
          state: {
            renderer: 'array',
            items: nums,
            pointers: { i },
            found: [nums.indexOf(val), i],
            auxTitle: 'Hash Set (seen)',
            auxEntries: [...seen].map((k) => ({ key: String(k), value: 'seen', active: k === val })),
          },
        })
      )
      break
    }

    seen.add(val)
    steps.push(
      makeStep({
        title: `Insert ${val} into Set`,
        what: `nums[${i}] = ${val} was not in seen, so we insert it.`,
        why: 'Remembers value for instant future duplicate checks.',
        changed: `seen.add(${val})`,
        observe: `Hash Set now holds { ${[...seen].join(', ')} }.`,
        next: `Move to index ${i + 1}.`,
        vars: { i, val, duplicate: 'false', setSize: seen.size },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i },
          visited: Array.from({ length: i }, (_, k) => k),
          active: [i],
          auxTitle: 'Hash Set (seen)',
          auxEntries: [...seen].map((k) => ({ key: String(k), value: 'seen', active: k === val })),
        },
      })
    )
  }

  return { inputLabel: 'nums = [1, 2, 3, 1]', steps }
}

/* 3. Best Time to Buy & Sell Stock */
export function traceBuySellStock() {
  const prices = [7, 1, 5, 3, 6, 4]
  let minPrice = Infinity
  let minIdx = 0
  let maxProfit = 0
  let bestBuy = 0
  let bestSell = 0
  const steps = []

  for (let i = 0; i < prices.length; i += 1) {
    const p = prices[i]
    let note
    if (p < minPrice) {
      minPrice = p
      minIdx = i
      note = `New lowest buy price found: ${minPrice} at day ${i}!`
    } else {
      const profit = p - minPrice
      if (profit > maxProfit) {
        maxProfit = profit
        bestBuy = minIdx
        bestSell = i
        note = `Selling today gives new best profit: ${p} - ${minPrice} = ${profit}!`
      } else {
        note = `Profit today (${p} - ${minPrice} = ${profit}) does not beat best (${maxProfit}).`
      }
    }

    steps.push(
      makeStep({
        title: `Day ${i}: Price = ${p}`,
        what: note,
        why: 'We must buy strictly BEFORE selling, so we compare today only with earlier minPrice.',
        changed: `minPrice=${minPrice}, maxProfit=${maxProfit}`,
        observe: `Bars represent daily stock prices; green highlights best buy→sell pair.`,
        next: i < prices.length - 1 ? `Check Day ${i + 1}.` : `Done! Best profit = ${maxProfit}.`,
        hinglish: 'Aaj bechne ka best profit tabhi milega jab pichle sabse saste din khareeda ho.',
        vars: { day: i, price: p, minPrice, maxProfit },
        state: {
          renderer: 'array',
          items: prices,
          mode: 'bars',
          pointers: { day: i, min: minIdx },
          active: [i],
          found: maxProfit > 0 ? [bestBuy, bestSell] : [],
          visited: Array.from({ length: i }, (_, k) => k),
        },
      })
    )
  }

  return { inputLabel: 'prices = [7, 1, 5, 3, 6, 4]', steps }
}

/* 4. Kadane's Algorithm — Maximum Subarray */
export function traceKadane() {
  const nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]
  let curr = nums[0]
  let best = nums[0]
  let start = 0
  let bestStart = 0
  let bestEnd = 0
  const steps = [
    makeStep({
      title: 'Initialize with index 0',
      what: `Set curr = ${nums[0]} and best = ${nums[0]}.`,
      why: 'Never start best at 0 in case all numbers are negative!',
      changed: `curr=${curr}, best=${best}`,
      observe: 'Subarray [0..0] starts highlighted.',
      next: 'Decide extend vs restart at index 1.',
      vars: { i: 0, curr, best },
      state: {
        renderer: 'array',
        items: nums,
        pointers: { i: 0 },
        selected: [0],
        found: [0],
      },
    }),
  ]

  for (let i = 1; i < nums.length; i += 1) {
    const x = nums[i]
    const restarted = x > curr + x
    if (restarted) {
      curr = x
      start = i
    } else {
      curr += x
    }
    if (curr > best) {
      best = curr
      bestStart = start
      bestEnd = i
    }
    const currRange = Array.from({ length: i - start + 1 }, (_, k) => start + k)
    const bestRange = Array.from({ length: bestEnd - bestStart + 1 }, (_, k) => bestStart + k)

    steps.push(
      makeStep({
        title: restarted ? `i=${i}: Restart Fresh at ${x}` : `i=${i}: Extend Streak (+${x})`,
        what: restarted
          ? `Previous sum dragged ${x} down, so restart subarray at index ${i} (curr = ${curr}).`
          : `Adding ${x} gives curr = ${curr}, better than starting alone.`,
        why: "Kadane's choice: max(nums[i], curr + nums[i]).",
        changed: `curr=${curr}, best=${best}`,
        observe: `Blue shows current streak; green marks best subarray [${bestStart}..${bestEnd}] (sum ${best}).`,
        next: i < nums.length - 1 ? `Check index ${i + 1}.` : `Done! Max sum = ${best}.`,
        hinglish: restarted
          ? 'Pichla total bojha ban raha tha — chhod kar fresh start le liya!'
          : 'Pichla total madad kar raha hai — streak ko aage badhaya!',
        vars: { i, val: x, decision: restarted ? 'RESTART' : 'EXTEND', curr, best },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i, s: start },
          selected: currRange,
          found: bestRange,
        },
      })
    )
  }

  return { inputLabel: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]', steps }
}

/* 5. Boyer-Moore Majority Element */
export function traceMajorityElement() {
  const nums = [2, 2, 1, 1, 1, 2, 2]
  let candidate = 0
  let count = 0
  const steps = []

  for (let i = 0; i < nums.length; i += 1) {
    const x = nums[i]
    let reason
    if (count === 0) {
      candidate = x
      count = 1
      reason = `Count was 0, so pick new candidate = ${x} with count = 1.`
    } else if (x === candidate) {
      count += 1
      reason = `Matches candidate ${candidate}, so vote count increases to ${count}.`
    } else {
      count -= 1
      reason = `${x} cancels one vote of ${candidate}, dropping count to ${count}.`
    }

    steps.push(
      makeStep({
        title: `i=${i}: Read ${x}`,
        what: reason,
        why: 'Cancelling differing pairs leaves the > n/2 majority element standing.',
        changed: `candidate=${candidate}, count=${count}`,
        observe: `Watch count bounce as opposite elements cancel each other.`,
        next: i < nums.length - 1 ? `Inspect index ${i + 1}.` : `Final winner: ${candidate}!`,
        hinglish: 'Alag-alag votes ek dusre ko kaat dete hain; majority end mein bachi rehti hai.',
        vars: { i, val: x, candidate, count },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i },
          active: [i],
          visited: Array.from({ length: i }, (_, k) => k),
          found: i === nums.length - 1 ? nums.map((v, idx) => (v === candidate ? idx : -1)).filter((v) => v >= 0) : [],
        },
      })
    )
  }

  return { inputLabel: 'nums = [2, 2, 1, 1, 1, 2, 2]', steps }
}

/* 6. Missing Number — XOR */
export function traceMissingNumber() {
  const nums = [3, 0, 1]
  const n = nums.length
  let ans = n
  const steps = [
    makeStep({
      title: `Seed ans = n (${n})`,
      what: `Range [0..${n}] has ${n + 1} numbers, while loop indices cover [0..${n - 1}]. Start ans = ${n}.`,
      why: 'XOR cancels every matching pair (a ^ a = 0), leaving only the missing value.',
      changed: `ans = ${ans}`,
      observe: 'Wait for each pair (i ^ nums[i]) to cancel matches.',
      next: 'Start XOR loop at i = 0.',
      vars: { n, i: '-', ans },
      state: { renderer: 'array', items: nums, pointers: {} },
    }),
  ]

  for (let i = 0; i < n; i += 1) {
    const before = ans
    ans = ans ^ i ^ nums[i]
    steps.push(
      makeStep({
        title: `XOR with index ${i} and value ${nums[i]}`,
        what: `ans = ${before} ^ ${i} ^ ${nums[i]} = ${ans}.`,
        why: 'Every value appearing in both indices and array pairs up and turns to 0.',
        changed: `ans: ${before} → ${ans}`,
        observe: `Running XOR stays clean with zero overflow risk.`,
        next: i < n - 1 ? `Process i = ${i + 1}.` : `Missing number is ${ans}!`,
        vars: { n, i, 'nums[i]': nums[i], ans },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i },
          active: [i],
          visited: Array.from({ length: i }, (_, k) => k),
        },
      })
    )
  }

  return { inputLabel: 'nums = [3, 0, 1]', steps }
}

/* 7. Find the Duplicate Number — Floyd on Array */
export function traceDuplicateNumber() {
  const nums = [1, 3, 4, 2, 2]
  const steps = []
  let slow = nums[0]
  let fast = nums[0]

  steps.push(
    makeStep({
      title: 'Start Phase 1: Cycle Detection',
      what: `Treat i → nums[i] as a linked list. Start slow = fast = nums[0] = ${slow}.`,
      why: 'Duplicate value means two indices point to the same target → guaranteed cycle!',
      changed: `slow=${slow}, fast=${fast}`,
      observe: 'Pointers hop across array values instead of +1 steps.',
      next: 'Move slow 1 hop, fast 2 hops.',
      vars: { phase: 1, slow, fast },
      state: { renderer: 'array', items: nums, pointers: { s: slow, f: fast }, active: [slow] },
    })
  )

  for (let guard = 0; guard < 10; guard += 1) {
    slow = nums[slow]
    fast = nums[nums[fast]]
    steps.push(
      makeStep({
        title: slow === fast ? `Collision at value ${slow}!` : 'Hop slow (1×) and fast (2×)',
        what: `slow moved to ${slow}; fast jumped to ${fast}.`,
        why: 'Inside the cycle, fast closes the gap by 1 hop each turn.',
        changed: `slow=${slow}, fast=${fast}`,
        observe: slow === fast ? 'Both pointers meet inside the cycle!' : 'Keep hopping until collision.',
        next: slow === fast ? 'Begin Phase 2: reset slow to nums[0].' : 'Next hop.',
        vars: { phase: 1, slow, fast },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { s: slow, f: fast },
          selected: [slow, fast],
          found: slow === fast ? [slow] : [],
        },
      })
    )
    if (slow === fast) break
  }

  slow = nums[0]
  steps.push(
    makeStep({
      title: 'Start Phase 2: Find Entry',
      what: `Reset slow = nums[0] = ${slow}, keep fast at ${fast}.`,
      why: 'Distance from start to entry equals distance from collision to entry!',
      changed: `slow=${slow}`,
      observe: 'Now both pointers move at equal 1× speed.',
      next: 'Step both until slow == fast.',
      vars: { phase: 2, slow, fast },
      state: { renderer: 'array', items: nums, pointers: { s: slow, f: fast }, active: [slow, fast] },
    })
  )

  for (let guard = 0; guard < 10 && slow !== fast; guard += 1) {
    slow = nums[slow]
    fast = nums[fast]
    steps.push(
      makeStep({
        title: slow === fast ? `Duplicate Found: ${slow}!` : 'Step both 1×',
        what: `slow = ${slow}, fast = ${fast}.`,
        why: 'Meeting point is the exact cycle entry = repeated value.',
        changed: `slow=${slow}, fast=${fast}`,
        observe: slow === fast ? `Value ${slow} is the duplicate!` : 'Approaching cycle entrance.',
        next: slow === fast ? 'Done!' : 'Continue stepping.',
        vars: { phase: 2, slow, fast },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { s: slow, f: fast },
          found: slow === fast ? [slow] : [],
        },
      })
    )
  }

  return { inputLabel: 'nums = [1, 3, 4, 2, 2]', steps }
}

/* 8. Move Zeroes — Read / Write Swap */
export function traceMoveZeroes() {
  const arr = [0, 1, 0, 3, 12]
  let w = 0
  const steps = []

  for (let r = 0; r < arr.length; r += 1) {
    const swapped = arr[r] !== 0
    if (swapped) {
      ;[arr[w], arr[r]] = [arr[r], arr[w]]
      steps.push(
        makeStep({
          title: `Non-zero ${arr[w]} → swap to write=${w}`,
          what: `Read index ${r} found non-zero; swapped with write=${w} and incremented write.`,
          why: 'Compacts non-zero values in original relative order with O(1) space.',
          changed: `write: ${w} → ${w + 1}`,
          observe: `Everything before index ${w + 1} is clean non-zero!`,
          next: r < arr.length - 1 ? `Check read = ${r + 1}.` : 'All zeroes pushed to end!',
          vars: { read: r, write: w + 1, swapped: 'Yes' },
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
          title: `Zero at read=${r} → skip`,
          what: `arr[${r}] is 0, so leave write at ${w} and advance read.`,
          why: 'Zeroes naturally get pushed behind non-zero swaps.',
          changed: `read = ${r}`,
          observe: 'write waits at the first open slot for a non-zero.',
          next: r < arr.length - 1 ? `Check read = ${r + 1}.` : 'Done!',
          vars: { read: r, write: w, swapped: String(swapped) },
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

  return { inputLabel: 'nums = [0, 1, 0, 3, 12]', steps }
}

/* 9. Remove Duplicates from Sorted Array */
export function traceRemoveDuplicates() {
  const arr = [0, 0, 1, 1, 2, 3, 3]
  let w = 0
  const steps = []

  for (let r = 1; r < arr.length; r += 1) {
    if (arr[r] !== arr[w]) {
      w += 1
      arr[w] = arr[r]
      steps.push(
        makeStep({
          title: `New Unique Value ${arr[w]}`,
          what: `arr[${r}] != arr[${w - 1}], so advance write to ${w} and copy ${arr[w]}.`,
          why: 'Sorted order groups identical values together.',
          changed: `write = ${w}, k = ${w + 1}`,
          observe: `Green front [0..${w}] holds unique values.`,
          next: r < arr.length - 1 ? `Scan r = ${r + 1}.` : `Done! Return k = ${w + 1}.`,
          vars: { read: r, write: w, uniqueCount: w + 1 },
          state: {
            renderer: 'array',
            items: [...arr],
            pointers: { w, r },
            found: Array.from({ length: w + 1 }, (_, k) => k),
          },
        })
      )
    } else {
      steps.push(
        makeStep({
          title: `Duplicate ${arr[r]} skipped`,
          what: `arr[${r}] equals last unique arr[${w}], so skip it.`,
          why: 'Only distinct values advance write.',
          changed: `read = ${r}`,
          observe: 'write holds steady.',
          next: r < arr.length - 1 ? `Scan r = ${r + 1}.` : `Done! Return k = ${w + 1}.`,
          vars: { read: r, write: w, uniqueCount: w + 1 },
          state: {
            renderer: 'array',
            items: [...arr],
            pointers: { w, r },
            active: [r],
            found: Array.from({ length: w + 1 }, (_, k) => k),
          },
        })
      )
    }
  }

  return { inputLabel: 'nums = [0, 0, 1, 1, 2, 3, 3]', steps }
}

/* 10. Merge Sorted Array (Backward Fill) */
export function traceMergeSortedArray() {
  const nums1 = [1, 2, 3, 0, 0, 0]
  const nums2 = [2, 5, 6]
  let i = 2
  let j = 2
  let write = 5
  const steps = []

  steps.push(
    makeStep({
      title: 'Start at the BACK of both arrays',
      what: 'Set i=2 (nums1), j=2 (nums2), write=5 (empty end slot of nums1).',
      why: 'Merging backward avoids overwriting unread elements inside nums1!',
      changed: 'i=2, j=2, write=5',
      observe: 'Trailing zeroes are safe buffer space.',
      next: 'Place largest remaining value at write=5.',
      hinglish: 'Aage se likhoge toh data overwrite ho jayega — peeche se bharo!',
      vars: { i, j, write, nums2: '[2,5,6]' },
      state: { renderer: 'array', items: [...nums1], pointers: { i, write } },
    })
  )

  while (j >= 0) {
    const pick1 = i >= 0 && nums1[i] > nums2[j]
    if (pick1) {
      nums1[write] = nums1[i]
      steps.push(
        makeStep({
          title: `Place nums1[${i}]=${nums1[i]} at write=${write}`,
          what: `nums1[${i}] (${nums1[i]}) > nums2[${j}] (${nums2[j]}), so copy ${nums1[i]} backward.`,
          why: 'Largest unplaced value fills the back slot.',
          changed: `nums1[${write}]=${nums1[i]}, i=${i - 1}, write=${write - 1}`,
          observe: 'Green suffix is finalized in sorted order.',
          next: 'Continue while j >= 0.',
          vars: { i: i - 1, j, write: write - 1, picked: `nums1:${nums1[i]}` },
          state: {
            renderer: 'array',
            items: [...nums1],
            pointers: { i: Math.max(0, i), write },
            found: Array.from({ length: 6 - write }, (_, k) => write + k),
          },
        })
      )
      i -= 1
    } else {
      nums1[write] = nums2[j]
      steps.push(
        makeStep({
          title: `Place nums2[${j}]=${nums2[j]} at write=${write}`,
          what: `Copied ${nums2[j]} from nums2 into nums1[${write}].`,
          why: 'Keeps merged suffix strictly sorted.',
          changed: `nums1[${write}]=${nums2[j]}, j=${j - 1}, write=${write - 1}`,
          observe: 'Remaining nums1 front stays safe and untouched.',
          next: j > 0 ? 'Continue merging.' : 'Done! All nums2 elements merged.',
          vars: { i, j: j - 1, write: write - 1, picked: `nums2:${nums2[j]}` },
          state: {
            renderer: 'array',
            items: [...nums1],
            pointers: { ...(i >= 0 ? { i } : {}), write },
            found: Array.from({ length: 6 - write }, (_, k) => write + k),
          },
        })
      )
      j -= 1
    }
    write -= 1
  }

  return { inputLabel: 'nums1 = [1,2,3,0,0,0], nums2 = [2,5,6]', steps }
}

/* 11. Rotate Array — Triple Reverse */
export function traceRotateArray() {
  const arr = [1, 2, 3, 4, 5, 6, 7]
  const k = 3
  const rev = (l, r) => {
    while (l < r) {
      ;[arr[l], arr[r]] = [arr[r], arr[l]]
      l += 1
      r -= 1
    }
  }
  const steps = [
    makeStep({
      title: 'Original Array (k = 3)',
      what: 'Goal: shift right by 3 so [5,6,7] wraps to the front.',
      why: 'Triple Reverse rotates in O(n) time and O(1) space!',
      changed: 'k = 3 % 7 = 3',
      observe: 'Original order [1..7].',
      next: 'Step 1: reverse entire array [0..6].',
      vars: { step: 0, k },
      state: { renderer: 'array', items: [...arr], pointers: { l: 0, r: 6 } },
    }),
  ]

  rev(0, 6)
  steps.push(
    makeStep({
      title: 'Reverse 1: Entire Array [0..6]',
      what: 'Flipped entire array so tail [5,6,7] jumps to front as [7,6,5].',
      why: 'Both halves are now in the right ZONE, just reversed internally.',
      changed: 'reversed [0..6]',
      observe: '[7,6,5] sits at front, [4,3,2,1] at back.',
      next: 'Step 2: reverse first k elements [0..2].',
      vars: { step: 1, k },
      state: { renderer: 'array', items: [...arr], selected: [0, 1, 2, 3, 4, 5, 6] },
    })
  )

  rev(0, k - 1)
  steps.push(
    makeStep({
      title: 'Reverse 2: First K Elements [0..2]',
      what: 'Fixed internal order of first chunk: [7,6,5] → [5,6,7].',
      why: 'First 3 positions are now finalized!',
      changed: 'reversed [0..2]',
      observe: 'Green prefix [5,6,7] is exact final answer!',
      next: 'Step 3: reverse remaining chunk [3..6].',
      vars: { step: 2, k },
      state: { renderer: 'array', items: [...arr], found: [0, 1, 2], selected: [3, 4, 5, 6] },
    })
  )

  rev(k, 6)
  steps.push(
    makeStep({
      title: 'Reverse 3: Tail Chunk [3..6] — Done!',
      what: 'Fixed internal order of tail: [4,3,2,1] → [1,2,3,4].',
      why: 'Zero extra array memory used!',
      changed: 'reversed [3..6]',
      observe: 'Final rotated array: [5, 6, 7, 1, 2, 3, 4]!',
      next: 'Complete!',
      vars: { step: 3, k },
      state: { renderer: 'array', items: [...arr], found: [0, 1, 2, 3, 4, 5, 6] },
    })
  )

  return { inputLabel: 'nums = [1,2,3,4,5,6,7], k = 3', steps }
}

/* 12. Single Number — XOR */
export function traceSingleNumber() {
  const nums = [4, 1, 2, 1, 2]
  let ans = 0
  const steps = []

  for (let i = 0; i < nums.length; i += 1) {
    const before = ans
    ans ^= nums[i]
    steps.push(
      makeStep({
        title: `i=${i}: ans = ${before} ^ ${nums[i]} = ${ans}`,
        what: `XORed nums[${i}] (${nums[i]}) into running accumulator.`,
        why: 'Duplicates cancel automatically (1^1=0, 2^2=0).',
        changed: `ans: ${before} → ${ans}`,
        observe: i === nums.length - 1 ? `Surviving value ${ans} is the unique element!` : 'Watch twins wipe each other out.',
        next: i < nums.length - 1 ? `Process index ${i + 1}.` : `Done! Single number = ${ans}.`,
        vars: { i, val: nums[i], ans },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i },
          active: [i],
          found: i === nums.length - 1 ? [0] : [],
        },
      })
    )
  }

  return { inputLabel: 'nums = [4, 1, 2, 1, 2]', steps }
}

/* 13. Sort Colors — Dutch National Flag */
export function traceSortColors() {
  const arr = [2, 0, 2, 1, 1, 0]
  let low = 0
  let mid = 0
  let high = arr.length - 1
  const steps = []

  steps.push(
    makeStep({
      title: 'Initialize 3 Partition Pointers',
      what: 'low=0 (0s boundary), mid=0 (scanner), high=5 (2s boundary).',
      why: 'Sorts 0s, 1s, and 2s in ONE single pass with O(1) space.',
      changed: 'low=0, mid=0, high=5',
      observe: '[mid..high] is the unknown region waiting to be classified.',
      next: 'Inspect arr[mid].',
      vars: { low, mid, high },
      state: { renderer: 'array', items: [...arr], pointers: { low, mid, high } },
    })
  )

  while (mid <= high) {
    const val = arr[mid]
    if (val === 0) {
      ;[arr[low], arr[mid]] = [arr[mid], arr[low]]
      steps.push(
        makeStep({
          title: `Found 0 → swap low(${low}) & mid(${mid})`,
          what: `Placed 0 into left zone and advanced both low and mid.`,
          why: 'Value swapped back from low is guaranteed to be 1 (already checked).',
          changed: `low=${low + 1}, mid=${mid + 1}`,
          observe: 'Left 0s region grows cleanly.',
          next: 'Continue while mid <= high.',
          vars: { val, low: low + 1, mid: mid + 1, high },
          state: {
            renderer: 'array',
            items: [...arr],
            pointers: { low: low + 1, mid: mid + 1, high },
            found: Array.from({ length: low + 1 }, (_, k) => k),
          },
        })
      )
      low += 1
      mid += 1
    } else if (val === 1) {
      steps.push(
        makeStep({
          title: `Found 1 → keep & advance mid`,
          what: `1 already belongs in the middle zone, so simply move mid++.`,
          why: 'Zero swaps needed for 1s.',
          changed: `mid=${mid + 1}`,
          observe: 'Middle 1s zone expands automatically.',
          next: 'Continue.',
          vars: { val, low, mid: mid + 1, high },
          state: {
            renderer: 'array',
            items: [...arr],
            pointers: { low, mid: mid + 1, high },
            selected: [mid],
          },
        })
      )
      mid += 1
    } else {
      ;[arr[mid], arr[high]] = [arr[high], arr[mid]]
      steps.push(
        makeStep({
          title: `Found 2 → swap mid(${mid}) & high(${high})`,
          what: `Sent 2 to right zone and decremented high ONLY (mid stays!).`,
          why: 'Element swapped back from high was UNSEEN — mid must inspect it next!',
          changed: `high=${high - 1} (mid stays ${mid})`,
          observe: 'Right 2s region grows cleanly.',
          next: 'Re-check new value at mid.',
          hinglish: 'high se jo naya value aaya wo check nahi hua — isliye mid aage mat badhana!',
          vars: { val, low, mid, high: high - 1 },
          state: {
            renderer: 'array',
            items: [...arr],
            pointers: { low, mid, high: high - 1 },
            active: [mid],
            visited: Array.from({ length: arr.length - high }, (_, k) => high + k),
          },
        })
      )
      high -= 1
    }
  }

  return { inputLabel: 'nums = [2, 0, 2, 1, 1, 0]', steps }
}

/* 14. Product of Array Except Self */
export function traceProductExceptSelf() {
  const nums = [1, 2, 3, 4]
  const ans = [1, 1, 1, 1]
  const steps = []
  let leftProd = 1

  for (let i = 0; i < nums.length; i += 1) {
    ans[i] = leftProd
    steps.push(
      makeStep({
        title: `Left Pass i=${i}: ans[${i}] = ${leftProd}`,
        what: `Stored product of elements strictly to the LEFT of index ${i}.`,
        why: 'Avoids division completely (works safely even with zeroes!).',
        changed: `ans[${i}]=${leftProd}, leftProd=${leftProd * nums[i]}`,
        observe: `Output array so far: [${ans.join(', ')}].`,
        next: i < 3 ? `Multiply leftProd by ${nums[i]} and move right.` : 'Start Right (suffix) pass!',
        vars: { pass: 'Left', i, leftProd: leftProd * nums[i], ans: `[${ans.join(',')}]` },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i },
          selected: [i],
          auxTitle: 'Output Array (ans)',
          auxEntries: ans.map((v, idx) => ({ key: `ans[${idx}]`, value: String(v), active: idx === i })),
        },
      })
    )
    leftProd *= nums[i]
  }

  let rightProd = 1
  for (let i = nums.length - 1; i >= 0; i -= 1) {
    ans[i] *= rightProd
    steps.push(
      makeStep({
        title: `Right Pass i=${i}: multiply by ${rightProd} → ${ans[i]}`,
        what: `Multiplied prefix product by suffix product ${rightProd}.`,
        why: 'Left product × Right product = product of everything except self!',
        changed: `ans[${i}]=${ans[i]}, rightProd=${rightProd * nums[i]}`,
        observe: `Output array: [${ans.join(', ')}].`,
        next: i > 0 ? `Move left to index ${i - 1}.` : 'Done! Output complete.',
        vars: { pass: 'Right', i, rightProd: rightProd * nums[i], ans: `[${ans.join(',')}]` },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i },
          found: Array.from({ length: nums.length - i }, (_, k) => i + k),
          auxTitle: 'Output Array (ans)',
          auxEntries: ans.map((v, idx) => ({ key: `ans[${idx}]`, value: String(v), active: idx === i })),
        },
      })
    )
    rightProd *= nums[i]
  }

  return { inputLabel: 'nums = [1, 2, 3, 4]', steps }
}

/* 15. Longest Consecutive Sequence */
export function traceLongestConsecutive() {
  const nums = [100, 4, 200, 1, 3, 2]
  const set = new Set(nums)
  let best = 0
  const steps = []

  for (const num of set) {
    if (set.has(num - 1)) {
      steps.push(
        makeStep({
          title: `Skip ${num} (${num - 1} exists)`,
          what: `${num} is inside the middle of a sequence — skip starting here.`,
          why: 'Starting ONLY at true heads (where num-1 is absent) guarantees O(n) total work!',
          changed: `skip ${num}`,
          observe: 'Avoids redundant inner while loops.',
          next: 'Check next unique value.',
          vars: { num, isStart: 'No', best },
          state: { renderer: 'array', items: nums, active: [nums.indexOf(num)] },
        })
      )
    } else {
      let curr = num
      let streak = 1
      const seq = [num]
      while (set.has(curr + 1)) {
        curr += 1
        streak += 1
        seq.push(curr)
      }
      best = Math.max(best, streak)
      steps.push(
        makeStep({
          title: `Sequence Start at ${num} → length ${streak}!`,
          what: `${num - 1} is absent! Expand upward: [${seq.join(' → ')}].`,
          why: 'Every consecutive chain is walked exactly ONCE.',
          changed: `best = ${best}`,
          observe: `Green highlights the consecutive sequence [${seq.join(', ')}].`,
          next: 'Check remaining set entries.',
          vars: { num, isStart: 'Yes', streak, best },
          state: {
            renderer: 'array',
            items: nums,
            found: seq.map((v) => nums.indexOf(v)),
          },
        })
      )
    }
  }

  return { inputLabel: 'nums = [100, 4, 200, 1, 3, 2]', steps }
}

/* 16. Subarray Sum Equals K */
export function traceSubarraySumK() {
  const nums = [1, 2, -1, 2, 1]
  const k = 3
  const map = { 0: 1 }
  let sum = 0
  let count = 0
  const steps = [
    makeStep({
      title: 'Seed prefixMap[0] = 1',
      what: `Target k = ${k}. Start sum = 0, count = 0, and map = {0: 1}.`,
      why: 'map[0]=1 lets subarrays starting directly from index 0 count properly.',
      changed: 'map[0] = 1',
      observe: 'Negative numbers exist — sliding window fails, prefix map shines!',
      next: 'Start scanning index 0.',
      hinglish: 'Negative number ho toh sliding window fail! Prefix sum + HashMap sab handle karta hai.',
      vars: { k, sum, count },
      state: {
        renderer: 'array',
        items: nums,
        auxTitle: 'Prefix Sum Counts',
        auxEntries: [{ key: '0', value: '1', active: true }],
      },
    }),
  ]

  for (let i = 0; i < nums.length; i += 1) {
    sum += nums[i]
    const need = sum - k
    const hits = map[need] || 0
    count += hits
    map[sum] = (map[sum] || 0) + 1

    steps.push(
      makeStep({
        title: hits > 0 ? `i=${i}: Found ${hits} subarray(s)!` : `i=${i}: Running sum = ${sum}`,
        what: `sum = ${sum}. Look up (sum - k) = ${need} in map → ${hits} hit(s). Add to count (${count}).`,
        why: 'Earlier prefix equal to sum - k means the slice right after it sums exactly to k.',
        changed: `sum=${sum}, count=${count}, map[${sum}]=${map[sum]}`,
        observe: hits > 0 ? `Match found! Total count is now ${count}.` : `Recorded prefix ${sum}.`,
        next: i < nums.length - 1 ? `Check index ${i + 1}.` : `Done! Total subarrays = ${count}.`,
        vars: { i, sum, need, hits, count },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i },
          active: hits > 0 ? [] : [i],
          found: hits > 0 ? [i] : [],
          auxTitle: 'Prefix Sum Counts',
          auxEntries: Object.entries(map).map(([key, value]) => ({
            key,
            value: String(value),
            active: Number(key) === need || Number(key) === sum,
          })),
        },
      })
    )
  }

  return { inputLabel: 'nums = [1, 2, -1, 2, 1], k = 3', steps }
}

/* 17. Maximum Product Subarray */
export function traceMaxProduct() {
  const nums = [2, 3, -2, 4, -1]
  let maxP = nums[0]
  let minP = nums[0]
  let ans = nums[0]
  const steps = [
    makeStep({
      title: 'Track BOTH maxP and minP',
      what: `Start maxP=${maxP}, minP=${minP}, ans=${ans}.`,
      why: 'A huge negative minP flips into a huge positive maxP if multiplied by another negative!',
      changed: `maxP=${maxP}, minP=${minP}`,
      observe: 'Both variables track ending products at index i.',
      next: 'Process index 1.',
      vars: { i: 0, maxP, minP, ans },
      state: { renderer: 'array', items: nums, pointers: { i: 0 }, selected: [0] },
    }),
  ]

  for (let i = 1; i < nums.length; i += 1) {
    const x = nums[i]
    let swapped = false
    if (x < 0) {
      ;[maxP, minP] = [minP, maxP]
      swapped = true
    }
    maxP = Math.max(x, maxP * x)
    minP = Math.min(x, minP * x)
    ans = Math.max(ans, maxP)

    steps.push(
      makeStep({
        title: swapped ? `i=${i}: Negative ${x} flips max/min!` : `i=${i}: Multiply by ${x}`,
        what: swapped
          ? `Swapped maxP & minP before multiplying by ${x}. New maxP=${maxP}, minP=${minP}.`
          : `Updated maxP=${maxP}, minP=${minP}.`,
        why: 'Keeping minP ensures negative × negative opportunities are never lost.',
        changed: `maxP=${maxP}, minP=${minP}, ans=${ans}`,
        observe: `Best product so far is ${ans}.`,
        next: i < nums.length - 1 ? `Check index ${i + 1}.` : `Done! Max product = ${ans}.`,
        vars: { i, val: x, swapped: swapped ? 'Yes' : 'No', maxP, minP, ans },
        state: {
          renderer: 'array',
          items: nums,
          pointers: { i },
          active: [i],
          found: ans === maxP ? [i] : [],
        },
      })
    )
  }

  return { inputLabel: 'nums = [2, 3, -2, 4, -1]', steps }
}

/* 18. Set Matrix Zeroes */
export function traceSetMatrixZeroes() {
  const mat = [
    [1, 1, 1],
    [1, 0, 1],
    [1, 1, 1],
  ]
  const clone = (m) => m.map((r) => [...r])
  const steps = [
    makeStep({
      title: 'Original 3×3 Matrix',
      what: 'Spot original zeroes before modifying any cells.',
      why: 'Zeroing immediately would falsely wipe out unrelated rows and columns.',
      changed: 'Initial scan',
      observe: 'Cell (1,1) contains the only original 0.',
      next: 'Mark row 1 and col 1 headers (row 0 / col 0) with 0.',
      vars: { rows: 3, cols: 3, phase: 'Init' },
      state: { renderer: 'matrix', matrix: clone(mat), active: ['1,1'] },
    }),
  ]

  mat[1][0] = 0
  mat[0][1] = 0
  steps.push(
    makeStep({
      title: 'Write In-Place Markers on Row 0 & Col 0',
      what: 'Cell (1,1)==0 → mark matrix[1][0] = 0 and matrix[0][1] = 0.',
      why: 'Reusing first row & column keeps extra space strictly O(1)!',
      changed: 'mat[1][0]=0, mat[0][1]=0',
      observe: 'Amber markers show which row and column will be cleared.',
      next: 'Sweep inner cells and apply zeroes based on markers.',
      vars: { phase: 'Mark', markerRow: 1, markerCol: 1 },
      state: { renderer: 'matrix', matrix: clone(mat), selected: ['1,0', '0,1'], active: ['1,1'] },
    })
  )

  for (let r = 0; r < 3; r += 1) {
    for (let c = 0; c < 3; c += 1) {
      if (r === 1 || c === 1) mat[r][c] = 0
    }
  }
  steps.push(
    makeStep({
      title: 'Apply Zeroes to Marked Row & Column',
      what: 'Every cell in marked row 1 or marked col 1 is now set to 0.',
      why: 'Original zero never cascades into unaffected corners.',
      changed: 'Row 1 & Col 1 zeroed',
      observe: 'Corners remain untouched 1s!',
      next: 'Complete!',
      vars: { phase: 'Done' },
      state: {
        renderer: 'matrix',
        matrix: clone(mat),
        found: ['1,0', '1,1', '1,2', '0,1', '2,1'],
      },
    })
  )

  return { inputLabel: '3×3 matrix with center 0', steps }
}

/* 19. Spiral Matrix */
export function traceSpiralMatrix() {
  const mat = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
  ]
  const out = []
  const visited = []
  const steps = []

  const pushCell = (r, c, label, bounds) => {
    out.push(mat[r][c])
    visited.push(`${r},${c}`)
    steps.push(
      makeStep({
        title: `${label}: Visit (${r},${c}) = ${mat[r][c]}`,
        what: `Collect mat[${r}][${c}] = ${mat[r][c]} along the active spiral wall.`,
        why: 'Shrinking walls top/bottom/left/right guarantees every cell is visited exactly once.',
        changed: `output.push(${mat[r][c]})`,
        observe: `Collected: [${out.join(', ')}].`,
        next: out.length < 9 ? 'Move along clockwise boundary.' : 'Spiral complete!',
        vars: { ...bounds, collected: out.length },
        state: {
          renderer: 'matrix',
          matrix: mat,
          active: [`${r},${c}`],
          found: visited.slice(0, -1),
          footerText: `Output: [${out.join(', ')}]`,
        },
      })
    )
  }

  let top = 0, bottom = 2, left = 0, right = 2
  while (top <= bottom && left <= right) {
    for (let c = left; c <= right; c += 1) pushCell(top, c, 'Top Wall →', { top, bottom, left, right })
    top += 1
    for (let r = top; r <= bottom; r += 1) pushCell(r, right, 'Right Wall ↓', { top, bottom, left, right })
    right -= 1
    if (top <= bottom) {
      for (let c = right; c >= left; c -= 1) pushCell(bottom, c, 'Bottom Wall ←', { top, bottom, left, right })
      bottom -= 1
    }
    if (left <= right) {
      for (let r = bottom; r >= top; r -= 1) pushCell(r, left, 'Left Wall ↑', { top, bottom, left, right })
      left += 1
    }
  }

  return { inputLabel: '3×3 matrix [[1,2,3],[4,5,6],[7,8,9]]', steps }
}

/* 20. Merge Intervals */
export function traceMergeIntervals() {
  const raw = [
    [1, 3],
    [8, 10],
    [2, 6],
    [15, 18],
  ]
  const sorted = [...raw].sort((a, b) => a[0] - b[0])
  const steps = [
    makeStep({
      title: 'Unsorted Input Intervals',
      what: 'Intervals arrive out of chronological order.',
      why: 'Sorting by start time puts overlapping intervals directly side by side!',
      changed: 'Unsorted',
      observe: '[2,6] sits far from [1,3] before sorting.',
      next: 'Sort ascending by start value.',
      vars: { phase: 'Unsorted', count: raw.length },
      state: { renderer: 'intervals', raw, merged: [], activeIdx: -1 },
    }),
    makeStep({
      title: 'Sorted by Start Time',
      what: 'Now order is [1,3], [2,6], [8,10], [15,18].',
      why: 'One linear sweep can now merge every overlap.',
      changed: 'sorted = [[1,3],[2,6],[8,10],[15,18]]',
      observe: '[1,3] and [2,6] are now adjacent neighbors!',
      next: 'Seed merged list with [1,3].',
      vars: { phase: 'Sorted', count: sorted.length },
      state: { renderer: 'intervals', raw: sorted, merged: [[1, 3]], activeIdx: 0 },
    }),
  ]

  const merged = [[sorted[0][0], sorted[0][1]]]
  for (let i = 1; i < sorted.length; i += 1) {
    const [s, e] = sorted[i]
    const last = merged[merged.length - 1]
    if (s <= last[1]) {
      last[1] = Math.max(last[1], e)
      steps.push(
        makeStep({
          title: `Overlap! Merge [${s},${e}] → [${last[0]},${last[1]}]`,
          what: `Start ${s} <= previous end ${last[1] === e ? 'earlier end' : last[1]} → merge using max end!`,
          why: 'max(lastEnd, e) safely handles nested intervals too.',
          changed: `merged.back() = [${last[0]},${last[1]}]`,
          observe: 'Green merged bar stretches to cover both intervals!',
          next: 'Check next sorted interval.',
          vars: { i, current: `[${s},${e}]`, mergedCount: merged.length },
          state: { renderer: 'intervals', raw: sorted, merged: merged.map((x) => [...x]), activeIdx: i },
        })
      )
    } else {
      merged.push([s, e])
      steps.push(
        makeStep({
          title: `No Overlap: Keep [${s},${e}] Separate`,
          what: `Start ${s} > last end ${last[1]}, so push a new disjoint interval.`,
          why: 'There is a gap between ranges.',
          changed: `merged.push([${s},${e}])`,
          observe: `Total merged intervals = ${merged.length}.`,
          next: i < sorted.length - 1 ? 'Inspect next interval.' : 'Done!',
          vars: { i, current: `[${s},${e}]`, mergedCount: merged.length },
          state: { renderer: 'intervals', raw: sorted, merged: merged.map((x) => [...x]), activeIdx: i },
        })
      )
    }
  }

  return { inputLabel: '[[1,3],[8,10],[2,6],[15,18]]', steps }
}
