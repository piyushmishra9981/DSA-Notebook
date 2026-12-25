/**
 * Phase 11 — Greedy + Dynamic Programming C++17 Master Solutions (Questions 107–120)
 */
export const PHASE_11_SOLUTIONS = {
  'dp-01': {
    constraints: '1 <= g.size() <= 3×10⁴, 0 <= s.size() <= 3×10⁴.',
    thinking: {
      observeFirst: 'Never waste a giant cookie on a child satisfied by a tiny one!',
      hints: ['Sort both greed and cookie vectors ascending.', 'Advance child pointer only when cookie satisfies them.'],
    },
    brute: {
      overview: 'Scan all cookies per child marking used ones -> O(n × m).',
      steps: ['Find smallest unused cookie >= g[i].'],
      code: `// Sorting + two pointers does the exact same greedy match in O(n log n + m log m)!`,
      lineByLine: [['Note', 'Two pointers avoid re-scanning skipped tiny cookies.']],
      dryRun: { headers: ['Matched'], rows: [['1->1 (count=1)']], finalOutput: '1' },
      time: 'O(n × m)',
      space: 'O(m)',
      whySlow: 'Re-scans unusable cookies repeatedly.',
    },
    optimal: {
      name: 'Sort + Two-Pointer Greedy',
      discovery: 'Matching smallest valid cookie maximizes remaining capacity for greedier kids.',
      steps: ['Sort g and s.', 'If s[j] >= g[i], ++i; always ++j.', 'Return i.'],
      code: `int findContentChildren(vector<int>& g, vector<int>& s) {
    sort(g.begin(), g.end());
    sort(s.begin(), s.end());
    size_t i = 0, j = 0;
    while (i < g.size() && j < s.size()) {
        if (s[j] >= g[i]) ++i;
        ++j;
    }
    return static_cast<int>(i);
}`,
      lineByLine: [['Line 6', 'Only advance child pointer i when cookie j satisfies them!']],
      dryRun: { headers: ['i', 'j', 's[j]>=g[i]?'], rows: [['0(1)', '0(1)', 'Yes -> i=1'], ['1(2)', '1(1)', 'No']], finalOutput: '1' },
      time: 'O(n log n + m log m)',
      space: 'O(1) extra',
    },
    edgeCases: ['Empty cookies array -> 0.'],
    interview: {
      script: 'Sorting both arrays and assigning the smallest sufficient cookie greedily satisfies the maximum number of children in O(n log n + m log m).',
      followUps: ['Prove greedy safety via exchange argument.'],
      whenNotToUse: 'If cookies can be combined, greedy matching fails.',
    },
    remember: {
      coreObservation: 'Smallest valid cookie -> least greedy child.',
      oneLiner: 'Sort both; if s[j]>=g[i] i++; always j++.',
      formula: 'return i;',
      trap: 'Advancing i even when cookie is too small.',
    },
  },
  'dp-02': {
    constraints: '1 <= n <= 10⁴, 0 <= nums[i] <= 10⁵.',
    thinking: {
      observeFirst: 'If your loop ever visits an index beyond your farthest reachable horizon, return false!',
      hints: ['Track farthest = max(farthest, i + nums[i]).'],
    },
    brute: {
      overview: 'DP checking dp[i] = any earlier j reaches i.',
      steps: ['Nested loops -> O(n²).'],
      code: `// O(n²) DP is overkill when a single greedy horizon solves it in O(n)/O(1)!`,
      lineByLine: [['Note', 'Every index up to farthest is continuously reachable.']],
      dryRun: { headers: ['Reach'], rows: [['[2,3,1,1,4] -> far=4 ✓']], finalOutput: 'true' },
      time: 'O(n²)',
      space: 'O(n)',
      whySlow: 'Unnecessary nested checks.',
    },
    optimal: {
      name: 'Greedy Reach Horizon',
      discovery: 'Only one integer `farthest` captures every reachable position!',
      steps: ['If i > farthest return false.', 'farthest = max(farthest, i + nums[i]).'],
      code: `bool canJump(const vector<int>& nums) {
    int farthest = 0;
    int last = static_cast<int>(nums.size()) - 1;
    for (int i = 0; i <= last; ++i) {
        if (i > farthest) return false;
        farthest = max(farthest, i + nums[i]);
        if (farthest >= last) return true;
    }
    return true;
}`,
      lineByLine: [['Line 5', 'If current spot is beyond reach, no jump ever got here!']],
      dryRun: { headers: ['i', 'nums[i]', 'farthest'], rows: [['0', '2', '2'], ['1', '3', '4 >= 4 -> true']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Single element [0] -> true!', 'Zero trap [3,2,1,0,4] -> false.'],
    interview: {
      script: 'Tracking farthest reachable index solves Jump Game in one O(n) pass and O(1) space, exiting false immediately if i ever exceeds farthest.',
      followUps: ['Jump Game II (minimum jumps #109).'],
      whenNotToUse: 'Use BFS/DP if jumps have varying costs.',
    },
    remember: {
      coreObservation: 'Only the maximum reach horizon matters.',
      oneLiner: 'if (i > far) return false; far = max(far, i + nums[i]).',
      formula: 'far >= n - 1',
      trap: 'Returning false for [0].',
    },
  },
  'dp-03': {
    constraints: '1 <= n <= 10⁴, last index GUARANTEED reachable.',
    thinking: {
      observeFirst: 'Each jump spans a BFS-like window [prevEnd+1 .. currEnd]!',
      hints: ['Loop ONLY up to n - 2 (stop before last index).', 'When i hits currEnd, commit ++jumps and set currEnd = farthest.'],
    },
    brute: {
      overview: 'DP computing min jumps to every index i.',
      steps: ['Nested loop -> O(n²).'],
      code: `// Implicit BFS greedy windows upgrade O(n²) straight to O(n)/O(1)!`,
      lineByLine: [['Note', 'No queue needed on a 1D index range.']],
      dryRun: { headers: ['Jumps'], rows: [['0 -> 1 -> 4 = 2']], finalOutput: '2' },
      time: 'O(n²)',
      space: 'O(n)',
      whySlow: 'Redundant range scans.',
    },
    optimal: {
      name: 'Greedy BFS-Layer Sweep',
      discovery: 'Track current jump end and farthest reach for the next jump.',
      steps: ['Loop i = 0..n-2.', 'farthest = max(farthest, i+nums[i]).', 'If i == currEnd: ++jumps; currEnd = farthest.'],
      code: `int jump(const vector<int>& nums) {
    int jumps = 0, currEnd = 0, farthest = 0;
    for (int i = 0; i + 1 < static_cast<int>(nums.size()); ++i) {
        farthest = max(farthest, i + nums[i]);
        if (i == currEnd) {
            ++jumps;
            currEnd = farthest;
        }
    }
    return jumps;
}`,
      lineByLine: [['Line 3', 'Stop at n-2 so we never trigger an extra jump at the finish line!']],
      dryRun: { headers: ['i', 'far', 'currEnd', 'jumps'], rows: [['0', '2', '2', '1'], ['1', '4', '2', '1'], ['2', '4', '4', '2']], finalOutput: '2' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Single element [0] -> 0 jumps.'],
    interview: {
      script: 'Each jump expands a BFS-like layer [0..currEnd]. Tracking farthest reach within that layer determines the next layer boundary in O(n) time and O(1) space.',
      followUps: ['What if end is NOT guaranteed reachable?'],
      whenNotToUse: 'Assumes end is reachable.',
    },
    remember: {
      coreObservation: 'Stop loop at n - 2!',
      oneLiner: 'if (i == currEnd) { ++jumps; currEnd = farthest; }',
      formula: 'i < n - 1',
      trap: 'Looping to i < n adds 1 extra jump when landing on last index.',
    },
  },
  'dp-04': {
    constraints: '1 <= n <= 10⁵, touching endpoints [1,2],[2,3] do NOT overlap.',
    thinking: {
      observeFirst: 'Classic Activity Selection: sort by END time so the room frees up earliest!',
      hints: ['If start < prevEnd -> overlap -> ++removed (keep earlier-ending interval!).'],
    },
    brute: {
      overview: 'DP Longest Non-overlapping chain after sorting by start.',
      steps: ['O(n²) DP — times out at 10⁵.'],
      code: `// Activity Selection greedy achieves optimal O(n log n)!`,
      lineByLine: [['Note', 'Earliest finish always dominates later finish.']],
      dryRun: { headers: ['Removed'], rows: [['[1,3] -> 1']], finalOutput: '1' },
      time: 'O(n²)',
      space: 'O(n)',
      whySlow: 'Unnecessary DP for a provably greedy problem.',
    },
    optimal: {
      name: 'Sort by End Time Greedy',
      discovery: 'Keeping earliest-ending interval maximizes remaining time.',
      steps: ['Sort by interval[1].', 'Track prevEnd = intervals[0][1].', 'If start < prevEnd ++removed; else prevEnd = end.'],
      code: `int eraseOverlapIntervals(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(),
         [](const auto& a, const auto& b) { return a[1] < b[1]; });
    int prevEnd = intervals[0][1], removed = 0;
    for (size_t i = 1; i < intervals.size(); ++i) {
        if (intervals[i][0] < prevEnd) {
            ++removed;
        } else {
            prevEnd = intervals[i][1];
        }
    }
    return removed;
}`,
      lineByLine: [['Line 6', 'Strict < allows touching [1,2] and [2,3] without removing either!']],
      dryRun: { headers: ['Sorted by end', 'Action', 'rem'], rows: [['[1,2]', 'keep (end=2)', '0'], ['[2,3]', 'keep (end=3)', '0'], ['[1,3]', '1<3 REMOVE', '1'], ['[3,4]', 'keep (end=4)', '1']], finalOutput: '1' },
      time: 'O(n log n)',
      space: 'O(1) extra',
    },
    edgeCases: ['Touching intervals [1,2],[2,3] -> 0 removals.', 'Negative timestamps.'],
    interview: {
      script: 'Sorting by end time (Activity Selection) always keeps the interval that finishes earliest, leaving maximum room for future intervals in O(n log n).',
      followUps: ['Minimum Arrows to Burst Balloons (same exact greedy!).'],
      whenNotToUse: 'Weighted intervals require DP + Binary Search instead!',
    },
    remember: {
      coreObservation: 'Max disjoint intervals -> sort by END time.',
      oneLiner: 'if (start < prevEnd) ++removed; else prevEnd = end.',
      formula: 'a[1] < b[1]',
      trap: 'Using <= instead of < removes valid touching intervals.',
    },
  },
  'dp-05': {
    constraints: '1 <= n <= 45.',
    thinking: {
      observeFirst: 'Last step onto stair i came from i-1 OR i-2 -> Fibonacci recurrence!',
      hints: ['Pure recursion takes O(2ⁿ).', 'Keep only two rolling variables prev2, prev1 for O(1) space!'],
    },
    brute: {
      overview: 'Pure recursion climb(n-1) + climb(n-2).',
      steps: ['Recomputes subproblems exponentially!'],
      code: `int climbRec(int n) {
    if (n <= 2) return n;
    return climbRec(n - 1) + climbRec(n - 2);
}`,
      lineByLine: [['Line 3', 'TLE at n = 45 (~2⁴⁵ calls)!']],
      dryRun: { headers: ['n=3'], rows: [['1+1+1, 1+2, 2+1 -> 3']], finalOutput: '3' },
      time: 'O(2ⁿ)',
      space: 'O(n) stack',
      whySlow: 'Exponential recomputation.',
    },
    optimal: {
      name: 'Space-Optimized 1D DP',
      discovery: 'dp[i] depends only on dp[i-1] and dp[i-2] -> two ints suffice!',
      steps: ['if (n<=2) return n.', 'Roll prev2=1, prev1=2 up to n.'],
      code: `int climbStairs(int n) {
    if (n <= 2) return n;
    int prev2 = 1, prev1 = 2;
    for (int i = 3; i <= n; ++i) {
        int curr = prev1 + prev2;
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
      lineByLine: [['Line 5', 'O(n) loop eliminates all exponential overlap.']],
      dryRun: { headers: ['i', 'prev2', 'prev1', 'curr'], rows: [['3', '1', '2', '3'], ['4', '2', '3', '5'], ['5', '3', '5', '8']], finalOutput: '8 (for n=5)' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['n = 1 -> 1.', 'n = 2 -> 2.'],
    interview: {
      script: 'Walk clearly through Recursion O(2ⁿ) -> Memoization O(n)/O(n) -> Tabulation -> Rolling O(1) space!',
      followUps: ['Min Cost Climbing Stairs.'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Only previous 2 stairs determine current stair.',
      oneLiner: 'ways(i) = ways(i-1) + ways(i-2) rolled in 2 vars.',
      formula: 'dp[i] = dp[i-1] + dp[i-2]',
      trap: 'Confusing dp[2]=2 with Fibonacci F(2)=1.',
    },
  },
  'dp-06': {
    constraints: '1 <= n <= 100, 0 <= nums[i] <= 400.',
    thinking: {
      observeFirst: 'At house i: ROB (nums[i] + dp[i-2]) vs SKIP (dp[i-1]).',
      hints: ['Greedy odd/even fails on [2, 1, 1, 2]!'],
    },
    brute: {
      overview: 'Recursive take/skip tree.',
      steps: ['O(2ⁿ) exponential without memoization.'],
      code: `int robRec(int i, const vector<int>& nums) {
    if (i < 0) return 0;
    return max(robRec(i - 1, nums), nums[i] + robRec(i - 2, nums));
}`,
      lineByLine: [['Line 3', 'Overlapping subproblems explode exponentially.']],
      dryRun: { headers: ['[2,7,9,3,1]'], rows: [['2+9+1 = 12']], finalOutput: '12' },
      time: 'O(2ⁿ)',
      space: 'O(n)',
      whySlow: 'Recomputes states massively.',
    },
    optimal: {
      name: 'Rolling 1D DP (Take / Skip)',
      discovery: 'Only prev1 and prev2 are needed to compute current max!',
      steps: ['prev2=0, prev1=0.', 'curr = max(prev1, x + prev2); roll forward.'],
      code: `int rob(const vector<int>& nums) {
    int prev2 = 0, prev1 = 0;
    for (int money : nums) {
        int curr = max(prev1, money + prev2);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
      lineByLine: [['Line 4', 'Picks best of skipping current house vs robbing it + non-adjacent best.']],
      dryRun: { headers: ['money', 'prev2', 'prev1', 'curr'], rows: [['2', '0', '0', '2'], ['7', '0', '2', '7'], ['9', '2', '7', '11'], ['3', '7', '11', '11'], ['1', '11', '11', '12']], finalOutput: '12' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['[2, 1, 1, 2] -> 4 (proves odd/even greedy fails!).', 'Single house -> nums[0].'],
    interview: {
      script: 'At each house I pick max(skip=prev1, rob=money+prev2). Rolling two variables solves it in O(n) time and O(1) space.',
      followUps: ['House Robber II (circle #113).', 'House Robber III (binary tree!).'],
      whenNotToUse: 'Never trust odd-vs-even sum greedy!',
    },
    remember: {
      coreObservation: 'Take + i-2 vs Skip + i-1.',
      oneLiner: 'curr = max(prev1, x + prev2).',
      formula: 'dp[i] = max(dp[i-1], nums[i] + dp[i-2])',
      trap: 'Assuming alternating indices always win.',
    },
  },
  'dp-07': {
    constraints: '1 <= n <= 100, houses arranged in a CIRCLE.',
    thinking: {
      observeFirst: 'You CANNOT rob both index 0 and index n-1! Run linear rob on [0..n-2] and [1..n-1].',
      hints: ['Handle n == 1 edge case BEFORE splitting!'],
    },
    brute: {
      overview: 'Recursive take/skip tracking whether house 0 was robbed.',
      steps: ['Exponential without memoization.'],
      code: `// Splitting the circle reuses linear House Robber cleanly in O(n)/O(1)!`,
      lineByLine: [['Note', 'Two linear runs cleanly remove the circular dependency.']],
      dryRun: { headers: ['[2,3,2]'], rows: [['max([2,3],[3,2]) = 3']], finalOutput: '3' },
      time: 'O(2ⁿ)',
      space: 'O(n)',
      whySlow: 'No need to branch exponentially.',
    },
    optimal: {
      name: 'Break Circle -> Two Linear Runs',
      discovery: 'Solution excludes either the last house OR the first house.',
      steps: ['If n==1 return nums[0].', 'Return max(robRange(0,n-2), robRange(1,n-1)).'],
      code: `int robRange(const vector<int>& nums, int l, int r) {
    int prev2 = 0, prev1 = 0;
    for (int i = l; i <= r; ++i) {
        int curr = max(prev1, nums[i] + prev2);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}
int robII(const vector<int>& nums) {
    int n = nums.size();
    if (n == 1) return nums[0];
    return max(robRange(nums, 0, n - 2), robRange(nums, 1, n - 1));
}`,
      lineByLine: [['Line 12', 'Critical n == 1 guard!']],
      dryRun: { headers: ['Run', 'Result'], rows: [['[0..n-2]', '3'], ['[1..n-1]', '3']], finalOutput: '3' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Single house [5] -> 5 (MUST handle before splitting!).'],
    interview: {
      script: 'Because first and last houses are adjacent, I split into two independent linear House Robber runs — [0..n-2] and [1..n-1] — taking the max in O(n)/O(1).',
      followUps: ['Why isn’t [1..n-2] skipped? (Covered by both!).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Break cycle into 2 linear ranges.',
      oneLiner: 'n==1 ? nums[0] : max(rob(0,n-2), rob(1,n-1)).',
      formula: 'max(rob[0..n-2], rob[1..n-1])',
      trap: 'Forgetting single-element n == 1 edge case.',
    },
  },
  'dp-08': {
    constraints: '1 <= coins.size() <= 12, 0 <= amount <= 10⁴.',
    thinking: {
      observeFirst: 'Greedy fails on [1,3,4], target=6 (greedy=3 coins vs DP=2 coins!).',
      hints: ['dp[a] = min coins needed to make amount a.', 'Init dp with safe infinity (amount + 1) to avoid INT_MAX + 1 overflow!'],
    },
    brute: {
      overview: 'Pure recursion trying every coin at every remaining sum.',
      steps: ['Exponential TLE without memoization.'],
      code: `// Memoize dp[rem] or build bottom-up table dp[0..amount]!`,
      lineByLine: [['Note', 'Bottom-up avoids recursion depth completely.']],
      dryRun: { headers: ['[1,3,4], target=6'], rows: [['DP=2 (3+3) vs Greedy=3 (4+1+1)']], finalOutput: '2' },
      time: 'O(coins^amount)',
      space: 'O(amount)',
      whySlow: 'Massive overlapping subproblems.',
    },
    optimal: {
      name: 'Bottom-Up Unbounded Knapsack DP',
      discovery: 'Build dp[1..amount] reusing already-optimal dp[a - c].',
      steps: ['dp(amount+1, amount+1); dp[0]=0.', 'For a=1..amount, for coin c<=a: dp[a]=min(dp[a], 1+dp[a-c]).'],
      code: `int coinChange(const vector<int>& coins, int amount) {
    vector<int> dp(amount + 1, amount + 1);
    dp[0] = 0;
    for (int a = 1; a <= amount; ++a) {
        for (int c : coins) {
            if (c <= a) dp[a] = min(dp[a], 1 + dp[a - c]);
        }
    }
    return dp[amount] > amount ? -1 : dp[amount];
}`,
      lineByLine: [['Line 2', 'amount + 1 acts as overflow-safe infinity!'], ['Line 9', 'Return -1 if unreachable.']],
      dryRun: { headers: ['a', 'dp[a]'], rows: [['0', '0'], ['1', '1'], ['2', '2'], ['3', '1'], ['4', '1'], ['5', '2'], ['6', '2']], finalOutput: '2' },
      time: 'O(amount × coins)',
      space: 'O(amount)',
    },
    edgeCases: ['amount == 0 -> 0.', 'Impossible amount (e.g. coins=[2], amount=3 -> -1).'],
    interview: {
      script: 'Because greedy fails on arbitrary denominations, I compute dp[a] bottom-up using amount+1 as overflow-safe infinity in O(amount × coins) time.',
      followUps: ['Coin Change II (COUNT ways — loop coins outer, amount inner!).'],
      whenNotToUse: 'Greedy works only for canonical currency systems.',
    },
    remember: {
      coreObservation: 'Init DP with amount + 1, NEVER INT_MAX!',
      oneLiner: 'dp[a] = min(dp[a], 1 + dp[a - c]).',
      formula: 'dp[0] = 0; INF = amount + 1',
      trap: 'INT_MAX + 1 signed overflow crash!',
    },
  },
  'dp-09': {
    constraints: '1 <= n <= 10⁵, maximize sum picking no adjacent elements.',
    thinking: {
      observeFirst: 'Pick/Not-Pick DP: pick = nums[i] + dp[i-2], notPick = dp[i-1].',
      hints: ['Roll prev2 and prev1 for O(1) space.'],
    },
    brute: {
      overview: 'Recursive pick vs not-pick exploration.',
      steps: ['O(2ⁿ) exponential calls.'],
      code: `// Memoize or tabulate in O(n)/O(1)!`,
      lineByLine: [['Note', 'Classic Striver/CSES DP drill problem.']],
      dryRun: { headers: ['[1,2,4,9]'], rows: [['2+9 = 11']], finalOutput: '11' },
      time: 'O(2ⁿ)',
      space: 'O(n)',
      whySlow: 'Exponential recomputation.',
    },
    optimal: {
      name: 'Space-Optimized Pick/Not-Pick DP',
      discovery: 'Exact rolling state template identical to House Robber.',
      steps: ['prev2=0, prev1=nums[0].', 'Loop i=1..n-1 taking max(prev1, nums[i] + prev2).'],
      code: `int maximumNonAdjacentSum(const vector<int>& nums) {
    if (nums.empty()) return 0;
    int prev2 = 0, prev1 = max(0, nums[0]);
    for (size_t i = 1; i < nums.size(); ++i) {
        int pick = nums[i] + prev2;
        int notPick = prev1;
        int curr = max(pick, notPick);
        prev2 = prev1;
        prev1 = curr;
    }
    return prev1;
}`,
      lineByLine: [['Line 3', 'max(0, nums[0]) safely handles empty-pick when values may be negative.']],
      dryRun: { headers: ['i', 'nums[i]', 'pick', 'notPick', 'curr'], rows: [['1', '2', '2', '1', '2'], ['2', '4', '5', '2', '5'], ['3', '9', '11', '5', '11']], finalOutput: '11' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Single element.', 'Clarify whether negative numbers allow empty pick (0).'],
    interview: {
      script: 'Classic Pick vs Not-Pick recurrence reduced from recursion -> memoization -> tabulation -> O(1) rolling variables.',
      followUps: ['Print actual selected elements? (Store full dp[] and trace backward!).'],
      whenNotToUse: 'Check negative-element specification with interviewer.',
    },
    remember: {
      coreObservation: 'Pick skips neighbor (i-2); Not-Pick keeps i-1.',
      oneLiner: 'curr = max(prev1, nums[i] + prev2).',
      formula: 'max(pick, notPick)',
      trap: 'Forgetting base case for n == 1.',
    },
  },
  'dp-10': {
    constraints: '1 <= n <= 2500, strictly increasing subsequence.',
    thinking: {
      observeFirst: 'O(n²) DP defines dp[i] = LIS ending AT i. O(n log n) maintains minimal tails[] via lower_bound!',
      hints: ['For x in nums: find first tail >= x and replace it (or push_back).'],
    },
    brute: {
      overview: 'Classic O(n²) DP checking all j < i.',
      steps: ['dp(n, 1); if nums[j] < nums[i], dp[i] = max(dp[i], dp[j]+1).'],
      code: `int lengthOfLISDP(const vector<int>& nums) {
    int n = nums.size(), best = 1;
    vector<int> dp(n, 1);
    for (int i = 1; i < n; ++i) {
        for (int j = 0; j < i; ++j)
            if (nums[j] < nums[i]) dp[i] = max(dp[i], dp[j] + 1);
        best = max(best, dp[i]);
    }
    return best;
}`,
      lineByLine: [['Line 6', 'Strict < (equal numbers do NOT extend strictly increasing LIS!).']],
      dryRun: { headers: ['dp'], rows: [['[1,1,1,2,2,3,4,4] -> 4']], finalOutput: '4' },
      time: 'O(n²)',
      space: 'O(n)',
      whySlow: 'Can be optimized to O(n log n) with Patience Sorting tails!',
    },
    optimal: {
      name: 'Tails + Binary Search (lower_bound)',
      discovery: 'Keeping smallest possible tail per length maximizes room for future numbers!',
      steps: ['For each x: it = lower_bound(tails, x).', 'If end push_back; else *it = x.', 'Return tails.size().'],
      code: `int lengthOfLIS(const vector<int>& nums) {
    vector<int> tails;
    for (int x : nums) {
        auto it = lower_bound(tails.begin(), tails.end(), x);
        if (it == tails.end()) tails.push_back(x);
        else *it = x;
    }
    return static_cast<int>(tails.size());
}`,
      lineByLine: [['Line 4', 'Use lower_bound (>=) for STRICTLY increasing (upper_bound for non-decreasing!).']],
      dryRun: { headers: ['x', 'tails'], rows: [['10', '[10]'], ['9', '[9]'], ['2', '[2]'], ['5', '[2,5]'], ['3', '[2,3]'], ['7', '[2,3,7]']], finalOutput: '3' },
      time: 'O(n log n)',
      space: 'O(n)',
    },
    edgeCases: ['Strictly decreasing -> 1.', 'All identical [7,7,7] -> 1!'],
    interview: {
      script: 'Present the intuitive O(n²) DP first, then optimize using lower_bound on a greedy `tails` array in O(n log n). Note tails.size() is exact even though tails contents aren’t necessarily the subsequence itself!',
      followUps: ['Russian Doll Envelopes (sort + LIS!).'],
      whenNotToUse: 'Use O(n²) DP if asked to reconstruct/count ALL LISs easily.',
    },
    remember: {
      coreObservation: 'tails.size() is exact; tails values may NOT be the actual subsequence!',
      oneLiner: 'Replace lower_bound(tails, x) with x, or append.',
      formula: 'lower_bound -> strict <',
      trap: 'Confusing lower_bound vs upper_bound on duplicates.',
    },
  },
  'dp-11': {
    constraints: '1 <= m, n <= 1000, lowercase English letters.',
    thinking: {
      observeFirst: 'Compare last chars of prefixes: match -> 1 + diagonal; mismatch -> max(top, left)!',
      hints: ['Use 1-padded table (m+1) × (n+1) so row 0 and col 0 are empty-string 0s.'],
    },
    brute: {
      overview: 'Recursive choice tree without memoization.',
      steps: ['O(2^(m+n)) exponential TLE.'],
      code: `// Memoize or tabulate in 2D DP table O(m * n)!`,
      lineByLine: [['Note', 'Classic flagship 2D DP question.']],
      dryRun: { headers: ['LCS("abcde","ace")'], rows: [['"ace" -> 3']], finalOutput: '3' },
      time: 'O(2^(m+n))',
      space: 'O(m + n)',
      whySlow: 'Exponential overlap.',
    },
    optimal: {
      name: '2D Tabulation DP',
      discovery: 'dp[i][j] holds LCS length of text1[0..i-1] and text2[0..j-1].',
      steps: ['dp(m+1, vector<int>(n+1, 0)).', 'If match: 1+diag. Else max(top, left).'],
      code: `int longestCommonSubsequence(const string& a, const string& b) {
    int m = a.size(), n = b.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));
    for (int i = 1; i <= m; ++i) {
        for (int j = 1; j <= n; ++j) {
            if (a[i - 1] == b[j - 1]) dp[i][j] = 1 + dp[i - 1][j - 1];
            else dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
        }
    }
    return dp[m][n];
}`,
      lineByLine: [['Line 6', 'Compare a[i-1] and b[j-1] inside 1-padded DP table!']],
      dryRun: { headers: ['i,j', 'match?', 'dp[i][j]'], rows: [['1,1(a,a)', 'Yes', '1'], ['3,2(c,c)', 'Yes', '2']], finalOutput: '2 (for abc, ac)' },
      time: 'O(m × n)',
      space: 'O(m × n)',
    },
    edgeCases: ['No common characters -> 0.', 'Identical strings -> length m.'],
    interview: {
      script: 'A 1-padded (m+1)×(n+1) DP table handles empty prefixes cleanly. Match adds 1 to the diagonal; mismatch takes max(top, left) in O(m × n). Space can drop to O(min(m,n)) using 2 rows.',
      followUps: ['Print the actual LCS string!', 'Longest Palindromic Subsequence (LCS(s, reverse(s))).'],
      whenNotToUse: 'Different from Longest Common Substring (resets to 0 on mismatch!).',
    },
    remember: {
      coreObservation: 'Match = 1 + diagonal; Mismatch = max(top, left).',
      oneLiner: '1-padded 2D DP comparing a[i-1] vs b[j-1].',
      formula: 'dp[i][j] = match ? 1+dp[i-1][j-1] : max(dp[i-1][j], dp[i][j-1])',
      trap: 'Indexing a[i] instead of a[i-1].',
    },
  },
  'dp-12': {
    constraints: '1 <= m, n <= 100, move only RIGHT or DOWN.',
    thinking: {
      observeFirst: 'Arrive at (r,c) ONLY from top (r-1,c) or left (r,c-1)!',
      hints: ['Rolling 1D row of size n initialized to 1 simplifies it to 4 lines!'],
    },
    brute: {
      overview: 'Recursive paths(r+1, c) + paths(r, c+1).',
      steps: ['O(2^(m+n)) exponential without memoization.'],
      code: `// Rolling 1D DP computes exact count in O(m*n) time and O(n) space!`,
      lineByLine: [['Note', 'First row and col all equal 1.']],
      dryRun: { headers: ['3×3'], rows: [['6 paths']], finalOutput: '6' },
      time: 'O(2^(m+n))',
      space: 'O(m + n)',
      whySlow: 'Massive overlap on inner cells.',
    },
    optimal: {
      name: 'Rolling 1D Grid DP',
      discovery: 'dp[c] before update holds top value; dp[c-1] holds left value!',
      steps: ['vector<int> dp(n, 1).', 'For r=1..m-1, c=1..n-1: dp[c] += dp[c-1].'],
      code: `int uniquePaths(int m, int n) {
    vector<int> dp(n, 1);
    for (int r = 1; r < m; ++r)
        for (int c = 1; c < n; ++c)
            dp[c] += dp[c - 1];
    return dp[n - 1];
}`,
      lineByLine: [['Line 5', 'Top + Left collapsed into single rolling row!']],
      dryRun: { headers: ['Row', 'dp'], rows: [['0', '[1,1,1]'], ['1', '[1,2,3]'], ['2', '[1,3,6]']], finalOutput: '6' },
      time: 'O(m × n)',
      space: 'O(n)',
    },
    edgeCases: ['1×1 grid -> 1.', '1×N or M×1 -> 1.'],
    interview: {
      script: 'Each cell sums top and left path counts. Using one rolling row reduces space from O(m×n) to O(n). Math combinatorics C(m+n-2, m-1) reaches O(min(m,n)).',
      followUps: ['Unique Paths II (obstacles).', 'Minimum Path Sum.'],
      whenNotToUse: 'Obstacles require checking blocked cells before summing.',
    },
    remember: {
      coreObservation: 'Only arrive from top or left.',
      oneLiner: 'dp(n, 1); dp[c] += dp[c-1].',
      formula: 'dp[r][c] = dp[r-1][c] + dp[r][c-1]',
      trap: '1×1 returning 0 instead of 1.',
    },
  },
  'dp-13': {
    constraints: '1 <= n <= 200, 1 <= nums[i] <= 100.',
    thinking: {
      observeFirst: 'If total sum is ODD -> impossible immediately! Else find subset summing to total / 2.',
      hints: ['0/1 Knapsack boolean DP.', 'Loop target DOWN TO num so each element is used AT MOST once!'],
    },
    brute: {
      overview: 'Recursive subset sum trying take/skip for every element.',
      steps: ['O(2ⁿ) exponential without memoization.'],
      code: `// 1D backward DP reduces to O(n * target) time and O(target) space!`,
      lineByLine: [['Note', 'Direction of inner loop separates 0/1 from unbounded knapsack!']],
      dryRun: { headers: ['target=11'], rows: [['[1,5,5] = 11 -> true']], finalOutput: 'true' },
      time: 'O(2ⁿ)',
      space: 'O(n)',
      whySlow: 'Exponential on n = 200.',
    },
    optimal: {
      name: '0/1 Knapsack Backward 1D DP',
      discovery: 'Backward sum loop guarantees each number contributes at most once.',
      steps: ['Sum all; if odd return false.', 'target = sum/2; dp[0]=true.', 'Loop s from target DOWN to num: dp[s] |= dp[s-num].'],
      code: `bool canPartition(const vector<int>& nums) {
    int total = accumulate(nums.begin(), nums.end(), 0);
    if (total % 2 != 0) return false;
    int target = total / 2;
    vector<bool> dp(target + 1, false);
    dp[0] = true;
    for (int x : nums) {
        for (int s = target; s >= x; --s) {
            if (dp[s - x]) dp[s] = true;
        }
        if (dp[target]) return true;
    }
    return dp[target];
}`,
      lineByLine: [['Line 8', 'CRITICAL backward loop prevents reusing x multiple times!']],
      dryRun: { headers: ['x', 'dp[11]'], rows: [['1', 'false'], ['5', 'false'], ['11', 'TRUE!']], finalOutput: 'true' },
      time: 'O(n × target)',
      space: 'O(target)',
    },
    edgeCases: ['Odd total sum -> false.', 'Single element [2] -> false.'],
    interview: {
      script: 'Reducing to subset sum for total/2 turns this into classic 0/1 Knapsack. Looping capacity backward prevents reusing any element twice — O(n × target) time and O(target) space.',
      followUps: ['Target Sum', 'Last Stone Weight II.'],
      whenNotToUse: 'Never loop forward (that solves unbounded coin change instead!).',
    },
    remember: {
      coreObservation: '0/1 Knapsack = BACKWARD loop. Unbounded = FORWARD loop!',
      oneLiner: 'If odd false; loop s = target down to x updating dp[s].',
      formula: 'for (int s = target; s >= x; --s)',
      trap: 'Looping forward accidentally reuses same array item!',
    },
  },
  'dp-14': {
    constraints: '1 <= s.size() <= 300, wordDict.size() <= 1000.',
    thinking: {
      observeFirst: 'Greedy fails on "cars" with ["car","ca","rs"]! DP tests EVERY valid split point j < i.',
      hints: ['dp[0] = true.', 'dp[i] = true if ANY j < i has dp[j] && dict.count(s.substr(j, i-j)).'],
    },
    brute: {
      overview: 'Recursive prefix splitting without memoization.',
      steps: ['Exponential TLE on repeated prefixes like "aaaa...ab".'],
      code: `// Memoize or tabulate dp[0..n] cleanly in polynomial time!`,
      lineByLine: [['Note', 'DP collapses overlapping prefix splits completely.']],
      dryRun: { headers: ['Splits'], rows: [['0->4("leet")->8("code")']], finalOutput: 'true' },
      time: 'O(2ⁿ)',
      space: 'O(n)',
      whySlow: 'Re-evaluates identical suffixes exponentially.',
    },
    optimal: {
      name: '1D Prefix Segmentation DP',
      discovery: 'Store boolean prefix validity dp[0..n] + unordered_set dictionary lookup.',
      steps: ['Put dict in unordered_set.', 'dp[0]=true.', 'For i=1..n, j=0..i-1: if dp[j] && dict.count(substr) set dp[i]=true & break.'],
      code: `bool wordBreak(const string& s, const vector<string>& wordDict) {
    unordered_set<string> dict(wordDict.begin(), wordDict.end());
    int n = s.size();
    vector<bool> dp(n + 1, false);
    dp[0] = true;
    for (int i = 1; i <= n; ++i) {
        for (int j = 0; j < i; ++j) {
            if (dp[j] && dict.count(s.substr(j, i - j))) {
                dp[i] = true;
                break;
            }
        }
    }
    return dp[n];
}`,
      lineByLine: [['Line 5', 'Empty prefix dp[0]=true anchors the very first word!'], ['Line 10', 'Break immediately once any valid split proves dp[i] true.']],
      dryRun: { headers: ['i', 'Match j..i', 'dp[i]'], rows: [['0', 'empty', 'true'], ['4', '"leet" (0..4)', 'true'], ['8', '"code" (4..8)', 'true']], finalOutput: 'true' },
      time: 'O(n² × L)',
      space: 'O(n + dict)',
    },
    edgeCases: ['Greedy trap "cars", ["car","ca","rs"].', 'Word reused multiple times (allowed!).'],
    interview: {
      script: 'Because greedy prefix matching fails on overlapping words, 1D DP tracks whether each prefix s[0..i-1] segments cleanly using a Hash Set dictionary.',
      followUps: ['Word Break II (return all valid sentences via DFS + memo).', 'Check j only within maxWordLen to speed up!'],
      whenNotToUse: 'Use Trie for very huge dictionaries with long words.',
    },
    remember: {
      coreObservation: 'Try ALL earlier valid split points j < i.',
      oneLiner: 'dp[0]=true; dp[i] iff some dp[j] && s[j..i) ∈ dict.',
      formula: 'dp[i] = ∃j < i : dp[j] && dict.count(s[j..i))',
      trap: 'Taking greedy first match instead of checking all splits.',
    },
  },
}
