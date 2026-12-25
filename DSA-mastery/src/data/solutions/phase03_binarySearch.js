/**
 * Phase 3 — Binary Search C++17 Master Solutions (Questions 33–42)
 */
export const PHASE_03_SOLUTIONS = {
  'bs-01': {
    constraints: '1 <= n <= 10⁴, sorted ascending distinct integers.',
    thinking: {
      observeFirst: 'Sorted array lets one mid comparison discard half the search space!',
      hints: ['Linear scan is O(n).', 'Maintain inclusive interval [l, r] with mid = l + (r-l)/2.'],
    },
    brute: {
      overview: 'Linear scan from index 0 to n-1.',
      steps: ['Check each element against target.', 'Return index or -1.'],
      code: `int searchLinear(const vector<int>& nums, int target) {
    for (int i = 0; i < static_cast<int>(nums.size()); ++i)
        if (nums[i] == target) return i;
    return -1;
}`,
      lineByLine: [['Line 3', 'Checks every item one by one.']],
      dryRun: { headers: ['i', 'nums[i]', 'Hit?'], rows: [['0', '-1', 'No'], ['4', '9', 'YES']], finalOutput: '4' },
      time: 'O(n)',
      space: 'O(1)',
      whySlow: 'Ignores sorted ordering completely.',
    },
    optimal: {
      name: 'Classic Binary Search',
      discovery: 'Cut search interval [l, r] in half every iteration.',
      steps: ['l=0, r=n-1.', 'While l<=r: check mid; adjust l=mid+1 or r=mid-1.'],
      code: `int search(const vector<int>& nums, int target) {
    int l = 0, r = static_cast<int>(nums.size()) - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return -1;
}`,
      lineByLine: [['Line 4', 'Overflow-safe midpoint calculation.']],
      dryRun: { headers: ['l', 'mid', 'r', 'val'], rows: [['0', '2', '5', '3 (<9 -> l=3)'], ['3', '4', '5', '9 (HIT)']], finalOutput: '4' },
      time: 'O(log n)',
      space: 'O(1)',
    },
    edgeCases: ['Single element array.', 'Target smaller than min or larger than max.'],
    interview: {
      script: 'Classic binary search uses overflow-safe mid = l + (r - l) / 2 and inclusive bounds l <= r, finding target in O(log n) time and O(1) space.',
      followUps: ['Lower/upper bound with duplicates.'],
      whenNotToUse: 'Unsorted arrays without monotonic property.',
    },
    remember: {
      coreObservation: 'Half discarded per comparison.',
      oneLiner: 'while (l <= r) compare mid and shift l/r past mid.',
      formula: 'mid = l + (r - l) / 2',
      trap: 'Using (l + r) / 2 overflows for huge indices.',
    },
  },
  'bs-02': {
    constraints: '1 <= n <= 10⁴, sorted distinct integers.',
    thinking: {
      observeFirst: 'If target is absent, classic binary search ends with l pointing right at the first element > target!',
      hints: ['Linear scan finds first nums[i] >= target.', 'Run binary search and simply return l on exit.'],
    },
    brute: {
      overview: 'Scan left to right until nums[i] >= target.',
      steps: ['Return first i where nums[i] >= target; else n.'],
      code: `int searchInsertLinear(const vector<int>& nums, int target) {
    for (int i = 0; i < static_cast<int>(nums.size()); ++i)
        if (nums[i] >= target) return i;
    return nums.size();
}`,
      lineByLine: [['Line 3', 'First element >= target is exact insertion position.']],
      dryRun: { headers: ['i', 'val>=2?'], rows: [['0(1)', 'No'], ['1(3)', 'YES -> 1']], finalOutput: '1' },
      time: 'O(n)',
      space: 'O(1)',
      whySlow: 'Linear scan ignores sorted order.',
    },
    optimal: {
      name: 'Lower Bound Binary Search',
      discovery: 'Exact same loop as Binary Search — just return l instead of -1!',
      steps: ['l=0, r=n-1.', 'Run classic BS.', 'Return l.'],
      code: `int searchInsert(const vector<int>& nums, int target) {
    int l = 0, r = static_cast<int>(nums.size()) - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return l;
}`,
      lineByLine: [['Line 9', 'Upon exit, all indices < l are < target, so l is exact lower_bound!']],
      dryRun: { headers: ['l', 'mid', 'r'], rows: [['0', '1(3)', '3'], ['0', '0(1)', '0'], ['1', 'END', '0 -> return 1']], finalOutput: '1' },
      time: 'O(log n)',
      space: 'O(1)',
    },
    edgeCases: ['Target < nums[0] -> 0.', 'Target > nums.back() -> n.'],
    interview: {
      script: 'This is exactly std::lower_bound. When l crosses r, l points to the first element greater than target — O(log n)/O(1).',
      followUps: ['Use C++ STL lower_bound(nums.begin(), nums.end(), target) - nums.begin().'],
      whenNotToUse: 'Unsorted input.',
    },
    remember: {
      coreObservation: 'When BS misses, l lands on insertion spot.',
      oneLiner: 'Classic BS returning l instead of -1.',
      formula: 'lower_bound(target)',
      trap: 'Returning r instead of l.',
    },
  },
  'bs-03': {
    constraints: '0 <= n <= 10⁵, sorted non-decreasing (duplicates allowed!), O(log n).',
    thinking: {
      observeFirst: 'Don’t stop on first match! Keep biasing left for first and right for last.',
      hints: ['Run two independent binary searches.', 'On hit, save ans = mid and tighten r = mid - 1 (first) or l = mid + 1 (last).'],
    },
    brute: {
      overview: 'Linear scan tracking first and last match index.',
      steps: ['Update first once and last every match.'],
      code: `vector<int> searchRangeLinear(const vector<int>& nums, int t) {
    int first = -1, last = -1;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        if (nums[i] == t) {
            if (first == -1) first = i;
            last = i;
        }
    }
    return {first, last};
}`,
      lineByLine: [['Line 5', 'Linear scan takes O(n) worst case.']],
      dryRun: { headers: ['i', 'Match?'], rows: [['3', 'first=3'], ['4', 'last=4']], finalOutput: '{3, 4}' },
      time: 'O(n)',
      space: 'O(1)',
      whySlow: 'Fails O(log n) interview requirement.',
    },
    optimal: {
      name: 'Two Biased Binary Searches',
      discovery: 'One reusable helper finds both left and right boundaries in O(log n)!',
      steps: ['findBound(true) for first.', 'findBound(false) for last.'],
      code: `int findBound(const vector<int>& nums, int target, bool first) {
    int l = 0, r = static_cast<int>(nums.size()) - 1, ans = -1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) {
            ans = mid;
            if (first) r = mid - 1;
            else l = mid + 1;
        } else if (nums[mid] < target) l = mid + 1;
        else r = mid - 1;
    }
    return ans;
}
vector<int> searchRange(const vector<int>& nums, int target) {
    return {findBound(nums, target, true), findBound(nums, target, false)};
}`,
      lineByLine: [['Lines 6-8', 'Save match then keep searching toward desired boundary.']],
      dryRun: { headers: ['Call', 'ans'], rows: [['findFirst', '3'], ['findLast', '4']], finalOutput: '{3, 4}' },
      time: 'O(log n)',
      space: 'O(1)',
    },
    edgeCases: ['Empty array -> {-1, -1}.', 'All identical elements [8,8,8,8] -> {0, 3}.'],
    interview: {
      script: 'Expanding linearly from one match is O(n) on duplicates. Two biased binary searches guarantee strict O(log n) time.',
      followUps: ['Count total occurrences -> last - first + 1.'],
      whenNotToUse: 'No need when elements are guaranteed unique.',
    },
    remember: {
      coreObservation: 'Record hit and keep shrinking toward edge.',
      oneLiner: 'On hit: save ans=mid; bias left or right.',
      formula: 'count = last - first + 1',
      trap: 'Linearly expanding left/right after hitting target.',
    },
  },
  'bs-04': {
    constraints: '1 <= n <= 5000, distinct values, sorted then rotated, O(log n).',
    thinking: {
      observeFirst: 'Cutting a rotated sorted array at mid ALWAYS leaves one half cleanly sorted!',
      hints: ['Check nums[l] <= nums[mid] to see if left half is sorted.', 'Test if target falls inside that sorted half.'],
    },
    brute: {
      overview: 'Linear scan ignores rotation completely.',
      steps: ['Find target sequentially.'],
      code: `int searchRotatedLinear(const vector<int>& a, int t) {
    for (int i = 0; i < static_cast<int>(a.size()); ++i)
        if (a[i] == t) return i;
    return -1;
}`,
      lineByLine: [['Line 3', 'O(n) scan fails logarithmic requirement.']],
      dryRun: { headers: ['i', 'val'], rows: [['4', '0 -> return 4']], finalOutput: '4' },
      time: 'O(n)',
      space: 'O(1)',
      whySlow: 'Does not exploit partial sortedness.',
    },
    optimal: {
      name: 'Identify Sorted Half Binary Search',
      discovery: 'Check sorted half membership in O(1) to eliminate half every step.',
      steps: ['If nums[l] <= nums[mid], left is sorted.', 'Else right is sorted.', 'Keep half containing target.'],
      code: `int searchRotated(const vector<int>& nums, int target) {
    int l = 0, r = static_cast<int>(nums.size()) - 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] == target) return mid;
        if (nums[l] <= nums[mid]) {
            if (target >= nums[l] && target < nums[mid]) r = mid - 1;
            else l = mid + 1;
        } else {
            if (target > nums[mid] && target <= nums[r]) l = mid + 1;
            else r = mid - 1;
        }
    }
    return -1;
}`,
      lineByLine: [['Line 6', '<= handles 2-element subarray where l == mid!']],
      dryRun: { headers: ['l', 'mid', 'r', 'Sorted Half'], rows: [['0', '3(7)', '6', 'Left [4..7] -> go right'], ['4', '5(1)', '6', 'Right -> go left'], ['4', '4(0)', '4', 'HIT!']], finalOutput: '4' },
      time: 'O(log n)',
      space: 'O(1)',
    },
    edgeCases: ['2-element rotated array [3, 1], target = 1.', 'Unrotated array.'],
    interview: {
      script: 'At every mid, either [l..mid] or [mid..r] is strictly sorted. Checking whether target falls in that sorted half eliminates half the array per step in O(log n).',
      followUps: ['What if duplicates exist? (LeetCode 81: shrink l++, r-- when nums[l]==nums[mid]==nums[r]).'],
      whenNotToUse: 'Need duplicate guard if array allows duplicates.',
    },
    remember: {
      coreObservation: 'One half around mid is ALWAYS sorted.',
      oneLiner: 'Detect sorted half with nums[l] <= nums[mid], test range.',
      formula: 'if (nums[l] <= nums[mid]) leftSorted',
      trap: 'Using < instead of <= fails [3,1], target=1.',
    },
  },
  'bs-05': {
    constraints: '1 <= n <= 5000, distinct rotated sorted array, O(log n).',
    thinking: {
      observeFirst: 'Compare nums[mid] with nums[r] (right end) to see which side contains the cliff drop!',
      hints: ['If nums[mid] > nums[r], drop is strictly RIGHT -> l = mid + 1.', 'Else mid could BE the min -> r = mid!'],
    },
    brute: {
      overview: 'Scan all elements tracking minimum.',
      steps: ['return *min_element(nums.begin(), nums.end()).'],
      code: `int findMinLinear(const vector<int>& nums) {
    return *min_element(nums.begin(), nums.end());
}`,
      lineByLine: [['Line 2', 'Linear O(n) scan.']],
      dryRun: { headers: ['Min'], rows: [['1']], finalOutput: '1' },
      time: 'O(n)',
      space: 'O(1)',
      whySlow: 'Does not satisfy O(log n) constraint.',
    },
    optimal: {
      name: 'Pivot Convergence Binary Search',
      discovery: 'Comparing mid against right end isolates the minimum without special cases.',
      steps: ['while (l < r): if nums[mid] > nums[r] l=mid+1 else r=mid.', 'Return nums[l].'],
      code: `int findMin(const vector<int>& nums) {
    int l = 0, r = static_cast<int>(nums.size()) - 1;
    while (l < r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] > nums[r]) l = mid + 1;
        else r = mid;
    }
    return nums[l];
}`,
      lineByLine: [['Line 6', 'r = mid keeps mid as a possible minimum!']],
      dryRun: { headers: ['l', 'mid', 'r', 'Action'], rows: [['0', '2(5)', '4(2)', '5>2 -> l=3'], ['3', '3(1)', '4(2)', '1<=2 -> r=3']], finalOutput: '1' },
      time: 'O(log n)',
      space: 'O(1)',
    },
    edgeCases: ['Unrotated [1,2,3,4] -> returns 1.', 'Single element [9] -> returns 9.'],
    interview: {
      script: 'Comparing mid against r immediately reveals whether the pivot drop lies right (l = mid + 1) or at/left of mid (r = mid), converging in O(log n).',
      followUps: ['How many times was the array rotated? (Return index l!)'],
      whenNotToUse: 'Duplicates require shrinking r-- when nums[mid] == nums[r].',
    },
    remember: {
      coreObservation: 'Compare mid with RIGHT end.',
      oneLiner: 'nums[mid] > nums[r] ? l = mid + 1 : r = mid.',
      formula: 'while (l < r) return nums[l]',
      trap: 'Setting r = mid - 1 accidentally skips the minimum.',
    },
  },
  'bs-06': {
    constraints: '1 <= n <= 1000, nums[i] != nums[i+1], find ANY peak in O(log n).',
    thinking: {
      observeFirst: 'Always climb uphill — outer boundaries act as -∞ so a peak is guaranteed uphill!',
      hints: ['If nums[mid] < nums[mid+1], right side climbs -> l = mid + 1.', 'Else mid is higher than right neighbor -> r = mid.'],
    },
    brute: {
      overview: 'Linear scan checking neighbors.',
      steps: ['First index where nums[i] > nums[i+1] is a peak!'],
      code: `int findPeakLinear(const vector<int>& nums) {
    for (int i = 0; i + 1 < static_cast<int>(nums.size()); ++i)
        if (nums[i] > nums[i + 1]) return i;
    return nums.size() - 1;
}`,
      lineByLine: [['Line 3', 'O(n) scan.']],
      dryRun: { headers: ['Index', 'Peak'], rows: [['1 (2>1)', 'Yes']], finalOutput: '1' },
      time: 'O(n)',
      space: 'O(1)',
      whySlow: 'Prompt demands O(log n).',
    },
    optimal: {
      name: 'Uphill Slope Binary Search',
      discovery: 'Local slope comparison discards half the array without requiring global sorting!',
      steps: ['while (l < r): if nums[mid] < nums[mid+1] l=mid+1 else r=mid.', 'Return l.'],
      code: `int findPeakElement(const vector<int>& nums) {
    int l = 0, r = static_cast<int>(nums.size()) - 1;
    while (l < r) {
        int mid = l + (r - l) / 2;
        if (nums[mid] < nums[mid + 1]) l = mid + 1;
        else r = mid;
    }
    return l;
}`,
      lineByLine: [['Line 5', 'Safe mid+1 access because l < r guarantees mid < r <= n-1.']],
      dryRun: { headers: ['l', 'mid', 'r', 'Slope'], rows: [['0', '3(3)', '6', '3<5 -> l=4'], ['4', '5(6)', '6', '6>4 -> r=5'], ['4', '4(5)', '5', '5<6 -> l=5']], finalOutput: '5' },
      time: 'O(log n)',
      space: 'O(1)',
    },
    edgeCases: ['Single element [5] -> 0.', 'Strictly increasing -> n-1.', 'Strictly decreasing -> 0.'],
    interview: {
      script: 'Because boundaries are -∞, walking uphill guarantees hitting a peak. Binary search climbs the rising side in O(log n) time and O(1) space.',
      followUps: ['Find a Peak Element II (2D matrix).'],
      whenNotToUse: 'If equal adjacent neighbors exist without strict guarantee.',
    },
    remember: {
      coreObservation: 'BS needs a discard property, not always a sorted array!',
      oneLiner: 'nums[mid] < nums[mid+1] ? l = mid+1 : r = mid.',
      formula: 'mid + 1 always valid when l < r',
      trap: 'Setting r = mid - 1 drops a peak sitting right at mid.',
    },
  },
  'bs-07': {
    constraints: '0 <= x <= 2³¹ - 1 (WATCH INT OVERFLOW!).',
    thinking: {
      observeFirst: 'Answer k satisfies k² <= x monotonically across [0..x].',
      hints: ['Try k = 1, 2, 3... linearly.', 'Binary search [1..x/2] comparing mid <= x / mid to prevent overflow!'],
    },
    brute: {
      overview: 'Increment k until (k+1)² > x.',
      steps: ['Use long long k to prevent overflow.'],
      code: `int mySqrtLinear(int x) {
    long long k = 0;
    while ((k + 1) * (k + 1) <= x) ++k;
    return static_cast<int>(k);
}`,
      lineByLine: [['Line 3', 'Takes O(√x) iterations.']],
      dryRun: { headers: ['k', 'k²<=8?'], rows: [['1', 'Yes'], ['2', 'Yes'], ['3', 'No -> return 2']], finalOutput: '2' },
      time: 'O(√x)',
      space: 'O(1)',
      whySlow: 'Binary search is dramatically faster (31 steps max vs 46,340).',
    },
    optimal: {
      name: 'Binary Search on Answer',
      discovery: 'Search [1..x/2] using overflow-free division check mid <= x / mid.',
      steps: ['If x < 2 return x.', 'BS [1..x/2], save ans = mid when mid <= x/mid.'],
      code: `int mySqrt(int x) {
    if (x < 2) return x;
    int l = 1, r = x / 2, ans = 1;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        if (mid <= x / mid) {
            ans = mid;
            l = mid + 1;
        } else {
            r = mid - 1;
        }
    }
    return ans;
}`,
      lineByLine: [['Line 6', 'Division avoids mid*mid overflowing 32-bit int!']],
      dryRun: { headers: ['l', 'mid', 'r', 'mid<=8/mid?', 'ans'], rows: [['1', '2', '4', '2<=4 Yes', '2'], ['3', '3', '4', '3<=2 No', '2']], finalOutput: '2' },
      time: 'O(log x)',
      space: 'O(1)',
    },
    edgeCases: ['x = 0 -> 0.', 'x = 1 -> 1.', 'x = 2147395599 (overflow test!).'],
    interview: {
      script: 'Because k² is monotonic, I binary search [1..x/2] using mid <= x / mid to prevent 32-bit overflow, finishing in O(log x).',
      followUps: ['Newton’s method alternative.'],
      whenNotToUse: 'No division by zero because l starts at 1 after handling x < 2.',
    },
    remember: {
      coreObservation: 'Write mid <= x / mid instead of mid * mid <= x.',
      oneLiner: 'BS [1..x/2] tracking largest valid ans.',
      formula: 'mid <= x / mid',
      trap: '32-bit integer overflow in mid * mid.',
    },
  },
  'bs-08': {
    constraints: '1 <= n <= 10⁴, piles[i] <= 10⁹, n <= h <= 10⁹.',
    thinking: {
      observeFirst: 'If speed k finishes in <= h hours, every faster speed also finishes!',
      hints: ['Linear test k = 1..max(piles) times out at 10⁹.', 'Binary search k in [1..max(piles)] with helper canFinish(k).'],
    },
    brute: {
      overview: 'Try every speed k from 1 upward until total hours <= h.',
      steps: ['Compute ceil(p/k) sum using long long.'],
      code: `int minEatingSpeedBrute(const vector<int>& piles, int h) {
    int maxP = *max_element(piles.begin(), piles.end());
    for (int k = 1; k <= maxP; ++k) {
        long long hrs = 0;
        for (int p : piles) hrs += (p + k - 1LL) / k;
        if (hrs <= h) return k;
    }
    return maxP;
}`,
      lineByLine: [['Line 5', 'Integer ceiling formula avoids floating point error!']],
      dryRun: { headers: ['k', 'Hours'], rows: [['3', '10 (>8)'], ['4', '8 (<=8 -> return 4)']], finalOutput: '4' },
      time: 'O(n × maxPile)',
      space: 'O(1)',
      whySlow: 'maxPile can be 10⁹ -> instant TLE!',
    },
    optimal: {
      name: 'Binary Search on Answer Space',
      discovery: 'Search monotonic speed space [1..maxPile] in ~30 iterations.',
      steps: ['l=1, r=max(piles).', 'If hours(mid) <= h: ans=mid, r=mid-1; else l=mid+1.'],
      code: `int minEatingSpeed(const vector<int>& piles, int h) {
    int l = 1, r = *max_element(piles.begin(), piles.end());
    int ans = r;
    while (l <= r) {
        int mid = l + (r - l) / 2;
        long long hrs = 0;
        for (int p : piles) hrs += (p + mid - 1LL) / mid;
        if (hrs <= h) {
            ans = mid;
            r = mid - 1;
        } else {
            l = mid + 1;
        }
    }
    return ans;
}`,
      lineByLine: [['Line 6', 'Use long long for hrs because summing 10⁴ × 10⁹ overflows 32-bit int!']],
      dryRun: { headers: ['l', 'mid', 'r', 'hrs', 'ans'], rows: [['1', '6', '11', '6<=8', '6'], ['1', '3', '5', '10>8', '6'], ['4', '4', '5', '8<=8', '4']], finalOutput: '4' },
      time: 'O(n log maxPile)',
      space: 'O(1)',
    },
    edgeCases: ['h == n -> answer is max(piles).', 'Huge pile values overflowing 32-bit hrs.'],
    interview: {
      script: 'Speed feasibility flips monotonically from NO to YES. Binary searching [1..maxPile] with exact integer ceiling math solves it in O(n log maxPile).',
      followUps: ['Ship Packages (#41) and Split Array Largest Sum.'],
      whenNotToUse: 'Requires monotonic feasibility predicate.',
    },
    remember: {
      coreObservation: 'Array unsorted? Binary search the ANSWER range!',
      oneLiner: 'BS [1..maxP] checking sum((p+k-1)/k) <= h.',
      formula: 'ceil(p/k) = (p + k - 1LL) / k',
      trap: '32-bit overflow in total hours sum.',
    },
  },
  'bs-09': {
    constraints: '1 <= days <= n <= 5×10⁴, packages ship strictly in order.',
    thinking: {
      observeFirst: 'Minimum valid capacity MUST be at least max(weights) and at most sum(weights).',
      hints: ['Do NOT sort weights!', 'Binary search [maxW, sumW] using a greedy day-counter helper.'],
    },
    brute: {
      overview: 'Test every capacity from maxW upward until days <= D.',
      steps: ['Greedy load days sequentially.'],
      code: `// O(n * sumW) linear capacity sweep — TLE when sumW is large!`,
      lineByLine: [['Note', 'Replace linear scan with binary search over [maxW..sumW].']],
      dryRun: { headers: ['cap', 'Days Needed'], rows: [['14', '6 (>5)'], ['15', '5 (<=5 ✓)']], finalOutput: '15' },
      time: 'O(n × sumW)',
      space: 'O(1)',
      whySlow: 'Linear search across huge sumW times out.',
    },
    optimal: {
      name: 'Binary Search on Capacity',
      discovery: 'Tight answer bounds [maxW..sumW] + O(n) greedy feasibility check.',
      steps: ['l=max(w), r=sum(w).', 'Simulate days needed for mid; tighten bounds.'],
      code: `int shipWithinDays(const vector<int>& weights, int days) {
    int l = *max_element(weights.begin(), weights.end());
    int r = accumulate(weights.begin(), weights.end(), 0);
    while (l < r) {
        int mid = l + (r - l) / 2;
        int need = 1, load = 0;
        for (int w : weights) {
            if (load + w > mid) { ++need; load = 0; }
            load += w;
        }
        if (need <= days) r = mid;
        else l = mid + 1;
    }
    return l;
}`,
      lineByLine: [['Line 6', 'Start need = 1 day (first ship!).']],
      dryRun: { headers: ['mid', 'daysUsed', 'Action'], rows: [['32', '2<=5', 'r=32'], ['21', '3<=5', 'r=21'], ['15', '5<=5', 'r=15'], ['14', '6>5', 'l=15']], finalOutput: '15' },
      time: 'O(n log sumW)',
      space: 'O(1)',
    },
    edgeCases: ['days == 1 -> sum(weights).', 'days == n -> max(weights).'],
    interview: {
      script: 'Same pattern as Book Allocation: binary search [max(w), sum(w)] checking with a greedy linear simulation whether loading fits within D days.',
      followUps: ['Allocate Minimum Pages / Painter’s Partition Problem.'],
      whenNotToUse: 'Never sort weights — conveyor order is mandatory.',
    },
    remember: {
      coreObservation: 'Low bound = heaviest single item; high = sum of all.',
      oneLiner: 'BS [maxW..sumW] with greedy day counter.',
      formula: 'l = max(w), r = sum(w)',
      trap: 'Starting l = 1 or starting need = 0 days.',
    },
  },
  'bs-10': {
    constraints: '0 <= m, n <= 1000, m + n >= 1, required O(log(m+n)).',
    thinking: {
      observeFirst: 'Partition both arrays so combined left half has (m+n+1)/2 elements and leftMax <= rightMin.',
      hints: ['Merge approach takes O(m+n).', 'Binary search cut1 ONLY inside the smaller array!', 'cut2 = (m+n+1)/2 - cut1.'],
    },
    brute: {
      overview: 'Merge both sorted arrays into one vector and read the median.',
      steps: ['Standard two-pointer merge.', 'Return middle or average of two middles.'],
      code: `double findMedianMerge(const vector<int>& a, const vector<int>& b) {
    vector<int> m;
    int i = 0, j = 0;
    while (i < a.size() && j < b.size())
        m.push_back(a[i] < b[j] ? a[i++] : b[j++]);
    while (i < a.size()) m.push_back(a[i++]);
    while (j < b.size()) m.push_back(b[j++]);
    int sz = m.size();
    return sz % 2 ? m[sz / 2] : (m[sz / 2 - 1] + m[sz / 2]) / 2.0;
}`,
      lineByLine: [['Line 9', 'Divide by 2.0 (double!) for even lengths.']],
      dryRun: { headers: ['Merged', 'Median'], rows: [['[1,2,3]', '2.0']], finalOutput: '2.0' },
      time: 'O(m + n)',
      space: 'O(m + n)',
      whySlow: 'Does not meet strict O(log(m+n)) requirement.',
    },
    optimal: {
      name: 'Partition Cut Binary Search',
      discovery: 'Search cut1 in [0..m] of smaller array; valid cut satisfies l1 <= r2 && l2 <= r1.',
      steps: ['Ensure a.size() <= b.size().', 'BS cut1; derive cut2; guard empty borders with INT_MIN/INT_MAX.'],
      code: `double findMedianSortedArrays(const vector<int>& a, const vector<int>& b) {
    if (a.size() > b.size()) return findMedianSortedArrays(b, a);
    int m = a.size(), n = b.size();
    int half = (m + n + 1) / 2;
    int l = 0, r = m;
    while (l <= r) {
        int c1 = l + (r - l) / 2;
        int c2 = half - c1;
        int l1 = (c1 == 0) ? INT_MIN : a[c1 - 1];
        int r1 = (c1 == m) ? INT_MAX : a[c1];
        int l2 = (c2 == 0) ? INT_MIN : b[c2 - 1];
        int r2 = (c2 == n) ? INT_MAX : b[c2];
        if (l1 <= r2 && l2 <= r1) {
            if ((m + n) % 2) return max(l1, l2);
            return (max(l1, l2) + min(r1, r2)) / 2.0;
        }
        if (l1 > r2) r = c1 - 1;
        else l = c1 + 1;
    }
    return 0.0;
}`,
      lineByLine: [['Line 2', 'Always search smaller array so cut2 is never negative!'], ['Lines 9-12', 'Sentinel extremes cleanly represent empty left/right partitions.']],
      dryRun: { headers: ['c1', 'c2', 'l1<=r2 & l2<=r1', 'Median'], rows: [['1', '1', '1<=10 & 7<=3 No', 'l=2'], ['2', '0', '3<=∞ & -∞<=8 YES', 'max=3']], finalOutput: '2.0 (for [1,3],[2])' },
      time: 'O(log min(m, n))',
      space: 'O(1)',
    },
    edgeCases: ['One empty array.', 'Even total length requiring / 2.0.', 'All elements of a < all elements of b.'],
    interview: {
      script: 'I explain the O(m+n) merge first, then binary search the partition cut on the smaller array so left half holds (m+n+1)/2 items with l1 <= r2 && l2 <= r1 in O(log min(m,n)).',
      followUps: ['Kth Element of Two Sorted Arrays.'],
      whenNotToUse: 'If arrays aren’t sorted, merge/quickselect instead.',
    },
    remember: {
      coreObservation: 'Cross-compare l1 <= r2 && l2 <= r1.',
      oneLiner: 'BS cut1 on smaller array; derive cut2 = half - cut1.',
      formula: 'half = (m + n + 1) / 2',
      trap: 'Forgetting to swap arrays so m <= n.',
    },
  },
}
