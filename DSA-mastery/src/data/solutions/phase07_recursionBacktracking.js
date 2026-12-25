/**
 * Phase 7 — Recursion + Backtracking C++17 Master Solutions (Questions 71–78)
 */
export const PHASE_07_SOLUTIONS = {
  'rb-01': {
    constraints: '1 <= n <= 10, distinct integers.',
    thinking: {
      observeFirst: 'Every element has exactly 2 choices: INCLUDE or SKIP (2ⁿ total subsets).',
      hints: ['Backtrack with Choose -> Explore -> Unchoose.', 'Always pop_back() after recursing!'],
    },
    brute: {
      overview: 'Bitmask loop from 0 to (1<<n)-1 tests each bit.',
      steps: ['Iterative alternative generating exact same 2ⁿ subsets.'],
      code: `vector<vector<int>> subsetsBitmask(const vector<int>& nums) {
    int n = nums.size(), total = 1 << n;
    vector<vector<int>> out;
    for (int mask = 0; mask < total; ++mask) {
        vector<int> sub;
        for (int i = 0; i < n; ++i)
            if (mask & (1 << i)) sub.push_back(nums[i]);
        out.push_back(move(sub));
    }
    return out;
}`,
      lineByLine: [['Line 4', 'Each bit represents pick (1) or skip (0).']],
      dryRun: { headers: ['mask', 'Subset'], rows: [['000', '[]'], ['101', '[1,3]'], ['111', '[1,2,3]']], finalOutput: '8 subsets' },
      time: 'O(n × 2ⁿ)',
      space: 'O(n) extra',
      whySlow: 'Both bitmask and backtracking match optimal output-bound O(n × 2ⁿ)!',
    },
    optimal: {
      name: 'Backtracking DFS',
      discovery: 'Records every node of the decision tree cleanly without bit limits.',
      steps: ['Push path.', 'For i = start..n-1: push, recurse(i+1), pop.'],
      code: `void dfsSubsets(int start, const vector<int>& nums, vector<int>& path, vector<vector<int>>& out) {
    out.push_back(path);
    for (int i = start; i < static_cast<int>(nums.size()); ++i) {
        path.push_back(nums[i]);
        dfsSubsets(i + 1, nums, path, out);
        path.pop_back();
    }
}
vector<vector<int>> subsets(const vector<int>& nums) {
    vector<vector<int>> out;
    vector<int> path;
    dfsSubsets(0, nums, path, out);
    return out;
}`,
      lineByLine: [['Lines 4-6', 'Golden backtracking triad: Choose -> Explore -> Unchoose!']],
      dryRun: { headers: ['Call', 'Saved'], rows: [['start=0', '[]'], ['pick 1', '[1]'], ['pick 2', '[1,2]']], finalOutput: '8 subsets' },
      time: 'O(n × 2ⁿ)',
      space: 'O(n) stack',
    },
    edgeCases: ['Empty subset [] MUST be included.'],
    interview: {
      script: 'Because output itself has 2ⁿ subsets, backtracking is optimal at O(n × 2ⁿ) time and O(n) recursion stack.',
      followUps: ['Subsets II with duplicates (#72).'],
      whenNotToUse: 'No polynomial shortcut when required to output ALL subsets.',
    },
    remember: {
      coreObservation: 'Choose -> Explore -> Unchoose.',
      oneLiner: 'Push path, loop start..n-1: push, dfs(i+1), pop.',
      formula: 'Total subsets = 2ⁿ',
      trap: 'Forgetting path.pop_back() leaks choices across branches.',
    },
  },
  'rb-02': {
    constraints: '1 <= n <= 10, duplicates allowed! Return unique subsets.',
    thinking: {
      observeFirst: 'Sort first so duplicates sit adjacent, then skip duplicate SIBLINGS with i > start!',
      hints: ['Never use i > 0 — that blocks legitimate [2, 2]!', 'Use i > start && nums[i] == nums[i-1].'],
    },
    brute: {
      overview: 'Generate all 2ⁿ subsets and deduplicate via std::set.',
      steps: ['Wastes extra sorting/set memory.'],
      code: `// Set deduplication works, but i > start pruning is cleaner and faster!`,
      lineByLine: [['Note', 'Pruning skips duplicate subtrees completely before building them.']],
      dryRun: { headers: ['Input'], rows: [['[1,2,2] -> 6 unique']], finalOutput: '6 subsets' },
      time: 'O(n log n × 2ⁿ)',
      space: 'O(n × 2ⁿ)',
      whySlow: 'Redundant duplicate generation.',
    },
    optimal: {
      name: 'Sorted Backtracking + Sibling Skip',
      discovery: 'i > start blocks choosing identical value twice at the SAME level.',
      steps: ['Sort nums.', 'In loop: if (i > start && nums[i] == nums[i-1]) continue.'],
      code: `void dfsDup(int start, const vector<int>& nums, vector<int>& path, vector<vector<int>>& out) {
    out.push_back(path);
    for (int i = start; i < static_cast<int>(nums.size()); ++i) {
        if (i > start && nums[i] == nums[i - 1]) continue;
        path.push_back(nums[i]);
        dfsDup(i + 1, nums, path, out);
        path.pop_back();
    }
}
vector<vector<int>> subsetsWithDup(vector<int>& nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> out;
    vector<int> path;
    dfsDup(0, nums, path, out);
    return out;
}`,
      lineByLine: [['Line 4', 'i == start IS allowed (builds [2,2]); i > start is skipped (avoids duplicate [2])!']],
      dryRun: { headers: ['start', 'i', 'Action'], rows: [['1', '1(2)', 'allow'], ['1', '2(2)', 'SKIP (i>start)']], finalOutput: '6 subsets' },
      time: 'O(n × 2ⁿ)',
      space: 'O(n) stack',
    },
    edgeCases: ['All identical elements [2,2,2] -> [[],[2],[2,2],[2,2,2]].'],
    interview: {
      script: 'Sorting brings duplicates together. Skipping i > start && nums[i] == nums[i-1] prunes duplicate sibling branches cleanly without a Set.',
      followUps: ['Why i > start instead of i > 0?'],
      whenNotToUse: 'No need to sort if guaranteed distinct.',
    },
    remember: {
      coreObservation: 'Same tree level dup = skip. Deeper level dup = allow!',
      oneLiner: 'sort + if (i > start && nums[i] == nums[i-1]) continue.',
      formula: 'i > start (NOT i > 0!)',
      trap: 'Forgetting to sort first.',
    },
  },
  'rb-03': {
    constraints: '1 <= n <= 6, distinct integers.',
    thinking: {
      observeFirst: 'Order matters! Loop always starts at 0 using used[] (or in-place swap).',
      hints: ['Used array tracks items already placed inside current path.', 'Reset used[i] = false on backtrack.'],
    },
    brute: {
      overview: 'Call STL std::next_permutation on sorted copy (great to know, though interviewers want backtracking!).',
      steps: ['Sort, do-while next_permutation.'],
      code: `vector<vector<int>> permuteSTL(vector<int> nums) {
    sort(nums.begin(), nums.end());
    vector<vector<int>> out;
    do { out.push_back(nums); } while (next_permutation(nums.begin(), nums.end()));
    return out;
}`,
      lineByLine: [['Line 4', 'Built-in STL works, but know backtracking manually for interviews!']],
      dryRun: { headers: ['Count'], rows: [['3! = 6']], finalOutput: '6 permutations' },
      time: 'O(n × n!)',
      space: 'O(1) extra',
      whySlow: 'Interviewers specifically test manual recursion/backtracking.',
    },
    optimal: {
      name: 'Backtracking with Used Array',
      discovery: 'Track used[i] cleanly (or swap positions directly for O(1) extra space).',
      steps: ['Base case path.size() == n -> save.', 'Loop i=0..n-1 skipping used[i].'],
      code: `void dfsPerm(const vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& out) {
    if (path.size() == nums.size()) {
        out.push_back(path);
        return;
    }
    for (size_t i = 0; i < nums.size(); ++i) {
        if (used[i]) continue;
        used[i] = true;
        path.push_back(nums[i]);
        dfsPerm(nums, used, path, out);
        path.pop_back();
        used[i] = false;
    }
}
vector<vector<int>> permute(const vector<int>& nums) {
    vector<vector<int>> out;
    vector<int> path;
    vector<bool> used(nums.size(), false);
    dfsPerm(nums, used, path, out);
    return out;
}`,
      lineByLine: [['Lines 8-12', 'Mark used -> push -> recurse -> pop -> unmark used.']],
      dryRun: { headers: ['Depth', 'path', 'used'], rows: [['1', '[1]', 'TFF'], ['2', '[1,2]', 'TTF'], ['3', '[1,2,3]', 'SAVE']], finalOutput: '6 permutations' },
      time: 'O(n × n!)',
      space: 'O(n)',
    },
    edgeCases: ['Single element [1] -> [[1]].'],
    interview: {
      script: 'Unlike subsets, permutations loop from 0 every level using a used[] vector and restore state on unwind — O(n × n!) time.',
      followUps: ['In-place swap version (zero used[] vector).', 'Permutations II with duplicates.'],
      whenNotToUse: 'No polynomial solution for listing all n! orderings.',
    },
    remember: {
      coreObservation: 'Subsets advance start=i+1; Permutations loop 0..n-1 with used[].',
      oneLiner: 'Mark used, push, recurse, pop, unmark.',
      formula: 'Total permutations = n!',
      trap: 'Forgetting used[i] = false after recursion returns.',
    },
  },
  'rb-04': {
    constraints: '1 <= n <= 30, distinct positive candidates >= 2, unlimited reuse.',
    thinking: {
      observeFirst: 'Recurse with SAME index `i` (not i+1) to allow unlimited reuse without duplicate permutations!',
      hints: ['Sort candidates so you can break early when c[i] > rem.'],
    },
    brute: {
      overview: 'Explore all paths starting from index 0 every time, then sort & deduplicate via Set.',
      steps: ['Generates [2,3,2] AND [2,2,3] redundantly!'],
      code: `// Passing start=0 generates duplicate permutations — always pass start=i!`,
      lineByLine: [['Note', 'Keeping index non-decreasing eliminates duplicates automatically.']],
      dryRun: { headers: ['Target=7'], rows: [['[2,2,3], [7]']], finalOutput: '2 combos' },
      time: 'Much slower',
      space: 'O(combos)',
      whySlow: 'Redundant permutation branches.',
    },
    optimal: {
      name: 'Unbounded Backtracking + Pruning',
      discovery: 'Sorting + start=i prunes impossible sums early and blocks duplicates!',
      steps: ['Sort candidates.', 'If rem==0 save.', 'Loop i=start..n-1: break if c[i]>rem; push, dfs(i, rem-c[i]), pop.'],
      code: `void dfsComb(int start, int rem, const vector<int>& c, vector<int>& path, vector<vector<int>>& out) {
    if (rem == 0) { out.push_back(path); return; }
    for (int i = start; i < static_cast<int>(c.size()); ++i) {
        if (c[i] > rem) break;
        path.push_back(c[i]);
        dfsComb(i, rem - c[i], c, path, out);
        path.pop_back();
    }
}
vector<vector<int>> combinationSum(vector<int>& candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> out;
    vector<int> path;
    dfsComb(0, target, candidates, path, out);
    return out;
}`,
      lineByLine: [['Line 4', 'Sorted break prunes entire remaining loop instantly!'], ['Line 6', 'Pass `i` (not `i+1`) to allow reusing c[i].']],
      dryRun: { headers: ['path', 'rem'], rows: [['[2,2,3]', '0 -> SAVE'], ['[7]', '0 -> SAVE']], finalOutput: '[[2,2,3],[7]]' },
      time: 'Exponential (pruned)',
      space: 'O(target / minVal)',
    },
    edgeCases: ['No combination hits target -> [].'],
    interview: {
      script: 'Passing the same index `i` enables unlimited reuse while forbidding backward picks, eliminating duplicate reorderings cleanly.',
      followUps: ['Coin Change (DP when only count/min coins needed!).'],
      whenNotToUse: 'Use DP if only asked for COUNT or MINIMUM coins.',
    },
    remember: {
      coreObservation: 'Reuse allowed -> recurse with `i`, NOT `i + 1`.',
      oneLiner: 'Sort, break if c[i] > rem, dfs(i, rem - c[i]).',
      formula: 'dfs(i, rem - c[i])',
      trap: 'Starting loop at 0 creates duplicate permutations.',
    },
  },
  'rb-05': {
    constraints: '1 <= n <= 100, duplicates allowed, each element used AT MOST once.',
    thinking: {
      observeFirst: 'Combine Combination Sum + Subsets II sibling skip rule!',
      hints: ['Sort candidates.', 'i > start && c[i] == c[i-1] skips duplicates.', 'Recurse with i + 1 for single use!'],
    },
    brute: {
      overview: 'Generate all subsets summing to target and deduplicate in Set.',
      steps: ['TLE on [1,1,1,1,1,...] inputs!'],
      code: `// Always prune duplicate siblings + c[i] > rem to avoid TLE!`,
      lineByLine: [['Note', 'Pruning cuts duplicate subtrees exponentially.']],
      dryRun: { headers: ['Target=8'], rows: [['[1,1,6],[1,2,5],[1,7],[2,6]']], finalOutput: '4 combos' },
      time: 'O(2ⁿ × n)',
      space: 'O(2ⁿ)',
      whySlow: 'Explodes without sibling pruning.',
    },
    optimal: {
      name: 'Sorted Single-Use + Skip Duplicates',
      discovery: 'Break pruning + i > start sibling skip handles massive duplicate arrays effortlessly.',
      steps: ['Sort candidates.', 'if (i > start && c[i]==c[i-1]) continue; if (c[i] > rem) break; recurse i+1.'],
      code: `void dfsComb2(int start, int rem, const vector<int>& c, vector<int>& path, vector<vector<int>>& out) {
    if (rem == 0) { out.push_back(path); return; }
    for (int i = start; i < static_cast<int>(c.size()); ++i) {
        if (i > start && c[i] == c[i - 1]) continue;
        if (c[i] > rem) break;
        path.push_back(c[i]);
        dfsComb2(i + 1, rem - c[i], c, path, out);
        path.pop_back();
    }
}
vector<vector<int>> combinationSum2(vector<int>& candidates, int target) {
    sort(candidates.begin(), candidates.end());
    vector<vector<int>> out;
    vector<int> path;
    dfsComb2(0, target, candidates, path, out);
    return out;
}`,
      lineByLine: [['Lines 4-5', 'Both pruning guards together prevent TLE and duplicate outputs.']],
      dryRun: { headers: ['Sorted', 'Found'], rows: [['[1,1,2,5,6,7,10]', '4 unique combos']], finalOutput: '[[1,1,6],[1,2,5],[1,7],[2,6]]' },
      time: 'O(2ⁿ)',
      space: 'O(n)',
    },
    edgeCases: ['All identical elements like [1,1,1,1], target=2 -> [[1,1]].'],
    interview: {
      script: 'Sorting plus `i > start && c[i] == c[i-1]` skips duplicate sibling branches while `i + 1` enforces single use per index.',
      followUps: ['Contrast directly with Combination Sum I (`i` vs `i+1`).'],
      whenNotToUse: 'Use 0/1 Knapsack DP if only asked yes/no or count.',
    },
    remember: {
      coreObservation: 'Comb Sum II = Subsets II skip + Comb Sum I break.',
      oneLiner: 'if (i>start && c[i]==c[i-1]) continue; dfs(i+1, rem-c[i]).',
      formula: 'Single-use -> i + 1',
      trap: 'Forgetting break pruning causes TLE on repeated 1s.',
    },
  },
  'rb-06': {
    constraints: '0 <= digits.size() <= 4, digits in [2..9].',
    thinking: {
      observeFirst: 'Each digit expands into 3 or 4 letter choices at depth `idx`.',
      hints: ['Return {} immediately if digits is empty!', 'Remember 7="pqrs" and 9="wxyz" have 4 letters.'],
    },
    brute: {
      overview: 'Iterative queue expansion building strings level by level.',
      steps: ['Start {""}, expand each digit.'],
      code: `vector<string> letterCombIter(const string& digits) {
    if (digits.empty()) return {};
    static const string mp[] = {"","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};
    vector<string> res = {""};
    for (char d : digits) {
        vector<string> next;
        for (const string& s : res)
            for (char c : mp[d - '0']) next.push_back(s + c);
        res = move(next);
    }
    return res;
}`,
      lineByLine: [['Line 4', 'Seed with single empty string after empty-input guard.']],
      dryRun: { headers: ['Digit', 'Count'], rows: [['"2"', '3'], ['"3"', '9']], finalOutput: '9 combos' },
      time: 'O(4ⁿ × n)',
      space: 'O(4ⁿ × n)',
      whySlow: 'Allocates intermediate vectors each level.',
    },
    optimal: {
      name: 'Backtracking DFS',
      discovery: 'Mutates one shared string buffer with push_back/pop_back for minimal extra memory.',
      steps: ['If empty return {}.', 'Recurse idx+1 across mapped letters.'],
      code: `void dfsPhone(size_t idx, const string& digits, string& cur, vector<string>& out) {
    static const string mp[] = {"","","abc","def","ghi","jkl","mno","pqrs","tuv","wxyz"};
    if (idx == digits.size()) { out.push_back(cur); return; }
    for (char c : mp[digits[idx] - '0']) {
        cur.push_back(c);
        dfsPhone(idx + 1, digits, cur, out);
        cur.pop_back();
    }
}
vector<string> letterCombinations(const string& digits) {
    if (digits.empty()) return {};
    vector<string> out;
    string cur;
    dfsPhone(0, digits, cur, out);
    return out;
}`,
      lineByLine: [['Line 11', 'Must return empty vector {}, NOT {""}!']],
      dryRun: { headers: ['idx', 'cur'], rows: [['2', '"ad","ae","af",...']], finalOutput: '9 strings' },
      time: 'O(4ⁿ × n)',
      space: 'O(n) stack',
    },
    edgeCases: ['Empty input "" -> [].', 'Digits 7 and 9 have 4 letters.'],
    interview: {
      script: 'Backtracking over the digit-to-letters map reuses a single buffer string, running in O(4ⁿ × n) time and O(n) stack space.',
      followUps: ['Word dictionary filtering via Trie.'],
      whenNotToUse: 'Max length is tiny (4); no faster asymptotic bound exists.',
    },
    remember: {
      coreObservation: 'Fixed-depth branching = 1 choice per digit.',
      oneLiner: 'Guard empty -> push letter, recurse idx+1, pop.',
      formula: '7->"pqrs", 9->"wxyz"',
      trap: 'Returning {""} instead of {} for empty input.',
    },
  },
  'rb-07': {
    constraints: '1 <= n <= 8.',
    thinking: {
      observeFirst: 'Never place ")" when close == open! Two tiny counters prune 100% of invalid prefixes.',
      hints: ['Add "(" if open < n.', 'Add ")" if close < open.'],
    },
    brute: {
      overview: 'Generate all 2^(2n) strings and validate each.',
      steps: ['Wastes massive time generating invalid prefixes.'],
      code: `// Pruned backtracking never even builds invalid strings!`,
      lineByLine: [['Note', 'Constraint guards drop complexity down to Catalan number!']],
      dryRun: { headers: ['n=3'], rows: [['5 valid strings vs 64 raw']], finalOutput: '5 strings' },
      time: 'O(n × 2^(2n))',
      space: 'O(n)',
      whySlow: 'Generates mostly garbage invalid strings.',
    },
    optimal: {
      name: 'Constraint-Pruned Backtracking',
      discovery: 'Only two guards guarantee every generated leaf is well-formed!',
      steps: ['If cur.size()==2*n save.', 'If open<n push "(".', 'If close<open push ")".'],
      code: `void dfsParens(int n, int open, int close, string& cur, vector<string>& out) {
    if (static_cast<int>(cur.size()) == 2 * n) {
        out.push_back(cur);
        return;
    }
    if (open < n) {
        cur.push_back('(');
        dfsParens(n, open + 1, close, cur, out);
        cur.pop_back();
    }
    if (close < open) {
        cur.push_back(')');
        dfsParens(n, open, close + 1, cur, out);
        cur.pop_back();
    }
}
vector<string> generateParenthesis(int n) {
    vector<string> out;
    string cur;
    dfsParens(n, 0, 0, cur, out);
    return out;
}`,
      lineByLine: [['Line 11', 'close < open prevents unmatched ")" forever!']],
      dryRun: { headers: ['n=2'], rows: [['(())', 'valid'], ['()()', 'valid']], finalOutput: '["(())","()()"]' },
      time: 'O(Catalan(n) × n)',
      space: 'O(n)',
    },
    edgeCases: ['n = 1 -> ["()"].'],
    interview: {
      script: 'Tracking open and close counters guarantees validity during generation — only add "(" when open < n and ")" when close < open.',
      followUps: ['Time complexity is bounded by the nth Catalan number.'],
      whenNotToUse: 'Use DP if only counting valid strings.',
    },
    remember: {
      coreObservation: 'Prefix invariant: close <= open <= n.',
      oneLiner: 'open < n -> add "("; close < open -> add ")".',
      formula: 'Catalan(n) = C(2n,n) / (n+1)',
      trap: 'Writing close < n instead of close < open.',
    },
  },
  'rb-08': {
    constraints: '1 <= m, n <= 6, 1 <= word.size() <= 15.',
    thinking: {
      observeFirst: 'Unlike Graph DFS, you MUST unmark visited when backtracking from a dead end!',
      hints: ['Replace board[r][c] temporarily with "#" during DFS.', 'Restore original character right before returning false!'],
    },
    brute: {
      overview: 'Separate visited[m][n] matrix during backtracking.',
      steps: ['Uses extra O(m*n) memory instead of in-place "#" marker.'],
      code: `// In-place marking saves allocating a visited matrix!`,
      lineByLine: [['Note', 'Both work; in-place restore is cleaner and uses O(L) stack space only.']],
      dryRun: { headers: ['Word'], rows: [['"ABCCED" -> true']], finalOutput: 'true' },
      time: 'O(m × n × 3ᴸ)',
      space: 'O(m × n)',
      whySlow: 'Unneeded extra matrix.',
    },
    optimal: {
      name: 'In-Place Grid Backtracking',
      discovery: 'Temporary sentinel "#" blocks reuse inside current path and restores cleanly afterward.',
      steps: ['Launch DFS from cells matching word[0].', 'Mark "#", explore 4 dirs, restore char.'],
      code: `bool dfsWord(vector<vector<char>>& b, int r, int c, size_t idx, const string& w) {
    if (idx == w.size()) return true;
    int m = b.size(), n = b[0].size();
    if (r < 0 || r >= m || c < 0 || c >= n || b[r][c] != w[idx]) return false;
    char saved = b[r][c];
    b[r][c] = '#';
    bool ok = dfsWord(b, r + 1, c, idx + 1, w) ||
              dfsWord(b, r - 1, c, idx + 1, w) ||
              dfsWord(b, r, c + 1, idx + 1, w) ||
              dfsWord(b, r, c - 1, idx + 1, w);
    b[r][c] = saved;
    return ok;
}
bool exist(vector<vector<char>>& board, const string& word) {
    for (int r = 0; r < static_cast<int>(board.size()); ++r)
        for (int c = 0; c < static_cast<int>(board[0].size()); ++c)
            if (dfsWord(board, r, c, 0, word)) return true;
    return false;
}`,
      lineByLine: [['Line 6, 11', 'Mark before exploring, restore after exploring!']],
      dryRun: { headers: ['Step', 'Cell'], rows: [['0', '(0,0) A'], ['1', '(0,1) B'], ['5', '(2,1) D -> true']], finalOutput: 'true' },
      time: 'O(m × n × 3ᴸ)',
      space: 'O(L) stack',
    },
    edgeCases: ['Reusing same cell (blocked by "#").', 'Single-cell board matching single-char word.'],
    interview: {
      script: 'Temporarily masking the cell with "#" prevents revisiting within the same path, and restoring it afterward preserves availability for alternate branches — O(m×n×3ᴸ).',
      followUps: ['Word Search II (use a Trie to search many words at once!).'],
      whenNotToUse: 'Never leave cells permanently marked like Number of Islands!',
    },
    remember: {
      coreObservation: 'Backtracking MUST unmark visited on return!',
      oneLiner: 'save ch -> set "#" -> 4-dir OR -> restore ch.',
      formula: 'Branch factor ≤ 3 after step 1',
      trap: 'Leaving "#" permanently breaks sibling search paths.',
    },
  },
}
