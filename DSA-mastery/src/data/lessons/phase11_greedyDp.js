/**
 * Phase 11 — Greedy + Dynamic Programming (Questions 107–120)
 */
export const PHASE_11_LESSONS = {
  'dp-01': {
    title: 'Assign Cookies',
    difficulty: 'easy',
    pattern: 'Sort + Two-Pointer Greedy',
    tags: ['Greedy', 'Sorting', 'Two Pointers'],
    complexity: { time: 'O(n log n + m log m)', space: 'O(1) extra' },
    sampleIO: {
      input: 'greed = [1, 2, 3], cookies = [1, 1]',
      output: '1',
      explain: 'Only 1 child with greed 1 can be satisfied by cookie size 1.',
    },
    introduction:
      'Maximize how many happy children get a cookie satisfying their minimum greed factor (each child gets at most 1 cookie).',
    whatItAsks:
      'Return maximum count of satisfied children.',
    realLifeExample:
      'Matching minimum-spec hardware or tasks to workers without wasting high-tier resources on easy jobs.',
    prerequisites: ['Sorting', 'Two forward pointers'],
    fundamentalRefs: [
      {
        refId: 'greedy',
        howItHelps:
          'Sort both lists. Give the SMALLEST cookie that still satisfies the LEAST-greedy child — saving big cookies for pickier children!',
      },
    ],
    terminology: [
      { term: 'Exchange Argument', meaning: 'Giving a bigger cookie when a smaller works never helps satisfy more children.' },
    ],
    whyNeeded:
      'Friendly warm-up building intuition for greedy matching proofs.',
    patternClues: [
      'Maximize count of pairs meeting value >= requirement',
    ],
    logicExplanation: [
      'Sort g (greed) and s (cookies) ascending.',
      'Start i = 0 (child), j = 0 (cookie).',
      'While i < g.size() && j < s.size(): if s[j] >= g[i], i++; always j++.',
      'Return i (satisfied children count!).',
    ],
    mistakesAndEdgeCases: [
      'Advancing i even when cookie was too small (skipping easy children wastes cookies!).',
    ],
    interviewRelevance:
      'Cleanest introductory Greedy question.',
  },
  'dp-02': {
    title: 'Jump Game',
    difficulty: 'medium',
    pattern: 'Greedy Farthest Reach',
    tags: ['Greedy', 'Array', 'Top Interview'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [2, 3, 1, 1, 4]',
      output: 'true',
      explain: 'Jump 0->1 (max reach 4), which reaches the last index!',
    },
    introduction:
      'Each array element tells you the MAXIMUM jump length forward from that spot. Determine if you can reach the very last index!',
    whatItAsks:
      'Return true if last index n-1 is reachable starting at index 0.',
    realLifeExample:
      'Checking whether fuel stations along a highway allow reaching the final city.',
    prerequisites: ['Tracking running maximum'],
    fundamentalRefs: [
      {
        refId: 'greedy',
        howItHelps:
          'Track farthest index reachable so far! If your loop ever steps onto an index i > farthest, you are stranded -> return false!',
      },
    ],
    terminology: [
      { term: 'Reach Horizon', meaning: 'farthest = max(farthest, i + nums[i]) represents the furthest reachable index seen yet.' },
    ],
    whyNeeded:
      'DP takes O(n²) here. One greedy horizon variable nails it in O(n) / O(1)!',
    patternClues: [
      'Can you reach the end given max jump length at each index?',
    ],
    logicExplanation: [
      'Start farthest = 0.',
      'Loop i from 0 to n - 1: if i > farthest, return false.',
      'Update farthest = max(farthest, i + nums[i]).',
      'If farthest >= n - 1, return true early!',
    ],
    mistakesAndEdgeCases: [
      'Single element [0] -> already at the end, MUST return true!',
      'Zero trap [3, 2, 1, 0, 4] -> stops at index 4 > farthest(3) -> false.',
    ],
    interviewRelevance:
      'Awesome interview pair with Jump Game II!',
  },
  'dp-03': {
    title: 'Jump Game II',
    difficulty: 'medium',
    pattern: 'Greedy BFS-Layer Windows',
    tags: ['Greedy', 'Array', 'Top Interview'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [2, 3, 1, 1, 4]',
      output: '2',
      explain: 'Jump 0->1 (1 jump), then 1->4 (2 jumps).',
    },
    introduction:
      'Now you KNOW the last index is reachable — find the MINIMUM number of jumps needed to get there!',
    whatItAsks:
      'Return minimum jump count from index 0 to n - 1.',
    realLifeExample:
      'Finding minimum number of refuel stops or network hops along a linear path.',
    prerequisites: ['Jump Game I greedy horizon'],
    fundamentalRefs: [
      {
        refId: 'greedy',
        howItHelps:
          'Treat each jump like a BFS layer [0..currEnd]. While walking inside the layer, record farthest reach for the NEXT jump; when i hits currEnd, commit jumps++ and expand currEnd = farthest!',
      },
    ],
    terminology: [
      { term: 'Implicit BFS Window', meaning: 'Every jump range behaves exactly like one level of Breadth-First Search — without needing a queue!' },
    ],
    whyNeeded:
      'Upgrades O(n²) DP into an astonishingly clean O(n) / O(1) greedy sweep!',
    patternClues: [
      'MINIMUM jumps to reach end of array',
    ],
    logicExplanation: [
      'Start jumps = 0, currEnd = 0, farthest = 0.',
      'Loop i from 0 to n - 2 (stop before last index!):',
      'farthest = max(farthest, i + nums[i]).',
      'If i == currEnd: jumps++; currEnd = farthest.',
      'Return jumps.',
    ],
    mistakesAndEdgeCases: [
      'Looping up to i <= n - 1 instead of i < n - 1 (counts an extra unnecessary jump right at the finish line!).',
      'Single element [0] -> 0 jumps.',
    ],
    interviewRelevance:
      'Super memorable Greedy classic at Amazon, Google, and Uber.',
  },
  'dp-04': {
    title: 'Non-overlapping Intervals',
    difficulty: 'medium',
    pattern: 'Sort by End Time (Activity Selection)',
    tags: ['Greedy', 'Intervals', 'Sorting'],
    complexity: { time: 'O(n log n)', space: 'O(1) extra' },
    sampleIO: {
      input: 'intervals = [[1,2],[2,3],[3,4],[1,3]]',
      output: '1',
      explain: 'Removing [1,3] leaves 3 non-overlapping intervals.',
    },
    introduction:
      'Find the MINIMUM number of intervals you must remove so the remaining schedule has zero overlaps.',
    whatItAsks:
      'Return minimum removal count (touching endpoints like [1,2] and [2,3] do NOT overlap here!).',
    realLifeExample:
      'Scheduling maximum non-clashing meetings inside a single conference room!',
    prerequisites: ['Sorting by end time'],
    fundamentalRefs: [
      {
        refId: 'greedy',
        howItHelps:
          'Always KEEP the interval that ENDS EARLIEST — freeing the room sooner for maximum future meetings! Every clash forces 1 removal.',
      },
    ],
    terminology: [
      { term: 'Earliest Finish Rule', meaning: 'Sorting by END time beats sorting by start time or duration!' },
    ],
    whyNeeded:
      'Classic Activity Selection theorem — asked in nearly every algorithms exam AND placement interview.',
    patternClues: [
      'Minimum removals to eliminate overlaps / maximum disjoint meetings',
    ],
    logicExplanation: [
      'Sort intervals ascending by END time (interval[1]).',
      'Set prevEnd = intervals[0][1], removed = 0.',
      'Loop i from 1 to n-1: if intervals[i][0] < prevEnd, removed++ (drop overlapping longer one!).',
      'Else update prevEnd = intervals[i][1].',
    ],
    mistakesAndEdgeCases: [
      'Sorting by start time instead of end time (fails on [[1,100],[2,3],[4,5]] unless carefully replacing end!).',
      'Using <= instead of < (touching [1,2] and [2,3] are valid non-overlapping!).',
    ],
    interviewRelevance:
      'Pair directly with Merge Intervals to master the entire interval family.',
  },
  'dp-05': {
    title: 'Climbing Stairs',
    difficulty: 'easy',
    pattern: '1D DP (Fibonacci Recurrence)',
    tags: ['DP', 'Beginner Must-Do'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'n = 3',
      output: '3',
      explain: 'Ways: (1+1+1), (1+2), (2+1) -> 3 distinct ways.',
    },
    introduction:
      'Your very first Dynamic Programming milestone! Climbing n stairs taking either 1 or 2 steps at a time — how many distinct ways reach the top?',
    whatItAsks:
      'Return total distinct ways to reach step n.',
    realLifeExample:
      'Counting step sequences or tiling a 2×n board with 1×2 dominoes.',
    prerequisites: ['Base cases n=1, n=2', 'Recurrence thinking'],
    fundamentalRefs: [
      {
        refId: 'dp1d',
        howItHelps:
          'To land on step i, your last jump came from step (i-1) OR step (i-2). Therefore ways(i) = ways(i-1) + ways(i-2)!',
      },
    ],
    terminology: [
      { term: 'Space Optimization', meaning: 'Since dp[i] only needs the previous 2 values, two rolling ints give O(1) space!' },
    ],
    whyNeeded:
      'Pure recursion takes O(2ⁿ) and times out at n=45! DP slashes it to 45 additions.',
    patternClues: [
      'Count ways to reach n using fixed step choices',
    ],
    logicExplanation: [
      'If n <= 2 return n.',
      'Start prev2 = 1 (step 1), prev1 = 2 (step 2).',
      'Loop i from 3 to n: curr = prev1 + prev2; prev2 = prev1; prev1 = curr.',
      'Return prev1.',
    ],
    mistakesAndEdgeCases: [
      'Off-by-one between Fibonacci indexing (dp[2]=2 vs fib(2)=1).',
    ],
    interviewRelevance:
      'Best starter problem to practice explaining Recursion -> Memoization -> Tabulation -> O(1) Space!',
  },
  'dp-06': {
    title: 'House Robber',
    difficulty: 'medium',
    pattern: '1D DP (Take or Skip)',
    tags: ['DP', 'Top Interview'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [2, 7, 9, 3, 1]',
      output: '12',
      explain: 'Rob houses 0 (2), 2 (9), and 4 (1) -> max sum 12 without adjacent picks.',
    },
    introduction:
      'Maximize cash stolen from a street of houses — with one rule: you CANNOT rob two neighboring houses right next to each other!',
    whatItAsks:
      'Return maximum sum of non-adjacent elements in a linear array.',
    realLifeExample:
      'Selecting non-overlapping shifts or ads with cooldowns to maximize total reward.',
    prerequisites: ['Climbing Stairs DP mindset'],
    fundamentalRefs: [
      {
        refId: 'dp1d',
        howItHelps:
          'At house i you have 2 choices: ROB it (nums[i] + best up to i-2) OR SKIP it (best up to i-1). Take max of both!',
      },
    ],
    terminology: [
      { term: 'Take / Skip Pattern', meaning: 'dp[i] = max(dp[i-1], nums[i] + dp[i-2]).' },
    ],
    whyNeeded:
      'Greedy fails completely here (e.g. [2, 7, 9, 3, 1] or [4, 1, 2, 7]!). DP guarantees global optimum.',
    patternClues: [
      'Pick elements maximizing sum with NO two adjacent picks',
    ],
    logicExplanation: [
      'Track prev2 = 0 (dp[i-2]), prev1 = 0 (dp[i-1]).',
      'For each money in nums: curr = max(prev1, money + prev2); prev2 = prev1; prev1 = curr.',
      'Return prev1.',
    ],
    mistakesAndEdgeCases: [
      'Thinking "sum odd indices vs even indices" works — FAILS on [2, 1, 1, 2] where optimal is 2 + 2 = 4!',
    ],
    interviewRelevance:
      'Arguably the most famous Take/Skip 1D DP question in placement history.',
  },
  'dp-07': {
    title: 'House Robber II',
    difficulty: 'medium',
    pattern: 'Two Linear House Robber Runs',
    tags: ['DP', 'Circular Array'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [2, 3, 2]',
      output: '3',
      explain: 'House 0 and House 2 are adjacent in a circle — cannot rob both!',
    },
    introduction:
      'Same as House Robber — except now the houses form a CIRCLE, meaning house 0 and house n-1 are neighbors!',
    whatItAsks:
      'Return maximum non-adjacent sum on a circular street.',
    realLifeExample:
      'Scheduling cyclic shifts across midnight without back-to-back fatigue.',
    prerequisites: ['House Robber I'],
    fundamentalRefs: [
      {
        refId: 'dp1d',
        howItHelps:
          'You cannot take BOTH first and last house. So break the circle into two simple linear runs: [0..n-2] and [1..n-1] — return the better of both!',
      },
    ],
    terminology: [
      { term: 'Circle Breaking', meaning: 'Splitting cyclic constraints into two standard linear subproblems.' },
    ],
    whyNeeded:
      'Classic problem-reduction trick: reuse an already-solved helper cleanly.',
    patternClues: [
      'Circular array version of a linear DP problem',
    ],
    logicExplanation: [
      'Edge case: if n == 1 return nums[0]! (CRITICAL because [0..n-2] and [1..n-1] would both be empty!).',
      'Return max(robLinear(0, n-2), robLinear(1, n-1)).',
    ],
    mistakesAndEdgeCases: [
      'Forgetting single-house edge case n == 1 (returns 0 instead of nums[0]!).',
    ],
    interviewRelevance:
      'Classic immediate follow-up right after House Robber I.',
  },
  'dp-08': {
    title: 'Coin Change',
    difficulty: 'medium',
    pattern: 'Unbounded Knapsack Min-Coins DP',
    tags: ['DP', 'Knapsack', 'Top Interview'],
    complexity: { time: 'O(amount × coins)', space: 'O(amount)' },
    sampleIO: {
      input: 'coins = [1, 2, 5], amount = 11',
      output: '3',
      explain: '11 = 5 + 5 + 1 (3 coins minimum).',
    },
    introduction:
      'Find the FEWEST coins needed to make exact amount (unlimited copies of each coin). Careful: Greedy fails on coins like [1, 3, 4], amount = 6!',
    whatItAsks:
      'Return minimum number of coins summing to amount, or -1 if impossible.',
    realLifeExample:
      'ATM cash dispenser algorithms and minimum packet fragmentation.',
    prerequisites: ['1D DP bottom-up table', 'Sentinel infinity value'],
    fundamentalRefs: [
      {
        refId: 'dp1d',
        howItHelps:
          'Define dp[a] = fewest coins needed for sum a. Try every coin c <= a: dp[a] = min(dp[a], 1 + dp[a - c])!',
      },
    ],
    terminology: [
      { term: 'Unbounded Reuse', meaning: 'Any coin can be picked again — so read from dp[a - c] in the current state!' },
    ],
    whyNeeded:
      'Proves why Greedy fails (on [1,3,4], target=6: greedy picks 4+1+1 = 3 coins, DP finds 3+3 = 2 coins!).',
    patternClues: [
      'Minimum count of unlimited denominations summing to target',
    ],
    logicExplanation: [
      'Create dp(amount + 1, amount + 1) (acts as safe infinity without overflow!). Set dp[0] = 0.',
      'Loop a from 1 to amount: for each coin c: if c <= a, dp[a] = min(dp[a], 1 + dp[a - c]).',
      'Return dp[amount] > amount ? -1 : dp[amount].',
    ],
    mistakesAndEdgeCases: [
      'Using INT_MAX as infinity and doing 1 + dp[a - c] -> integer overflow crash! Use amount + 1 instead.',
      'Amount = 0 -> returns 0 coins.',
    ],
    interviewRelevance:
      'Top-5 DP question worldwide. Always know why Greedy fails!',
  },
  'dp-09': {
    title: 'Maximum Sum of Non-Adjacent Elements',
    difficulty: 'medium',
    pattern: '1D DP (Pick / Not-Pick)',
    tags: ['DP', 'Take/Skip', 'Interview Classic'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [1, 2, 3, 1, 3, 5, 8, 1, 9]',
      output: '24',
      explain: 'Optimal non-adjacent selection sums to 24.',
    },
    introduction:
      'The classic Indian-placement formulation (Striver/CSES/GFG favorite!) of Take/Not-Pick DP: maximize sum without picking two adjacent elements.',
    whatItAsks:
      'Return the maximum sum of any subsequence containing no adjacent indices.',
    realLifeExample:
      'Selecting non-conflicting reward milestones across a sequence of days.',
    prerequisites: ['Memoization -> Tabulation -> Space Optimization'],
    fundamentalRefs: [
      {
        refId: 'dp1d',
        howItHelps:
          'This problem is the ideal drill to explicitly practice all 4 DP stages: Recursion -> Memo -> Tabulation -> O(1) Space!',
      },
    ],
    terminology: [
      { term: 'Pick vs Not-Pick', meaning: 'pick = nums[i] + dp[i-2]; notPick = 0 + dp[i-1]; answer = max(pick, notPick).' },
    ],
    whyNeeded:
      'Solidifies the exact thought template reused in Ninja’s Training, Frog Jump, and House Robber variants.',
    patternClues: [
      'Non-adjacent subsequence max sum',
    ],
    logicExplanation: [
      'If empty return 0; if n == 1 return nums[0] (or handle negatives with max(0, ... ) depending on variant).',
      'Track prev2 = nums[0], prev1 = max(nums[0], nums[1]).',
      'For i = 2..n-1: pick = nums[i] + prev2, notPick = prev1, curr = max(pick, notPick); shift variables.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting base case when n == 1 or n == 2.',
      'Note: clarify with interviewer whether empty pick (0) is allowed if all numbers are negative!',
    ],
    interviewRelevance:
      'Huge campus-placement favorite in India (TCS Digital, Infosys SP, Amazon, Adobe).',
  },
  'dp-10': {
    title: 'Longest Increasing Subsequence',
    difficulty: 'medium',
    pattern: 'LIS DP / Tails + Binary Search',
    tags: ['DP', 'Subsequence', 'Binary Search', 'Top Interview'],
    complexity: { time: 'O(n²) / O(n log n)', space: 'O(n)' },
    sampleIO: {
      input: 'nums = [10, 9, 2, 5, 3, 7, 101, 18]',
      output: '4',
      explain: 'Subsequence [2, 3, 7, 101] has length 4.',
    },
    introduction:
      'Find the length of the longest STRICTLY increasing subsequence (you can skip elements, just never reorder them!).',
    whatItAsks:
      'Return maximum length of a strictly increasing subsequence.',
    realLifeExample:
      'Version diffs, patience sorting, and longest upward performance streak.',
    prerequisites: ['1D DP', 'Lower Bound binary search (for O(n log n) bonus)'],
    fundamentalRefs: [
      {
        refId: 'lisPattern',
        howItHelps:
          'Define dp[i] = best increasing subsequence ENDING right at index i. Check every j < i with nums[j] < nums[i] to extend!',
      },
    ],
    terminology: [
      { term: 'Patience Tails Array', meaning: 'tails[len] stores the smallest possible ending value of an increasing subsequence of length len+1.' },
    ],
    whyNeeded:
      'Blueprint for Russian Doll Envelopes, Largest Divisible Subset, and Longest String Chain!',
    patternClues: [
      'Longest strictly increasing subsequence / chain (skip allowed)',
    ],
    logicExplanation: [
      'DP O(n²): init dp(n, 1). For i=1..n-1, for j=0..i-1: if nums[j] < nums[i], dp[i] = max(dp[i], dp[j]+1). Return max(dp).',
      'Upgrade O(n log n): maintain tails[]; for each x, replace first element >= x (lower_bound), or push_back if x is largest.',
    ],
    mistakesAndEdgeCases: [
      'Using <= instead of < (problem demands STRICTLY increasing!).',
      'Thinking tails[] itself is the actual subsequence (only its LENGTH is guaranteed exact!).',
    ],
    interviewRelevance:
      'Always present O(n²) DP first, then dazzle the interviewer with the 6-line O(n log n) lower_bound optimization!',
  },
  'dp-11': {
    title: 'Longest Common Subsequence',
    difficulty: 'medium',
    pattern: '2D String DP Table',
    tags: ['DP', '2D DP', 'String', 'Top Interview'],
    complexity: { time: 'O(m × n)', space: 'O(m × n)' },
    sampleIO: {
      input: 'text1 = "abcde", text2 = "ace"',
      output: '3',
      explain: 'Shared subsequence "ace" appears in both strings in order.',
    },
    introduction:
      'The flagship 2D Dynamic Programming question! Find the length of the longest subsequence shared by two strings.',
    whatItAsks:
      'Return maximum length of common subsequence between text1 and text2.',
    realLifeExample:
      'git diff, DNA sequence alignment, and plagiarism detection tools.',
    prerequisites: ['2D grid DP setup'],
    fundamentalRefs: [
      {
        refId: 'dp2d',
        howItHelps:
          'Compare text1[i-1] with text2[j-1]: if MATCH -> 1 + dp[i-1][j-1] (diagonal!). If MISMATCH -> max(dp[i-1][j], dp[i][j-1]) (drop one char from either string!).',
      },
    ],
    terminology: [
      { term: '1-Padded DP Table', meaning: 'Using size (m+1) × (n+1) makes row 0 and col 0 clean empty-string base cases filled with 0!' },
    ],
    whyNeeded:
      'Directly unlocks Edit Distance, Longest Palindromic Subsequence, and Shortest Common Supersequence!',
    patternClues: [
      'Compare two strings allowing deletions/skips',
    ],
    logicExplanation: [
      'Create dp(m+1, vector<int>(n+1, 0)).',
      'Loop i = 1..m, j = 1..n:',
      'If text1[i-1] == text2[j-1]: dp[i][j] = 1 + dp[i-1][j-1].',
      'Else dp[i][j] = max(dp[i-1][j], dp[i][j-1]). Return dp[m][n].',
    ],
    mistakesAndEdgeCases: [
      'Indexing text1[i] instead of text1[i-1] inside a 1-padded DP table.',
    ],
    interviewRelevance:
      'Must-master 2D DP classic — know space optimization to 2 rows / 1 row too!',
  },
  'dp-12': {
    title: 'Unique Paths',
    difficulty: 'medium',
    pattern: '2D Grid Counting DP',
    tags: ['DP', '2D DP', 'Grid'],
    complexity: { time: 'O(m × n)', space: 'O(n) optimized' },
    sampleIO: {
      input: 'm = 3, n = 7',
      output: '28',
      explain: 'Robot moves only RIGHT or DOWN from top-left to bottom-right.',
    },
    introduction:
      'A robot starts at top-left (0,0) of an m×n grid and can ONLY step Right or Down. Count total unique paths to bottom-right!',
    whatItAsks:
      'Return total distinct paths from (0,0) to (m-1, n-1).',
    realLifeExample:
      'Combinatorial grid routing and simplest intro to 2D Dynamic Programming.',
    prerequisites: ['2D grid loops'],
    fundamentalRefs: [
      {
        refId: 'dp2d',
        howItHelps:
          'You can only arrive at (r, c) from ABOVE (r-1, c) or LEFT (r, c-1), so dp[r][c] = dp[r-1][c] + dp[r][c-1]!',
      },
    ],
    terminology: [
      { term: 'First Row / Col Base Case', meaning: 'Every cell along row 0 or col 0 has exactly 1 way (straight line only).' },
    ],
    whyNeeded:
      'Cleanest introductory 2D DP problem before Minimum Path Sum and Unique Paths II (with obstacles)!',
    patternClues: [
      'Count ways moving only right/down on a grid',
    ],
    logicExplanation: [
      'Create 1D rolling row dp(n, 1) (represents first row all 1s).',
      'For each row r from 1 to m-1:',
      'For each col c from 1 to n-1: dp[c] += dp[c-1] (top + left!).',
      'Return dp[n-1].',
    ],
    mistakesAndEdgeCases: [
      '1×1 grid -> 1 path.',
    ],
    interviewRelevance:
      'Also mention the O(min(m,n)) math combinatorics shortcut C(m+n-2, m-1)!',
  },
  'dp-13': {
    title: 'Partition Equal Subset Sum',
    difficulty: 'medium',
    pattern: '0/1 Knapsack Subset Sum DP',
    tags: ['DP', 'Knapsack', 'Subset Sum', 'Top Interview'],
    complexity: { time: 'O(n × target)', space: 'O(target)' },
    sampleIO: {
      input: 'nums = [1, 5, 11, 5]',
      output: 'true',
      explain: 'Total = 22 (even), target = 11. Subset [1, 5, 5] sums to 11!',
    },
    introduction:
      'Can you split an array of positive numbers into TWO subsets having the exact same sum?',
    whatItAsks:
      'Return true if a subset sums to totalSum / 2 (impossible immediately if totalSum is odd!).',
    realLifeExample:
      'Splitting server workloads or inheritance items into two perfectly balanced piles.',
    prerequisites: ['Subset sum DP', 'Backward 1D loop invariant'],
    fundamentalRefs: [
      {
        refId: 'dp2d',
        howItHelps:
          'Classic 0/1 Knapsack boolean reduction: dp[s] = true if sum s can be built using a subset of items seen so far.',
      },
    ],
    terminology: [
      { term: 'Backward Inner Loop', meaning: 'Looping s from target DOWN to num ensures each element is used AT MOST once (0/1, not unbounded)!' },
    ],
    whyNeeded:
      'Flagship 0/1 Knapsack reduction reused in Target Sum and Last Stone Weight II.',
    patternClues: [
      'Split array into two equal halves / reach exact subset sum using each item once',
    ],
    logicExplanation: [
      'Compute total sum. If total % 2 != 0, return false immediately!',
      'Set target = total / 2. Create dp(target + 1, false), dp[0] = true.',
      'For each num in nums: loop s from target DOWN to num: dp[s] = dp[s] || dp[s - num].',
      'Return dp[target].',
    ],
    mistakesAndEdgeCases: [
      'Looping s FORWARD (num..target) — accidentally lets you reuse the SAME array element multiple times!',
      'Forgetting odd total sum quick exit.',
    ],
    interviewRelevance:
      'Ask yourself: "Why backward loop here vs forward loop in Coin Change?" — interviewers LOVE that question!',
  },
  'dp-14': {
    title: 'Word Break',
    difficulty: 'medium',
    pattern: 'Prefix Segmentation DP',
    tags: ['DP', 'String', 'Hash Set', 'Top Interview'],
    complexity: { time: 'O(n² × L) / O(n²)', space: 'O(n + dict)' },
    sampleIO: {
      input: 's = "leetcode", wordDict = ["leet", "code"]',
      output: 'true',
      explain: '"leet" (0..4) + "code" (4..8) cleanly segments the entire string.',
    },
    introduction:
      'Can a glued string without spaces be cleanly chopped into valid dictionary words (words may be reused)?',
    whatItAsks:
      'Return true if s can be segmented into a sequence of dictionary words.',
    realLifeExample:
      'Search query tokenization, hashtag splitting (#datastructures), and spell checking.',
    prerequisites: ['Hash Set lookup', '1D Prefix DP'],
    fundamentalRefs: [
      {
        refId: 'dp1d',
        howItHelps:
          'Define dp[i] = true if prefix s[0..i-1] can be segmented cleanly. If any earlier j < i has dp[j] == true AND s[j..i-1] is in dict -> dp[i] = true!',
      },
      {
        refId: 'hashSet',
        howItHelps:
          'Stores wordDict for fast substring lookup.',
      },
    ],
    terminology: [
      { term: 'Prefix Validity dp[i]', meaning: 'dp[0] = true represents the empty prefix, allowing the very first word to match cleanly.' },
    ],
    whyNeeded:
      'Greedy matching fails when a shorter word matches early and traps the remainder (e.g. "cars", ["car","ca","rs"]). DP tries all valid split points!',
    patternClues: [
      'Can string be split into valid dictionary tokens / chunks?',
    ],
    logicExplanation: [
      'Put wordDict inside a Hash Set dict.',
      'Create dp(n + 1, false); dp[0] = true.',
      'Loop i from 1 to n: loop j from 0 to i - 1: if dp[j] && dict.count(s.substr(j, i - j)), set dp[i] = true and break!',
      'Return dp[n].',
    ],
    mistakesAndEdgeCases: [
      'Forgetting dp[0] = true.',
      'Greedy matching first prefix instead of checking ALL valid split points j.',
    ],
    interviewRelevance:
      'Top-10 final-phase DP problem — capstone of the 120-question DSA Mastery curriculum!',
  },
}
