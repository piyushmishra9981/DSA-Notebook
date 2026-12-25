/**
 * Phase 1 — Arrays + Hashing C++17 Master Solutions (Questions 1–20)
 */
export const PHASE_01_SOLUTIONS = {
  'ah-01': {
    constraints: '2 <= n <= 10⁴, -10⁹ <= nums[i], target <= 10⁹, exactly one valid pair.',
    thinking: {
      observeFirst: 'For any element x, its required partner (target - x) is uniquely fixed.',
      hints: [
        'Start with nested loops checking every pair (i, j) where i < j.',
        'Ask: inside the inner loop, what single value am I repeatedly searching for?',
        'Store already-seen value -> index inside an unordered_map<int, int> for O(1) lookup.',
      ],
    },
    brute: {
      overview: 'Try every distinct pair (i, j) with two nested loops and return the pair summing to target.',
      steps: ['Loop i from 0 to n-1.', 'Loop j from i+1 to n-1.', 'If nums[i] + nums[j] == target, return {i, j}.'],
      code: `vector<int> twoSumBrute(const vector<int>& nums, int target) {
    int n = nums.size();
    for (int i = 0; i < n; ++i) {
        for (int j = i + 1; j < n; ++j) {
            if (nums[i] + nums[j] == target) {
                return {i, j};
            }
        }
    }
    return {};
}`,
      lineByLine: [
        ['Lines 3-4', 'Check every unique pair (i, j) where j starts at i+1 so we never reuse an index.'],
        ['Line 5', 'Test if the two numbers add up to target.'],
        ['Line 6', 'Return their original indices immediately on match.'],
      ],
      dryRun: {
        headers: ['i', 'j', 'nums[i]+nums[j]', 'Match?'],
        rows: [
          ['0', '1', '2 + 7 = 9', 'YES -> return {0, 1}'],
        ],
        finalOutput: '{0, 1}',
      },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'For n = 10⁴, up to 5×10⁷ comparisons run. Repeated linear scanning wastes time.',
    },
    optimal: {
      name: 'Hash Map Complement',
      discovery: 'Replacing the inner scan with an unordered_map turns "find target - nums[i]" from O(n) into O(1) average time.',
      steps: ['Create unordered_map<int,int> seen.', 'For each i, compute need = target - nums[i].', 'Check seen.count(need) BEFORE inserting nums[i].'],
      code: `vector<int> twoSum(const vector<int>& nums, int target) {
    unordered_map<int, int> seen;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        int need = target - nums[i];
        auto it = seen.find(need);
        if (it != seen.end()) {
            return {it->second, i};
        }
        seen[nums[i]] = i;
    }
    return {};
}`,
      lineByLine: [
        ['Line 2', 'Maps each visited value to its zero-based index.'],
        ['Line 4', 'Calculate the exact partner required to hit target.'],
        ['Lines 5-7', 'Search BEFORE inserting so duplicates like [3,3] match safely without self-pairing.'],
        ['Line 9', 'Store current value -> index for future iterations.'],
      ],
      dryRun: {
        headers: ['i', 'nums[i]', 'need', 'In Map?', 'Map After'],
        rows: [
          ['0', '2', '7', 'No', '{2:0}'],
          ['1', '7', '2', 'YES (idx 0)', 'return {0, 1}'],
        ],
        finalOutput: '{0, 1}',
      },
      time: 'O(n) avg',
      space: 'O(n)',
    },
    edgeCases: ['Duplicate values summing to target: [3, 3], target = 6.', 'Negative numbers and zero: [-3, 4, 3, 90], target = 0.', 'Return indices, NOT values; avoid sorting without preserving indices.'],
    interview: {
      script: 'I start with O(n²) pair checks. Since I repeatedly look up target - nums[i], I trade O(n) memory for an unordered_map to finish in one O(n) pass, checking before inserting to prevent reusing the same element.',
      followUps: ['What if array is already sorted? (Two Pointers, O(1) space)', 'Find all unique pairs?'],
      whenNotToUse: 'If input is already sorted and O(1) extra space is required, use Two Pointers instead.',
    },
    remember: {
      coreObservation: 'Checking partner = target - x before inserting avoids self-matching.',
      oneLiner: 'Map stores value→index; look up complement in O(1) while scanning once.',
      formula: 'need = target - nums[i]',
      trap: 'Inserting nums[i] before checking seen.find(need) breaks [3,2,4], target=6.',
    },
  },
  'ah-02': {
    constraints: '1 <= n <= 10⁵, -10⁹ <= nums[i] <= 10⁹.',
    thinking: {
      observeFirst: 'We only care whether ANY value repeats — counts and indices are unnecessary.',
      hints: ['Compare all pairs in O(n²).', 'Sorting brings duplicates right next to each other.', 'Use unordered_set to flag the first repeat in O(n) average time.'],
    },
    brute: {
      overview: 'Compare every element with all later elements to check equality.',
      steps: ['Nested loop i and j=i+1.', 'Return true if nums[i] == nums[j].', 'Else return false.'],
      code: `bool containsDuplicateBrute(const vector<int>& nums) {
    int n = nums.size();
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            if (nums[i] == nums[j]) return true;
    return false;
}`,
      lineByLine: [
        ['Lines 3-4', 'Check every unique pair.'],
        ['Line 5', 'Return true on first duplicate found.'],
      ],
      dryRun: {
        headers: ['i', 'j', 'Values', 'Equal?'],
        rows: [['0', '1', '1 vs 2', 'No'], ['0', '2', '1 vs 3', 'No'], ['0', '3', '1 vs 1', 'YES']],
        finalOutput: 'true',
      },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'TLE on n = 10⁵ (~5×10⁹ checks).',
    },
    optimal: {
      name: 'Hash Set Seen Tracking',
      discovery: 'Store seen numbers in an unordered_set for instant membership checks with early exit.',
      steps: ['Create unordered_set<int> seen.', 'For each x: if insert(x).second is false, return true.', 'Return false.'],
      code: `bool containsDuplicate(const vector<int>& nums) {
    unordered_set<int> seen;
    for (int x : nums) {
        if (!seen.insert(x).second) {
            return true;
        }
    }
    return false;
}`,
      lineByLine: [
        ['Line 2', 'Stores unique values encountered so far.'],
        ['Line 4', 'insert() returns {iterator, bool}; second is false if x already existed!'],
      ],
      dryRun: {
        headers: ['x', 'Inserted?', 'seen Set'],
        rows: [['1', 'Yes', '{1}'], ['2', 'Yes', '{1,2}'], ['3', 'Yes', '{1,2,3}'], ['1', 'NO (dup!)', 'return true']],
        finalOutput: 'true',
      },
      time: 'O(n) avg',
      space: 'O(n)',
    },
    edgeCases: ['Single element array -> always false.', 'All negative duplicates like [-5, -5].', 'Memory-constrained follow-up: sort copy O(n log n)/O(1).'],
    interview: {
      script: 'An unordered_set gives O(n) average duplicate detection with early return. If extra memory is restricted, sorting in O(n log n) lets us compare adjacent items in O(1) space.',
      followUps: ['Contains Duplicate II (within distance k)?'],
      whenNotToUse: 'If values are guaranteed in [1..n] and O(1) space is mandatory, use Floyd cycle detection.',
    },
    remember: {
      coreObservation: 'Only uniqueness matters -> Hash Set, not Hash Map.',
      oneLiner: 'Insert elements; the first failed insert confirms a duplicate.',
      formula: 'if (!seen.insert(x).second) return true;',
      trap: 'Forgetting to handle single-element or all-unique arrays.',
    },
  },
  'ah-03': {
    constraints: '1 <= n <= 10⁵, 0 <= prices[i] <= 10⁴.',
    thinking: {
      observeFirst: 'To sell profitably on day i, you MUST have bought at the lowest price on days [0..i-1].',
      hints: ['Check every pair (buy < sell) for maximum difference.', 'Notice you only need the single minimum price seen so far.', 'Update minPrice and maxProfit in one forward loop.'],
    },
    brute: {
      overview: 'Try every valid buy day i and every later sell day j > i.',
      steps: ['Track best = 0.', 'Loop i from 0..n-1, j from i+1..n-1.', 'best = max(best, prices[j] - prices[i]).'],
      code: `int maxProfitBrute(const vector<int>& prices) {
    int n = prices.size(), best = 0;
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            best = max(best, prices[j] - prices[i]);
    return best;
}`,
      lineByLine: [
        ['Line 4', 'j starts at i+1 respecting forward-time order.'],
        ['Line 5', 'Keep highest profit; defaults to 0 if no profitable pair exists.'],
      ],
      dryRun: {
        headers: ['Buy i', 'Best Sell j', 'Profit'],
        rows: [['0 (7)', '-', '0'], ['1 (1)', '4 (6)', '5']],
        finalOutput: '5',
      },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Nested loop times out for 10⁵ daily prices.',
    },
    optimal: {
      name: 'Running Minimum Greedy',
      discovery: 'Track minPrice on the fly — each day tests selling against the cheapest earlier day.',
      steps: ['Init minPrice = prices[0], best = 0.', 'For each p: best = max(best, p - minPrice); minPrice = min(minPrice, p).', 'Return best.'],
      code: `int maxProfit(const vector<int>& prices) {
    int minPrice = prices[0];
    int maxProf = 0;
    for (int p : prices) {
        maxProf = max(maxProf, p - minPrice);
        minPrice = min(minPrice, p);
    }
    return maxProf;
}`,
      lineByLine: [
        ['Lines 2-3', 'Initialize buy floor to day 0 and best profit to 0.'],
        ['Line 5', 'Profit if selling today against cheapest previous day.'],
        ['Line 6', 'Record new lower buy day for future days.'],
      ],
      dryRun: {
        headers: ['Price', 'minPrice', 'p - minPrice', 'maxProf'],
        rows: [['7', '7', '0', '0'], ['1', '1', '0', '0'], ['5', '1', '4', '4'], ['3', '1', '2', '4'], ['6', '1', '5', '5'], ['4', '1', '3', '5']],
        finalOutput: '5',
      },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Strictly decreasing prices [7,6,4,3] -> returns 0 (never negative).', 'Single day array [5] -> returns 0.', 'Buying at global min if it sits at the very end doesn’t corrupt maxProf.'],
    interview: {
      script: 'Because selling must follow buying, the best profit ending today uses the lowest price before today. Tracking minPrice in one pass gives O(n) time and O(1) space.',
      followUps: ['Unlimited transactions allowed? (Greedy sum of positive rises)', 'At most 2 transactions? (DP)'],
      whenNotToUse: 'Does not directly solve multiple-transaction variants without DP/greedy rewrite.',
    },
    remember: {
      coreObservation: 'Global max minus global min fails if max arrives before min.',
      oneLiner: 'Maintain minPrice so far; update best profit every single day.',
      formula: 'maxProf = max(maxProf, p - minPrice)',
      trap: 'Initializing maxProf to INT_MIN instead of 0 (problem returns 0 if no profit).',
    },
  },
  'ah-04': {
    constraints: '1 <= n <= 10⁵, -10⁴ <= nums[i] <= 10⁴.',
    thinking: {
      observeFirst: 'If a running subarray sum turns negative, carrying it forward only hurts the next element.',
      hints: ['Brute force sums every subarray [i..j].', 'Ask at index i: extend previous subarray OR start fresh at nums[i]?', 'Keep curr = max(x, curr + x) and track global best.'],
    },
    brute: {
      overview: 'Accumulate sum of every contiguous subarray [i..j] and keep the maximum.',
      steps: ['Loop start i = 0..n-1.', 'Reset sum = 0, loop j = i..n-1 adding nums[j].', 'Update best = max(best, sum).'],
      code: `int maxSubArrayBrute(const vector<int>& nums) {
    int n = nums.size(), best = nums[0];
    for (int i = 0; i < n; ++i) {
        int sum = 0;
        for (int j = i; j < n; ++j) {
            sum += nums[j];
            best = max(best, sum);
        }
    }
    return best;
}`,
      lineByLine: [
        ['Line 2', 'Initialize best to nums[0] so all-negative inputs work properly.'],
        ['Lines 5-7', 'Extend ending index j and update global max.'],
      ],
      dryRun: {
        headers: ['Start i', 'Best End j', 'Max Sum'],
        rows: [['0 (-2)', '0', '-2'], ['3 (4)', '6 (1)', '6']],
        finalOutput: '6',
      },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Recomputes overlapping subarray sums across O(n²) pairs.',
    },
    optimal: {
      name: "Kadane's Algorithm",
      discovery: 'At each element, either extend the best streak ending at i-1 or drop it and restart at nums[i].',
      steps: ['Start curr = best = nums[0].', 'Loop i = 1..n-1: curr = max(nums[i], curr + nums[i]).', 'best = max(best, curr).'],
      code: `int maxSubArray(const vector<int>& nums) {
    int curr = nums[0];
    int best = nums[0];
    for (int i = 1; i < static_cast<int>(nums.size()); ++i) {
        curr = max(nums[i], curr + nums[i]);
        best = max(best, curr);
    }
    return best;
}`,
      lineByLine: [
        ['Lines 2-3', 'Handles single-element and all-negative arrays seamlessly.'],
        ['Line 5', 'Keep streak only if curr >= 0; otherwise restart fresh at nums[i].'],
        ['Line 6', 'Track overall highest subarray sum across all ending indices.'],
      ],
      dryRun: {
        headers: ['i', 'nums[i]', 'curr = max(x, curr+x)', 'best'],
        rows: [['0', '-2', '-2', '-2'], ['1', '1', '1 (restart)', '1'], ['2', '-3', '-2', '1'], ['3', '4', '4 (restart)', '4'], ['4', '-1', '3', '4'], ['5', '2', '5', '5'], ['6', '1', '6', '6']],
        finalOutput: '6',
      },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['All-negative array [-5, -2, -8] -> must return -2, NOT 0!', 'Single element array [-3] -> returns -3.', 'Large values summing safely within 32-bit int given constraints.'],
    interview: {
      script: 'At every index, a negative prefix only drags the next number down. Kadane’s decides max(nums[i], curr + nums[i]) to find the global max contiguous sum in one O(n) pass with O(1) space.',
      followUps: ['Print the start and end indices of the subarray.', 'Circular array variant (Maximum Sum Circular Subarray).'],
      whenNotToUse: 'Not directly valid for maximum PRODUCT (needs tracking min too!).',
    },
    remember: {
      coreObservation: 'Never carry a negative running sum forward.',
      oneLiner: 'curr = max(x, curr + x); best = max(best, curr).',
      formula: 'dp[i] = max(nums[i], nums[i] + dp[i-1])',
      trap: 'Initializing best = 0 fails on all-negative inputs.',
    },
  },
  'ah-05': {
    constraints: '1 <= n <= 5×10⁴, majority element (> n/2 times) guaranteed.',
    thinking: {
      observeFirst: 'If different elements cancel each other in pairs, the >50% majority MUST survive.',
      hints: ['Hash Map counting works in O(n)/O(n).', 'Sort and return nums[n/2] works in O(n log n)/O(1).', 'Boyer–Moore tracks one candidate and a counter in O(n)/O(1)!'],
    },
    brute: {
      overview: 'Count occurrences of every value using an unordered_map and return the one with count > n/2.',
      steps: ['Increment freq[x] for each x.', 'Return x as soon as freq[x] > n/2.'],
      code: `int majorityElementMap(const vector<int>& nums) {
    unordered_map<int, int> freq;
    int need = nums.size() / 2;
    for (int x : nums) {
        if (++freq[x] > need) return x;
    }
    return -1;
}`,
      lineByLine: [['Line 5', 'Early return the moment any frequency exceeds floor(n/2).']],
      dryRun: { headers: ['x', 'freq[x]', '> 3?'], rows: [['2', '1', 'No'], ['2', '2', 'No'], ['1', '1', 'No'], ['2', '4', 'YES -> 2']], finalOutput: '2' },
      time: 'O(n) avg',
      space: 'O(n)',
      whySlow: 'Uses O(n) extra hash map memory instead of optimal O(1).',
    },
    optimal: {
      name: 'Boyer–Moore Voting Algorithm',
      discovery: 'Pair-cancellation eliminates minorities without storing counts.',
      steps: ['Start candidate = 0, count = 0.', 'If count == 0, pick candidate = x.', 'count += (x == candidate) ? 1 : -1.'],
      code: `int majorityElement(const vector<int>& nums) {
    int candidate = 0, count = 0;
    for (int x : nums) {
        if (count == 0) candidate = x;
        count += (x == candidate) ? 1 : -1;
    }
    return candidate;
}`,
      lineByLine: [['Line 4', 'When previous votes cancelled to 0, adopt new element.'], ['Line 5', 'Same value boosts lead; different value cancels 1 vote.']],
      dryRun: {
        headers: ['x', 'candidate', 'count'],
        rows: [['2', '2', '1'], ['2', '2', '2'], ['1', '2', '1'], ['1', '2', '0'], ['2', '2', '1']],
        finalOutput: '2',
      },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Single element [7] -> 7.', 'When majority is NOT guaranteed, run a 2nd verification pass!'],
    interview: {
      script: 'Because the majority appears more than n/2 times, pairing each non-majority element with a majority element cancels out minorities and guarantees the majority survives.',
      followUps: ['Majority Element II (> n/3 times, keep 2 candidates).'],
      whenNotToUse: 'Don’t skip the verification pass if problem doesn’t guarantee a majority exists.',
    },
    remember: {
      coreObservation: 'Different votes cancel out; >50% always remains.',
      oneLiner: 'Reset candidate when count hits 0; +1 match, -1 mismatch.',
      formula: 'count += (x == candidate) ? 1 : -1',
      trap: 'Assuming candidate is valid without verifying when > n/2 is not guaranteed.',
    },
  },
  'ah-06': {
    constraints: 'n == nums.size(), 1 <= n <= 10⁴, distinct values in [0..n].',
    thinking: {
      observeFirst: 'All numbers belong to complete range [0..n] with just ONE missing.',
      hints: ['Hash Set checks membership in O(n)/O(n).', 'Gauss sum n*(n+1)/2 minus array sum works, watch overflow.', 'XOR cancels every matching pair with ZERO overflow risk!'],
    },
    brute: {
      overview: 'Store all elements in a set and check 0..n for the missing value.',
      steps: ['Insert nums into unordered_set.', 'Check i from 0..n; return missing i.'],
      code: `int missingNumberBrute(const vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    for (int i = 0; i <= static_cast<int>(nums.size()); ++i)
        if (!s.count(i)) return i;
    return -1;
}`,
      lineByLine: [['Line 3', 'Loop inclusive through n so missing n itself is caught.']],
      dryRun: { headers: ['Check i', 'In Set?'], rows: [['0', 'Yes'], ['1', 'Yes'], ['2', 'NO -> return 2']], finalOutput: '2' },
      time: 'O(n) avg',
      space: 'O(n)',
      whySlow: 'Wastes O(n) extra hash set space.',
    },
    optimal: {
      name: 'Bitwise XOR Cancellation',
      discovery: 'XOR every index 0..n together with every value in nums — duplicates collapse to 0.',
      steps: ['Seed ans = nums.size().', 'Loop i = 0..n-1: ans ^= i ^ nums[i].', 'Return ans.'],
      code: `int missingNumber(const vector<int>& nums) {
    int n = nums.size();
    int ans = n;
    for (int i = 0; i < n; ++i) {
        ans ^= i ^ nums[i];
    }
    return ans;
}`,
      lineByLine: [['Line 3', 'Include n since loop indices stop at n-1.'], ['Line 5', 'Cancels matching indices and array values safely.']],
      dryRun: {
        headers: ['i', 'nums[i]', 'ans = ans ^ i ^ nums[i]'],
        rows: [['init', '-', '3'], ['0', '3', '3^0^3 = 0'], ['1', '0', '0^1^0 = 1'], ['2', '1', '1^2^1 = 2']],
        finalOutput: '2',
      },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Missing 0 ([1, 2] -> 0).', 'Missing n ([0, 1] -> 2).', 'Large n causes overflow in int n*(n+1)/2 — XOR never overflows!'],
    interview: {
      script: 'Both Gauss Sum and XOR achieve O(n)/O(1). I prefer XOR because a ^ a = 0 guarantees zero integer overflow even for massive n.',
      followUps: ['Two missing numbers?'],
      whenNotToUse: 'Only valid when values span a clean known range with exactly one missing.',
    },
    remember: {
      coreObservation: 'a ^ a = 0 and a ^ 0 = a.',
      oneLiner: 'Seed ans = n; XOR with every i and nums[i].',
      formula: 'ans = n ^ (0^nums[0]) ^ ... ^ (n-1^nums[n-1])',
      trap: 'Forgetting to XOR n itself.',
    },
  },
  'ah-07': {
    constraints: 'n+1 integers strictly in [1..n], read-only array, O(1) extra space.',
    thinking: {
      observeFirst: 'Index → nums[index] creates a linked list with a guaranteed cycle!',
      hints: ['Constraints forbid modifying array and forbid O(n) hash sets.', 'Two pointers can follow next = nums[curr].', 'Use Floyd’s two-phase Tortoise & Hare to find the cycle entrance.'],
    },
    brute: {
      overview: 'Sort copy or use Hash Set to detect the repeated integer.',
      steps: ['Insert each value into unordered_set.', 'Return first duplicate seen.'],
      code: `int findDuplicateSet(const vector<int>& nums) {
    unordered_set<int> seen;
    for (int x : nums) {
        if (!seen.insert(x).second) return x;
    }
    return -1;
}`,
      lineByLine: [['Line 4', 'Returns duplicate immediately, though violates O(1) space constraint.']],
      dryRun: { headers: ['x', 'Duplicate?'], rows: [['1', 'No'], ['3', 'No'], ['4', 'No'], ['2', 'No'], ['2', 'YES -> 2']], finalOutput: '2' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Violates the problem’s strict O(1) auxiliary space constraint.',
    },
    optimal: {
      name: "Floyd's Cycle Detection",
      discovery: 'Two indices pointing to the same duplicate value form a Y-shaped cycle entrance.',
      steps: ['Phase 1: move slow = nums[slow], fast = nums[nums[fast]] until equal.', 'Phase 2: reset slow = nums[0]; move both 1 step until equal.'],
      code: `int findDuplicate(const vector<int>& nums) {
    int slow = nums[0], fast = nums[0];
    do {
        slow = nums[slow];
        fast = nums[nums[fast]];
    } while (slow != fast);

    slow = nums[0];
    while (slow != fast) {
        slow = nums[slow];
        fast = nums[fast];
    }
    return slow;
}`,
      lineByLine: [['Lines 3-6', 'do-while ensures pointers move before checking collision.'], ['Line 8', 'Reset only slow to start; keep fast at collision node.'], ['Lines 9-12', 'Equal 1-step walk meets at exact cycle entrance = duplicate.']],
      dryRun: {
        headers: ['Phase', 'slow', 'fast', 'Status'],
        rows: [['1', '3', '2', 'Chasing'], ['1', '2', '2', 'COLLISION!'], ['2 (reset)', '1', '2', 'Walk 1×'], ['2', '3', '4', 'Walk 1×'], ['2', '2', '2', 'ENTRY = 2']],
        finalOutput: '2',
      },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Duplicate appears 3+ times: [2, 2, 2, 2, 2] -> still returns 2!', 'Read-only requirement forbids negative sign-flipping.', 'Zero never appears because values are [1..n].'],
    interview: {
      script: 'Because values lie in [1..n] across n+1 slots, treating i→nums[i] as a linked list creates a cycle whose entry is the duplicate. Floyd’s finds it in O(n) time and O(1) space without modifying input.',
      followUps: ['Prove Phase 2 mathematically (L = kC - d).'],
      whenNotToUse: 'If values can be 0 or negative or outside [1..n].',
    },
    remember: {
      coreObservation: 'Duplicate value = two pointers pointing into same node = cycle entry!',
      oneLiner: 'Phase 1 collide (1× vs 2×); Phase 2 reset slow to nums[0] and walk 1×.',
      formula: 'next(x) = nums[x]',
      trap: 'Using Sum formula fails when duplicate repeats 3+ times like [2,2,2,2,2].',
    },
  },
  'ah-08': {
    constraints: '1 <= n <= 10⁴, must modify nums in-place preserving non-zero order.',
    thinking: {
      observeFirst: 'Compact every non-zero element to the front in original order.',
      hints: ['Copy non-zeroes to temp vector, then pad zeroes.', 'Use write pointer = 0 inside the SAME array.', 'Swap nums[write++] with nums[read] on non-zero.'],
    },
    brute: {
      overview: 'Build a temporary array of non-zero elements, fill tail with 0s, copy back.',
      steps: ['Push non-zeroes into temp.', 'Pad temp to size n with 0s.', 'Assign nums = temp.'],
      code: `void moveZeroesBrute(vector<int>& nums) {
    vector<int> temp;
    for (int x : nums) if (x != 0) temp.push_back(x);
    temp.resize(nums.size(), 0);
    nums = temp;
}`,
      lineByLine: [['Line 3', 'Collects non-zeroes preserving order.'], ['Line 4', 'Pads remaining slots with 0.']],
      dryRun: { headers: ['Input', 'temp', 'Result'], rows: [['[0,1,0,3,12]', '[1,3,12]', '[1,3,12,0,0]']], finalOutput: '[1,3,12,0,0]' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Uses O(n) extra array violating in-place requirement.',
    },
    optimal: {
      name: 'In-Place Read / Write Swap',
      discovery: 'Swapping non-zero elements to the write boundary keeps zeroes trailing automatically.',
      steps: ['Set write = 0.', 'For read = 0..n-1: if nums[read] != 0, swap(nums[write++], nums[read]).'],
      code: `void moveZeroes(vector<int>& nums) {
    int write = 0;
    for (int read = 0; read < static_cast<int>(nums.size()); ++read) {
        if (nums[read] != 0) {
            if (read != write) swap(nums[write], nums[read]);
            ++write;
        }
    }
}`,
      lineByLine: [['Line 5', 'Guarding read != write avoids useless self-swaps!'], ['Line 6', 'Advance clean non-zero boundary.']],
      dryRun: {
        headers: ['read', 'val', 'write', 'Array After'],
        rows: [['0', '0', '0', '[0,1,0,3,12]'], ['1', '1', '1', '[1,0,0,3,12]'], ['2', '0', '1', '[1,0,0,3,12]'], ['3', '3', '2', '[1,3,0,0,12]'], ['4', '12', '3', '[1,3,12,0,0]']],
        finalOutput: '[1,3,12,0,0]',
      },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['All zeroes [0,0,0].', 'No zeroes [1,2,3].', 'Single element [0].'],
    interview: {
      script: 'A slow write pointer marks the next non-zero slot. As read scans forward, non-zeroes swap cleanly into write, preserving relative order in O(n) time and O(1) space.',
      followUps: ['Minimize total write operations.'],
      whenNotToUse: 'Never swap with end of array — that destroys relative order!',
    },
    remember: {
      coreObservation: 'Swap non-zero forward rather than pushing zeroes back.',
      oneLiner: 'if (nums[read] != 0) swap(nums[write++], nums[read]).',
      formula: 'write <= read invariant',
      trap: 'Swapping non-zero with the end breaks relative order.',
    },
  },
  'ah-09': {
    constraints: '1 <= n <= 3×10⁴, sorted non-decreasing array.',
    thinking: {
      observeFirst: 'Sorted order means duplicates are ALWAYS adjacent neighbors.',
      hints: ['Compare nums[read] with the last unique kept value nums[write].', 'Copy only when nums[read] != nums[write].'],
    },
    brute: {
      overview: 'Insert all elements into an ordered std::set and copy back.',
      steps: ['Copy nums to set<int>.', 'Write unique elements back into nums front.'],
      code: `int removeDuplicatesSet(vector<int>& nums) {
    set<int> s(nums.begin(), nums.end());
    int k = 0;
    for (int x : s) nums[k++] = x;
    return k;
}`,
      lineByLine: [['Line 2', 'Sorted unique set costs O(n log n) time and O(n) space.']],
      dryRun: { headers: ['Input', 'Set', 'k'], rows: [['[0,0,1,1,2]', '{0,1,2}', '3']], finalOutput: '3' },
      time: 'O(n log n)',
      space: 'O(n)',
      whySlow: 'Ignores that input is already sorted!',
    },
    optimal: {
      name: 'In-Place Two Pointers',
      discovery: 'Only a single write index is needed because duplicates sit side by side.',
      steps: ['If empty return 0.', 'Start write = 0.', 'For read = 1..n-1: if nums[read] != nums[write], nums[++write] = nums[read].', 'Return write + 1.'],
      code: `int removeDuplicates(vector<int>& nums) {
    if (nums.empty()) return 0;
    int write = 0;
    for (int read = 1; read < static_cast<int>(nums.size()); ++read) {
        if (nums[read] != nums[write]) {
            nums[++write] = nums[read];
        }
    }
    return write + 1;
}`,
      lineByLine: [['Line 5', 'Detects every brand-new unique value.'], ['Line 6', 'Writes directly into front unique prefix.'], ['Line 9', 'Count equals last index + 1.']],
      dryRun: {
        headers: ['read', 'nums[read]', 'write', 'Front'],
        rows: [['1', '0', '0', '[0]'], ['2', '1', '1', '[0,1]'], ['3', '1', '1', '[0,1]'], ['4', '2', '2', '[0,1,2]']],
        finalOutput: 'k = 3',
      },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['All identical elements [5,5,5] -> k = 1.', 'Empty array -> k = 0.'],
    interview: {
      script: 'Because the array is sorted, unique values appear as transitions where nums[read] != nums[write]. Compacting them in-place gives O(n)/O(1).',
      followUps: ['Allow at most 2 duplicates (Problem #26).'],
      whenNotToUse: 'Input MUST be sorted; unsorted requires Hash Set.',
    },
    remember: {
      coreObservation: 'Sorted neighbors eliminate any need for a set.',
      oneLiner: 'Copy nums[read] to ++write whenever it differs from nums[write].',
      formula: 'return write + 1',
      trap: 'Returning write instead of write + 1 (off-by-one).',
    },
  },
  'ah-10': {
    constraints: 'nums1 size = m + n, both arrays sorted ascending.',
    thinking: {
      observeFirst: 'Empty trailing buffer slots sit at the END of nums1!',
      hints: ['Merging from index 0 overwrites unread values in nums1.', 'What if you place the LARGEST element at the very back first?'],
    },
    brute: {
      overview: 'Copy nums2 into trailing slots of nums1 and sort.',
      steps: ['Copy n elements into nums1[m..m+n-1].', 'Call sort(nums1.begin(), nums1.end()).'],
      code: `void mergeBrute(vector<int>& nums1, int m, const vector<int>& nums2, int n) {
    for (int i = 0; i < n; ++i) nums1[m + i] = nums2[i];
    sort(nums1.begin(), nums1.end());
}`,
      lineByLine: [['Line 3', 'Re-sorting ignores that both halves are already sorted!']],
      dryRun: { headers: ['After Copy', 'After Sort'], rows: [['[1,2,3,2,5,6]', '[1,2,2,3,5,6]']], finalOutput: '[1,2,2,3,5,6]' },
      time: 'O((m+n) log(m+n))',
      space: 'O(log(m+n))',
      whySlow: 'Wastes sorting work when arrays are already sorted.',
    },
    optimal: {
      name: 'Backward 3-Pointer Merge',
      discovery: 'Filling from index m+n-1 downward safely uses empty slots first.',
      steps: ['i = m-1, j = n-1, write = m+n-1.', 'While j >= 0: copy larger of nums1[i] or nums2[j] into nums1[write--].'],
      code: `void merge(vector<int>& nums1, int m, const vector<int>& nums2, int n) {
    int i = m - 1, j = n - 1, write = m + n - 1;
    while (j >= 0) {
        if (i >= 0 && nums1[i] > nums2[j]) {
            nums1[write--] = nums1[i--];
        } else {
            nums1[write--] = nums2[j--];
        }
    }
}`,
      lineByLine: [['Line 3', 'Loop stops once all of nums2 is placed (remaining nums1 is already in position!).'], ['Line 4', 'Guard i >= 0 for cases where nums1 finishes first.']],
      dryRun: {
        headers: ['i', 'j', 'write', 'Placed'],
        rows: [['2(3)', '2(6)', '5', '6'], ['2(3)', '1(5)', '4', '5'], ['2(3)', '0(2)', '3', '3'], ['1(2)', '0(2)', '2', '2']],
        finalOutput: '[1,2,2,3,5,6]',
      },
      time: 'O(m + n)',
      space: 'O(1)',
    },
    edgeCases: ['m = 0 -> copies all of nums2 cleanly.', 'n = 0 -> loop doesn’t run.', 'nums2 contains smaller values than all of nums1.'],
    interview: {
      script: 'Merging forward overwrites nums1. Merging from the back fills empty buffer slots safely with the largest remaining element in O(m+n) time and O(1) space.',
      followUps: ['Merge K sorted lists using a Min-Heap.'],
      whenNotToUse: 'Forward merge is fine when writing into a brand-new output vector.',
    },
    remember: {
      coreObservation: 'Free space is at the end -> fill from the end!',
      oneLiner: 'Pick larger of nums1[i], nums2[j] into nums1[write--] while j >= 0.',
      formula: 'write = m + n - 1',
      trap: 'Stopping when i < 0 instead of j < 0 leaves small nums2 elements uncopied.',
    },
  },
  'ah-11': {
    constraints: '1 <= n <= 10⁵, 0 <= k <= 10⁵.',
    thinking: {
      observeFirst: 'Rotating right by k moves the last k elements to the front.',
      hints: ['Always reduce k = k % n first.', 'Reverse the entire array -> tail moves to front (backward!).', 'Reverse the two halves individually to restore order.'],
    },
    brute: {
      overview: 'Use an extra vector placing each element at (i + k) % n.',
      steps: ['Create temp(n).', 'temp[(i + k) % n] = nums[i].', 'Copy temp back.'],
      code: `void rotateExtra(vector<int>& nums, int k) {
    int n = nums.size();
    vector<int> temp(n);
    for (int i = 0; i < n; ++i) temp[(i + k) % n] = nums[i];
    nums = temp;
}`,
      lineByLine: [['Line 4', 'Modulo wraps indices past end cleanly.']],
      dryRun: { headers: ['i', 'nums[i]', '(i+3)%7'], rows: [['4', '5', '0'], ['5', '6', '1'], ['6', '7', '2']], finalOutput: '[5,6,7,1,2,3,4]' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Uses O(n) extra array instead of O(1) in-place rotation.',
    },
    optimal: {
      name: 'Triple Reverse Trick',
      discovery: 'Three in-place reversals accomplish exact right rotation in O(1) space!',
      steps: ['k %= n.', 'reverse(all)', 'reverse(first k)', 'reverse(remaining n-k).'],
      code: `void rotate(vector<int>& nums, int k) {
    int n = nums.size();
    if (n <= 1) return;
    k %= n;
    reverse(nums.begin(), nums.end());
    reverse(nums.begin(), nums.begin() + k);
    reverse(nums.begin() + k, nums.end());
}`,
      lineByLine: [['Line 4', 'Handles k >= n safely.'], ['Lines 5-7', 'std::reverse swaps ends inward in O(1) extra space.']],
      dryRun: {
        headers: ['Step', 'Array State'],
        rows: [['Original', '[1,2,3,4,5,6,7]'], ['Rev all', '[7,6,5,4,3,2,1]'], ['Rev [0..2]', '[5,6,7,4,3,2,1]'], ['Rev [3..6]', '[5,6,7,1,2,3,4]']],
        finalOutput: '[5,6,7,1,2,3,4]',
      },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['k > n (e.g. k = 10 on n = 7 -> k = 3).', 'k == 0 or n == 1.'],
    interview: {
      script: 'After reducing k %= n, reversing the whole array brings the last k elements to the front. Reversing the two chunks individually restores order in O(n) time and O(1) space.',
      followUps: ['Left rotation by k (reverse first k, reverse rest, reverse all).'],
      whenNotToUse: 'No issue — triple reverse works for every array size.',
    },
    remember: {
      coreObservation: 'Two reversals inside one full reversal shift blocks cleanly.',
      oneLiner: 'k%=n -> rev(all) -> rev(0,k) -> rev(k,n).',
      formula: 'k = k % n',
      trap: 'Forgetting k %= n causes out-of-bounds iterator crash.',
    },
  },
  'ah-12': {
    constraints: '1 <= n <= 3×10⁴, every element appears twice except one.',
    thinking: {
      observeFirst: 'Equal pairs cancel to ZERO under XOR!',
      hints: ['Hash map finds count == 1 in O(n)/O(n).', 'Remember: a ^ a = 0 and a ^ 0 = a.', 'XOR every element together.'],
    },
    brute: {
      overview: 'Count occurrences with unordered_map and return key with count 1.',
      steps: ['Count freq[x].', 'Find key with value 1.'],
      code: `int singleNumberMap(const vector<int>& nums) {
    unordered_map<int, int> freq;
    for (int x : nums) ++freq[x];
    for (auto& [k, v] : freq) if (v == 1) return k;
    return -1;
}`,
      lineByLine: [['Line 4', 'C++17 structured binding unpacks key/value cleanly.']],
      dryRun: { headers: ['Key', 'Count'], rows: [['4', '1 -> return 4'], ['1', '2'], ['2', '2']], finalOutput: '4' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Violates the O(1) extra space requirement.',
    },
    optimal: {
      name: 'Bitwise XOR',
      discovery: 'Order-independent self-cancellation wipes all duplicate pairs automatically.',
      steps: ['Start ans = 0.', 'ans ^= x for all x in nums.', 'Return ans.'],
      code: `int singleNumber(const vector<int>& nums) {
    int ans = 0;
    for (int x : nums) ans ^= x;
    return ans;
}`,
      lineByLine: [['Line 3', 'Every duplicate pair XORs to 0; lone number remains.']],
      dryRun: { headers: ['x', 'ans'], rows: [['4', '4'], ['1', '5'], ['2', '7'], ['1', '6'], ['2', '4']], finalOutput: '4' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Single element array [-9] -> returns -9.', 'Negative numbers cancel identically via two’s complement bits.'],
    interview: {
      script: 'Because XOR is commutative and a ^ a = 0, XOR-ing all elements cancels every twin pair leaving only the single unique value in O(n) time and O(1) space.',
      followUps: ['Single Number II (elements appear 3 times)?', 'Single Number III (2 unique numbers)?'],
      whenNotToUse: 'Does NOT work when duplicates appear an ODD number of times (e.g., 3×).',
    },
    remember: {
      coreObservation: 'XOR removes ALL pairs regardless of order.',
      oneLiner: 'Initialize ans=0 and XOR every element.',
      formula: 'a ^ a = 0, a ^ 0 = a',
      trap: 'Assuming XOR works for triples.',
    },
  },
  'ah-13': {
    constraints: '1 <= n <= 300, values strictly in {0, 1, 2}. One-pass O(1) space.',
    thinking: {
      observeFirst: 'Only 3 distinct categories exist — full O(n log n) comparison sorting is overkill.',
      hints: ['Counting sort works in 2 passes.', 'Partition with 3 pointers: low (0s), mid (scanner), high (2s).', 'Do NOT advance mid after swapping with high!'],
    },
    brute: {
      overview: 'Two-pass counting sort: count 0s, 1s, 2s and overwrite array.',
      steps: ['Count c0, c1, c2.', 'Refill array sequentially.'],
      code: `void sortColorsCount(vector<int>& nums) {
    int c0 = 0, c1 = 0, c2 = 0;
    for (int x : nums) (x == 0 ? c0 : x == 1 ? c1 : c2)++;
    int i = 0;
    while (c0--) nums[i++] = 0;
    while (c1--) nums[i++] = 1;
    while (c2--) nums[i++] = 2;
}`,
      lineByLine: [['Lines 5-7', 'Overwrites array in a second pass.']],
      dryRun: { headers: ['Counts', 'Output'], rows: [['c0=2, c1=2, c2=2', '[0,0,1,1,2,2]']], finalOutput: '[0,0,1,1,2,2]' },
      time: 'O(n) (2 pass)',
      space: 'O(1)',
      whySlow: 'Requires two passes instead of optimal single-pass Dutch National Flag.',
    },
    optimal: {
      name: 'Dutch National Flag (1-Pass)',
      discovery: 'Maintain 3 sorted regions simultaneously around an unknown [mid..high] middle.',
      steps: ['low=0, mid=0, high=n-1.', 'If 0: swap(low,mid), low++, mid++.', 'If 1: mid++.', 'If 2: swap(mid,high), high-- only.'],
      code: `void sortColors(vector<int>& nums) {
    int low = 0, mid = 0;
    int high = static_cast<int>(nums.size()) - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            swap(nums[low++], nums[mid++]);
        } else if (nums[mid] == 1) {
            ++mid;
        } else {
            swap(nums[mid], nums[high--]);
        }
    }
}`,
      lineByLine: [['Line 4', 'Use <= so last unknown element is always classified.'], ['Line 6', 'Swapped element from low is already verified to be 1, safe to advance mid.'], ['Line 10', 'Element from high is uninspected — keep mid unchanged!']],
      dryRun: {
        headers: ['low', 'mid', 'high', 'nums[mid]', 'Array After'],
        rows: [['0', '0', '5', '2', '[0,0,2,1,1,2]'], ['0', '0', '4', '0', '[0,0,2,1,1,2]'], ['1', '1', '4', '0', '[0,0,2,1,1,2]'], ['2', '2', '4', '2', '[0,0,1,1,2,2]']],
        finalOutput: '[0,0,1,1,2,2]',
      },
      time: 'O(n) (1 pass)',
      space: 'O(1)',
    },
    edgeCases: ['Already sorted or reverse sorted.', 'Missing one color like [2, 0, 2, 0].'],
    interview: {
      script: 'Dutch National Flag maintains [0..low-1]=0, [low..mid-1]=1, and [high+1..n-1]=2 in one single pass. We only hold mid still on a 2-swap because the incoming element from high hasn’t been checked.',
      followUps: ['Why not use mid < high? (Misses the final element!)'],
      whenNotToUse: 'Use normal sort / quicksort when keys aren’t limited to 3 values.',
    },
    remember: {
      coreObservation: 'Unknown zone shrinks from BOTH ends toward mid <= high.',
      oneLiner: '0→swap low & advance both; 1→mid++; 2→swap high & shrink high only.',
      formula: '[0..l-1]=0 | [l..m-1]=1 | [m..h]=? | [h+1..n-1]=2',
      trap: 'Incrementing mid after swapping with high.',
    },
  },
  'ah-14': {
    constraints: '2 <= n <= 10⁵, division forbidden, fits in 32-bit int.',
    thinking: {
      observeFirst: 'Answer at index i = (product of left) × (product of right).',
      hints: ['Nested loops multiply everything except i in O(n²).', 'Store left prefix products in pass 1.', 'Multiply right suffix products directly into ans in pass 2!'],
    },
    brute: {
      overview: 'For each index i, loop through all j != i multiplying values.',
      steps: ['Outer i = 0..n-1.', 'Inner j = 0..n-1 skipping j == i.'],
      code: `vector<int> productBrute(const vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 1);
    for (int i = 0; i < n; ++i)
        for (int j = 0; j < n; ++j)
            if (i != j) ans[i] *= nums[j];
    return ans;
}`,
      lineByLine: [['Line 6', 'Skip self when multiplying remaining items.']],
      dryRun: { headers: ['i', 'Multiplied', 'ans[i]'], rows: [['0', '2*3*4', '24'], ['1', '1*3*4', '12'], ['2', '1*2*4', '8'], ['3', '1*2*3', '6']], finalOutput: '[24,12,8,6]' },
      time: 'O(n²)',
      space: 'O(1) extra',
      whySlow: 'Repeats nearly identical multiplications n times.',
    },
    optimal: {
      name: 'Prefix + Suffix Product',
      discovery: 'Two linear sweeps avoid division and gracefully handle single or multiple zeroes!',
      steps: ['Left pass stores leftProd into ans[i].', 'Right pass multiplies ans[i] by rightProd.'],
      code: `vector<int> productExceptSelf(const vector<int>& nums) {
    int n = nums.size();
    vector<int> ans(n, 1);
    int leftProd = 1;
    for (int i = 0; i < n; ++i) {
        ans[i] = leftProd;
        leftProd *= nums[i];
    }
    int rightProd = 1;
    for (int i = n - 1; i >= 0; --i) {
        ans[i] *= rightProd;
        rightProd *= nums[i];
    }
    return ans;
}`,
      lineByLine: [['Lines 5-8', 'Stores product strictly LEFT of i BEFORE updating leftProd.'], ['Lines 10-13', 'Multiplies product strictly RIGHT of i directly into ans[i].']],
      dryRun: {
        headers: ['Pass', 'ans State'],
        rows: [['After Left', '[1, 1, 2, 6]'], ['After Right', '[24, 12, 8, 6]']],
        finalOutput: '[24,12,8,6]',
      },
      time: 'O(n)',
      space: 'O(1) extra',
    },
    edgeCases: ['One zero: [1,2,0,4] -> [0,0,8,0].', 'Two zeroes: [0,2,0,4] -> [0,0,0,0].'],
    interview: {
      script: 'Because division fails on zeroes and is banned, I compute prefix products left-to-right into the output vector, then multiply suffix products right-to-left using one scalar variable.',
      followUps: ['Why doesn’t division work safely? (Divide-by-zero!)'],
      whenNotToUse: 'Division is simpler only if zero values are guaranteed impossible.',
    },
    remember: {
      coreObservation: 'Everything except i = left side × right side.',
      oneLiner: 'Left pass writes prefix; right pass multiplies suffix.',
      formula: 'ans[i] = prefix[i-1] * suffix[i+1]',
      trap: 'Updating leftProd before setting ans[i].',
    },
  },
  'ah-15': {
    constraints: '0 <= n <= 10⁵, must run in O(n) time.',
    thinking: {
      observeFirst: 'Only begin counting upward from numbers that have NO (x - 1) predecessor!',
      hints: ['Sorting gives O(n log n) easily.', 'Put everything into unordered_set for O(1) lookups.', 'If !set.count(x - 1), x is a true sequence start — expand x+1, x+2...'],
    },
    brute: {
      overview: 'Sort array and count longest streak skipping duplicates.',
      steps: ['Sort nums.', 'Track streak incrementing when nums[i] == nums[i-1] + 1.'],
      code: `int longestConsecutiveSort(vector<int> nums) {
    if (nums.empty()) return 0;
    sort(nums.begin(), nums.end());
    int best = 1, cur = 1;
    for (int i = 1; i < static_cast<int>(nums.size()); ++i) {
        if (nums[i] == nums[i - 1]) continue;
        cur = (nums[i] == nums[i - 1] + 1) ? cur + 1 : 1;
        best = max(best, cur);
    }
    return best;
}`,
      lineByLine: [['Line 6', 'Skip duplicates without resetting streak!']],
      dryRun: { headers: ['Sorted', 'Longest Run'], rows: [['[1,2,3,4,100,200]', '1→2→3→4 (4)']], finalOutput: '4' },
      time: 'O(n log n)',
      space: 'O(1)',
      whySlow: 'Exceeds strict O(n) requirement.',
    },
    optimal: {
      name: 'Hash Set Sequence Heads',
      discovery: 'Starting expansion ONLY at heads (!count(x-1)) ensures every number enters the inner while loop at most once!',
      steps: ['Build unordered_set s.', 'Loop over unique x in s.', 'If !s.count(x-1), expand while s.count(curr+1).'],
      code: `int longestConsecutive(const vector<int>& nums) {
    unordered_set<int> s(nums.begin(), nums.end());
    int best = 0;
    for (int x : s) {
        if (!s.count(x - 1)) {
            int curr = x, len = 1;
            while (s.count(curr + 1)) {
                ++curr;
                ++len;
            }
            best = max(best, len);
        }
    }
    return best;
}`,
      lineByLine: [['Line 4', 'Iterate unique set s, NOT nums, to avoid duplicate TLE.'], ['Line 5', 'True sequence start guard guarantees amortized O(n).']],
      dryRun: {
        headers: ['x', 'x-1 exists?', 'Expanded Run', 'best'],
        rows: [['100', 'No', '100 (1)', '1'], ['4', 'Yes (3)', 'skip', '1'], ['1', 'No', '1→2→3→4 (4)', '4']],
        finalOutput: '4',
      },
      time: 'O(n) avg',
      space: 'O(n)',
    },
    edgeCases: ['Empty array -> 0.', 'Heavy duplicates [1,1,1,1] -> looping over s handles it instantly.'],
    interview: {
      script: 'By inserting into an unordered_set and starting counts ONLY when x-1 is absent, each element is visited at most twice total — strict O(n) average time.',
      followUps: ['Prove why nested while loop is still O(n).'],
      whenNotToUse: 'If memory is tightly limited, sorting in O(n log n) uses O(1) extra space.',
    },
    remember: {
      coreObservation: 'Only start counting at numbers with no left neighbor (x - 1).',
      oneLiner: 'if (!s.count(x-1)) expand upward and track max length.',
      formula: 'Start iff (x - 1) ∉ Set',
      trap: 'Iterating over raw nums with duplicates instead of the unique set.',
    },
  },
  'ah-16': {
    constraints: '1 <= n <= 2×10⁴, -1000 <= nums[i] <= 1000 (negatives allowed!).',
    thinking: {
      observeFirst: 'Negative numbers BREAK sliding window! Prefix sum difference gives exact subarray sum.',
      hints: ['If prefix[r] - prefix[l-1] == k, then prefix[l-1] == prefix[r] - k.', 'Store frequency of each prefix sum seen so far.', 'Initialize map[0] = 1 for subarrays starting at index 0!'],
    },
    brute: {
      overview: 'Accumulate sum for every contiguous range [i..j] and count matches to k.',
      steps: ['Nested loop i and j.', 'Increment count whenever sum == k.'],
      code: `int subarraySumBrute(const vector<int>& nums, int k) {
    int n = nums.size(), cnt = 0;
    for (int i = 0; i < n; ++i) {
        int sum = 0;
        for (int j = i; j < n; ++j) {
            sum += nums[j];
            if (sum == k) ++cnt;
        }
    }
    return cnt;
}`,
      lineByLine: [['Line 7', 'Don’t break early — later negatives can bring sum back to k!']],
      dryRun: { headers: ['Subarray', 'Sum', 'Match k=2?'], rows: [['[0..1]', '2', 'Yes (1)'], ['[1..2]', '2', 'Yes (2)']], finalOutput: '2' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Too slow for n = 2×10⁴.',
    },
    optimal: {
      name: 'Prefix Sum + Frequency Map',
      discovery: 'Count how many earlier prefixes equal (currSum - k) in O(1)!',
      steps: ['Init map[0] = 1, sum = 0, count = 0.', 'For each x: sum += x; count += map[sum - k]; map[sum]++.'],
      code: `int subarraySum(const vector<int>& nums, int k) {
    unordered_map<int, int> prefCount;
    prefCount[0] = 1;
    int sum = 0, count = 0;
    for (int x : nums) {
        sum += x;
        auto it = prefCount.find(sum - k);
        if (it != prefCount.end()) count += it->second;
        ++prefCount[sum];
    }
    return count;
}`,
      lineByLine: [['Line 3', 'Handles subarrays starting cleanly at index 0.'], ['Lines 7-8', 'Query sum-k BEFORE inserting current sum (fixes k=0!).']],
      dryRun: {
        headers: ['x', 'sum', 'sum-k', 'Hits', 'count'],
        rows: [['1', '1', '-1', '0', '0'], ['1', '2', '0', '1', '1'], ['1', '3', '1', '1', '2']],
        finalOutput: '2',
      },
      time: 'O(n) avg',
      space: 'O(n)',
    },
    edgeCases: ['k = 0 on [0, 0, 0] -> returns 6.', 'Negative numbers cancelling to k.', 'Forgetting prefCount[0] = 1 misses prefix matches.'],
    interview: {
      script: 'Because negatives exist, sliding window loses monotonicity. Using prefix sums plus a frequency map seeded with {0:1} counts every subarray summing to k in one O(n) pass.',
      followUps: ['Why does sliding window fail here?'],
      whenNotToUse: 'If all elements are strictly positive and you want shortest length, Sliding Window uses O(1) space.',
    },
    remember: {
      coreObservation: 'Negatives present -> Prefix Sum + Map, NOT Sliding Window.',
      oneLiner: 'count += map[sum - k]; map[sum]++ (seed map[0]=1).',
      formula: 'sum[l..r] = pref[r] - pref[l-1] == k',
      trap: 'Forgetting prefCount[0] = 1 or updating map before querying.',
    },
  },
  'ah-17': {
    constraints: '1 <= n <= 2×10⁴, -10 <= nums[i] <= 10.',
    thinking: {
      observeFirst: 'Multiplying by a negative flips the smallest negative into the largest positive!',
      hints: ['Normal Kadane discards negative streaks — too early here!', 'Track BOTH maxP and minP ending at index i.', 'Swap maxP and minP whenever nums[i] < 0.'],
    },
    brute: {
      overview: 'Compute product of every subarray [i..j].',
      steps: ['Nested loop multiplying running prod.', 'Track global maximum.'],
      code: `int maxProductBrute(const vector<int>& nums) {
    int n = nums.size(), best = nums[0];
    for (int i = 0; i < n; ++i) {
        long long prod = 1;
        for (int j = i; j < n; ++j) {
            prod *= nums[j];
            best = max(best, static_cast<int>(prod));
        }
    }
    return best;
}`,
      lineByLine: [['Line 4', 'Use long long to avoid transient overflow inside brute products.']],
      dryRun: { headers: ['Subarray', 'Product'], rows: [['[2,3]', '6 -> best'], ['[2,3,-2]', '-12']], finalOutput: '6' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Nested loop times out for large arrays.',
    },
    optimal: {
      name: 'Track Both Max & Min Product',
      discovery: 'Keeping minP captures negative×negative flips cleanly in one O(n) pass.',
      steps: ['Start maxP = minP = ans = nums[0].', 'If x < 0 swap(maxP, minP).', 'Update maxP, minP, ans.'],
      code: `int maxProduct(const vector<int>& nums) {
    int maxP = nums[0], minP = nums[0], ans = nums[0];
    for (int i = 1; i < static_cast<int>(nums.size()); ++i) {
        int x = nums[i];
        if (x < 0) swap(maxP, minP);
        maxP = max(x, maxP * x);
        minP = min(x, minP * x);
        ans = max(ans, maxP);
    }
    return ans;
}`,
      lineByLine: [['Line 5', 'Swap before multiplying when x is negative!'], ['Lines 6-7', 'Zeroes naturally reset both products on the next element via max(x, ...).']],
      dryRun: {
        headers: ['x', 'swap?', 'maxP', 'minP', 'ans'],
        rows: [['2', '-', '2', '2', '2'], ['3', 'No', '6', '3', '6'], ['-2', 'Yes', '-2', '-12', '6'], ['4', 'No', '4', '-48', '6']],
        finalOutput: '6',
      },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Single negative [-2] -> returns -2.', 'Zero separating negatives [-2, 0, -1] -> returns 0.', 'Even count of negatives yields full positive product.'],
    interview: {
      script: 'Unlike sum, a negative multiplier turns the worst product into the best. Tracking both maxP and minP and swapping on negatives solves it in O(n) time and O(1) space.',
      followUps: ['Alternative prefix/suffix product scan resetting on 0.'],
      whenNotToUse: 'Overkill for sum problems (use standard Kadane).',
    },
    remember: {
      coreObservation: 'Negative × Negative = Huge Positive!',
      oneLiner: 'If x < 0 swap(maxP, minP); update both with max/min(x, prod*x).',
      formula: 'swap(maxP, minP) on x < 0',
      trap: 'Forgetting to swap before updating maxP/minP.',
    },
  },
  'ah-18': {
    constraints: '1 <= m, n <= 200, must modify matrix in-place.',
    thinking: {
      observeFirst: 'Never zero immediately while scanning, or newly written zeroes trigger cascading wipes!',
      hints: ['Store which rows & cols contain original 0s in two boolean vectors.', 'Even better: reuse row 0 and col 0 themselves as marker vectors!', 'Protect (0,0) ambiguity with firstRowZero and firstColZero booleans.'],
    },
    brute: {
      overview: 'Use separate boolean arrays rowZero[m] and colZero[n] in O(m+n) space.',
      steps: ['Scan matrix marking rowZero[r] & colZero[c].', 'Second pass zeroes cell if either flag is true.'],
      code: `void setZeroesArrays(vector<vector<int>>& mat) {
    int m = mat.size(), n = mat[0].size();
    vector<bool> rz(m, false), cz(n, false);
    for (int r = 0; r < m; ++r)
        for (int c = 0; c < n; ++c)
            if (mat[r][c] == 0) rz[r] = cz[c] = true;
    for (int r = 0; r < m; ++r)
        for (int c = 0; c < n; ++c)
            if (rz[r] || cz[c]) mat[r][c] = 0;
}`,
      lineByLine: [['Lines 4-6', 'Record all original zeroes cleanly before mutating anything.']],
      dryRun: { headers: ['Found 0', 'rz', 'cz'], rows: [['(1,1)', '{1}', '{1}']], finalOutput: 'Row 1 & Col 1 cleared' },
      time: 'O(m × n)',
      space: 'O(m + n)',
      whySlow: 'Uses O(m + n) extra space when O(1) in-place markers work.',
    },
    optimal: {
      name: 'Row 0 & Col 0 In-Place Markers',
      discovery: 'Use first row & first column themselves as marker flags + 2 booleans for edge protection.',
      steps: ['Check original zeroes in row 0 / col 0.', 'Mark inner zeroes onto mat[r][0] & mat[0][c].', 'Zero inner cells based on markers.', 'Clear row 0 / col 0 last.'],
      code: `void setZeroes(vector<vector<int>>& mat) {
    int m = mat.size(), n = mat[0].size();
    bool row0 = false, col0 = false;
    for (int c = 0; c < n; ++c) if (mat[0][c] == 0) row0 = true;
    for (int r = 0; r < m; ++r) if (mat[r][0] == 0) col0 = true;
    for (int r = 1; r < m; ++r)
        for (int c = 1; c < n; ++c)
            if (mat[r][c] == 0) mat[r][0] = mat[0][c] = 0;
    for (int r = 1; r < m; ++r)
        for (int c = 1; c < n; ++c)
            if (mat[r][0] == 0 || mat[0][c] == 0) mat[r][c] = 0;
    if (row0) for (int c = 0; c < n; ++c) mat[0][c] = 0;
    if (col0) for (int r = 0; r < m; ++r) mat[r][0] = 0;
}`,
      lineByLine: [['Lines 3-5', 'Separate row0/col0 booleans resolve overlap at cell (0,0).'], ['Lines 12-13', 'Clear borders LAST so markers remain intact for inner loop.']],
      dryRun: { headers: ['Phase', 'State'], rows: [['Mark', 'mat[1][0]=0, mat[0][1]=0'], ['Clear', 'row 1 & col 1 all 0']], finalOutput: '[[1,0,1],[0,0,0],[1,0,1]]' },
      time: 'O(m × n)',
      space: 'O(1)',
    },
    edgeCases: ['Original 0 sits at (0,0).', 'Single row or single column matrix.'],
    interview: {
      script: 'Instead of O(m+n) marker arrays, I reuse row 0 and col 0 inside the matrix itself, saving two booleans to protect the overlap at (0,0), achieving O(1) extra space.',
      followUps: ['Explain why clearing row 0 early breaks the algorithm.'],
      whenNotToUse: 'If readability beats O(1) space in non-restricted code, two bool arrays are fine.',
    },
    remember: {
      coreObservation: 'Separate original zeroes from written zeroes.',
      oneLiner: 'Save row0/col0 flags -> mark inner -> clear inner -> clear row0/col0.',
      formula: 'mat[r][0] = mat[0][c] = 0',
      trap: 'Clearing row 0 / col 0 before zeroing the inner matrix.',
    },
  },
  'ah-19': {
    constraints: '1 <= m, n <= 10 (non-square rectangular grids allowed!).',
    thinking: {
      observeFirst: 'Peel the matrix perimeter ring by ring clockwise using 4 walls.',
      hints: ['Maintain top, bottom, left, right boundaries.', 'Shrink each boundary immediately after walking it.', 'Add inner if-checks before walking bottom and left walls!'],
    },
    brute: {
      overview: 'Simulate walking with a direction array and visited[m][n] grid, turning right on blocked/visited cells.',
      steps: ['Track (r, c, dir) and visited matrix.', 'Turn clockwise whenever next step is out of bounds or visited.'],
      code: `vector<int> spiralVisited(const vector<vector<int>>& mat) {
    int m = mat.size(), n = mat[0].size();
    vector<vector<bool>> vis(m, vector<bool>(n, false));
    int dr[4] = {0,1,0,-1}, dc[4] = {1,0,-1,0};
    int r = 0, c = 0, d = 0;
    vector<int> out;
    for (int k = 0; k < m * n; ++k) {
        out.push_back(mat[r][c]); vis[r][c] = true;
        int nr = r + dr[d], nc = c + dc[d];
        if (nr < 0 || nr >= m || nc < 0 || nc >= n || vis[nr][nc]) d = (d + 1) % 4;
        r += dr[d]; c += dc[d];
    }
    return out;
}`,
      lineByLine: [['Line 10', 'Turns right clockwise when hitting edge or visited cell.']],
      dryRun: { headers: ['Step', 'Cell', 'Dir'], rows: [['0', '(0,0)=1', '→'], ['2', '(0,2)=3', 'turn ↓']], finalOutput: '[1,2,3,6,9,8,7,4,5]' },
      time: 'O(m × n)',
      space: 'O(m × n)',
      whySlow: 'Allocates extra visited matrix unnecessarily.',
    },
    optimal: {
      name: 'Shrinking 4 Boundaries',
      discovery: 'Four integer wall pointers remove the visited matrix completely!',
      steps: ['top=0, bot=m-1, left=0, right=n-1.', 'Walk top, right, then guarded bottom and left walls.'],
      code: `vector<int> spiralOrder(const vector<vector<int>>& mat) {
    int top = 0, bot = static_cast<int>(mat.size()) - 1;
    int left = 0, right = static_cast<int>(mat[0].size()) - 1;
    vector<int> out;
    while (top <= bot && left <= right) {
        for (int c = left; c <= right; ++c) out.push_back(mat[top][c]);
        ++top;
        for (int r = top; r <= bot; ++r) out.push_back(mat[r][right]);
        --right;
        if (top <= bot) {
            for (int c = right; c >= left; --c) out.push_back(mat[bot][c]);
            --bot;
        }
        if (left <= right) {
            for (int r = bot; r >= top; --r) out.push_back(mat[r][left]);
            ++left;
        }
    }
    return out;
}`,
      lineByLine: [['Lines 10, 14', 'Guards prevent duplicating the final single row or single column!']],
      dryRun: { headers: ['Wall', 'Added'], rows: [['Top', '1,2,3'], ['Right', '6,9'], ['Bottom', '8,7'], ['Left', '4'], ['Center', '5']], finalOutput: '[1,2,3,6,9,8,7,4,5]' },
      time: 'O(m × n)',
      space: 'O(1) extra',
    },
    edgeCases: ['Single row [[1,2,3]].', 'Single column [[1],[2],[3]].', '1×1 grid.'],
    interview: {
      script: 'Shrinking four walls (top, bottom, left, right) traverses every cell once with O(1) extra space. Two inner guards stop rectangular matrices from repeating cells.',
      followUps: ['Spiral Matrix II (generate n×n matrix in spiral order).'],
      whenNotToUse: 'No downside — cleanest standard solution.',
    },
    remember: {
      coreObservation: 'Always re-check top <= bot and left <= right before reverse walks!',
      oneLiner: 'Walk 4 walls, shrink immediately, guard bottom and left.',
      formula: 'top++, right--, bot--, left++',
      trap: 'Forgetting inner guards duplicates 1×N or N×1 matrices.',
    },
  },
  'ah-20': {
    constraints: '1 <= n <= 10⁴, intervals [start, end] with start <= end.',
    thinking: {
      observeFirst: 'Unsorted intervals hide overlaps far apart — sorting fixes that instantly!',
      hints: ['Sort intervals by start value.', 'Compare current start with previous merged END.', 'On overlap, set end = max(lastEnd, currEnd) (handles nested intervals!).'],
    },
    brute: {
      overview: 'Repeatedly scan pairs merging overlaps until no pair overlaps anymore.',
      steps: ['Loop comparing pairs until clean pass completes.'],
      code: `// Conceptual O(n²) repeated pairwise merge
// Sorting once avoids multi-pass overlap hunting altogether!`,
      lineByLine: [['Note', 'Without sorting, merging [1,3] & [5,7] can miss bridge [2,6] appearing later.']],
      dryRun: { headers: ['Unsorted', 'Issue'], rows: [['[1,3], [8,10], [2,6]', '[2,6] bridges [1,3] later']], finalOutput: '[[1,6],[8,10]]' },
      time: 'O(n²)',
      space: 'O(n)',
      whySlow: 'Multiple scans required to resolve chain overlaps.',
    },
    optimal: {
      name: 'Sort by Start + Linear Sweep',
      discovery: 'Sorting places every possible overlap directly next to the last merged interval.',
      steps: ['Sort ascending by start.', 'Push first interval.', 'If s <= merged.back()[1], extend end = max(lastEnd, e); else push.'],
      code: `vector<vector<int>> mergeIntervals(vector<vector<int>>& intervals) {
    if (intervals.empty()) return {};
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> out;
    out.push_back(intervals[0]);
    for (int i = 1; i < static_cast<int>(intervals.size()); ++i) {
        if (intervals[i][0] <= out.back()[1]) {
            out.back()[1] = max(out.back()[1], intervals[i][1]);
        } else {
            out.push_back(intervals[i]);
        }
    }
    return out;
}`,
      lineByLine: [['Line 3', 'Lexicographic vector sort sorts by start time (then end time).'], ['Line 8', 'max() preserves outer end for nested intervals like [1,10] + [2,5].']],
      dryRun: {
        headers: ['Current', 'vs out.back()', 'Action'],
        rows: [['[1,3]', '-', 'push [1,3]'], ['[2,6]', '2 <= 3', 'extend -> [1,6]'], ['[8,10]', '8 > 6', 'push [8,10]'], ['[15,18]', '15 > 10', 'push [15,18]']],
        finalOutput: '[[1,6],[8,10],[15,18]]',
      },
      time: 'O(n log n)',
      space: 'O(n)',
    },
    edgeCases: ['Nested intervals [[1,10],[2,5]] -> [[1,10]].', 'Touching intervals [[1,4],[4,5]] -> [[1,5]].'],
    interview: {
      script: 'Sorting by start time puts overlapping ranges next to each other. Then one linear sweep merges overlaps using max(lastEnd, currEnd) in O(n log n) time.',
      followUps: ['Insert Interval (already sorted input -> O(n)).', 'Meeting Rooms II (min rooms needed).'],
      whenNotToUse: 'If finding MAX non-overlapping intervals, sort by END time instead!',
    },
    remember: {
      coreObservation: 'Merge -> sort by START. Schedule/remove -> sort by END.',
      oneLiner: 'if (s <= lastEnd) lastEnd = max(lastEnd, e); else push.',
      formula: 'overlap iff s <= lastEnd',
      trap: 'Assigning lastEnd = e instead of max(lastEnd, e) breaks nested ranges.',
    },
  },
}
