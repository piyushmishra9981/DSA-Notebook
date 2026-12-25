/**
 * Phase 3 — Binary Search (Questions 33–42)
 */
export const PHASE_03_LESSONS = {
  'bs-01': {
    title: 'Binary Search',
    difficulty: 'easy',
    pattern: 'Classic Halving',
    tags: ['Binary Search', 'Beginner Must-Do'],
    complexity: { time: 'O(log n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [-1, 0, 3, 5, 9, 12], target = 9',
      output: '4',
      explain: 'Found 9 at index 4 in only 2 mid checks.',
    },
    introduction:
      'The cleanest, purest algorithm in computer science: find target inside a sorted array in logarithmic time by cutting the range in half every turn.',
    whatItAsks:
      'Return the index of target in sorted nums, or -1 if target is absent.',
    realLifeExample:
      'Opening a dictionary near the middle to find a word instead of flipping page 1, 2, 3...',
    prerequisites: ['Sorted arrays', 'While loop invariants'],
    fundamentalRefs: [
      {
        refId: 'binarySearch',
        howItHelps:
          'Every single comparison discards HALF the remaining array until target is found or left crosses right.',
      },
    ],
    terminology: [
      { term: 'Overflow-safe Mid', meaning: 'left + (right - left) / 2 gives same midpoint as (left + right) / 2 without risking int overflow.' },
    ],
    whyNeeded:
      'Linear search checks every element O(n). Binary search shrinks 1 million elements to 1 in just ~20 checks.',
    patternClues: [
      'Sorted array + exact target search',
    ],
    logicExplanation: [
      'Set left = 0, right = n - 1.',
      'While left <= right: compute mid = left + (right - left) / 2.',
      'If nums[mid] == target, return mid.',
      'If nums[mid] < target, left = mid + 1; else right = mid - 1.',
      'Return -1 if loop exits.',
    ],
    mistakesAndEdgeCases: [
      'Using left < right with right = mid - 1 — misses single remaining element when left == right!',
      'Using (left + right) / 2 which can overflow 32-bit int for massive indices.',
    ],
    interviewRelevance:
      'Foundation for every single binary search variant — get loop bounds 100% muscle-memory clean.',
  },
  'bs-02': {
    title: 'Search Insert Position',
    difficulty: 'easy',
    pattern: 'Lower Bound Binary Search',
    tags: ['Binary Search', 'Lower Bound'],
    complexity: { time: 'O(log n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [1, 3, 5, 6], target = 2',
      output: '1',
      explain: '2 is missing; inserting at index 1 keeps array sorted.',
    },
    introduction:
      'Find target’s index if present; if NOT present, return the exact index where target belongs to keep the array sorted.',
    whatItAsks:
      'Find the first index i where nums[i] >= target (classic lower_bound).',
    realLifeExample:
      'Sliding a new file into the exact alphabetical spot inside a sorted filing cabinet.',
    prerequisites: ['Classic Binary Search'],
    fundamentalRefs: [
      {
        refId: 'binarySearch',
        howItHelps:
          'When classic binary search finishes without a match, left automatically points right at the first element greater than target!',
      },
    ],
    terminology: [
      { term: 'Lower Bound', meaning: 'Smallest index where value >= target (equals n if target exceeds all elements).' },
    ],
    whyNeeded:
      'Scanning linearly to find insertion point wastes O(n) time when sorting gives O(log n).',
    patternClues: [
      'First index >= target',
      'Return insertion position if not found',
    ],
    logicExplanation: [
      'Run classic binary search with left = 0, right = n - 1.',
      'If nums[mid] == target return mid.',
      'If nums[mid] < target, left = mid + 1; else right = mid - 1.',
      'When loop ends (left > right), simply return left!',
    ],
    mistakesAndEdgeCases: [
      'Target smaller than nums[0] -> left ends at 0.',
      'Target larger than nums[n-1] -> left ends at n.',
    ],
    interviewRelevance:
      'Directly corresponds to C++ STL std::lower_bound.',
  },
  'bs-03': {
    title: 'First and Last Position of Element',
    difficulty: 'medium',
    pattern: 'Two Boundary Binary Searches',
    tags: ['Binary Search', 'Bounds'],
    complexity: { time: 'O(log n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [5, 7, 7, 8, 8, 10], target = 8',
      output: '[3, 4]',
      explain: '8 first appears at index 3 and last appears at index 4.',
    },
    introduction:
      'Sorted arrays can have duplicates! Find the starting AND ending indices of target in strict O(log n) time.',
    whatItAsks:
      'Return [firstIndex, lastIndex] of target, or [-1, -1] if target is not present.',
    realLifeExample:
      'Finding the first and last log timestamp belonging to a specific calendar date in sorted server logs.',
    prerequisites: ['Lower Bound / Upper Bound binary search'],
    fundamentalRefs: [
      {
        refId: 'binarySearch',
        howItHelps:
          'When nums[mid] == target, do NOT stop! Save ans = mid and keep searching LEFT (for first) or RIGHT (for last).',
      },
    ],
    terminology: [
      { term: 'Bias Left / Right', meaning: 'Continuing past a match toward left (first occurrence) or right (last occurrence).' },
    ],
    whyNeeded:
      'Expanding outward linearly from one match degrades to O(n) when the entire array is [8, 8, 8, ..., 8]!',
    patternClues: [
      'Sorted array WITH duplicates',
      'First/last occurrence or count occurrences in O(log n)',
    ],
    logicExplanation: [
      'Write helper findBound(nums, target, findFirst).',
      'If nums[mid] == target: store ans = mid; if findFirst set r = mid - 1, else l = mid + 1.',
      'Call twice (true and false) and return [first, last].',
    ],
    mistakesAndEdgeCases: [
      'Linearly walking left/right after matching mid -> breaks O(log n) guarantee!',
      'Not checking target absent -> must return [-1, -1].',
    ],
    interviewRelevance:
      'Frequent interview follow-up: "Count how many times target appears" -> (last - first + 1)!',
  },
  'bs-04': {
    title: 'Search in Rotated Sorted Array',
    difficulty: 'medium',
    pattern: 'Identify Sorted Half',
    tags: ['Binary Search', 'Rotated Array', 'Top Interview'],
    complexity: { time: 'O(log n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [4, 5, 6, 7, 0, 1, 2], target = 0',
      output: '4',
      explain: 'Array was rotated at index 4; target 0 sits at index 4.',
    },
    introduction:
      'A sorted array got cut and rotated (e.g. [4,5,6,7,0,1,2]). It’s no longer globally sorted — yet ONE of the two halves around mid is ALWAYS cleanly sorted!',
    whatItAsks:
      'Find index of target in O(log n) time (distinct elements), or return -1.',
    realLifeExample:
      'Searching a circular time-log or rotating buffer that wrapped past midnight.',
    prerequisites: ['Classic binary search'],
    fundamentalRefs: [
      {
        refId: 'binarySearch',
        howItHelps:
          'Check if [left..mid] is sorted (nums[left] <= nums[mid]). Test whether target lies inside that sorted half; if yes, go there — else discard it!',
      },
    ],
    terminology: [
      { term: 'Sorted Half Guarantee', meaning: 'Splitting a rotated sorted array at ANY mid leaves at least one half completely sorted.' },
    ],
    whyNeeded:
      'Finding pivot linearly takes O(n). Checking sorted half directly finds target in one single O(log n) binary search!',
    patternClues: [
      'Sorted array rotated at unknown pivot',
      'Prompt requires O(log n)',
    ],
    logicExplanation: [
      'If nums[mid] == target return mid.',
      'If nums[left] <= nums[mid] (left half sorted): if target in [nums[left], nums[mid]), right = mid - 1; else left = mid + 1.',
      'Else (right half sorted): if target in (nums[mid], nums[right]], left = mid + 1; else right = mid - 1.',
    ],
    mistakesAndEdgeCases: [
      'Using < instead of <= in nums[left] <= nums[mid] — breaks when left == mid (2-element subarray like [3,1]!).',
      'Forgetting inclusive range endpoints against nums[left] / nums[right].',
    ],
    interviewRelevance:
      'Classic Microsoft/Amazon/Google staple. Be crystal clear on the <= check for 2-element edge cases!',
  },
  'bs-05': {
    title: 'Find Minimum in Rotated Sorted Array',
    difficulty: 'medium',
    pattern: 'Pivot Binary Search',
    tags: ['Binary Search', 'Rotated Array'],
    complexity: { time: 'O(log n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [3, 4, 5, 1, 2]',
      output: '1',
      explain: 'Minimum element is the rotation drop point: 1.',
    },
    introduction:
      'Locate the smallest number inside a rotated sorted array in O(log n) time — without knowing where the rotation happened.',
    whatItAsks:
      'Return the minimum value in nums (all distinct elements).',
    realLifeExample:
      'Finding the exact midnight reset timestamp in a wrapped cyclic log buffer.',
    prerequisites: ['Binary search loop convergence (left < right)'],
    fundamentalRefs: [
      {
        refId: 'binarySearch',
        howItHelps:
          'Compare nums[mid] with nums[right]. If nums[mid] > nums[right], the cliff/drop MUST lie strictly to the RIGHT (left = mid + 1). Else min is at mid or left of it (right = mid).',
      },
    ],
    terminology: [
      { term: 'Rotation Pivot / Drop', meaning: 'The unique point where values suddenly drop from max back to min.' },
    ],
    whyNeeded:
      'Linear scan takes O(n). Comparing mid against right cleanly isolates the drop in O(log n).',
    patternClues: [
      'Find minimum / rotation count in rotated sorted array',
    ],
    logicExplanation: [
      'Start left = 0, right = n - 1.',
      'While left < right: mid = left + (right - left) / 2.',
      'If nums[mid] > nums[right], left = mid + 1.',
      'Else right = mid (keep mid as candidate!).',
      'Return nums[left].',
    ],
    mistakesAndEdgeCases: [
      'Doing right = mid - 1 when nums[mid] <= nums[right] — accidentally throws away the minimum if mid IS the min!',
      'Unrotated sorted array [1, 2, 3, 4] -> converges cleanly to index 0.',
    ],
    interviewRelevance:
      'Also solves "How many times was the array rotated?" — just return the index left!',
  },
  'bs-06': {
    title: 'Find Peak Element',
    difficulty: 'medium',
    pattern: 'Climb the Slope Binary Search',
    tags: ['Binary Search', 'Slope'],
    complexity: { time: 'O(log n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [1, 2, 1, 3, 5, 6, 4]',
      output: '5 (value 6)',
      explain: '6 is strictly greater than both neighbors (5 and 4).',
    },
    introduction:
      'A peak element is strictly greater than its left and right neighbors. The array is NOT sorted — yet Binary Search STILL finds a peak in O(log n)!',
    whatItAsks:
      'Return the index of ANY peak element (boundaries outside array act as -∞).',
    realLifeExample:
      'Finding a local mountain summit on an elevation profile by always walking uphill.',
    prerequisites: ['Binary search invariant thinking beyond sorted arrays'],
    fundamentalRefs: [
      {
        refId: 'binarySearch',
        howItHelps:
          'If nums[mid] < nums[mid + 1], the slope is rising right — a peak is GUARANTEED to exist on the right side!',
      },
    ],
    terminology: [
      { term: 'Local Maximum', meaning: 'Higher than immediate neighbors (need not be the global tallest!).' },
    ],
    whyNeeded:
      'Proves binary search works on ANY property that lets you safely discard half the array — not just globally sorted arrays!',
    patternClues: [
      'Any local maximum/peak in O(log n)',
      'Adjacent elements guaranteed unequal',
    ],
    logicExplanation: [
      'Start left = 0, right = n - 1.',
      'While left < right: mid = left + (right - left) / 2.',
      'If nums[mid] < nums[mid + 1], left = mid + 1 (go uphill right).',
      'Else right = mid (mid could be the peak, keep it!).',
      'Return left.',
    ],
    mistakesAndEdgeCases: [
      'Single element [5] -> returns 0 immediately (loop doesn’t run).',
      'Strictly increasing [1,2,3] -> converges to last index 2.',
      'Using right = mid - 1 when mid is already on top of the peak.',
    ],
    interviewRelevance:
      'Interviewers LOVE this because it separates people who memorize "BS = sorted array" from true thinkers.',
  },
  'bs-07': {
    title: 'Sqrt(x)',
    difficulty: 'easy',
    pattern: 'Binary Search on Answer',
    tags: ['Binary Search', 'Math'],
    complexity: { time: 'O(log x)', space: 'O(1)' },
    sampleIO: {
      input: 'x = 8',
      output: '2',
      explain: '√8 ≈ 2.828, rounded down (floor) = 2.',
    },
    introduction:
      'Compute the integer square root of non-negative x (rounded down) WITHOUT calling built-in sqrt() or pow().',
    whatItAsks:
      'Find largest integer k such that k × k <= x.',
    realLifeExample:
      'Finding the largest square grid size that fits within a given number of floor tiles.',
    prerequisites: ['Binary search on numeric range', 'Overflow safety'],
    fundamentalRefs: [
      {
        refId: 'bsOnAnswer',
        howItHelps:
          'Answers 0..x follow monotonic rule: k² <= x is [YES, YES, ..., YES, NO, NO]. Binary search finds the LAST YES!',
      },
    ],
    terminology: [
      { term: 'Overflow Guard', meaning: 'Compare mid <= x / mid (or use long long) because mid * mid overflows 32-bit int!' },
    ],
    whyNeeded:
      'Testing 1², 2², 3²... takes O(√x). Binary search finishes 2 billion in just 31 iterations!',
    patternClues: [
      'Find largest integer satisfying monotonic formula (k² <= x)',
    ],
    logicExplanation: [
      'Handle x < 2 directly (return x).',
      'Set left = 1, right = x / 2, ans = 1.',
      'While left <= right: mid = left + (right - left) / 2.',
      'If mid <= x / mid: ans = mid, left = mid + 1; else right = mid - 1.',
      'Return ans.',
    ],
    mistakesAndEdgeCases: [
      'Writing mid * mid <= x with 32-bit int — overflows for x = 2147395599!',
      'x = 0 or x = 1 edge case (avoid dividing by 0 when testing x / mid!).',
    ],
    interviewRelevance:
      'Cleanest starter example of Binary Search on Answer Space.',
  },
  'bs-08': {
    title: 'Koko Eating Bananas',
    difficulty: 'medium',
    pattern: 'Binary Search on Answer',
    tags: ['Binary Search', 'Answer Space', 'Top Interview'],
    complexity: { time: 'O(n log maxPile)', space: 'O(1)' },
    sampleIO: {
      input: 'piles = [3, 6, 7, 11], h = 8',
      output: '4',
      explain: 'At speed 4: ceil(3/4)+ceil(6/4)+ceil(7/4)+ceil(11/4) = 1+2+2+3 = 8 hours.',
    },
    introduction:
      'Koko loves bananas! She has h hours before guards return. Find the SLOWEST eating speed k (bananas/hour) that still finishes every pile on time.',
    whatItAsks:
      'Minimize k >= 1 such that sum(ceil(pile / k)) <= h.',
    realLifeExample:
      'Choosing the minimum server bandwidth or worker throughput needed to clear a daily job queue before deadline.',
    prerequisites: ['Integer ceiling division', 'BS on Answer'],
    fundamentalRefs: [
      {
        refId: 'bsOnAnswer',
        howItHelps:
          'If speed k finishes on time, every faster speed k+1 also finishes. Binary search [1..max(piles)] to find the FIRST valid speed!',
      },
    ],
    terminology: [
      { term: 'Integer Ceiling', meaning: 'ceil(a / b) = (a + b - 1) / b — exact integer math with zero floating-point bugs!' },
    ],
    whyNeeded:
      'Testing speeds 1, 2, 3, ..., 10⁹ linearly times out completely. Binary search tests only ~30 candidate speeds!',
    patternClues: [
      '"Find MINIMUM speed/rate such that task finishes within H hours"',
    ],
    logicExplanation: [
      'Search range: left = 1, right = max(piles).',
      'Helper canFinish(k): sum (pile + k - 1) / k across all piles (using long long!). Return hours <= h.',
      'If canFinish(mid): save ans = mid and try slower (right = mid - 1). Else left = mid + 1.',
    ],
    mistakesAndEdgeCases: [
      '32-bit int overflow when summing hours across many huge piles with small k=1.',
      'Floating point precision errors from std::ceil((double)pile / k).',
    ],
    interviewRelevance:
      'The textbook #1 interview problem for teaching Binary Search on Answer Space.',
  },
  'bs-09': {
    title: 'Capacity to Ship Packages Within D Days',
    difficulty: 'medium',
    pattern: 'Binary Search on Answer',
    tags: ['Binary Search', 'Answer Space', 'Greedy Check'],
    complexity: { time: 'O(n log sumWeights)', space: 'O(1)' },
    sampleIO: {
      input: 'weights = [1,2,3,4,5,6,7,8,9,10], days = 5',
      output: '15',
      explain: 'Ship capacity 15 packs all packages in exact order across 5 days.',
    },
    introduction:
      'Packages must ship strictly IN ORDER on a conveyor belt within D days. Find the smallest ship weight capacity that gets everything shipped on time.',
    whatItAsks:
      'Minimize ship capacity so greedy daily loading finishes within days.',
    realLifeExample:
      'Finding minimum delivery truck payload or book-volume pagination limit for a fixed number of days/volumes.',
    prerequisites: ['Koko Eating Bananas pattern', 'Greedy simulation helper'],
    fundamentalRefs: [
      {
        refId: 'bsOnAnswer',
        howItHelps:
          'Capacity bounds are tight: LOW = max(weights) (heaviest single package MUST fit!), HIGH = sum(weights) (everything in 1 day). Binary search finds minimum valid capacity.',
      },
    ],
    terminology: [
      { term: 'Tight Bounds', meaning: 'Setting low = maxElement prevents an impossible capacity where one package cannot even fit alone.' },
    ],
    whyNeeded:
      'Identical framework to Split Array Largest Sum and Book Allocation — master this once and solve 5 classic interview problems!',
    patternClues: [
      'Contiguous partition into <= D groups',
      'Minimize the maximum load per group',
    ],
    logicExplanation: [
      'Set low = max(weights), high = sum(weights).',
      'Helper canShip(cap): count days needed packing packages greedily until adding next exceeds cap, then start new day.',
      'If canShip(mid): save ans = mid, high = mid - 1; else low = mid + 1.',
    ],
    mistakesAndEdgeCases: [
      'Starting low = 1 instead of max(weights) — breaks simulation if cap < single package.',
      'Starting daysNeeded at 0 instead of 1.',
      'Sorting weights (FORBIDDEN — packages must ship in conveyor order!).',
    ],
    interviewRelevance:
      'Directly equivalent to the classic Indian placement question "Allocate Minimum Number of Pages"!',
  },
  'bs-10': {
    title: 'Median of Two Sorted Arrays',
    difficulty: 'hard',
    pattern: 'Binary Search on Partition Cut',
    tags: ['Binary Search', 'Hard Classic', 'Divide & Conquer'],
    complexity: { time: 'O(log min(m, n))', space: 'O(1)' },
    sampleIO: {
      input: 'nums1 = [1, 3], nums2 = [2]',
      output: '2.0',
      explain: 'Merged sorted view is [1, 2, 3], so median is 2.0.',
    },
    introduction:
      'One of DSA’s most iconic Hard problems: find the median of two sorted arrays in strict O(log(m + n)) time WITHOUT merging them!',
    whatItAsks:
      'Return the combined median (middle value if odd length; average of two middle values if even length).',
    realLifeExample:
      'Finding median salary across two separate pre-sorted company datasets without copying both into one giant database.',
    prerequisites: ['Binary search partitioning', 'INT_MIN / INT_MAX sentinels'],
    fundamentalRefs: [
      {
        refId: 'binarySearch',
        howItHelps:
          'Binary search how many elements (cut1) to take from the SMALLER array into the left half. cut2 is fixed automatically so left half holds exact size (m+n+1)/2!',
      },
    ],
    terminology: [
      { term: 'Valid Cut', meaning: 'Every element on the combined left side <= every element on the combined right side: left1 <= right2 AND left2 <= right1.' },
      { term: 'Sentinel Values', meaning: 'Use INT_MIN if a left cut is empty, and INT_MAX if a right cut is empty.' },
    ],
    whyNeeded:
      'Merging takes O(m + n) time and violates the logarithmic requirement.',
    patternClues: [
      'Two separate sorted arrays + median/kth element in O(log(min(m,n)))',
    ],
    logicExplanation: [
      'Ensure nums1 is the smaller array (swap if m > n).',
      'Binary search cut1 in [0..m]. Set cut2 = (m + n + 1) / 2 - cut1.',
      'Read boundary values left1, left2, right1, right2 (with INT_MIN/INT_MAX guards).',
      'If left1 <= right2 && left2 <= right1: return odd ? max(left1,left2) : (max(left1,left2)+min(right1,right2))/2.0.',
      'If left1 > right2, move high = cut1 - 1; else low = cut1 + 1.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to swap so we search the smaller array (causes negative cut2 crashes!).',
      'Integer division instead of / 2.0 on even total length.',
      'One array completely empty (e.g. nums1=[], nums2=[1,2]).',
    ],
    interviewRelevance:
      'Legendary FAANG final-round problem. Always walk through the merge O(m+n) intuition first before showing the partition cut.',
  },
}
