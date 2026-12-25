/**
 * Phase 2 — Two Pointers + Sliding Window C++17 Master Solutions (Questions 21–32)
 */
export const PHASE_02_SOLUTIONS = {
  'tp-01': {
    constraints: '1 <= s.size() <= 2×10⁵, printable ASCII characters.',
    thinking: {
      observeFirst: 'Symmetry reads identically from both ends inward once symbols/case are ignored.',
      hints: ['Clean into a new string and compare with reverse.', 'Avoid extra memory by skipping non-alphanumeric chars in-place with two pointers.'],
    },
    brute: {
      overview: 'Filter alphanumeric lowercase characters into a new string and compare with its reversed copy.',
      steps: ['Build cleaned string.', 'Reverse a copy and test equality.'],
      code: `bool isPalindromeBrute(const string& s) {
    string clean;
    for (unsigned char c : s)
        if (isalnum(c)) clean.push_back(tolower(c));
    string rev(clean.rbegin(), clean.rend());
    return clean == rev;
}`,
      lineByLine: [['Line 3', 'Cast to unsigned char for safe ctype usage in C++.']],
      dryRun: { headers: ['clean', 'rev', 'Equal?'], rows: [['amanaplanacanalpanama', 'amanaplanacanalpanama', 'true']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Allocates two extra strings instead of O(1) space.',
    },
    optimal: {
      name: 'In-Place Opposite Two Pointers',
      discovery: 'Skip symbols inline with left/right guards and compare lowercase characters directly.',
      steps: ['Start l=0, r=n-1.', 'Skip non-alnum chars.', 'Compare tolower(s[l]) vs tolower(s[r]).'],
      code: `bool isPalindrome(const string& s) {
    int l = 0, r = static_cast<int>(s.size()) - 1;
    while (l < r) {
        while (l < r && !isalnum(static_cast<unsigned char>(s[l]))) ++l;
        while (l < r && !isalnum(static_cast<unsigned char>(s[r]))) --r;
        if (tolower(static_cast<unsigned char>(s[l])) !=
            tolower(static_cast<unsigned char>(s[r]))) return false;
        ++l; --r;
    }
    return true;
}`,
      lineByLine: [['Lines 4-5', 'Keep l < r inside skip loops to avoid out-of-bounds.']],
      dryRun: { headers: ['l', 'r', 'Compare'], rows: [['0(A)', '13(a)', 'match'], ['2(m)', '12(n)', 'check...']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Digits count as alphanumeric: "0P" -> false!', 'Only spaces/punctuation "   " -> true.'],
    interview: {
      script: 'Two pointers walk inward skipping non-alphanumeric characters and compare lowercase values, achieving O(n) time and O(1) extra space.',
      followUps: ['Valid Palindrome II (allow deleting 1 character).'],
      whenNotToUse: 'Use Manacher/DP when finding longest palindromic substring.',
    },
    remember: {
      coreObservation: 'Digits ARE alphanumeric — never skip them!',
      oneLiner: 'Skip non-alnum while l<r, compare tolower ends inward.',
      formula: 'isalnum(static_cast<unsigned char>(ch))',
      trap: 'Forgetting inner l < r guard on all-punctuation inputs.',
    },
  },
  'tp-02': {
    constraints: '2 <= n <= 3×10⁴, sorted non-decreasing, 1-based output indices, O(1) space.',
    thinking: {
      observeFirst: 'Sorted order lets you decide definitively whether to raise or lower the sum.',
      hints: ['Hash Map breaks O(1) space.', 'Try l=0 and r=n-1; compare nums[l]+nums[r] vs target.'],
    },
    brute: {
      overview: 'Nested loops check all pairs.',
      steps: ['Test every (i, j) pair.', 'Return {i+1, j+1} on match.'],
      code: `vector<int> twoSumIIBrute(const vector<int>& a, int t) {
    int n = a.size();
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            if (a[i] + a[j] == t) return {i + 1, j + 1};
    return {};
}`,
      lineByLine: [['Line 5', 'Remember 1-based return indexing!']],
      dryRun: { headers: ['i', 'j', 'Sum'], rows: [['0', '1', '2+7=9 -> {1,2}']], finalOutput: '{1, 2}' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Ignores sorted ordering completely.',
    },
    optimal: {
      name: 'Opposite-End Two Pointers',
      discovery: 'Too big -> shrink right; too small -> grow left.',
      steps: ['l=0, r=n-1.', 'Check sum vs target and move one pointer inward.'],
      code: `vector<int> twoSumSorted(const vector<int>& numbers, int target) {
    int l = 0, r = static_cast<int>(numbers.size()) - 1;
    while (l < r) {
        int sum = numbers[l] + numbers[r];
        if (sum == target) return {l + 1, r + 1};
        if (sum < target) ++l;
        else --r;
    }
    return {};
}`,
      lineByLine: [['Line 5', 'Add +1 to both indices for 1-indexed answer.']],
      dryRun: { headers: ['l', 'r', 'sum', 'Move'], rows: [['0(2)', '3(15)', '17', 'r--'], ['0(2)', '2(11)', '13', 'r--'], ['0(2)', '1(7)', '9', 'return {1,2}']], finalOutput: '{1, 2}' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['1-based output indices.', 'Negative numbers summing to negative target.'],
    interview: {
      script: 'Because the array is sorted, opposite-end pointers safely eliminate one end every step, achieving O(n) time and O(1) space.',
      followUps: ['3Sum and 4Sum generalizations.'],
      whenNotToUse: 'Unsorted arrays where original indices are required.',
    },
    remember: {
      coreObservation: 'Sorted pair sum -> Two Pointers!',
      oneLiner: 'sum < target -> l++; sum > target -> r--; return 1-based.',
      formula: 'return {l + 1, r + 1}',
      trap: 'Returning 0-based indices.',
    },
  },
  'tp-03': {
    constraints: '3 <= n <= 3000, return UNIQUE triplets summing to 0.',
    thinking: {
      observeFirst: 'Fix one element a, and the problem reduces straight to Two Sum II for -a!',
      hints: ['Sort the array first.', 'Skip duplicate anchors (i > 0 && nums[i] == nums[i-1]).', 'Skip duplicate l and r after recording a match.'],
    },
    brute: {
      overview: '3 nested loops + set<vector<int>> to deduplicate triplets.',
      steps: ['Try all (i,j,k).', 'Sort matched triplet and insert into set.'],
      code: `vector<vector<int>> threeSumBrute(vector<int>& nums) {
    set<vector<int>> st;
    int n = nums.size();
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            for (int k = j + 1; k < n; ++k)
                if (nums[i] + nums[j] + nums[k] == 0) {
                    vector<int> t = {nums[i], nums[j], nums[k]};
                    sort(t.begin(), t.end());
                    st.insert(t);
                }
    return {st.begin(), st.end()};
}`,
      lineByLine: [['Line 9', 'Sorting each triplet before inserting avoids permutations.']],
      dryRun: { headers: ['Triplet', 'Set'], rows: [['[-1,0,1]', 'inserted'], ['[-1,-1,2]', 'inserted']], finalOutput: '[[-1,-1,2],[-1,0,1]]' },
      time: 'O(n³ log n)',
      space: 'O(n²)',
      whySlow: 'Cubic time explodes for n = 3000.',
    },
    optimal: {
      name: 'Sort + Fix One + Two Pointers',
      discovery: 'Sorting unlocks O(n) Two Pointers inside an O(n) outer loop + zero-set deduplication!',
      steps: ['Sort nums.', 'Loop i; break if nums[i] > 0; skip duplicate i.', 'Two-pointer scan l=i+1, r=n-1 skipping duplicate l/r on hit.'],
      code: `vector<vector<int>> threeSum(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> out;
    int n = nums.size();
    for (int i = 0; i < n - 2; ++i) {
        if (nums[i] > 0) break;
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = n - 1;
        while (l < r) {
            int sum = nums[i] + nums[l] + nums[r];
            if (sum == 0) {
                out.push_back({nums[i], nums[l], nums[r]});
                while (l < r && nums[l] == nums[l + 1]) ++l;
                while (l < r && nums[r] == nums[r - 1]) --r;
                ++l; --r;
            } else if (sum < 0) ++l;
            else --r;
        }
    }
    return out;
}`,
      lineByLine: [['Line 6', 'Three positive sorted numbers can never sum to 0.'], ['Line 7', 'Compare with i-1, NOT i+1, so [-1,-1,2] is preserved!']],
      dryRun: { headers: ['i', 'l', 'r', 'Sum', 'Saved'], rows: [['0(-4)', '1', '5', '-3', 'no'], ['1(-1)', '2(-1)', '5(2)', '0', '[-1,-1,2]'], ['1(-1)', '3(0)', '4(1)', '0', '[-1,0,1]']], finalOutput: '[[-1,-1,2],[-1,0,1]]' },
      time: 'O(n²)',
      space: 'O(1) extra',
    },
    edgeCases: ['All zeroes [0,0,0,0] -> [[0,0,0]].', 'No valid triplets -> [].', 'Early break when nums[i] > 0.'],
    interview: {
      script: 'Sorting takes O(n log n). Fixing one anchor and running Two Sum II drops the problem to O(n²). Skipping adjacent duplicates avoids needing any Hash Set.',
      followUps: ['3Sum Closest', '4Sum (watch integer overflow -> use long long!).'],
      whenNotToUse: 'When original indices must be returned (sort destroys them).',
    },
    remember: {
      coreObservation: '3Sum = Fix 1 + Two Sum II.',
      oneLiner: 'Sort, skip dup i/l/r, break early when nums[i] > 0.',
      formula: 'sum = nums[i] + nums[l] + nums[r]',
      trap: 'Checking nums[i] == nums[i+1] instead of nums[i-1] loses [-1,-1,2].',
    },
  },
  'tp-04': {
    constraints: '2 <= n <= 10⁵, 0 <= height[i] <= 10⁴.',
    thinking: {
      observeFirst: 'Area = width × min(leftWall, rightWall). Width shrinks every move.',
      hints: ['Check all pairs in O(n²).', 'Ask: if I move the TALLER wall inward, can area ever increase?', 'Always move the SHORTER wall inward!'],
    },
    brute: {
      overview: 'Evaluate every pair (i, j).',
      steps: ['Nested loops computing min(h[i],h[j])*(j-i).'],
      code: `int maxAreaBrute(const vector<int>& h) {
    int n = h.size(), best = 0;
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            best = max(best, min(h[i], h[j]) * (j - i));
    return best;
}`,
      lineByLine: [['Line 5', 'Water height capped by shorter wall.']],
      dryRun: { headers: ['Pair', 'Width', 'MinH', 'Area'], rows: [['(1,8)', '7', '7', '49']], finalOutput: '49' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Too slow for n = 10⁵.',
    },
    optimal: {
      name: 'Greedy Opposite Two Pointers',
      discovery: 'Only replacing the limiting shorter wall has any chance of raising area as width decreases.',
      steps: ['l=0, r=n-1.', 'Update best area.', 'If h[l] < h[r] l++ else r--.'],
      code: `int maxArea(const vector<int>& h) {
    int l = 0, r = static_cast<int>(h.size()) - 1, best = 0;
    while (l < r) {
        best = max(best, min(h[l], h[r]) * (r - l));
        if (h[l] < h[r]) ++l;
        else --r;
    }
    return best;
}`,
      lineByLine: [['Line 5', 'Discard the shorter wall since width only shrinks ahead.']],
      dryRun: { headers: ['l', 'r', 'area', 'best'], rows: [['0(1)', '8(7)', '8', '8'], ['1(8)', '8(7)', '49', '49']], finalOutput: '49' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Zero height bars -> area 0.', 'Equal heights -> moving either side is mathematically valid.'],
    interview: {
      script: 'Area is capped by min(h[l], h[r]). Moving the taller side strictly shrinks width without raising the height cap, so discarding the shorter side never skips the optimum.',
      followUps: ['Prove optimality formally by contradiction.'],
      whenNotToUse: 'Different from Trapping Rain Water (don’t mix formulas!).',
    },
    remember: {
      coreObservation: 'Shorter wall is the bottleneck.',
      oneLiner: 'Always advance the pointer pointing to the shorter wall.',
      formula: 'area = min(h[l], h[r]) * (r - l)',
      trap: 'Moving the taller wall instead of the shorter one.',
    },
  },
  'tp-05': {
    constraints: '1 <= n <= 2×10⁴, 0 <= height[i] <= 10⁵.',
    thinking: {
      observeFirst: 'Water above bar i equals min(tallestLeft, tallestRight) - height[i].',
      hints: ['Precompute leftMax[] and rightMax[] in O(n) space.', 'Two pointers keep lMax/rMax on the fly — smaller side is immediately known!'],
    },
    brute: {
      overview: 'Precompute prefix maxLeft[] and suffix maxRight[] arrays.',
      steps: ['Fill leftMax left->right.', 'Fill rightMax right->left.', 'Sum min(leftMax[i], rightMax[i]) - h[i].'],
      code: `int trapArrays(const vector<int>& h) {
    int n = h.size();
    vector<int> L(n), R(n);
    L[0] = h[0];
    for (int i = 1; i < n; ++i) L[i] = max(L[i - 1], h[i]);
    R[n - 1] = h[n - 1];
    for (int i = n - 2; i >= 0; --i) R[i] = max(R[i + 1], h[i]);
    int water = 0;
    for (int i = 0; i < n; ++i) water += min(L[i], R[i]) - h[i];
    return water;
}`,
      lineByLine: [['Line 9', 'Since L[i] >= h[i] and R[i] >= h[i], difference is always >= 0!']],
      dryRun: { headers: ['i', 'h[i]', 'L[i]', 'R[i]', 'water'], rows: [['2', '0', '1', '3', '1'], ['5', '0', '2', '3', '2']], finalOutput: '6' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Uses two extra O(n) arrays; two pointers achieve O(1) space.',
    },
    optimal: {
      name: 'O(1) Space Two Pointers',
      discovery: 'When lMax <= rMax, water at left is strictly determined by lMax regardless of taller peaks in the middle.',
      steps: ['Track l=0, r=n-1, lMax=0, rMax=0.', 'Process whichever side has smaller max.'],
      code: `int trap(const vector<int>& h) {
    int l = 0, r = static_cast<int>(h.size()) - 1;
    int lMax = 0, rMax = 0, water = 0;
    while (l < r) {
        lMax = max(lMax, h[l]);
        rMax = max(rMax, h[r]);
        if (lMax <= rMax) {
            water += lMax - h[l++];
        } else {
            water += rMax - h[r--];
        }
    }
    return water;
}`,
      lineByLine: [['Lines 5-6', 'Update max BEFORE subtracting h[l]/h[r] so water is never negative.']],
      dryRun: { headers: ['l', 'r', 'lMax', 'rMax', 'Total'], rows: [['0', '11', '0', '1', '0'], ['1', '11', '1', '1', '0'], ['2', '11', '1', '1', '1']], finalOutput: '6' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Fewer than 3 bars -> 0.', 'Strictly increasing/decreasing bars -> 0.'],
    interview: {
      script: 'First I explain prefix/suffix max arrays in O(n)/O(n). Then I optimize to O(1) space with two pointers: whichever side has smaller max bounds the trapped water immediately.',
      followUps: ['Monotonic stack horizontal-layer solution.', 'Trapping Rain Water II (2D matrix + Min-Heap).'],
      whenNotToUse: '2D elevation grids need a Min-Heap boundary BFS instead.',
    },
    remember: {
      coreObservation: 'Water at i = min(maxLeft, maxRight) - height[i].',
      oneLiner: 'Always settle and advance the side with smaller max.',
      formula: 'water += min(lMax, rMax) - h[i]',
      trap: 'Subtracting height before updating lMax/rMax.',
    },
  },
  'tp-06': {
    constraints: '1 <= n <= 3×10⁴, sorted array, keep at most 2 duplicates in-place.',
    thinking: {
      observeFirst: 'Always accept the first 2 items. Later items are valid iff different from nums[write - 2]!',
      hints: ['Track frequency streaks with a counter.', 'Cleaner: compare nums[read] with nums[write - 2]!'],
    },
    brute: {
      overview: 'Track streak count using an auxiliary map/counter.',
      steps: ['Accept element if freq[x] < 2.', 'Copy back into nums.'],
      code: `int removeDup2Map(vector<int>& nums) {
    unordered_map<int, int> cnt;
    int w = 0;
    for (int x : nums) if (++cnt[x] <= 2) nums[w++] = x;
    return w;
}`,
      lineByLine: [['Line 4', 'Works even unsorted, though wastes O(n) space!']],
      dryRun: { headers: ['Input', 'Output'], rows: [['[1,1,1,2,2,3]', '5 ([1,1,2,2,3])']], finalOutput: '5' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Ignores sorted input and spends O(n) memory.',
    },
    optimal: {
      name: 'Generalized In-Place (k = 2)',
      discovery: 'Comparing against nums[write - k] prevents ever writing a (k+1)th duplicate.',
      steps: ['If n <= 2 return n.', 'w = 2.', 'For r=2..n-1: if nums[r] != nums[w-2], nums[w++] = nums[r].'],
      code: `int removeDuplicatesII(vector<int>& nums) {
    int n = nums.size();
    if (n <= 2) return n;
    int w = 2;
    for (int r = 2; r < n; ++r) {
        if (nums[r] != nums[w - 2]) {
            nums[w++] = nums[r];
        }
    }
    return w;
}`,
      lineByLine: [['Line 6', 'Compare with w-2 (clean front), NEVER r-2!']],
      dryRun: { headers: ['r', 'nums[r]', 'nums[w-2]', 'Keep?'], rows: [['2', '1', '1', 'No'], ['3', '2', '1', 'Yes (w=3)'], ['4', '2', '1', 'Yes (w=4)'], ['5', '3', '2', 'Yes (w=5)']], finalOutput: '5' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Length 1 or 2 -> return n unchanged.', 'All identical [1,1,1,1] -> return 2.'],
    interview: {
      script: 'Replacing 2 with K generalizes this cleanly to allowing at most K copies of any sorted value in O(n)/O(1).',
      followUps: ['Generalize to at most K duplicates.'],
      whenNotToUse: 'Input must be sorted.',
    },
    remember: {
      coreObservation: 'Look K slots behind WRITE pointer, not read pointer.',
      oneLiner: 'if (nums[r] != nums[w - 2]) nums[w++] = nums[r].',
      formula: 'nums[r] != nums[w - K]',
      trap: 'Checking nums[r - 2] reads mutated garbage values.',
    },
  },
  'tp-07': {
    constraints: '0 <= s.size() <= 5×10⁴, English letters, digits, symbols, and spaces.',
    thinking: {
      observeFirst: 'Maintain a sliding window with zero duplicate characters inside [l..r].',
      hints: ['Checking all substrings takes O(n³).', 'Store each char’s last seen index.', 'On duplicate inside window, jump l = max(l, last[ch] + 1)!'],
    },
    brute: {
      overview: 'Check every substring [i..j] with a fresh set to stop on duplicate.',
      steps: ['Outer i, inner j.', 'Stop inner loop on repeat character.'],
      code: `int lengthOfLongestBrute(const string& s) {
    int n = s.size(), best = 0;
    for (int i = 0; i < n; ++i) {
        vector<bool> seen(128, false);
        for (int j = i; j < n; ++j) {
            if (seen[s[j]]) break;
            seen[s[j]] = true;
            best = max(best, j - i + 1);
        }
    }
    return best;
}`,
      lineByLine: [['Line 6', 'Stop expanding start i once repeat appears.']],
      dryRun: { headers: ['Start', 'Longest Unique'], rows: [['0 (a)', '"abc" -> 3']], finalOutput: '3' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Re-scans overlapping characters repeatedly.',
    },
    optimal: {
      name: 'Sliding Window + Last Seen Map',
      discovery: 'Jump left straight past the previous occurrence in O(1)!',
      steps: ['vector<int> last(128, -1).', 'For r=0..n-1: if last[c] >= l, l = last[c] + 1.', 'last[c] = r; best = max(best, r - l + 1).'],
      code: `int lengthOfLongestSubstring(const string& s) {
    vector<int> last(128, -1);
    int l = 0, best = 0;
    for (int r = 0; r < static_cast<int>(s.size()); ++r) {
        unsigned char c = s[r];
        if (last[c] >= l) {
            l = last[c] + 1;
        }
        last[c] = r;
        best = max(best, r - l + 1);
    }
    return best;
}`,
      lineByLine: [['Line 6', 'last[c] >= l guarantees l NEVER jumps backward!']],
      dryRun: { headers: ['r', 'ch', 'l', 'Window', 'best'], rows: [['0', 'a', '0', 'a', '1'], ['1', 'b', '0', 'ab', '2'], ['2', 'c', '0', 'abc', '3'], ['3', 'a', '1', 'bca', '3']], finalOutput: '3' },
      time: 'O(n)',
      space: 'O(1) (ASCII)',
    },
    edgeCases: ['"abba" tests that l NEVER moves backward!', 'Empty string "" -> 0.', 'Single space " " -> 1.'],
    interview: {
      script: 'Tracking each character’s last seen index lets left jump straight past duplicates inside the active window — single O(n) pass with O(1) ASCII array space.',
      followUps: ['At most K distinct characters allowed.'],
      whenNotToUse: 'Use unordered_map instead of array[128] for Unicode inputs.',
    },
    remember: {
      coreObservation: 'Only jump left if duplicate sits INSIDE current window [l..r].',
      oneLiner: 'if (last[c] >= l) l = last[c] + 1; best = max(best, r - l + 1).',
      formula: 'l = max(l, last[c] + 1)',
      trap: 'Letting l jump backward on "abba".',
    },
  },
  'tp-08': {
    constraints: '1 <= k <= n <= 10⁵, return floating-point average.',
    thinking: {
      observeFirst: 'Fixed window of size k drops only 1 element and gains 1 element per slide.',
      hints: ['Sum first k items.', 'Slide right: sum += nums[i] - nums[i-k].', 'Divide maxSum by double(k) only ONCE at the end!'],
    },
    brute: {
      overview: 'Re-sum k elements for every window starting position.',
      steps: ['Outer i = 0..n-k.', 'Inner loop sums k items.'],
      code: `double findMaxAverageBrute(const vector<int>& nums, int k) {
    int n = nums.size();
    double best = -1e18;
    for (int i = 0; i <= n - k; ++i) {
        double sum = 0;
        for (int j = 0; j < k; ++j) sum += nums[i + j];
        best = max(best, sum / k);
    }
    return best;
}`,
      lineByLine: [['Line 6', 'Repeats k-1 additions unnecessarily every step.']],
      dryRun: { headers: ['Window', 'Avg'], rows: [['[12,-5,-6,50]', '12.75']], finalOutput: '12.75' },
      time: 'O(n × k)',
      space: 'O(1)',
      whySlow: 'Re-adds overlapping interior elements.',
    },
    optimal: {
      name: 'Fixed Sliding Window',
      discovery: 'Subtract outgoing element and add incoming element in O(1).',
      steps: ['Sum first k items into win.', 'Slide i = k..n-1: win += nums[i] - nums[i-k].', 'Return static_cast<double>(best) / k.'],
      code: `double findMaxAverage(const vector<int>& nums, int k) {
    long long win = 0;
    for (int i = 0; i < k; ++i) win += nums[i];
    long long best = win;
    for (int i = k; i < static_cast<int>(nums.size()); ++i) {
        win += nums[i] - nums[i - k];
        best = max(best, win);
    }
    return static_cast<double>(best) / k;
}`,
      lineByLine: [['Line 2', 'Use long long to avoid overflow on large sums.'], ['Line 9', 'Floating-point cast prevents integer truncation!']],
      dryRun: { headers: ['i', '+in / -out', 'win', 'best'], rows: [['init', '-', '2', '2'], ['4', '+50 - 1', '51', '51'], ['5', '+3 - 12', '42', '51']], finalOutput: '12.75' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['All-negative arrays [-5, -1, -2].', 'k == n -> whole array average.'],
    interview: {
      script: 'Fixed-size sliding window computes the first window once, then shifts in O(1) per element, returning double(best)/k at the end.',
      followUps: ['Sliding window with variable size (next question!).'],
      whenNotToUse: 'Variable-length target problems.',
    },
    remember: {
      coreObservation: 'Only edges change when sliding a fixed window.',
      oneLiner: 'win += nums[i] - nums[i - k]; return (double)best / k.',
      formula: 'avg = (double)maxSum / k',
      trap: 'Integer division truncating decimals.',
    },
  },
  'tp-09': {
    constraints: '1 <= n <= 10⁵, ALL nums[i] >= 1 (strictly positive!).',
    thinking: {
      observeFirst: 'All positive values mean adding elements strictly grows sum and removing shrinks sum.',
      hints: ['Nested loops check every subarray.', 'Grow right until sum >= target.', 'Shrink left greedily WHILE sum >= target to minimize length!'],
    },
    brute: {
      overview: 'Try every start i and expand j until sum >= target.',
      steps: ['Track minLen = INF.', 'Break inner loop once sum >= target.'],
      code: `int minSubArrayLenBrute(int target, const vector<int>& nums) {
    int n = nums.size(), best = INT_MAX;
    for (int i = 0; i < n; ++i) {
        int sum = 0;
        for (int j = i; j < n; ++j) {
            sum += nums[j];
            if (sum >= target) { best = min(best, j - i + 1); break; }
        }
    }
    return best == INT_MAX ? 0 : best;
}`,
      lineByLine: [['Line 7', 'Positive values let us break once >= target.']],
      dryRun: { headers: ['Start', 'First >= 7', 'Len'], rows: [['4 (4)', '[4,3]', '2']], finalOutput: '2' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Restarts summation from scratch at every index i.',
    },
    optimal: {
      name: 'Variable Sliding Window',
      discovery: 'Both pointers move strictly forward -> amortized O(n)!',
      steps: ['Expand r adding nums[r].', 'While sum >= target: update minLen, subtract nums[l++].'],
      code: `int minSubArrayLen(int target, const vector<int>& nums) {
    int l = 0, sum = 0, best = INT_MAX;
    for (int r = 0; r < static_cast<int>(nums.size()); ++r) {
        sum += nums[r];
        while (sum >= target) {
            best = min(best, r - l + 1);
            sum -= nums[l++];
        }
    }
    return best == INT_MAX ? 0 : best;
}`,
      lineByLine: [['Line 5', 'Shrink WHILE valid (min-window template!).']],
      dryRun: { headers: ['r', 'sum', 'l', 'best'], rows: [['3', '8 (>=7)', '1', '4'], ['4', '10 (>=7)', '2', '3'], ['5', '7 (>=7)', '5', '2']], finalOutput: '2' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Whole array sums < target -> return 0.', 'Single element >= target -> return 1.'],
    interview: {
      script: 'Because all elements are positive, expanding monotonically increases sum. Each element enters and leaves the window at most once — O(n) time, O(1) space.',
      followUps: ['What if negatives exist? (Prefix sum + monotonic deque, LeetCode 862!)'],
      whenNotToUse: 'Negative numbers break this completely!',
    },
    remember: {
      coreObservation: 'Max-window shrinks when invalid; MIN-window shrinks while valid.',
      oneLiner: 'while (sum >= target) { best = min(best, r-l+1); sum -= nums[l++]; }',
      formula: 'Requires nums[i] > 0',
      trap: 'Applying sliding window when negative numbers exist.',
    },
  },
  'tp-10': {
    constraints: '1 <= s1.size(), s2.size() <= 10⁴, lowercase English letters.',
    thinking: {
      observeFirst: 'Any permutation has the exact same 26-letter frequency vector as s1.',
      hints: ['Compare fixed windows of length s1.size() inside s2.', 'Update only incoming & outgoing char counts each step.'],
    },
    brute: {
      overview: 'Sort every substring of length |s1| inside s2 and compare to sorted s1.',
      steps: ['Sort s1.', 'Sort each slice of s2 and test equality.'],
      code: `bool checkInclusionSort(string s1, const string& s2) {
    int k = s1.size(), n = s2.size();
    if (k > n) return false;
    sort(s1.begin(), s1.end());
    for (int i = 0; i <= n - k; ++i) {
        string sub = s2.substr(i, k);
        sort(sub.begin(), sub.end());
        if (sub == s1) return true;
    }
    return false;
}`,
      lineByLine: [['Line 6', 'Re-sorts overlapping substrings repeatedly.']],
      dryRun: { headers: ['Slice', 'Sorted', 'Match "ab"?'], rows: [['"ba"', '"ab"', 'YES']], finalOutput: 'true' },
      time: 'O(n × k log k)',
      space: 'O(k)',
      whySlow: 'Too slow for long strings.',
    },
    optimal: {
      name: 'Fixed Window Frequency Array',
      discovery: 'Two array<int, 26> frequency comparisons run in O(1) per window slide.',
      steps: ['Fill need[26] from s1.', 'Slide win[26] over s2 keeping length == |s1|.', 'Return true when win == need.'],
      code: `bool checkInclusion(const string& s1, const string& s2) {
    int k = s1.size(), n = s2.size();
    if (k > n) return false;
    array<int, 26> need{}, win{};
    for (int i = 0; i < k; ++i) {
        ++need[s1[i] - 'a'];
        ++win[s2[i] - 'a'];
    }
    if (win == need) return true;
    for (int i = k; i < n; ++i) {
        ++win[s2[i] - 'a'];
        --win[s2[i - k] - 'a'];
        if (win == need) return true;
    }
    return false;
}`,
      lineByLine: [['Line 4', 'Value-initialized zeroed std::array supports direct == compare in C++!']],
      dryRun: { headers: ['Window', 'Match?'], rows: [['"ei"', 'No'], ['"id"', 'No'], ['"db"', 'No'], ['"ba"', 'YES']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['s1 longer than s2 -> immediately false.', 'Match at very last window.'],
    interview: {
      script: 'Two strings are permutations iff their 26-letter frequency arrays match. Sliding a fixed window across s2 updates counts in O(1) per step.',
      followUps: ['Find ALL anagram start indices (#31).'],
      whenNotToUse: 'Use unordered_map for full Unicode strings.',
    },
    remember: {
      coreObservation: 'Permutation = same frequency array.',
      oneLiner: 'Slide size-|s1| array<int,26> across s2 and check win == need.',
      formula: 'O(26 * n) = O(n)',
      trap: 'Forgetting to check window 0 before the slide loop.',
    },
  },
  'tp-11': {
    constraints: '1 <= s.size(), p.size() <= 3×10⁴, lowercase letters.',
    thinking: {
      observeFirst: 'Identical to Permutation in String — just keep going and collect start indices!',
      hints: ['Track win[26] and need[26].', 'Push i - k + 1 whenever win == need.'],
    },
    brute: {
      overview: 'Sort every substring of length |p| and compare.',
      steps: ['Push start index i whenever sorted slice == sorted p.'],
      code: `vector<int> findAnagramsSort(const string& s, string p) {
    int k = p.size(), n = s.size();
    vector<int> out;
    if (k > n) return out;
    sort(p.begin(), p.end());
    for (int i = 0; i <= n - k; ++i) {
        string sub = s.substr(i, k);
        sort(sub.begin(), sub.end());
        if (sub == p) out.push_back(i);
    }
    return out;
}`,
      lineByLine: [['Line 9', 'Records every matching start index.']],
      dryRun: { headers: ['Start', 'Sub'], rows: [['0', '"cba" ✓'], ['6', '"bac" ✓']], finalOutput: '[0, 6]' },
      time: 'O(n × k log k)',
      space: 'O(k)',
      whySlow: 'Redundant substring sorting.',
    },
    optimal: {
      name: 'Sliding Frequency Window',
      discovery: 'Check every window incrementally in O(1) time per step.',
      steps: ['Fill need[26] from p.', 'Loop r across s, drop s[r-k] when r >= k, compare win == need.'],
      code: `vector<int> findAnagrams(const string& s, const string& p) {
    int n = s.size(), k = p.size();
    vector<int> out;
    if (k > n) return out;
    array<int, 26> need{}, win{};
    for (char c : p) ++need[c - 'a'];
    for (int r = 0; r < n; ++r) {
        ++win[s[r] - 'a'];
        if (r >= k) --win[s[r - k] - 'a'];
        if (r >= k - 1 && win == need) out.push_back(r - k + 1);
    }
    return out;
}`,
      lineByLine: [['Line 10', 'Single unified loop handles initial window & slides cleanly!']],
      dryRun: { headers: ['r', 'Window', 'Start Added'], rows: [['2', '"cba"', '0'], ['8', '"bac"', '6']], finalOutput: '[0, 6]' },
      time: 'O(n)',
      space: 'O(1) extra',
    },
    edgeCases: ['p longer than s -> [].', 'Overlapping anagrams like s="abab", p="ab" -> [0,1,2].'],
    interview: {
      script: 'Same fixed-window frequency array as Permutation in String, recording r - k + 1 whenever win == need across the full scan.',
      followUps: ['Maintain a `matches` counter to drop compare from O(26) to O(1).'],
      whenNotToUse: 'Non-contiguous character matching.',
    },
    remember: {
      coreObservation: 'Start index of fixed window ending at r is (r - k + 1).',
      oneLiner: 'Add r, drop r-k, push r-k+1 when win == need.',
      formula: 'start = r - k + 1',
      trap: 'Pushing r instead of r - k + 1.',
    },
  },
  'tp-12': {
    constraints: '1 <= m, n <= 10⁵, uppercase & lowercase ASCII letters.',
    thinking: {
      observeFirst: 'Track how many UNIQUE required chars currently hit their target count (have == required).',
      hints: ['Use array<int,128> (NOT 26 — uppercase + lowercase!).', 'Expand r until have == required.', 'Shrink l aggressively updating best window while valid!'],
    },
    brute: {
      overview: 'Check every substring [i..j] verifying it covers all counts of t.',
      steps: ['Nested loops with frequency check.'],
      code: `// Conceptual O(n³) / O(n²) check across all substrings
// Use sliding window with have/required counters for O(n + m)!`,
      lineByLine: [['Note', 'Scanning all substrings repeats frequency work drastically.']],
      dryRun: { headers: ['Best Cover', 'Len'], rows: [['"BANC"', '4']], finalOutput: '"BANC"' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'TLE immediately on n = 10⁵.',
    },
    optimal: {
      name: 'Variable Window (have / required)',
      discovery: 'Updating have only on exact transitions (`== need` / `< need`) tracks validity in O(1)!',
      steps: ['Count need[128] and unique count req.', 'Expand r updating win and have.', 'While have == req: save best, shrink l.'],
      code: `string minWindow(const string& s, const string& t) {
    if (t.size() > s.size()) return "";
    array<int, 128> need{}, win{};
    int req = 0;
    for (unsigned char c : t) {
        if (need[c] == 0) ++req;
        ++need[c];
    }
    int have = 0, l = 0, bestLen = INT_MAX, bestStart = 0;
    for (int r = 0; r < static_cast<int>(s.size()); ++r) {
        unsigned char c = s[r];
        ++win[c];
        if (need[c] > 0 && win[c] == need[c]) ++have;
        while (have == req) {
            if (r - l + 1 < bestLen) {
                bestLen = r - l + 1;
                bestStart = l;
            }
            unsigned char out = s[l++];
            --win[out];
            if (need[out] > 0 && win[out] < need[out]) --have;
        }
    }
    return bestLen == INT_MAX ? "" : s.substr(bestStart, bestLen);
}`,
      lineByLine: [['Line 3', 'Size 128 covers BOTH uppercase and lowercase ASCII!'], ['Line 13', 'Use == (not >=!) so duplicates don’t inflate have!']],
      dryRun: { headers: ['Window', 'have/req', 'best'], rows: [['"ADOBEC"', '3/3', '6'], ['"CODEBA"', '3/3', '6'], ['"BANC"', '3/3', '4']], finalOutput: '"BANC"' },
      time: 'O(n + m)',
      space: 'O(1)',
    },
    edgeCases: ['Duplicate chars in t like "AA".', 'No valid cover -> "".', 'Mixed upper/lower case.'],
    interview: {
      script: 'Two counters (have and required) let us test substring validity in O(1). Expanding right achieves validity; shrinking left trims to the minimum window in O(n+m) total.',
      followUps: ['Substring with Concatenation of All Words.'],
      whenNotToUse: 'Different from finding a single exact anagram (fixed window).',
    },
    remember: {
      coreObservation: 'Increment have ONLY when win[c] == need[c].',
      oneLiner: 'Expand r until have==req; shrink l while have==req.',
      formula: 'array<int, 128> for A-Z + a-z',
      trap: 'Using >= instead of == double-counts repeated letters.',
    },
  },
}
