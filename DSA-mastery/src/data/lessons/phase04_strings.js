/**
 * Phase 4 — Strings (Questions 43–50)
 */
export const PHASE_04_LESSONS = {
  'st-01': {
    title: 'Valid Anagram',
    difficulty: 'easy',
    pattern: 'Frequency Counter (26 Array)',
    tags: ['String', 'Hashing'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 's = "anagram", t = "nagaram"',
      output: 'true',
      explain: 'Both strings contain the exact same letters with identical counts.',
    },
    introduction:
      'Check if string t can be formed by rearranging every single letter of string s without adding or dropping any character.',
    whatItAsks:
      'Return true if s and t are anagrams of each other, else false.',
    realLifeExample:
      'Scrabble word checker verifying whether two players hold the exact same bag of letter tiles.',
    prerequisites: ['ASCII subtraction (ch - \'a\')', 'Fixed-size arrays'],
    fundamentalRefs: [
      {
        refId: 'stringManipulation',
        howItHelps:
          'Increment count[ch - \'a\'] for s and decrement for t in ONE pass. If every bucket returns to 0, they are exact anagrams!',
      },
    ],
    terminology: [
      { term: 'Anagram', meaning: 'Exact same multiset of characters in any order.' },
    ],
    whyNeeded:
      'Sorting both strings takes O(n log n). Fixed 26-bucket counting runs in O(n) time and O(1) space.',
    patternClues: [
      'Same characters with same frequencies, order ignored',
    ],
    logicExplanation: [
      'If s.size() != t.size(), return false immediately.',
      'Create int freq[26] = {0}.',
      'Loop i from 0 to n-1: freq[s[i]-"a"]++; freq[t[i]-"a"]--;.',
      'Return true iff every entry in freq equals 0.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting unequal lengths check first.',
      'Follow-up with Unicode characters -> switch from array[26] to unordered_map.',
    ],
    interviewRelevance:
      'Classic warm-up leading straight into Group Anagrams.',
  },
  'st-02': {
    title: 'Reverse Words in a String',
    difficulty: 'medium',
    pattern: 'Tokenize & Reverse',
    tags: ['String', 'Two Pointers'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    sampleIO: {
      input: 's = "  hello   world  "',
      output: '"world hello"',
      explain: 'Leading, trailing, and duplicate middle spaces are collapsed.',
    },
    introduction:
      'Reverse the ORDER of words inside a sentence (keeping each word’s letters normal!) while trimming messy extra spaces.',
    whatItAsks:
      'Return words in reverse order joined by a SINGLE space with no leading/trailing spaces.',
    realLifeExample:
      'Reversing display name tokens or log segments while cleaning sloppy user whitespace.',
    prerequisites: ['Word boundary scanning', 'String building'],
    fundamentalRefs: [
      {
        refId: 'stringManipulation',
        howItHelps:
          'Scanning cleanly from the end skips repeated spaces and extracts true word slices [start..end] without leaving ugly double spaces.',
      },
    ],
    terminology: [
      { term: 'Tokenization', meaning: 'Splitting raw text into clean non-empty words ignoring repeated whitespace.' },
    ],
    whyNeeded:
      'Naive split(" ") breaks on consecutive spaces creating empty tokens.',
    patternClues: [
      'Reverse word order + normalize multiple/leading/trailing spaces',
    ],
    logicExplanation: [
      'Scan from right to left (i = n - 1).',
      'Skip all spaces. Mark wordEnd = i.',
      'Walk backward while not space to find wordStart.',
      'Append single space (if result non-empty) + substring s[wordStart..wordEnd].',
    ],
    mistakesAndEdgeCases: [
      'Leaving an extra trailing space at the end.',
      'Reversing characters inside each word instead of whole words!',
    ],
    interviewRelevance:
      'Common follow-up in C++: "Do it in-place with O(1) extra space!" (reverse whole string -> reverse each word -> compact spaces).',
  },
  'st-03': {
    title: 'Longest Common Prefix',
    difficulty: 'easy',
    pattern: 'Vertical Character Scan',
    tags: ['String', 'Array'],
    complexity: { time: 'O(S)', space: 'O(1) extra' },
    sampleIO: {
      input: 'strs = ["flower", "flow", "flight"]',
      output: '"fl"',
      explain: 'First two characters "f" and "l" match across every word.',
    },
    introduction:
      'Given an array of words, find the longest shared starting prefix present in ALL of them.',
    whatItAsks:
      'Return the longest common starting substring, or "" if none exists.',
    realLifeExample:
      'File-path auto-complete showing the shared directory prefix matching every search suggestion.',
    prerequisites: ['Nested loops over strings', 'Bounds safety'],
    fundamentalRefs: [
      {
        refId: 'stringManipulation',
        howItHelps:
          'Compare column i across every string vertically; the instant ANY string ends or mismatches, slice strs[0][0..i-1] and stop!',
      },
    ],
    terminology: [
      { term: 'Prefix', meaning: 'Substring guaranteed to start at index 0.' },
    ],
    whyNeeded:
      'Simple vertical scan stops at the FIRST mismatch column rather than wasting work comparing long suffixes.',
    patternClues: [
      'Shared starting characters across list of strings',
    ],
    logicExplanation: [
      'If strs empty return "".',
      'Loop column i across strs[0]: pick ch = strs[0][i].',
      'Loop word j from 1 to strs.size()-1: if i >= strs[j].size() || strs[j][i] != ch, return strs[0].substr(0, i).',
      'If loop finishes, entire strs[0] is the common prefix.',
    ],
    mistakesAndEdgeCases: [
      'Missing bounds check i >= strs[j].size() when a later word is shorter than strs[0]!',
      'Empty string inside the array like ["abc", ""] -> returns "".',
    ],
    interviewRelevance:
      'Great warmup testing clean early-return logic and edge-case awareness.',
  },
  'st-04': {
    title: 'Group Anagrams',
    difficulty: 'medium',
    pattern: 'Canonical Signature + Hash Map',
    tags: ['String', 'Hash Map', 'Top Interview'],
    complexity: { time: 'O(n × k)', space: 'O(n × k)' },
    sampleIO: {
      input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
      output: '[["eat","tea","ate"], ["tan","nat"], ["bat"]]',
      explain: 'Words sharing identical letter counts land in the same group.',
    },
    introduction:
      'Cluster a list of strings so all anagrams sit together inside the same group.',
    whatItAsks:
      'Return a list of groups where every group contains words that are anagrams of each other.',
    realLifeExample:
      'Grouping duplicate search queries or word-game dictionary lookup buckets.',
    prerequisites: ['Valid Anagram', 'Hash Map of string -> vector<string>'],
    fundamentalRefs: [
      {
        refId: 'hashMap',
        howItHelps:
          'Give every anagram family ONE canonical signature key. All family members automatically fall into map[signature]!',
      },
      {
        refId: 'stringManipulation',
        howItHelps:
          'Building a count signature ("#1#0#2...") takes O(k) — faster than sorting each word O(k log k)!',
      },
    ],
    terminology: [
      { term: 'Canonical Key', meaning: 'A single standardized label shared identically by all members of an anagram group.' },
    ],
    whyNeeded:
      'Comparing every pair of words takes O(n² × k). Hash grouping solves it in one linear pass over all words.',
    patternClues: [
      'Bucket/group strings sharing rearranged letters',
    ],
    logicExplanation: [
      'Create map<string, vector<string>> groups.',
      'For each word w: compute signature (either sorted w OR delimiter-separated 26-letter count key).',
      'Push w into groups[signature].',
      'Collect all map values into answer vector.',
    ],
    mistakesAndEdgeCases: [
      'Joining counts without a delimiter — [1, 11] and [11, 1] would BOTH stringify to "111" (collision bug!). Always put "#" between counts.',
      'Empty string [""] -> valid group [[""]].',
    ],
    interviewRelevance:
      'Very frequently asked! Mention BOTH sorted key O(n k log k) and count key O(n k) to shine.',
  },
  'st-05': {
    title: 'Longest Palindromic Substring',
    difficulty: 'medium',
    pattern: 'Expand Around Center',
    tags: ['String', 'Two Pointers', 'DP'],
    complexity: { time: 'O(n²)', space: 'O(1)' },
    sampleIO: {
      input: 's = "babad"',
      output: '"bab" (or "aba")',
      explain: 'Both "bab" and "aba" have max palindrome length 3.',
    },
    introduction:
      'Find the longest contiguous substring that reads identically forward and backward.',
    whatItAsks:
      'Return the actual longest palindromic substring (any valid tie).',
    realLifeExample:
      'Detecting longest inverted repeat motifs inside genetic sequences.',
    prerequisites: ['Palindrome symmetry', 'Helper expansion function'],
    fundamentalRefs: [
      {
        refId: 'twoPointers',
        howItHelps:
          'Instead of checking ends inward on O(n²) pairs (costing O(n³)), EXPAND outward from each center i while s[l] == s[r]!',
      },
    ],
    terminology: [
      { term: 'Odd vs Even Centers', meaning: 'Odd palindromes ("aba") center at (i, i); even palindromes ("abba") center between (i, i+1).' },
    ],
    whyNeeded:
      'Brute force checking every substring costs O(n³). Expand-around-center hits O(n²) time with ZERO extra table memory!',
    patternClues: [
      'Longest symmetric/palindromic contiguous substring',
    ],
    logicExplanation: [
      'Helper expand(l, r): while l >= 0 && r < n && s[l] == s[r], l--, r++. Update bestStart/bestLen.',
      'For every index i from 0 to n-1:',
      'Call expand(i, i) for odd-length palindromes.',
      'Call expand(i, i+1) for even-length palindromes.',
      'Return s.substr(bestStart, bestLen).',
    ],
    mistakesAndEdgeCases: [
      'Testing ONLY odd centers (i, i) and completely missing even palindromes like "cbbd" -> "bb"!',
      'Using r - l + 1 instead of r - l - 1 AFTER loop exits (loop overshoots both ends by 1!).',
    ],
    interviewRelevance:
      'Top interview favorite. Also mention Manacher’s O(n) exists, though expand-around-center is preferred for clarity.',
  },
  'st-06': {
    title: 'String to Integer (atoi)',
    difficulty: 'medium',
    pattern: 'Finite-State Parsing + Overflow Guard',
    tags: ['String', 'Simulation', 'Edge Cases'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 's = "   -042"',
      output: '-42',
      explain: 'Skip leading spaces, read minus sign, parse digits 042 -> -42.',
    },
    introduction:
      'Build your own safe string-to-32-bit-integer parser (atoi) handling messy spaces, optional signs, trailing garbage letters, and integer overflow clamping.',
    whatItAsks:
      'Follow the exact 4-step rule and clamp results outside [-2³¹, 2³¹ - 1] to INT_MIN / INT_MAX.',
    realLifeExample:
      'Safely parsing user form inputs, CSV numbers, or HTTP headers without crashing your server.',
    prerequisites: ['ASCII digit math (ch - \'0\')', 'INT_MAX / INT_MIN bounds'],
    fundamentalRefs: [
      {
        refId: 'stringManipulation',
        howItHelps:
          'Process states strictly in sequence with index i: spaces -> optional sign -> digits with pre-multiply overflow check.',
      },
    ],
    terminology: [
      { term: 'Pre-Multiply Overflow Check', meaning: 'Check if result > (INT_MAX - digit) / 10 BEFORE computing result * 10 + digit!' },
    ],
    whyNeeded:
      'Tests careful edge-case discipline — a single sloppy sign or overflow check breaks dozens of test cases.',
    patternClues: [
      'Strict sequential parsing rules with clamping bounds',
    ],
    logicExplanation: [
      'Step 1: Skip leading whitespace (" ").',
      'Step 2: Check optional "+" or "-" sign once; set sign = +1 or -1.',
      'Step 3: While current char is digit: check overflow BEFORE multiplying result * 10 + d; if overflow return sign==1 ? INT_MAX : INT_MIN.',
      'Step 4: Return sign * result.',
    ],
    mistakesAndEdgeCases: [
      'Checking overflow AFTER computing result * 10 (undefined behavior in C++!).',
      'Handling multiple signs like "+-12" wrongly (must stop at second sign and return 0!).',
      'Stopping vs skipping letters — once digits begin, stop at first non-digit ("4193 with words" -> 4193).',
    ],
    interviewRelevance:
      'Classic engineering-rigor screen at Microsoft, Bloomberg, and Amazon.',
  },
  'st-07': {
    title: 'Roman to Integer',
    difficulty: 'easy',
    pattern: 'Lookahead Subtract / Add Rule',
    tags: ['String', 'Math', 'Hash Map'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 's = "MCMXCIV"',
      output: '1994',
      explain: 'M(1000) + CM(900) + XC(90) + IV(4) = 1994.',
    },
    introduction:
      'Convert a Roman numeral string into its integer value by understanding ONE tiny rule: smaller symbol BEFORE larger symbol means subtract!',
    whatItAsks:
      'Return the decimal integer equivalent of a valid Roman numeral string.',
    realLifeExample:
      'Parsing book chapters, clock faces, or historical dates encoded in Roman numerals.',
    prerequisites: ['Symbol value lookup map', 'Simple loop with lookahead'],
    fundamentalRefs: [
      {
        refId: 'stringManipulation',
        howItHelps:
          'One simple rule handles IV, IX, XL, XC, CD, CM automatically: if val[s[i]] < val[s[i+1]], subtract val[s[i]]; else add it!',
      },
    ],
    terminology: [
      { term: 'Subtractive Notation', meaning: 'Writing smaller symbol immediately left of larger symbol (e.g. I before V = 5 - 1 = 4).' },
    ],
    whyNeeded:
      'Eliminates writing 6 ugly hard-coded string checks for IV, IX, XL, etc.',
    patternClues: [
      'Symbol value depends on immediate next character',
    ],
    logicExplanation: [
      'Map symbols I(1), V(5), X(10), L(50), C(100), D(500), M(1000).',
      'Loop i from 0 to n - 1.',
      'If i + 1 < n && val(s[i]) < val(s[i+1]): total -= val(s[i]).',
      'Else total += val(s[i]). Return total.',
    ],
    mistakesAndEdgeCases: [
      'Bounds check i + 1 < n before peeking ahead.',
      'Trying to hardcode every subtractive pair instead of the clean general rule.',
    ],
    interviewRelevance:
      'Easy warm-up; expect follow-up "Now write Integer to Roman!" (greedy descending values).',
  },
  'st-08': {
    title: 'Find the Index of the First Occurrence in a String',
    difficulty: 'easy',
    pattern: 'Substring Match (Naive / KMP)',
    tags: ['String', 'Pattern Matching'],
    complexity: { time: 'O(n × m) / O(n + m) KMP', space: 'O(1) / O(m)' },
    sampleIO: {
      input: 'haystack = "sadbutsad", needle = "sad"',
      output: '0',
      explain: '"sad" first starts at index 0.',
    },
    introduction:
      'Implement classic strStr(): locate the very first index where substring needle appears inside haystack.',
    whatItAsks:
      'Return starting index of first occurrence of needle in haystack, or -1 if absent.',
    realLifeExample:
      'Ctrl+F search inside a text editor jumping to the first match of your typed word.',
    prerequisites: ['String indexing', 'Nested loop bounds (n - m)'],
    fundamentalRefs: [
      {
        refId: 'stringManipulation',
        howItHelps:
          'Check every valid start index i from 0 to n - m comparing needle character by character. For worst-case O(n+m), KMP skips redundant re-checks using LPS array.',
      },
    ],
    terminology: [
      { term: 'KMP / LPS Array', meaning: 'Longest Proper Prefix which is also a Suffix — lets KMP avoid rewinding haystack pointer on mismatches.' },
    ],
    whyNeeded:
      'Core primitive of text search engines and string processing.',
    patternClues: [
      'First index of exact pattern inside larger text',
    ],
    logicExplanation: [
      'If needle empty return 0; if m > n return -1.',
      'Loop start i from 0 to n - m.',
      'Match j from 0 to m - 1 while haystack[i + j] == needle[j].',
      'If j == m, return i. After loop return -1.',
    ],
    mistakesAndEdgeCases: [
      'Looping i < n instead of i <= n - m (unnecessary checks or out-of-bounds!).',
      'Signed vs unsigned size subtraction (n - m underflows with size_t when m > n!). Always cast or guard m > n first.',
    ],
    interviewRelevance:
      'Explain simple O(n*m) cleanly first, then mention KMP O(n+m) when asked how to optimize worst-case inputs like "aaaa...ab".',
  },
}
