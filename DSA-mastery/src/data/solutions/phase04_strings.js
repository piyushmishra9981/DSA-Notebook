/**
 * Phase 4 — Strings C++17 Master Solutions (Questions 43–50)
 */
export const PHASE_04_SOLUTIONS = {
  'st-01': {
    constraints: '1 <= s.size(), t.size() <= 5×10⁴, lowercase English letters.',
    thinking: {
      observeFirst: 'Equal length + identical letter counts = anagram.',
      hints: ['Sort both strings and compare.', 'Use single int freq[26] array: +1 for s, -1 for t.'],
    },
    brute: {
      overview: 'Sort both strings and compare equality.',
      steps: ['sort(s), sort(t), return s == t.'],
      code: `bool isAnagramSort(string s, string t) {
    if (s.size() != t.size()) return false;
    sort(s.begin(), s.end());
    sort(t.begin(), t.end());
    return s == t;
}`,
      lineByLine: [['Lines 3-4', 'Sorting takes O(n log n).']],
      dryRun: { headers: ['Sorted s', 'Sorted t'], rows: [['"aaagmnr"', '"aaagmnr" -> true']], finalOutput: 'true' },
      time: 'O(n log n)',
      space: 'O(1)',
      whySlow: 'Unnecessary sorting when alphabet size is fixed (26).',
    },
    optimal: {
      name: 'Single-Pass 26-Bucket Counter',
      discovery: 'Add for s and subtract for t; all buckets return to 0 iff anagram!',
      steps: ['Check lengths equal.', 'Loop i: ++freq[s[i]-a], --freq[t[i]-a].', 'Check all 0.'],
      code: `bool isAnagram(const string& s, const string& t) {
    if (s.size() != t.size()) return false;
    array<int, 26> freq{};
    for (size_t i = 0; i < s.size(); ++i) {
        ++freq[s[i] - 'a'];
        --freq[t[i] - 'a'];
    }
    for (int c : freq) if (c != 0) return false;
    return true;
}`,
      lineByLine: [['Line 3', 'Zero-initialized 26-int array takes O(1) space.']],
      dryRun: { headers: ['Pair', 'All Zero?'], rows: [['anagram / nagaram', 'YES']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Unequal lengths -> false immediately.', 'Unicode follow-up -> use unordered_map<char32_t,int>.'],
    interview: {
      script: 'Single-pass counting with array<int,26> cancels matching characters down to zero in O(n) time and O(1) space.',
      followUps: ['Unicode inputs?'],
      whenNotToUse: 'Use hash map when alphabet is unbounded.',
    },
    remember: {
      coreObservation: 'Balance +1 and -1 in one loop.',
      oneLiner: 'freq[s[i]]++, freq[t[i]]--, check all 0.',
      formula: 'ch - \'a\'',
      trap: 'Skipping length mismatch check.',
    },
  },
  'st-02': {
    constraints: '1 <= s.size() <= 10⁴, may contain leading, trailing, and multiple middle spaces.',
    thinking: {
      observeFirst: 'Reverse word ORDER while keeping each word’s internal letters unchanged.',
      hints: ['Scan backward skipping spaces cleanly.', 'Extract exact [start..end] words joined by single space.'],
    },
    brute: {
      overview: 'Use istringstream to tokenize, push into vector, reverse, join.',
      steps: ['Read tokens via stringstream.', 'Join reversed with single spaces.'],
      code: `string reverseWordsStream(const string& s) {
    istringstream iss(s);
    vector<string> words;
    string w, out;
    while (iss >> w) words.push_back(w);
    for (int i = static_cast<int>(words.size()) - 1; i >= 0; --i) {
        if (!out.empty()) out += ' ';
        out += words[i];
    }
    return out;
}`,
      lineByLine: [['Line 5', '>> operator skips arbitrary spaces cleanly.']],
      dryRun: { headers: ['words', 'out'], rows: [['["hello","world"]', '"world hello"']], finalOutput: '"world hello"' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Allocates extra vector of strings.',
    },
    optimal: {
      name: 'Backward Slice Scan',
      discovery: 'Walk right-to-left skipping spaces directly into output (no extra word vector!).',
      steps: ['i = n - 1.', 'Skip spaces -> mark end -> scan word -> append.'],
      code: `string reverseWords(const string& s) {
    string out;
    int i = static_cast<int>(s.size()) - 1;
    while (i >= 0) {
        while (i >= 0 && s[i] == ' ') --i;
        if (i < 0) break;
        int end = i;
        while (i >= 0 && s[i] != ' ') --i;
        if (!out.empty()) out.push_back(' ');
        out.append(s, i + 1, end - i);
    }
    return out;
}`,
      lineByLine: [['Line 10', 'append(s, pos, len) avoids creating temporary substrings.']],
      dryRun: { headers: ['Word Extracted', 'out'], rows: [['"world"', '"world"'], ['"hello"', '"world hello"']], finalOutput: '"world hello"' },
      time: 'O(n)',
      space: 'O(1) extra',
    },
    edgeCases: ['Leading/trailing spaces.', 'Multiple consecutive spaces.', 'Single word.'],
    interview: {
      script: 'Scanning backward skips multiple spaces cleanly and appends words directly in O(n) time.',
      followUps: ['Fully in-place O(1) space (reverse whole string -> reverse each word -> compact spaces).'],
      whenNotToUse: 'No issue — clean and safe.',
    },
    remember: {
      coreObservation: 'Separate words ignoring multiple spaces.',
      oneLiner: 'Walk from end, skip spaces, append each word with 1 space gap.',
      formula: 'out.append(s, i + 1, end - i)',
      trap: 'Leaving an extra leading or trailing space.',
    },
  },
  'st-03': {
    constraints: '1 <= strs.size() <= 200, 0 <= strs[i].size() <= 200.',
    thinking: {
      observeFirst: 'Stop the instant ANY string ends or mismatches column i.',
      hints: ['Compare character column i vertically across every word.'],
    },
    brute: {
      overview: 'Sort strings and compare only first and last words (works too!).',
      steps: ['Sort strs lexicographically.', 'Compare strs.front() and strs.back().'],
      code: `string lcpSort(vector<string> strs) {
    sort(strs.begin(), strs.end());
    const string &a = strs.front(), &b = strs.back();
    size_t i = 0;
    while (i < a.size() && i < b.size() && a[i] == b[i]) ++i;
    return a.substr(0, i);
}`,
      lineByLine: [['Line 2', 'Sorting costs O(S log n).']],
      dryRun: { headers: ['First', 'Last', 'LCP'], rows: [['"flight"', '"flower"', '"fl"']], finalOutput: '"fl"' },
      time: 'O(S log n)',
      space: 'O(1)',
      whySlow: 'Unnecessary sorting of all strings.',
    },
    optimal: {
      name: 'Vertical Column Scan',
      discovery: 'Check column i across all strings and return immediately on first mismatch.',
      steps: ['Loop i over strs[0].', 'Loop j=1..n-1 checking i>=strs[j].size() || strs[j][i] != ch.'],
      code: `string longestCommonPrefix(const vector<string>& strs) {
    if (strs.empty()) return "";
    for (size_t i = 0; i < strs[0].size(); ++i) {
        char ch = strs[0][i];
        for (size_t j = 1; j < strs.size(); ++j) {
            if (i >= strs[j].size() || strs[j][i] != ch) {
                return strs[0].substr(0, i);
            }
        }
    }
    return strs[0];
}`,
      lineByLine: [['Line 6', 'Bounds guard prevents crash when a later word is shorter.']],
      dryRun: { headers: ['col', 'ch', 'Match All?'], rows: [['0', 'f', 'Yes'], ['1', 'l', 'Yes'], ['2', 'o', 'No ("flight" has i)']], finalOutput: '"fl"' },
      time: 'O(S)',
      space: 'O(1)',
    },
    edgeCases: ['Empty string inside array ["a",""] -> "".', 'Single string -> itself.'],
    interview: {
      script: 'Vertical scanning stops at the very first mismatch column — worst case O(S) where S is total characters, O(1) extra space.',
      followUps: ['Trie approach when answering repeated prefix queries.'],
      whenNotToUse: 'No downside for single call.',
    },
    remember: {
      coreObservation: 'Stop immediately at first differing column.',
      oneLiner: 'Compare strs[j][i] to strs[0][i]; slice prefix on mismatch.',
      formula: 'return strs[0].substr(0, i)',
      trap: 'Missing i >= strs[j].size() guard.',
    },
  },
  'st-04': {
    constraints: '1 <= strs.size() <= 10⁴, word len <= 100, lowercase letters.',
    thinking: {
      observeFirst: 'All anagrams map to ONE canonical key.',
      hints: ['Sorted word works as key in O(n k log k).', 'Delimited 26-letter count string builds key in O(n k)!'],
    },
    brute: {
      overview: 'Sort each word as the hash map key.',
      steps: ['Copy w, sort copy, push w into groups[sortedKey].'],
      code: `vector<vector<string>> groupAnagramsSort(const vector<string>& strs) {
    unordered_map<string, vector<string>> mp;
    for (const string& w : strs) {
        string key = w;
        sort(key.begin(), key.end());
        mp[key].push_back(w);
    }
    vector<vector<string>> out;
    for (auto& [k, v] : mp) out.push_back(move(v));
    return out;
}`,
      lineByLine: [['Line 5', 'Sort costs O(k log k) per word.']],
      dryRun: { headers: ['Key', 'Group'], rows: [['"aet"', 'eat, tea, ate']], finalOutput: '3 groups' },
      time: 'O(n × k log k)',
      space: 'O(n × k)',
      whySlow: 'Can avoid sorting long words using O(k) count key.',
    },
    optimal: {
      name: 'Delimited Count-Signature Hash Map',
      discovery: '26-letter counts separated by "#" generate collision-free canonical keys in O(k).',
      steps: ['Count freq[26].', 'Build key "#c0#c1...#c25".', 'Group inside unordered_map.'],
      code: `vector<vector<string>> groupAnagrams(const vector<string>& strs) {
    unordered_map<string, vector<string>> mp;
    for (const string& w : strs) {
        array<int, 26> freq{};
        for (char c : w) ++freq[c - 'a'];
        string key;
        key.reserve(64);
        for (int cnt : freq) {
            key.push_back('#');
            key += to_string(cnt);
        }
        mp[key].push_back(w);
    }
    vector<vector<string>> out;
    for (auto& [k, v] : mp) out.push_back(move(v));
    return out;
}`,
      lineByLine: [['Line 9', 'Delimiter "#" prevents [1,11] colliding with [11,1]!']],
      dryRun: { headers: ['Word', 'Signature', 'Bucket'], rows: [['eat', '#1#0...#1', 'group 1'], ['tea', '#1#0...#1', 'group 1']], finalOutput: '3 groups' },
      time: 'O(n × k)',
      space: 'O(n × k)',
    },
    edgeCases: ['Empty string [""].', 'No anagrams (all singleton groups).'],
    interview: {
      script: 'Both sorted-key and count-signature work. Delimited 26-count signatures remove the log k sort factor for long strings, giving O(n × k).',
      followUps: ['Why is "#" delimiter mandatory?'],
      whenNotToUse: 'For very short strings (k <= 8), sorted key is simpler and fast.',
    },
    remember: {
      coreObservation: 'Map every anagram family to one identical key.',
      oneLiner: 'Group words in unordered_map by delimited freq[26] key.',
      formula: '"#" + to_string(cnt)',
      trap: 'Omitting delimiter causes count collisions like 1+11 vs 11+1.',
    },
  },
  'st-05': {
    constraints: '1 <= s.size() <= 1000, digits and English letters.',
    thinking: {
      observeFirst: 'Every palindrome expands symmetrically outward from either 1 center (odd) or 2 centers (even).',
      hints: ['Checking all substrings takes O(n³).', 'Expand around (i, i) and (i, i+1) at every index i.'],
    },
    brute: {
      overview: 'Check every substring (i, j) with a palindrome helper.',
      steps: ['Nested loop i, j calling isPal(i, j).'],
      code: `string longestPalBrute(const string& s) {
    int n = s.size(), bestStart = 0, bestLen = 1;
    auto isPal = [&](int l, int r) {
        while (l < r) if (s[l++] != s[r--]) return false;
        return true;
    };
    for (int i = 0; i < n; ++i)
        for (int j = i; j < n; ++j)
            if (j - i + 1 > bestLen && isPal(i, j)) { bestStart = i; bestLen = j - i + 1; }
    return s.substr(bestStart, bestLen);
}`,
      lineByLine: [['Line 9', 'Cubic O(n³) worst-case checks.']],
      dryRun: { headers: ['Sub', 'Len'], rows: [['"bab"', '3']], finalOutput: '"bab"' },
      time: 'O(n³)',
      space: 'O(1)',
      whySlow: 'Re-checks inner palindromes repeatedly.',
    },
    optimal: {
      name: 'Expand Around Center',
      discovery: 'Only 2n - 1 possible centers exist; expanding outward reuses matching interiors automatically!',
      steps: ['For i=0..n-1: expand(i, i) and expand(i, i+1).', 'Track bestStart and bestLen.'],
      code: `string longestPalindrome(const string& s) {
    int n = s.size(), bestStart = 0, bestLen = 1;
    auto expand = [&](int l, int r) {
        while (l >= 0 && r < n && s[l] == s[r]) { --l; ++r; }
        int len = r - l - 1;
        if (len > bestLen) { bestLen = len; bestStart = l + 1; }
    };
    for (int i = 0; i < n; ++i) {
        expand(i, i);
        expand(i, i + 1);
    }
    return s.substr(bestStart, bestLen);
}`,
      lineByLine: [['Line 5', 'After loop exits, l and r overshot by 1 each -> length is r - l - 1!']],
      dryRun: { headers: ['Center', 'Expanded', 'best'], rows: [['(1,1)', '"bab"', '"bab"'], ['(2,2)', '"aba"', '"bab"']], finalOutput: '"bab"' },
      time: 'O(n²)',
      space: 'O(1)',
    },
    edgeCases: ['Even palindrome "cbbd" -> "bb".', 'Single char "a" -> "a".'],
    interview: {
      script: 'Expanding around both odd (i, i) and even (i, i+1) centers solves this in O(n²) time and O(1) space — cleaner than O(n²) DP memory. Manacher’s reaches O(n) if ever requested.',
      followUps: ['Palindromic Substrings (count total).'],
      whenNotToUse: 'Use Manacher’s only for massive strings (> 10⁵).',
    },
    remember: {
      coreObservation: 'Test BOTH odd and even centers!',
      oneLiner: 'expand(i, i); expand(i, i + 1); len = r - l - 1.',
      formula: 'start = l + 1, len = r - l - 1',
      trap: 'Forgetting expand(i, i + 1) misses "bb" in "cbbd".',
    },
  },
  'st-06': {
    constraints: '0 <= s.size() <= 200, clamp strictly to [INT_MIN, INT_MAX].',
    thinking: {
      observeFirst: 'Strict 4-stage pipeline: skip spaces -> read sign once -> consume digits -> stop at non-digit.',
      hints: ['Check overflow BEFORE multiplying result * 10 + digit!'],
    },
    brute: {
      overview: 'Accumulate into long long without pre-check (still works, needs care for huge inputs).',
      steps: ['Careful: even 64-bit long long overflows on 50-digit strings unless clamped inside the loop!'],
      code: `// Always clamp INSIDE the digit loop!`,
      lineByLine: [['Note', 'Parsing the entire string before clamping breaks on 100-digit numbers!']],
      dryRun: { headers: ['Input', 'Out'], rows: [['"99999999999999999"', 'INT_MAX']], finalOutput: '2147483647' },
      time: 'O(n)',
      space: 'O(1)',
      whySlow: 'Unsafe if overflowing 64-bit integers.',
    },
    optimal: {
      name: '4-State Safe Parser',
      discovery: 'Pre-multiply overflow check guarantees zero undefined behavior in C++17!',
      steps: ['Skip spaces.', 'Optional single +/-.', 'Check res > (INT_MAX - d) / 10 before updating.'],
      code: `int myAtoi(const string& s) {
    int n = s.size(), i = 0, sign = 1, res = 0;
    while (i < n && s[i] == ' ') ++i;
    if (i < n && (s[i] == '+' || s[i] == '-')) {
        sign = (s[i] == '-') ? -1 : 1;
        ++i;
    }
    while (i < n && isdigit(static_cast<unsigned char>(s[i]))) {
        int d = s[i++] - '0';
        if (res > (INT_MAX - d) / 10) {
            return sign == 1 ? INT_MAX : INT_MIN;
        }
        res = res * 10 + d;
    }
    return sign * res;
}`,
      lineByLine: [['Line 10', 'Exact overflow guard prevents signed integer UB in C++!']],
      dryRun: { headers: ['Stage', 'i', 'res'], rows: [['Skip spaces', '3', '0'], ['Sign -', '4', 'sign=-1'], ['Digit 4,2', '6', '-42']], finalOutput: '-42' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['"+-12" -> 0.', '"4193 with words" -> 4193.', '"-91283472332" -> INT_MIN.'],
    interview: {
      script: 'Processing sequentially with pre-multiplication overflow guard `res > (INT_MAX - d) / 10` handles every messy edge case safely in O(n)/O(1).',
      followUps: ['Validate floating-point strings (Valid Number).'],
      whenNotToUse: 'Prefer std::from_chars in production C++17 when standard rules fit.',
    },
    remember: {
      coreObservation: 'Check overflow BEFORE multiplying!',
      oneLiner: 'if (res > (INT_MAX - d) / 10) clamp!',
      formula: 'res > (INT_MAX - d) / 10',
      trap: 'Signed integer overflow is undefined behavior in C++.',
    },
  },
  'st-07': {
    constraints: '1 <= s.size() <= 15, valid Roman numeral in [1, 3999].',
    thinking: {
      observeFirst: 'Compare current symbol with immediate next symbol: smaller -> subtract, else add!',
      hints: ['No need to hardcode IV, IX, XL, XC, CD, CM separately!'],
    },
    brute: {
      overview: 'Replace subtractive pairs explicitly before summing.',
      steps: ['Find/replace "IV" -> "IIII", etc.'],
      code: `// Replacing 6 substrings allocates copies unnecessarily.`,
      lineByLine: [['Note', 'Lookahead rule solves it cleanly without modifying string.']],
      dryRun: { headers: ['Pair', 'Val'], rows: [['CM', '900']], finalOutput: '1994' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Unneeded string mutations.',
    },
    optimal: {
      name: 'Lookahead Subtract / Add',
      discovery: 'Whenever val(s[i]) < val(s[i+1]), subtract val(s[i]); otherwise add it.',
      steps: ['Switch helper val(c).', 'Loop 0..n-1 with lookahead guard i+1 < n.'],
      code: `int romanVal(char c) {
    switch (c) {
        case 'I': return 1; case 'V': return 5; case 'X': return 10;
        case 'L': return 50; case 'C': return 100; case 'D': return 500;
        case 'M': return 1000; default: return 0;
    }
}
int romanToInt(const string& s) {
    int total = 0, n = s.size();
    for (int i = 0; i < n; ++i) {
        int v = romanVal(s[i]);
        if (i + 1 < n && v < romanVal(s[i + 1])) total -= v;
        else total += v;
    }
    return total;
}`,
      lineByLine: [['Line 12', 'Handles all 6 subtractive cases cleanly!']],
      dryRun: { headers: ['i', 'sym', 'Action', 'total'], rows: [['0', 'M', '+1000', '1000'], ['1', 'C', '-100', '900'], ['2', 'M', '+1000', '1900']], finalOutput: '1994' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Single symbol "V" -> 5.', 'Check i + 1 < n on last char.'],
    interview: {
      script: 'A switch helper beats hash-map overhead, and comparing s[i] against s[i+1] handles all subtractive pairs in one O(n)/O(1) pass.',
      followUps: ['Integer to Roman (greedy descending table).'],
      whenNotToUse: 'Assumes valid Roman numeral input.',
    },
    remember: {
      coreObservation: 'Smaller left of larger = SUBTRACT.',
      oneLiner: 'if (v < nextV) total -= v; else total += v.',
      formula: 'I<V, I<X, X<L, X<C, C<D, C<M',
      trap: 'Hardcoding 6 ugly string comparisons.',
    },
  },
  'st-08': {
    constraints: '1 <= n, m <= 10⁴, lowercase letters.',
    thinking: {
      observeFirst: 'Only check valid starting positions 0 .. (n - m).',
      hints: ['Naive matching runs in O(n × m).', 'KMP LPS array optimizes worst-case to O(n + m)!'],
    },
    brute: {
      overview: 'Check every valid start index character by character.',
      steps: ['Guard m > n -> -1.', 'Loop i = 0..n-m comparing j = 0..m-1.'],
      code: `int strStrNaive(const string& hay, const string& needle) {
    int n = hay.size(), m = needle.size();
    if (m == 0) return 0;
    if (m > n) return -1;
    for (int i = 0; i <= n - m; ++i) {
        int j = 0;
        while (j < m && hay[i + j] == needle[j]) ++j;
        if (j == m) return i;
    }
    return -1;
}`,
      lineByLine: [['Line 4', 'Signed int conversion prevents unsigned size_t underflow!']],
      dryRun: { headers: ['i', 'Match?'], rows: [['0', 'sad == sad -> return 0']], finalOutput: '0' },
      time: 'O(n × m)',
      space: 'O(1)',
      whySlow: 'Degrades to O(n*m) on repetitive strings like "aaaa...ab".',
    },
    optimal: {
      name: 'KMP Pattern Matching',
      discovery: 'LPS array reuses matched prefixes so haystack pointer NEVER rewinds!',
      steps: ['Build LPS array of needle.', 'Scan hay using LPS fallback on mismatch.'],
      code: `int strStr(const string& hay, const string& needle) {
    int n = hay.size(), m = needle.size();
    if (m == 0) return 0;
    vector<int> lps(m, 0);
    for (int i = 1, len = 0; i < m; ) {
        if (needle[i] == needle[len]) lps[i++] = ++len;
        else if (len > 0) len = lps[len - 1];
        else lps[i++] = 0;
    }
    for (int i = 0, j = 0; i < n; ) {
        if (hay[i] == needle[j]) { ++i; ++j; }
        if (j == m) return i - j;
        if (i < n && hay[i] != needle[j]) {
            if (j > 0) j = lps[j - 1];
            else ++i;
        }
    }
    return -1;
}`,
      lineByLine: [['Lines 4-9', 'Computes Longest Proper Prefix also Suffix in O(m).'], ['Line 14', 'Fallback jumps j without ever rewinding i!']],
      dryRun: { headers: ['i', 'j', 'Result'], rows: [['0', '0', 'match s'], ['1', '1', 'match a'], ['2', '2', 'match d -> return 0']], finalOutput: '0' },
      time: 'O(n + m)',
      space: 'O(m)',
    },
    edgeCases: ['needle longer than haystack -> -1.', 'Empty needle -> 0.'],
    interview: {
      script: 'Naive matching is clean and O(1) space. For worst-case guaranteed O(n+m), KMP uses an LPS table so the text pointer never moves backward.',
      followUps: ['Rabin–Karp rolling hash alternative.'],
      whenNotToUse: 'Naive/std::string::find is often fine for short strings.',
    },
    remember: {
      coreObservation: 'KMP never rewinds text pointer i!',
      oneLiner: 'On mismatch jump j = lps[j - 1].',
      formula: 'return i - j when j == m',
      trap: 'Unsigned subtraction underflow (hay.size() - needle.size()) when m > n.',
    },
  },
}
