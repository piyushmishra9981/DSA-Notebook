/**
 * Phase 1 — Arrays + Hashing (Questions 1–20)
 * Original beginner-friendly explanations with natural Hinglish intuition.
 */
export const PHASE_01_LESSONS = {
  'ah-01': {
    title: 'Two Sum',
    difficulty: 'easy',
    pattern: 'Hash Map Complement',
    tags: ['Array', 'Hash Map', 'Beginner Must-Do'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    sampleIO: {
      input: 'nums = [2, 7, 11, 15], target = 9',
      output: '[0, 1]',
      explain: 'nums[0] + nums[1] = 2 + 7 = 9, so we return indices 0 and 1.',
    },
    introduction:
      'Two Sum is the famous opening question of placement DSA. You get a list of numbers and a target sum, and you need to find two different positions whose values add up to that target.',
    whatItAsks:
      'Return the two indices (not the values themselves!) of the single valid pair that sums to target. You cannot use the exact same index twice.',
    realLifeExample:
      'Shopping voucher worth ₹500: while scanning product prices one by one, you ask "Did I already pass an item costing ₹(500 - currentPrice)?"',
    prerequisites: ['Arrays & zero-based indexing', 'For loops', 'Basic key-value storage'],
    fundamentalRefs: [
      {
        refId: 'hashMap',
        howItHelps:
          'We store each visited value -> index. For current number x, instead of scanning again for target - x, we look it up instantly in O(1).',
      },
    ],
    terminology: [
      { term: 'Complement', meaning: 'The missing partner needed to reach target: complement = target - nums[i].' },
      { term: 'Index', meaning: 'The zero-based position of an element in the array (0, 1, 2...).' },
      { term: 'Single-pass', meaning: 'Scanning the array from left to right only once.' },
    ],
    whyNeeded:
      'Checking every pair (i, j) uses two nested loops — O(n²). For n = 100,000 that is 5 billion checks (TLE!). Hash Map drops it to one clean O(n) pass.',
    patternClues: [
      'Prompt asks for a pair whose sum equals a target',
      'Array is NOT sorted (so Two Pointers would break indices if you sort directly)',
      'Need to return original indices',
    ],
    logicExplanation: [
      'Create an empty Hash Map called seen (value -> index).',
      'Loop i from 0 to n - 1. Compute need = target - nums[i].',
      'Check BEFORE inserting: is need already in seen? If yes, return [seen[need], i].',
      'Otherwise store seen[nums[i]] = i and move forward.',
    ],
    mistakesAndEdgeCases: [
      'Inserting nums[i] BEFORE checking need — causes [3,2,4], target=6 to wrongly match 3 with itself!',
      'Sorting the array without keeping original indices — destroys the required return values.',
      'Forgetting negative numbers or duplicate values like [3, 3], target = 6.',
    ],
    interviewRelevance:
      'Asked constantly in screening rounds and warm-ups. Expect follow-ups: "What if the array is sorted?" (Two Pointers, O(1) space) or "Return all unique pairs."',
  },
  'ah-02': {
    title: 'Contains Duplicate',
    difficulty: 'easy',
    pattern: 'Hash Set Seen Check',
    tags: ['Array', 'Hash Set'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    sampleIO: {
      input: 'nums = [1, 2, 3, 1]',
      output: 'true',
      explain: 'The number 1 appears at index 0 and again at index 3.',
    },
    introduction:
      'Your task is simply to detect whether ANY number repeats in a given array. If every element is unique, return false; if even one repeats, return true.',
    whatItAsks:
      'Given an integer array nums, output true if any value appears at least twice, otherwise false.',
    realLifeExample:
      'Checking ticket IDs at a concert gate so nobody enters twice with a photocopied ticket.',
    prerequisites: ['Arrays', 'Loops', 'Boolean return values'],
    fundamentalRefs: [
      {
        refId: 'hashSet',
        howItHelps:
          'We insert elements into a Hash Set one by one. The instant we see an element already present, we return true immediately.',
      },
    ],
    terminology: [
      { term: 'Distinct / Unique', meaning: 'Every item appears at most once.' },
      { term: 'Early Exit', meaning: 'Returning true immediately on the first duplicate without finishing the loop.' },
    ],
    whyNeeded:
      'Comparing every pair takes O(n²). Sorting takes O(n log n) and modifies input. Hash Set runs in O(n) average time with simple, readable code.',
    patternClues: [
      'Question asks "appears at least twice" or "all distinct?"',
      'No need for frequency counts or indices — only presence matters',
    ],
    logicExplanation: [
      'Create an empty Hash Set seen.',
      'Walk through each x in nums.',
      'If x is already inside seen, return true immediately.',
      'Otherwise insert x into seen. After loop finishes, return false.',
    ],
    mistakesAndEdgeCases: [
      'Empty array or 1-element array -> always false (no pair can repeat).',
      'Large negative values or 0 -> Hash Set handles all ints naturally.',
      'Trade-off blind spot: interviewer may ask for O(1) extra space -> answer: sort in-place (O(n log n)) and check neighbors.',
    ],
    interviewRelevance:
      'Classic time-vs-space trade-off test. Be ready to compare Brute O(n²)/O(1), Sort O(n log n)/O(1), and Hash Set O(n)/O(n).',
  },
  'ah-03': {
    title: 'Best Time to Buy and Sell Stock',
    difficulty: 'easy',
    pattern: 'Running Minimum Tracking',
    tags: ['Array', 'Greedy', 'Prefix Min'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'prices = [7, 1, 5, 3, 6, 4]',
      output: '5',
      explain: 'Buy on day 1 (price 1) and sell on day 4 (price 6): profit = 6 - 1 = 5.',
    },
    introduction:
      'You know a stock’s price for several days ahead, and you are allowed ONE buy followed by ONE sell on a future day. Maximize your profit.',
    whatItAsks:
      'Find the largest value of prices[j] - prices[i] where i < j. If no profit is possible, return 0.',
    realLifeExample:
      'Checking gold prices over a month to know the single best day you could have bought cheap and sold high later.',
    prerequisites: ['Arrays', 'Tracking min and max in a loop'],
    fundamentalRefs: [
      {
        refId: 'greedy',
        howItHelps:
          'To maximize profit selling TODAY, you obviously wish you bought at the LOWEST price seen BEFORE today. Tracking minSoFar greedily keeps the best possible buy day.',
      },
    ],
    terminology: [
      { term: 'Chronological Order', meaning: 'Time moves strictly forward — you cannot sell before you buy!' },
      { term: 'Running Minimum', meaning: 'The smallest value seen across indices [0..i].' },
    ],
    whyNeeded:
      'Trying all (buy, sell) pairs takes O(n²). Remembering only the cheapest price so far gives the optimal answer in one pass with O(1) memory.',
    patternClues: [
      'Ordered timeline where action B must happen AFTER action A',
      'Maximize difference (later - earlier)',
    ],
    logicExplanation: [
      'Set minPrice = prices[0] and maxProfit = 0.',
      'For each price p from day 1 onward:',
      'Calculate potential profit if selling today: p - minPrice.',
      'Update maxProfit = max(maxProfit, p - minPrice) and minPrice = min(minPrice, p).',
    ],
    mistakesAndEdgeCases: [
      'Finding global max - global min blindly — fails on [7, 1, 5] because 7 comes BEFORE 1!',
      'Strictly decreasing prices [7, 6, 4, 2] -> must return 0, never a negative loss.',
      'Single day array -> cannot buy and sell on different days, return 0.',
    ],
    interviewRelevance:
      'Foundation for the entire Stock DP series. Interviewers love checking whether you respect the forward-time constraint.',
  },
  'ah-04': {
    title: "Maximum Subarray (Kadane's Algorithm)",
    difficulty: 'medium',
    pattern: "Kadane's Algorithm",
    tags: ['Array', 'DP', 'Greedy', 'Classic'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [-2, 1, -3, 4, -1, 2, 1, -5, 4]',
      output: '6',
      explain: 'The contiguous subarray [4, -1, 2, 1] has the largest sum = 6.',
    },
    introduction:
      'Arrays can contain negative numbers, which makes finding the highest-sum contiguous slice surprisingly interesting. You want the best uninterrupted chunk.',
    whatItAsks:
      'Find a non-empty contiguous subarray with the largest possible sum and return that sum.',
    realLifeExample:
      'Finding the most profitable consecutive streak of months for a startup across a year containing both profits and losses.',
    prerequisites: ['Subarray vs subsequence difference', 'Loop accumulation'],
    fundamentalRefs: [
      {
        refId: 'kadane',
        howItHelps:
          'At every index, decide: "Does adding previous streak help me, or am I better starting fresh right here?" That single choice solves everything in O(n).',
      },
    ],
    terminology: [
      { term: 'Contiguous Subarray', meaning: 'Elements sitting side by side without skipping any index.' },
      { term: 'Current Ending Sum', meaning: 'Best subarray sum that MUST end at the current index i.' },
    ],
    whyNeeded:
      'Brute force checks O(n²) subarrays. Kadane solves it in one pass and O(1) space — a classic interview staple.',
    patternClues: [
      'Asks for MAXIMUM sum of a contiguous segment',
      'Contains both positive and negative numbers',
    ],
    logicExplanation: [
      'Initialize curr = nums[0] and best = nums[0].',
      'Loop i from 1 to n - 1.',
      'Set curr = max(nums[i], curr + nums[i]) (extend or restart).',
      'Set best = max(best, curr). Return best.',
    ],
    mistakesAndEdgeCases: [
      'Initializing best = 0 — breaks completely on ALL-negative arrays like [-5, -2, -8] (answer MUST be -2, not 0!).',
      'Forgetting subarray must be non-empty.',
      'Confusing subarray (contiguous) with subsequence (can skip).',
    ],
    interviewRelevance:
      'Top 10 interview question globally. Follow-up: "Also print the start and end indices of that winning subarray."',
  },
  'ah-05': {
    title: 'Majority Element',
    difficulty: 'easy',
    pattern: 'Boyer–Moore Voting',
    tags: ['Array', 'Voting', 'O(1) Space'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [2, 2, 1, 1, 1, 2, 2]',
      output: '2',
      explain: '2 appears 4 times out of 7 elements (4 > 7/2).',
    },
    introduction:
      'One special number dominates the array by appearing strictly more than half the time (more than ⌊n/2⌋ times). Find it cleanly.',
    whatItAsks:
      'Given an array guaranteed to contain a majority element, return that majority element.',
    realLifeExample:
      'Counting a single-winner election where one candidate is guaranteed to hold over 50% of all votes.',
    prerequisites: ['Arrays', 'Basic counters', 'Understanding floor(n/2)'],
    fundamentalRefs: [
      {
        refId: 'boyerMoore',
        howItHelps:
          'Cancelling pairs of differing elements eliminates minorities and guarantees the >50% majority candidate survives with count > 0.',
      },
    ],
    terminology: [
      { term: 'Majority Element', meaning: 'Frequency is strictly greater than n/2 (not merely the most frequent!).' },
      { term: 'Vote Cancellation', meaning: 'Matching one majority vote with one non-majority vote removes both without changing who leads.' },
    ],
    whyNeeded:
      'Hash Map costs O(n) space. Interviewers specifically love seeing the elegant O(1)-space Boyer–Moore voting trick.',
    patternClues: [
      'Guarantee of frequency > n/2 (or > n/3 for the harder variant)',
      'Follow-up asks for O(n) time and O(1) extra space',
    ],
    logicExplanation: [
      'Start with candidate = 0 and count = 0.',
      'For each num in nums: if count == 0, set candidate = num.',
      'If num == candidate, do count++. Else do count--.',
      'After the loop, candidate is the majority element.',
    ],
    mistakesAndEdgeCases: [
      'If the problem does NOT guarantee a majority exists, you MUST run a second verification pass to confirm candidate’s count > n/2.',
      'Confusing majority (> n/2) with mode (most common element).',
    ],
    interviewRelevance:
      'Expect the exact follow-up: "What if majority is NOT guaranteed?" and "Find all elements appearing > n/3 times."',
  },
  'ah-06': {
    title: 'Missing Number',
    difficulty: 'easy',
    pattern: 'Gauss Sum / XOR',
    tags: ['Array', 'Math', 'Bit Manipulation'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [3, 0, 1]',
      output: '2',
      explain: 'n = 3, so full range is [0, 1, 2, 3]. Only 2 is missing.',
    },
    introduction:
      'You are given n distinct numbers taken from the complete range 0 to n. Exactly one number escaped — find out which one.',
    whatItAsks:
      'Return the single integer in [0..n] that does not appear inside nums.',
    realLifeExample:
      'Roll call numbers 0 through 30: every student signed in except one. Find the missing roll number fast.',
    prerequisites: ['Range [0..n] has n+1 numbers', 'Basic sum formula or XOR'],
    fundamentalRefs: [
      {
        refId: 'xorProperty',
        howItHelps:
          'XOR every index 0..n together with every value in nums. Every present number pairs up and turns to 0 — the missing one survives alone!',
      },
    ],
    terminology: [
      { term: 'Gauss Sum Formula', meaning: 'Sum of 0..n = n * (n + 1) / 2.' },
      { term: 'Integer Overflow', meaning: 'When n * (n + 1) exceeds 32-bit signed int limit (~2.1 billion).' },
    ],
    whyNeeded:
      'Hash Set uses O(n) space and sorting takes O(n log n). Math sum or XOR solves it cleanly in O(n) time and O(1) space.',
    patternClues: [
      'Numbers strictly belong to a continuous range 0..n (or 1..n)',
      'Exactly one item is missing',
    ],
    logicExplanation: [
      'Start ans = n (since loop indices only cover 0..n-1).',
      'Loop i from 0 to n - 1: ans = ans ^ i ^ nums[i].',
      'Every number present cancels its matching index; return ans.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to include n in the expected sum or XOR.',
      'Missing 0 at the start (e.g. [1, 2] -> missing is 0).',
      'Using int instead of long long for n*(n+1)/2 when n is huge (XOR avoids overflow completely!).',
    ],
    interviewRelevance:
      'Interviewers often ask: "Which is safer between Sum formula and XOR?" Answer: XOR never overflows integer bounds.',
  },
  'ah-07': {
    title: 'Find the Duplicate Number',
    difficulty: 'medium',
    pattern: "Floyd's Cycle Detection",
    tags: ['Array', 'Fast & Slow Pointers', 'Tricky'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [1, 3, 4, 2, 2]',
      output: '2',
      explain: '2 appears twice inside the array of size 5 containing values in [1..4].',
    },
    introduction:
      'An array of size n + 1 holds numbers strictly between 1 and n. You must find the ONE repeated number — without modifying the array and using only O(1) extra space!',
    whatItAsks:
      'Return the duplicate integer under strict constraints: read-only array and constant extra space.',
    realLifeExample:
      'Two employees accidentally received the same badge ID linking to the same desk — following badge redirects traps you in a loop!',
    prerequisites: ['Array values as pointers (i -> nums[i])', 'Linked list cycle concept'],
    fundamentalRefs: [
      {
        refId: 'fastSlowPointers',
        howItHelps:
          'Treat index -> nums[index] as a linked list. Because two indices point to the same duplicate value, a cycle forms and its entry point IS the duplicate number!',
      },
    ],
    terminology: [
      { term: 'Functional Graph', meaning: 'Every node has exactly one outgoing edge: next = nums[curr].' },
      { term: 'Pigeonhole Principle', meaning: 'Putting n+1 items into n boxes guarantees at least one box holds 2+ items.' },
    ],
    whyNeeded:
      'Sorting modifies input; Hash Set breaks O(1) space; Sum fails if the duplicate repeats 3+ times (like [2,2,2,2]). Floyd’s handles ALL cases in O(n)/O(1).',
    patternClues: [
      'Values are inside [1..n] for an array of length n+1',
      'Constraints forbid modifying array and demand O(1) space',
    ],
    logicExplanation: [
      'Phase 1: start slow = nums[0], fast = nums[0]. Move slow = nums[slow] and fast = nums[nums[fast]] until slow == fast.',
      'Phase 2: reset slow = nums[0]. Keep fast at meeting point.',
      'Move BOTH 1 step at a time (slow = nums[slow], fast = nums[fast]) until they meet again.',
      'That meeting point is the cycle entrance = duplicate number!',
    ],
    mistakesAndEdgeCases: [
      'Assuming duplicate appears only twice (e.g. [2, 2, 2, 2, 2] is valid input!).',
      'Mutating nums by flipping signs to negative — breaks read-only requirement.',
      'Forgetting Phase 2 resets ONLY slow (not fast) to nums[0].',
    ],
    interviewRelevance:
      'Huge favorite because it cleverly blends arrays with Linked List Cycle II. Always mention the constraints before picking Floyd’s.',
  },
  'ah-08': {
    title: 'Move Zeroes',
    difficulty: 'easy',
    pattern: 'In-Place Read / Write',
    tags: ['Array', 'Two Pointers', 'In-Place'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [0, 1, 0, 3, 12]',
      output: '[1, 3, 12, 0, 0]',
      explain: 'Non-zero order [1, 3, 12] stays intact; all zeroes shift to the end.',
    },
    introduction:
      'Push every 0 to the end of the array while keeping all non-zero elements in their exact original relative order, without creating a copy.',
    whatItAsks:
      'Modify nums in-place so non-zero elements occupy the front in original order and zeroes fill the remaining tail.',
    realLifeExample:
      'Sliding empty desks to the back of a classroom without changing the seating order of seated students.',
    prerequisites: ['Arrays', 'Swapping two variables', 'Relative order concept'],
    fundamentalRefs: [
      {
        refId: 'inPlacePointers',
        howItHelps:
          'write marks where the next non-zero belongs; read scans ahead. Every non-zero swaps directly into write, naturally pushing zeroes rightward.',
      },
    ],
    terminology: [
      { term: 'In-Place', meaning: 'Mutating the original array with O(1) extra memory.' },
      { term: 'Stable / Relative Order', meaning: 'If 1 came before 3 originally, 1 still comes before 3 afterward.' },
    ],
    whyNeeded:
      'Repeatedly erasing 0 and pushing back costs O(n²). Read/write swaps finish cleanly in one O(n) pass.',
    patternClues: [
      'Move matching/non-matching elements to one end',
      'Preserve relative order + modify in-place',
    ],
    logicExplanation: [
      'Set write = 0.',
      'Loop read from 0 to n - 1.',
      'If nums[read] != 0, swap(nums[write], nums[read]) and increment write.',
      'All zeroes automatically bubble behind write.',
    ],
    mistakesAndEdgeCases: [
      'Swapping a non-zero with the last element — destroys relative order!',
      'Array with NO zeroes -> swapping write==read leaves it unchanged (you can guard with if (read != write) to avoid unnecessary writes).',
      'All zeroes -> loop makes zero swaps, array stays valid.',
    ],
    interviewRelevance:
      'Often tests how cleanly you minimize write operations (important for SSD/flash memory follow-ups).',
  },
  'ah-09': {
    title: 'Remove Duplicates from Sorted Array',
    difficulty: 'easy',
    pattern: 'In-Place Read / Write',
    tags: ['Array', 'Two Pointers', 'Sorted'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [0, 0, 1, 1, 1, 2, 2, 3]',
      output: 'k = 4, front = [0, 1, 2, 3]',
      explain: 'First 4 positions hold unique values in sorted order.',
    },
    introduction:
      'Because the array is already sorted, identical numbers sit right next to each other. Pack every unique value neatly into the front.',
    whatItAsks:
      'Remove duplicates in-place so the first k positions contain unique values in sorted order, and return k.',
    realLifeExample:
      'Scanning a sorted printed attendance list and copying only the first time each name appears onto a clean top section.',
    prerequisites: ['Sorted arrays', 'In-place index updates'],
    fundamentalRefs: [
      {
        refId: 'inPlacePointers',
        howItHelps:
          'write tracks the last unique element kept. Whenever read finds a brand-new value (nums[read] != nums[write]), advance write and copy it over.',
      },
    ],
    terminology: [
      { term: 'Unique Prefix', meaning: 'Indices [0..k-1] hold the deduplicated answer; values after index k-1 do not matter.' },
    ],
    whyNeeded:
      'Using a Hash Set wastes O(n) space and ignores the huge gift that the array is already sorted!',
    patternClues: [
      'Input is SORTED',
      'Remove duplicates in-place and return new length k',
    ],
    logicExplanation: [
      'If array is empty return 0. Start write = 0.',
      'Loop read from 1 to n - 1.',
      'If nums[read] != nums[write]: increment write, set nums[write] = nums[read].',
      'Return write + 1 (count of unique items).',
    ],
    mistakesAndEdgeCases: [
      'Returning write instead of write + 1 (off-by-one error!).',
      'Forgetting empty array edge case.',
      'Checking nums[read] == nums[read-1] incorrectly after overwriting front slots.',
    ],
    interviewRelevance:
      'Direct warmup for Remove Duplicates II (at most 2 occurrences allowed).',
  },
  'ah-10': {
    title: 'Merge Sorted Array',
    difficulty: 'easy',
    pattern: 'Backwards Three-Pointer Merge',
    tags: ['Array', 'Two Pointers', 'In-Place'],
    complexity: { time: 'O(m + n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums1 = [1, 2, 3, 0, 0, 0] (m=3), nums2 = [2, 5, 6] (n=3)',
      output: '[1, 2, 2, 3, 5, 6]',
      explain: 'Merge from the back directly into nums1’s empty trailing slots.',
    },
    introduction:
      'You have two sorted arrays. The first one conveniently has extra empty space at its end to fit everything from the second array.',
    whatItAsks:
      'Merge nums2 into nums1 in-place so nums1 becomes one fully sorted array of length m + n.',
    realLifeExample:
      'Merging two sorted stacks of graded exam sheets into one big folder that has blank space reserved at the bottom.',
    prerequisites: ['Sorted merge intuition', 'Looping backward from end index'],
    fundamentalRefs: [
      {
        refId: 'inPlacePointers',
        howItHelps:
          'Writing from the FRONT overwrites unread nums1 values. Writing from the BACK (index m+n-1) fills empty buffer slots safely!',
      },
    ],
    terminology: [
      { term: 'Buffer Space', meaning: 'The n trailing zero slots already allocated inside nums1.' },
      { term: 'Reverse Fill', meaning: 'Placing the LARGEST remaining element at write index k going down to 0.' },
    ],
    whyNeeded:
      'Appending and sorting takes O((m+n) log(m+n)). Merging from the back runs in optimal O(m+n) time and O(1) space.',
    patternClues: [
      'Two sorted arrays and first array has extra trailing capacity',
      'In-place merge requirement',
    ],
    logicExplanation: [
      'Set i = m - 1, j = n - 1, write = m + n - 1.',
      'While j >= 0: if i >= 0 and nums1[i] > nums2[j], put nums1[i--] at nums1[write--]; else put nums2[j--].',
      'Stop when j < 0 (remaining nums1 elements are already in place!).',
    ],
    mistakesAndEdgeCases: [
      'Merging forward from index 0 and accidentally overwriting nums1 elements before reading them.',
      'Stopping when i < 0 instead of j < 0 — leaves smaller nums2 items uncopied! (e.g. nums1=[4,5,6,0,0,0], nums2=[1,2,3]).',
      'm = 0 case -> must copy all of nums2 into nums1.',
    ],
    interviewRelevance:
      'Classic pointer direction test — interviewers specifically want to see you think of merging BACKWARD.',
  },
  'ah-11': {
    title: 'Rotate Array',
    difficulty: 'medium',
    pattern: 'Triple Reverse Trick',
    tags: ['Array', 'Math', 'In-Place'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [1, 2, 3, 4, 5, 6, 7], k = 3',
      output: '[5, 6, 7, 1, 2, 3, 4]',
      explain: 'Last 3 elements wrap around to the front.',
    },
    introduction:
      'Shift every element of the array right by k steps, wrapping elements that fall off the end back around to the front.',
    whatItAsks:
      'Rotate nums to the right by k steps in-place using O(1) extra space.',
    realLifeExample:
      'Rotating photos in a carousel banner or shifting seats in a circular game of musical chairs.',
    prerequisites: ['Modulo operator (%)', 'Reversing a subarray with two pointers'],
    fundamentalRefs: [
      {
        refId: 'twoPointers',
        howItHelps:
          'Swapping symmetric ends reverses any range [l..r] in-place in O(1) space. Three clean reversals achieve the exact rotation!',
      },
    ],
    terminology: [
      { term: 'Modulo Wrap', meaning: 'k = k % n handles cases where k >= n (rotating n times returns to original).' },
      { term: 'Triple Reverse', meaning: 'Reverse ALL -> reverse [0..k-1] -> reverse [k..n-1].' },
    ],
    whyNeeded:
      'Shifting 1 step at a time k times takes O(n * k). Copy array takes O(n) space. Triple reverse runs in O(n) time and O(1) space!',
    patternClues: [
      'Circular shift left or right by k positions',
      'Asked to do it in-place with O(1) memory',
    ],
    logicExplanation: [
      'First reduce k = k % n (if k == 0, nothing to do).',
      'Reverse entire array [0..n-1] so the tail moves to the front (reversed).',
      'Reverse first chunk [0..k-1] to fix its internal order.',
      'Reverse remaining chunk [k..n-1] to fix its internal order.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting k = k % n — crashes out-of-bounds when k > n!',
      'Confusing RIGHT rotation (reverse [0..k-1] and [k..n-1]) with LEFT rotation.',
      'Empty array or n == 1 -> avoid dividing by 0.',
    ],
    interviewRelevance:
      'Very popular because the triple-reverse proof is super clean and memorable during live coding.',
  },
  'ah-12': {
    title: 'Single Number',
    difficulty: 'easy',
    pattern: 'Bitwise XOR',
    tags: ['Array', 'Bit Manipulation'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [4, 1, 2, 1, 2]',
      output: '4',
      explain: '1 and 2 appear twice and cancel out; only 4 appears once.',
    },
    introduction:
      'Every number in the array has an identical twin except ONE lonely number. Find that single number without using extra memory.',
    whatItAsks:
      'Given a non-empty array where every element appears twice except one, return that single element in O(n) time and O(1) space.',
    realLifeExample:
      'Matching pairs of socks after laundry — the one unmatched sock left at the end is your answer.',
    prerequisites: ['Binary representation basics', 'XOR operator (^)'],
    fundamentalRefs: [
      {
        refId: 'xorProperty',
        howItHelps:
          'Since a ^ a = 0 and a ^ 0 = a, XOR-ing the entire array wipes out every twin pair and leaves only the lonely number.',
      },
    ],
    terminology: [
      { term: 'Commutative', meaning: 'a ^ b == b ^ a — twins cancel even when far apart!' },
      { term: 'Self-inverse', meaning: 'Any number XORed with itself becomes 0.' },
    ],
    whyNeeded:
      'Hash Map costs O(n) space and violates the problem’s constant-space constraint.',
    patternClues: [
      'Every element appears EVEN times (twice) except one appearing ONCE',
      'Must use O(n) time and O(1) space',
    ],
    logicExplanation: [
      'Initialize ans = 0.',
      'For every x in nums: ans = ans ^ x.',
      'Return ans.',
    ],
    mistakesAndEdgeCases: [
      'Thinking XOR still works when twins appear 3 times (it doesn’t — Single Number II needs bit counting mod 3!).',
      'Initializing ans with nums[0] and looping from index 0 (doubles nums[0] and cancels it!).',
    ],
    interviewRelevance:
      'Gateway question to bit manipulation. Expect follow-ups for triples or two unique numbers.',
  },
  'ah-13': {
    title: 'Sort Colors',
    difficulty: 'medium',
    pattern: 'Dutch National Flag',
    tags: ['Array', 'Two Pointers', 'Partition'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [2, 0, 2, 1, 1, 0]',
      output: '[0, 0, 1, 1, 2, 2]',
      explain: 'All 0s first, then 1s, then 2s — sorted in a single pass.',
    },
    introduction:
      'Sort an array containing only 0 (red), 1 (white), and 2 (blue) in-place WITHOUT calling the built-in sort() function, ideally in one single pass.',
    whatItAsks:
      'Group all 0s left, 1s middle, and 2s right in-place using O(1) extra space and one scan.',
    realLifeExample:
      'Sorting three colored balls (red, white, blue) into three adjacent bins without dumping them onto a second table.',
    prerequisites: ['Swapping elements', 'Maintaining loop invariants'],
    fundamentalRefs: [
      {
        refId: 'threeWayPartition',
        howItHelps:
          'low, mid, high divide the array into 4 clean zones: 0s, 1s, unknown, and 2s. One sweep settles every element.',
      },
    ],
    terminology: [
      { term: 'Loop Invariant', meaning: 'A guarantee that stays true before and after every single loop iteration.' },
      { term: 'Unknown Region', meaning: 'The range [mid..high] waiting to be inspected.' },
    ],
    whyNeeded:
      'Built-in sort takes O(n log n). Two-pass counting works, but Dutch National Flag achieves the optimal ONE-pass interview solution.',
    patternClues: [
      'Only 3 distinct categories/keys exist in the array',
      'Prompt says "one-pass algorithm using only constant extra space"',
    ],
    logicExplanation: [
      'Set low = 0, mid = 0, high = n - 1.',
      'While mid <= high:',
      'If nums[mid] == 0: swap(nums[low], nums[mid]); low++; mid++.',
      'Else if nums[mid] == 1: mid++.',
      'Else (2): swap(nums[mid], nums[high]); high-- (DO NOT increment mid!).',
    ],
    mistakesAndEdgeCases: [
      'Incrementing mid after swapping with high — the value brought back from high hasn’t been checked yet (could be 0 or 2)!',
      'Using while (mid < high) instead of mid <= high — skips inspecting the very last element.',
    ],
    interviewRelevance:
      'Very common Amazon/Microsoft screening problem. Be ready to explain why mid advances on 0-swap but NOT on 2-swap.',
  },
  'ah-14': {
    title: 'Product of Array Except Self',
    difficulty: 'medium',
    pattern: 'Prefix & Suffix Product',
    tags: ['Array', 'Prefix Sum/Product'],
    complexity: { time: 'O(n)', space: 'O(1) extra' },
    sampleIO: {
      input: 'nums = [1, 2, 3, 4]',
      output: '[24, 12, 8, 6]',
      explain: 'Index 1 gets 1 * 3 * 4 = 12 (everything except nums[1]).',
    },
    introduction:
      'Build an output array where answer[i] equals the product of ALL numbers in nums except nums[i] — WITHOUT using the division operator (/).',
    whatItAsks:
      'Return answer[i] = product of left elements × product of right elements, in O(n) time without division.',
    realLifeExample:
      'Calculating combined team multiplier excluding one player’s score to measure that player’s impact.',
    prerequisites: ['Prefix accumulation', 'Running product variable'],
    fundamentalRefs: [
      {
        refId: 'prefixSum',
        howItHelps:
          'Just like prefix sums, storing product-from-left in pass 1 and multiplying product-from-right in pass 2 gives exact answer without division!',
      },
    ],
    terminology: [
      { term: 'Prefix Product', meaning: 'Product of all elements strictly to the LEFT of index i.' },
      { term: 'Suffix Product', meaning: 'Product of all elements strictly to the RIGHT of index i.' },
    ],
    whyNeeded:
      'Dividing totalProduct / nums[i] breaks immediately when there is a 0 in the array and is explicitly forbidden by the prompt.',
    patternClues: [
      'Need aggregate of "everything except index i"',
      'Division forbidden or zeroes can appear',
    ],
    logicExplanation: [
      'Create ans array of size n initialized with 1.',
      'Left pass (i = 0..n-1): ans[i] = leftProd; then leftProd *= nums[i].',
      'Right pass (i = n-1..0): ans[i] *= rightProd; then rightProd *= nums[i].',
      'Return ans.',
    ],
    mistakesAndEdgeCases: [
      'Single zero like [1, 2, 0, 4] -> output MUST be [0, 0, 8, 0]. Prefix/suffix handles it automatically!',
      'Two zeroes like [0, 2, 0, 4] -> every slot becomes 0.',
      'Multiplying nums[i] into leftProd BEFORE assigning ans[i] (accidentally includes self!).',
    ],
    interviewRelevance:
      'Interviewers love seeing you optimize from two extra arrays down to O(1) extra space (excluding output array).',
  },
  'ah-15': {
    title: 'Longest Consecutive Sequence',
    difficulty: 'medium',
    pattern: 'Hash Set Sequence Start',
    tags: ['Array', 'Hash Set'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    sampleIO: {
      input: 'nums = [100, 4, 200, 1, 3, 2]',
      output: '4',
      explain: 'The longest consecutive run is [1, 2, 3, 4], length 4.',
    },
    introduction:
      'Given an unsorted array of integers, find the length of the longest run of consecutive numbers (like 1, 2, 3, 4) in O(n) time!',
    whatItAsks:
      'Return the maximum length of consecutive integers present anywhere in nums (order inside array doesn’t matter).',
    realLifeExample:
      'Checking the longest uninterrupted streak of login dates recorded in shuffled log files.',
    prerequisites: ['Hash Set lookups', 'While loop expansion'],
    fundamentalRefs: [
      {
        refId: 'hashSet',
        howItHelps:
          'Put all numbers in a Hash Set. ONLY start counting upward from x when (x - 1) is NOT in the set — guaranteeing every number is visited at most twice total (O(n)!).',
      },
    ],
    terminology: [
      { term: 'Sequence Start', meaning: 'A number x such that x - 1 does NOT exist in the set.' },
      { term: 'Amortized O(n)', meaning: 'Even with a while loop inside a for loop, each number enters the while loop at most ONCE.' },
    ],
    whyNeeded:
      'Sorting takes O(n log n), which violates the strict O(n) target. Starting only at true sequence heads makes Hash Set blazing fast.',
    patternClues: [
      'Unsorted array asking for consecutive integer run',
      'Prompt requires O(n) time',
    ],
    logicExplanation: [
      'Insert all elements of nums into a Hash Set.',
      'Loop over each unique num in the set (NOT raw array, to avoid duplicate work!).',
      'If (num - 1) exists in set, skip — num is in the middle of a sequence.',
      'Otherwise start curr = num, streak = 1; while (curr + 1) in set, increment both. Track maxStreak.',
    ],
    mistakesAndEdgeCases: [
      'Counting upward from EVERY element instead of checking !set.count(num - 1) -> degrades to O(n²)!',
      'Iterating over duplicate-heavy nums instead of unique set elements -> TLE on repeated inputs.',
      'Empty array -> return 0.',
    ],
    interviewRelevance:
      'Great test of proving why a nested while-loop still runs in linear O(n) time.',
  },
  'ah-16': {
    title: 'Subarray Sum Equals K',
    difficulty: 'medium',
    pattern: 'Prefix Sum + Hash Map',
    tags: ['Array', 'Prefix Sum', 'Hash Map', 'Top Interview'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    sampleIO: {
      input: 'nums = [1, 1, 1], k = 2',
      output: '2',
      explain: 'Subarrays [0..1] and [1..2] both sum to 2.',
    },
    introduction:
      'Count HOW MANY contiguous subarrays sum to exactly k. Careful: negative numbers and zeroes are allowed, so Sliding Window FAILS here!',
    whatItAsks:
      'Return the total count of non-empty contiguous subarrays whose elements add up to k.',
    realLifeExample:
      'Counting how many consecutive day windows in an account ledger had net profit/loss equal to exactly ₹1,000.',
    prerequisites: ['Running prefix sum', 'Frequency Hash Map'],
    fundamentalRefs: [
      {
        refId: 'prefixSum',
        howItHelps:
          'If current prefix sum is S, any earlier prefix equal to (S - k) creates a valid subarray ending RIGHT here with sum k.',
      },
      {
        refId: 'hashMap',
        howItHelps:
          'Stores how many times each prefix sum occurred so far (because zeroes/negatives can make the same prefix repeat!).',
      },
    ],
    terminology: [
      { term: 'Prefix Frequency', meaning: 'map[sum] = count of earlier indices whose prefix equals sum.' },
      { term: 'Seed Entry map[0] = 1', meaning: 'Accounts for subarrays starting directly from index 0 where S == k.' },
    ],
    whyNeeded:
      'Sliding window assumes adding an element always increases the sum — negative numbers break that assumption completely! Prefix Sum + Hash Map handles positives, negatives, and zeroes equally.',
    patternClues: [
      'Count subarrays with EXACT sum k',
      'Negative numbers present (red flag: do NOT use sliding window!)',
    ],
    logicExplanation: [
      'Initialize map[0] = 1, sum = 0, count = 0.',
      'For each x in nums: sum += x.',
      'If (sum - k) exists in map, add map[sum - k] to count.',
      'Increment map[sum]++ (after checking, to handle k = 0 safely!).',
    ],
    mistakesAndEdgeCases: [
      'Forgetting map[0] = 1 — misses every subarray starting at index 0.',
      'Using sliding window when negative numbers exist.',
      'Updating map[sum] BEFORE checking map[sum - k] — breaks k = 0 by counting empty subarrays!',
    ],
    interviewRelevance:
      'One of the highest-frequency interview questions at Google, Meta, and Amazon. Know why sliding window fails here!',
  },
  'ah-17': {
    title: 'Maximum Product Subarray',
    difficulty: 'medium',
    pattern: 'Track Both Max & Min',
    tags: ['Array', 'DP', 'Sign Flip'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [2, 3, -2, 4]',
      output: '6',
      explain: 'Subarray [2, 3] gives product 6.',
    },
    introduction:
      'Just like Maximum Subarray — except we MULTIPLY instead of add. One tiny twist changes everything: negative × negative becomes POSITIVE!',
    whatItAsks:
      'Find the largest product of any non-empty contiguous subarray.',
    realLifeExample:
      'Finding a consecutive sequence of scaling multipliers yielding the highest net gain when negative flips reverse direction.',
    prerequisites: ["Kadane's Algorithm", 'Negative number multiplication rules'],
    fundamentalRefs: [
      {
        refId: 'kadane',
        howItHelps:
          'Same running-best idea as Kadane, EXCEPT we track BOTH maxSoFar and minSoFar — because today’s huge negative min can flip into tomorrow’s huge positive max!',
      },
    ],
    terminology: [
      { term: 'Sign Flip', meaning: 'Multiplying by a negative swaps the roles of max and min.' },
      { term: 'Zero Reset', meaning: 'A 0 wipes any running product to 0, naturally forcing a fresh start.' },
    ],
    whyNeeded:
      'Standard Kadane throws away negative streaks — throwing away -10 when a -5 comes next misses +50!',
    patternClues: [
      'Contiguous product (not sum)',
      'Contains negatives and/or zeroes',
    ],
    logicExplanation: [
      'Start maxP = nums[0], minP = nums[0], ans = nums[0].',
      'For i = 1..n-1, let x = nums[i].',
      'If x < 0, swap(maxP, minP).',
      'Update maxP = max(x, maxP * x), minP = min(x, minP * x), ans = max(ans, maxP).',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to swap maxP and minP when x < 0 (or overwriting maxP before using old maxP for minP).',
      'Single negative element [-2] -> answer is -2, not 0.',
      'Zero inside array like [-2, 0, -1] -> answer is 0.',
    ],
    interviewRelevance:
      'Classic Kadane twist testing if you really understand WHY Kadane works rather than memorizing code.',
  },
  'ah-18': {
    title: 'Set Matrix Zeroes',
    difficulty: 'medium',
    pattern: 'First Row/Col In-Place Markers',
    tags: ['Matrix', 'In-Place'],
    complexity: { time: 'O(m × n)', space: 'O(1)' },
    sampleIO: {
      input: '[[1,1,1],[1,0,1],[1,1,1]]',
      output: '[[1,0,1],[0,0,0],[1,0,1]]',
      explain: 'Center cell (1,1) is 0, so row 1 and col 1 become all 0s.',
    },
    introduction:
      'If any cell in an m×n matrix is 0, wipe its ENTIRE row and ENTIRE column to 0 — in-place!',
    whatItAsks:
      'Modify the matrix in-place so rows and columns containing an original 0 become all 0s.',
    realLifeExample:
      'A spreadsheet rule: if any entry in a row or column fails validation (0), zero out that row and column simultaneously.',
    prerequisites: ['2D matrix nested loops', 'Distinguishing original vs newly set zeroes'],
    fundamentalRefs: [
      {
        refId: 'matrixBoundaries',
        howItHelps:
          'Reuse row 0 and col 0 themselves as marker flags instead of allocating extra arrays, keeping space strictly O(1)!',
      },
    ],
    terminology: [
      { term: 'Simultaneous Update', meaning: 'Only ORIGINAL zeroes trigger clearing; zeroes you write mid-pass must NOT trigger cascading wipes.' },
      { term: 'Marker Flags', meaning: 'Separate booleans firstRowZero and firstColZero prevent cell (0,0) from mixing row & col meaning.' },
    ],
    whyNeeded:
      'Zeroing immediately while scanning destroys the whole matrix into all zeroes! Extra marker arrays work in O(m+n) space, and reusing row 0/col 0 achieves optimal O(1) space.',
    patternClues: [
      '2D matrix mutation depends on ORIGINAL state of other cells',
      'Prompt asks for constant O(1) extra space',
    ],
    logicExplanation: [
      'First record whether row 0 or col 0 originally contain any 0 (two booleans).',
      'Scan inner grid (r>=1, c>=1): if matrix[r][c] == 0, set markers matrix[r][0] = 0 and matrix[0][c] = 0.',
      'Second scan (r>=1, c>=1): if matrix[r][0] == 0 or matrix[0][c] == 0, set matrix[r][c] = 0.',
      'Finally zero out row 0 if firstRowZero is true, and col 0 if firstColZero is true.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting the collision at cell (0,0) — row 0 and col 0 overlap there, so two booleans keep them cleanly separated.',
      'Clearing row 0 / col 0 too early (before finishing the inner grid pass).',
    ],
    interviewRelevance:
      'Often asked to check clean engineering discipline: explain O(m*n) copy -> O(m+n) sets -> O(1) in-place markers.',
  },
  'ah-19': {
    title: 'Spiral Matrix',
    difficulty: 'medium',
    pattern: 'Shrinking 4 Boundaries',
    tags: ['Matrix', 'Simulation'],
    complexity: { time: 'O(m × n)', space: 'O(1) extra' },
    sampleIO: {
      input: '[[1,2,3],[4,5,6],[7,8,9]]',
      output: '[1,2,3,6,9,8,7,4,5]',
      explain: 'Walk outer ring clockwise, then inner center 5.',
    },
    introduction:
      'Walk around a 2D matrix in a clockwise spiral starting from the top-left corner until every cell is collected exactly once.',
    whatItAsks:
      'Return a 1D list of all matrix elements in clockwise spiral order.',
    realLifeExample:
      'A robot vacuum cleaning a rectangular room in shrinking clockwise loops toward the center.',
    prerequisites: ['2D array indexing', 'While loop boundaries'],
    fundamentalRefs: [
      {
        refId: 'matrixBoundaries',
        howItHelps:
          'Maintain top, bottom, left, right walls. After walking a wall, shrink it inward immediately so no corner gets visited twice.',
      },
    ],
    terminology: [
      { term: 'Boundary Guard', meaning: 'Checking if (top <= bottom) before walking left, and if (left <= right) before walking up.' },
    ],
    whyNeeded:
      'Trying to calculate spiral coordinates by math formulas creates ugly bugs on rectangular (non-square) grids like 1×4 or 3×1.',
    patternClues: [
      'Walk grid perimeter layer by layer',
      'Non-square m × n matrix traversal',
    ],
    logicExplanation: [
      'Set top=0, bottom=m-1, left=0, right=n-1.',
      'While top <= bottom && left <= right:',
      '1. Walk top row left→right, then top++.',
      '2. Walk right col top→bottom, then right--.',
      '3. If top <= bottom, walk bottom row right→left, then bottom--.',
      '4. If left <= right, walk left col bottom→top, then left++.',
    ],
    mistakesAndEdgeCases: [
      'Omitting the two inner if-checks -> duplicates cells on single-row (1×4) or single-column (4×1) matrices!',
      'Using m and n mixed up on non-square matrices.',
    ],
    interviewRelevance:
      'Tests clean, bug-free implementation under pressure without off-by-one slips.',
  },
  'ah-20': {
    title: 'Merge Intervals',
    difficulty: 'medium',
    pattern: 'Sort + Linear Merge',
    tags: ['Array', 'Intervals', 'Sorting', 'Top Interview'],
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    sampleIO: {
      input: '[[1,3],[2,6],[8,10],[15,18]]',
      output: '[[1,6],[8,10],[15,18]]',
      explain: '[1,3] and [2,6] overlap because 2 <= 3, merging into [1,6].',
    },
    introduction:
      'You receive a list of time ranges (possibly unsorted). Combine every overlapping or touching pair into clean non-overlapping intervals.',
    whatItAsks:
      'Return a sorted list of merged non-overlapping intervals covering the exact same ranges.',
    realLifeExample:
      'Consolidating overlapping calendar meetings or merging active server uptime logs.',
    prerequisites: ['Sorting pairs/vectors by first element', 'Max comparisons'],
    fundamentalRefs: [
      {
        refId: 'intervals',
        howItHelps:
          'Sorting by start time places all potentially overlapping ranges right next to each other, turning merging into one clean scan.',
      },
    ],
    terminology: [
      { term: 'Touching Intervals', meaning: 'Ranges like [1,4] and [4,5] share endpoint 4 and DO merge into [1,5].' },
      { term: 'Nested Interval', meaning: 'Cases like [1,10] and [2,5] — keep max(10, 5) = 10, NOT 5!' },
    ],
    whyNeeded:
      'Without sorting first, an interval at index 99 might bridge intervals at index 0 and index 50, forcing ugly multi-pass checks.',
    patternClues: [
      'Input is array of [start, end] pairs',
      'Combine overlapping blocks/ranges',
    ],
    logicExplanation: [
      'Sort intervals ascending by start value.',
      'Push the first interval into result.',
      'For each remaining interval [s, e]: compare s with result.back()[1].',
      'If s <= lastEnd, update lastEnd = max(lastEnd, e). Else push [s, e].',
    ],
    mistakesAndEdgeCases: [
      'Forgetting max(lastEnd, e) — breaks nested interval [1,10] + [2,5] by shrinking end to 5!',
      'Using < instead of <= when touching endpoints count as overlapping.',
      'Single interval or empty input.',
    ],
    interviewRelevance:
      'Top-tier placement question. Frequently extended to Insert Interval and Meeting Rooms.',
  },
}
