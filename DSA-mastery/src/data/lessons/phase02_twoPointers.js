/**
 * Phase 2 — Two Pointers + Sliding Window (Questions 21–32)
 */
export const PHASE_02_LESSONS = {
  'tp-01': {
    title: 'Valid Palindrome',
    difficulty: 'easy',
    pattern: 'Opposite-End Two Pointers',
    tags: ['String', 'Two Pointers'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: '"A man, a plan, a canal: Panama"',
      output: 'true',
      explain: 'Ignoring spaces, punctuation, and case leaves "amanaplanacanalpanama".',
    },
    introduction:
      'Check if a sentence reads the same forward and backward after ignoring punctuation, spaces, and uppercase/lowercase differences.',
    whatItAsks:
      'Return true if only alphanumeric characters, converted to lowercase, form a palindrome.',
    realLifeExample:
      'Validating symmetric license plates, DNA base sequences, or wordplay phrases.',
    prerequisites: ['Two pointers', 'isalnum() and tolower() helpers'],
    fundamentalRefs: [
      {
        refId: 'twoPointers',
        howItHelps:
          'Compare left and right characters inward while skipping non-alphanumeric noise — zero extra filtered string needed!',
      },
    ],
    terminology: [
      { term: 'Alphanumeric', meaning: 'Letters (a-z, A-Z) and digits (0-9) ONLY.' },
      { term: 'Case-insensitive', meaning: '\'A\' and \'a\' count as equal.' },
    ],
    whyNeeded:
      'Building a cleaned copy + reversed copy uses O(n) extra space. Opposite pointers check in-place in O(1) space.',
    patternClues: [
      'Mirror/symmetry check from both ends',
      'Skip unwanted characters while comparing',
    ],
    logicExplanation: [
      'Start left = 0, right = n - 1.',
      'While left < right: advance left until s[left] is alphanumeric (staying < right).',
      'Move right backward until s[right] is alphanumeric (staying > left).',
      'If tolower(s[left]) != tolower(s[right]), return false. Move both inward.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting digits like "0P" (0 is alphanumeric, so "0P" is FALSE, not true!).',
      'String containing only spaces/punctuation like " " -> returns true.',
      'Forgetting inner bounds check left < right while skipping symbols.',
    ],
    interviewRelevance:
      'Often followed by Valid Palindrome II (allow deleting at most 1 character).',
  },
  'tp-02': {
    title: 'Two Sum II – Input Array Is Sorted',
    difficulty: 'medium',
    pattern: 'Opposite-End Two Pointers',
    tags: ['Array', 'Two Pointers', 'Sorted'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'numbers = [2, 7, 11, 15], target = 9',
      output: '[1, 2]',
      explain: '1-based indices: 2 + 7 = 9 -> return [1, 2].',
    },
    introduction:
      'Same goal as Two Sum — except now the array is SORTED, and you must solve it using O(1) constant extra space (no Hash Map!).',
    whatItAsks:
      'Return the 1-indexed pair [index1, index2] whose sum equals target using constant space.',
    realLifeExample:
      'Picking two items from a sorted catalog to spend an exact gift card amount without writing a notebook table.',
    prerequisites: ['Sorted arrays', 'Two Sum familiarity'],
    fundamentalRefs: [
      {
        refId: 'twoPointers',
        howItHelps:
          'Because numbers grow left→right, sum too small means only left++ can raise it; sum too big means only right-- can lower it.',
      },
    ],
    terminology: [
      { term: '1-Indexed Output', meaning: 'Add +1 to both zero-based indices before returning!' },
    ],
    whyNeeded:
      'Hash Map violates O(1) extra space. Binary search per item takes O(n log n). Two Pointers hits optimal O(n) / O(1).',
    patternClues: [
      'Array IS sorted',
      'Pair sum target + O(1) space constraint',
    ],
    logicExplanation: [
      'Start left = 0, right = n - 1.',
      'While left < right: compute s = numbers[left] + numbers[right].',
      'If s == target, return [left + 1, right + 1].',
      'If s < target, left++; else right--.',
    ],
    mistakesAndEdgeCases: [
      'Returning 0-based indices instead of 1-based — instant wrong answer!',
      'Using Hash Map when problem specifically tests O(1) space.',
    ],
    interviewRelevance:
      'Essential building block before jumping into 3Sum and 4Sum.',
  },
  'tp-03': {
    title: '3Sum',
    difficulty: 'medium',
    pattern: 'Sort + Fix One + Two Pointers',
    tags: ['Array', 'Two Pointers', 'Sorting', 'Top Interview'],
    complexity: { time: 'O(n²)', space: 'O(1) extra' },
    sampleIO: {
      input: 'nums = [-1, 0, 1, 2, -1, -4]',
      output: '[[-1, -1, 2], [-1, 0, 1]]',
      explain: 'Only unique triplets summing to 0 are returned.',
    },
    introduction:
      'Find all UNIQUE triplets [a, b, c] in an array that add up to zero. Duplicate triplets are strictly forbidden!',
    whatItAsks:
      'Return every distinct triplet of values from nums whose sum is 0 (no duplicate triplets in output).',
    realLifeExample:
      'Balancing three financial transactions (credits & debits) whose net sum settles to exactly ₹0.',
    prerequisites: ['Sorting', 'Two Sum II pattern'],
    fundamentalRefs: [
      {
        refId: 'twoPointers',
        howItHelps:
          'After sorting, fix one anchor nums[i]. Finding two partners summing to -nums[i] becomes exact Two Sum II!',
      },
    ],
    terminology: [
      { term: 'Duplicate Skipping', meaning: 'Skipping identical consecutive values for i, left, and right after recording a valid triplet.' },
    ],
    whyNeeded:
      'Brute force takes O(n³) plus expensive set deduplication. Fixing i + Two Pointers drops it cleanly to O(n²).',
    patternClues: [
      'Find k-tuple (3 items) summing to 0 or target',
      'No duplicate combinations allowed',
    ],
    logicExplanation: [
      'Sort nums ascending.',
      'Loop i from 0 to n - 3. If nums[i] > 0, break early (sorted positives can never sum to 0!).',
      'Skip duplicate anchor: if i > 0 && nums[i] == nums[i-1], continue.',
      'Run Two Pointers (l = i+1, r = n-1) targeting -nums[i]. When matched, push triplet, advance both, and skip duplicate l and r values.',
    ],
    mistakesAndEdgeCases: [
      'Skipping duplicate nums[i] with i == 0 check wrongly (misses [-1, -1, 2]!). Always compare with i - 1.',
      'Using Set of vectors instead of clean pointer skipping (slower and wastes memory).',
      'All zeroes [0, 0, 0, 0] -> must return [[0, 0, 0]] only once.',
    ],
    interviewRelevance:
      'Staple coding interview question testing sorting, pointer movement, AND clean duplicate handling together.',
  },
  'tp-04': {
    title: 'Container With Most Water',
    difficulty: 'medium',
    pattern: 'Opposite-End Greedy Two Pointers',
    tags: ['Array', 'Two Pointers', 'Greedy'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'height = [1, 8, 6, 2, 5, 4, 8, 3, 7]',
      output: '49',
      explain: 'Walls at indices 1 (8) and 8 (7): width = 7, min height = 7 -> area = 49.',
    },
    introduction:
      'Imagine vertical walls standing along the x-axis. Pick any two walls to hold the MAXIMUM possible water area between them.',
    whatItAsks:
      'Maximize min(height[i], height[j]) × (j - i) across all pairs i < j.',
    realLifeExample:
      'Choosing two dam pillars along a valley to hold the biggest reservoir volume.',
    prerequisites: ['Area formula = width × min height', 'Two pointers'],
    fundamentalRefs: [
      {
        refId: 'twoPointers',
        howItHelps:
          'Width shrinks every step. Keeping the SHORTER wall can never give a bigger area (height capped by shorter!). So move the shorter pointer inward.',
      },
    ],
    terminology: [
      { term: 'Limiting Wall', meaning: 'Water spills over the shorter side, so area is always capped by min(h[l], h[r]).' },
    ],
    whyNeeded:
      'Testing all pairs costs O(n²). Moving only the limiting shorter wall proves safe and finishes in one O(n) pass.',
    patternClues: [
      'Maximize area/metric controlled by width (j - i) and min of two endpoints',
    ],
    logicExplanation: [
      'Start l = 0, r = n - 1, best = 0.',
      'While l < r: area = min(h[l], h[r]) * (r - l). best = max(best, area).',
      'If h[l] < h[r], l++; else r--.',
      'Return best.',
    ],
    mistakesAndEdgeCases: [
      'Moving the taller wall instead of the shorter one — misses optimal containers!',
      'Confusing this (only 2 chosen walls) with Trapping Rain Water (bars in between block water).',
    ],
    interviewRelevance:
      'Interviewers almost always ask: "PROVE why moving the shorter pointer never skips the optimal answer."',
  },
  'tp-05': {
    title: 'Trapping Rain Water',
    difficulty: 'hard',
    pattern: 'Two Pointers with Left/Right Max',
    tags: ['Array', 'Two Pointers', 'Classic Hard'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'height = [0,1,0,2,1,0,1,3,2,1,2,1]',
      output: '6',
      explain: 'Total water units trapped across all dips between bars equal 6.',
    },
    introduction:
      'After rain falls on an uneven bar skyline, calculate the TOTAL water trapped inside every little dip between the bars.',
    whatItAsks:
      'For every index i, water trapped above bar i = max(0, min(maxLeft[i], maxRight[i]) - height[i]). Return the sum.',
    realLifeExample:
      'Estimating rooftop puddle drainage volume across uneven parapet walls.',
    prerequisites: ['Prefix/suffix max idea', 'Opposite-end two pointers'],
    fundamentalRefs: [
      {
        refId: 'twoPointers',
        howItHelps:
          'When leftMax <= rightMax, the water at left is ALREADY strictly limited by leftMax — we don’t need to know the exact far-right peak!',
      },
    ],
    terminology: [
      { term: 'Water Level', meaning: 'Height water rises to above index i: min(tallest wall left, tallest wall right).' },
    ],
    whyNeeded:
      'Precomputing leftMax[] and rightMax[] takes O(n) space. Two Pointers solves this famous Hard problem in O(n) time and O(1) space!',
    patternClues: [
      'Accumulate trapped volume across bars depending on both left and right maxima',
    ],
    logicExplanation: [
      'Start l=0, r=n-1, leftMax=0, rightMax=0, water=0.',
      'While l < r: update leftMax/rightMax.',
      'If leftMax <= rightMax: water += leftMax - h[l]; l++.',
      'Else: water += rightMax - h[r]; r--.',
    ],
    mistakesAndEdgeCases: [
      'Confusing with Container With Most Water (different formula!).',
      'Fewer than 3 bars -> cannot trap any water, return 0.',
      'Subtracting h[l] before updating leftMax (could add negative water!).',
    ],
    interviewRelevance:
      'Legendary Hard interview problem. Explain Prefix/Suffix Max first (easy!), then upgrade to O(1)-space Two Pointers.',
  },
  'tp-06': {
    title: 'Remove Duplicates from Sorted Array II',
    difficulty: 'medium',
    pattern: 'In-Place Read / Write (k=2)',
    tags: ['Array', 'Two Pointers', 'Sorted'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [1,1,1,2,2,3]',
      output: 'k = 5, front = [1,1,2,2,3]',
      explain: 'Each unique element may appear AT MOST twice.',
    },
    introduction:
      'Upgrade of Remove Duplicates I: instead of keeping only 1 copy of each number, each value is allowed up to 2 copies in-place.',
    whatItAsks:
      'Modify sorted nums in-place so no value appears more than twice, and return new length k.',
    realLifeExample:
      'Allowing at most 2 tickets per person on a sorted registration list.',
    prerequisites: ['Remove Duplicates I', 'In-place write pointer'],
    fundamentalRefs: [
      {
        refId: 'inPlacePointers',
        howItHelps:
          'Compare nums[read] with nums[write - 2] (the element two steps behind our clean front). If different, keeping nums[read] never creates 3 copies!',
      },
    ],
    terminology: [
      { term: 'Generalized Rule (At Most K)', meaning: 'Always allow first K items; after that accept x iff x != nums[write - K].' },
    ],
    whyNeeded:
      'Counting streaks with extra flags gets messy fast. Comparing against nums[write - 2] works cleanly in 5 lines!',
    patternClues: [
      'Sorted array + allow at most K duplicates in-place',
    ],
    logicExplanation: [
      'If n <= 2 return n. Set write = 2.',
      'Loop read from 2 to n - 1.',
      'If nums[read] != nums[write - 2]: set nums[write++] = nums[read].',
      'Return write.',
    ],
    mistakesAndEdgeCases: [
      'Comparing nums[read] with nums[read - 2] instead of nums[write - 2] — reads corrupted values after shifts!',
      'Arrays of length 0, 1, or 2.',
    ],
    interviewRelevance:
      'Tests clean generalization — interviewer will immediately ask "Now generalize to at most K copies."',
  },
  'tp-07': {
    title: 'Longest Substring Without Repeating Characters',
    difficulty: 'medium',
    pattern: 'Variable Sliding Window + Map',
    tags: ['String', 'Sliding Window', 'Hash Map', 'Top Interview'],
    complexity: { time: 'O(n)', space: 'O(min(n, charset))' },
    sampleIO: {
      input: 's = "abcabcbb"',
      output: '3',
      explain: 'Longest unique substring is "abc", length 3.',
    },
    introduction:
      'Find the length of the longest contiguous substring that has NO repeating characters anywhere inside it.',
    whatItAsks:
      'Return maximum length of a substring where every character is distinct.',
    realLifeExample:
      'Finding the longest streak of distinct actions or unique songs played in a row without repeats.',
    prerequisites: ['Sliding window basics', 'Hash Map last-seen index'],
    fundamentalRefs: [
      {
        refId: 'slidingWindow',
        howItHelps:
          'Expand right character by character. The instant a duplicate falls INSIDE [left..right], jump left right past its previous index!',
      },
      {
        refId: 'hashMap',
        howItHelps:
          'Stores each character’s most recent index so left jumps directly instead of shrinking one step at a time.',
      },
    ],
    terminology: [
      { term: 'Jump Left Safely', meaning: 'left = max(left, lastSeen[ch] + 1) ensures left NEVER moves backward!' },
    ],
    whyNeeded:
      'Checking all substrings costs O(n²) or O(n³). Sliding Window tracks uniqueness dynamically in one single O(n) pass.',
    patternClues: [
      'Longest contiguous substring with NO duplicates / unique constraint',
    ],
    logicExplanation: [
      'Maintain lastSeen map (char -> index), left = 0, best = 0.',
      'Loop right from 0 to n - 1 with ch = s[right].',
      'If ch is in lastSeen AND lastSeen[ch] >= left: jump left = lastSeen[ch] + 1.',
      'Update lastSeen[ch] = right and best = max(best, right - left + 1).',
    ],
    mistakesAndEdgeCases: [
      'Letting left jump BACKWARD on an old duplicate outside the current window (e.g. "abba" -> when hitting final \'a\', left is already at 2!).',
      'Spaces and symbols ARE valid characters (" " -> answer 1).',
    ],
    interviewRelevance:
      'Easily a top-5 most asked sliding window problem worldwide.',
  },
  'tp-08': {
    title: 'Maximum Average Subarray I',
    difficulty: 'easy',
    pattern: 'Fixed-Size Sliding Window',
    tags: ['Array', 'Sliding Window'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'nums = [1, 12, -5, -6, 50, 3], k = 4',
      output: '12.75',
      explain: 'Window [12, -5, -6, 50] sums to 51; 51 / 4 = 12.75.',
    },
    introduction:
      'Given a fixed window size k, slide it across the array and find the highest possible average of any k consecutive numbers.',
    whatItAsks:
      'Return maximum (sum of k contiguous elements) / k as a floating-point number.',
    realLifeExample:
      'Computing peak 7-day average daily steps or website traffic from a full year log.',
    prerequisites: ['Fixed window sum update', 'Double division'],
    fundamentalRefs: [
      {
        refId: 'slidingWindow',
        howItHelps:
          'When sliding 1 step right, simply do windowSum += nums[i] - nums[i - k]. Zero re-adding! Divide maxSum by k once at the very end.',
      },
    ],
    terminology: [
      { term: 'Fixed Window', meaning: 'Window size stays locked at exactly k throughout the loop.' },
    ],
    whyNeeded:
      'Re-summing k elements at every index costs O(n × k). Sliding window keeps it strictly O(n).',
    patternClues: [
      'Subarray of EXACT fixed length k',
      'Maximize/minimize sum or average',
    ],
    logicExplanation: [
      'Sum the first k elements into windowSum; set maxSum = windowSum.',
      'Loop i from k to n - 1: windowSum += nums[i] - nums[i - k].',
      'Update maxSum = max(maxSum, windowSum).',
      'Return (double)maxSum / k.',
    ],
    mistakesAndEdgeCases: [
      'Integer division truncation (51 / 4 = 12 instead of 12.75!). Always cast to double.',
      'Initializing maxSum = 0 -> fails on all-negative inputs.',
    ],
    interviewRelevance:
      'Perfect introductory warm-up demonstrating fixed-size sliding window mastery.',
  },
  'tp-09': {
    title: 'Minimum Size Subarray Sum',
    difficulty: 'medium',
    pattern: 'Variable Sliding Window (Shrink on Valid)',
    tags: ['Array', 'Sliding Window'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 'target = 7, nums = [2, 3, 1, 2, 4, 3]',
      output: '2',
      explain: 'Shortest subarray summing to >= 7 is [4, 3], length 2.',
    },
    introduction:
      'All numbers are POSITIVE. Find the SHORTEST contiguous subarray whose sum is at least target.',
    whatItAsks:
      'Return minimal length of a contiguous subarray with sum >= target, or 0 if none exists.',
    realLifeExample:
      'Finding the shortest consecutive work streak needed to earn at least ₹10,000.',
    prerequisites: ['Variable sliding window', 'All-positive monotonicity'],
    fundamentalRefs: [
      {
        refId: 'slidingWindow',
        howItHelps:
          'Because every value is positive, expanding ALWAYS increases sum and shrinking ALWAYS decreases sum. Once sum >= target, greedily shrink left to minimize length!',
      },
    ],
    terminology: [
      { term: 'Shrink-while-valid', meaning: 'Unlike max-window problems (shrink when invalid), min-window problems record answer AND shrink while valid!' },
    ],
    whyNeeded:
      'Nested loops take O(n²). Sliding window visits each index at most twice (once by right, once by left) -> strictly O(n).',
    patternClues: [
      'SHORTEST subarray with sum >= target',
      'All elements strictly POSITIVE (so sliding window is guaranteed valid!)',
    ],
    logicExplanation: [
      'Start left = 0, sum = 0, minLen = INF.',
      'Loop right from 0 to n - 1: sum += nums[right].',
      'While sum >= target: minLen = min(minLen, right - left + 1); sum -= nums[left++];.',
      'Return minLen == INF ? 0 : minLen.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to return 0 when total array sum < target.',
      'Assuming this works with negative numbers (negatives break it — need prefix sums + deque instead!).',
    ],
    interviewRelevance:
      'Ask yourself: "Why do positive numbers make this O(n)?" Interviewers love checking that invariant.',
  },
  'tp-10': {
    title: 'Permutation in String',
    difficulty: 'medium',
    pattern: 'Fixed Window + Frequency Match',
    tags: ['String', 'Sliding Window', 'Hashing'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: 's1 = "ab", s2 = "eidbaooo"',
      output: 'true',
      explain: 'Substring "ba" inside s2 is a permutation (anagram) of "ab".',
    },
    introduction:
      'Determine whether ANY rearrangement (permutation) of string s1 hides as a contiguous substring inside string s2.',
    whatItAsks:
      'Return true if s2 contains a substring of length |s1| having identical character counts as s1.',
    realLifeExample:
      'Searching a document for scrambled occurrences of a target keyword.',
    prerequisites: ['26-letter frequency array', 'Fixed sliding window'],
    fundamentalRefs: [
      {
        refId: 'slidingWindow',
        howItHelps:
          'Slide a window of exact length |s1| across s2, updating only the incoming and outgoing character frequencies!',
      },
      {
        refId: 'stringManipulation',
        howItHelps:
          'Two strings are permutations of each other IFF their 26-letter count arrays match identically.',
      },
    ],
    terminology: [
      { term: 'Permutation / Anagram', meaning: 'Same exact characters and counts, any order.' },
    ],
    whyNeeded:
      'Generating all permutations of s1 takes O(k!) — explodes completely! Comparing frequency windows takes O(n × 26) = O(n).',
    patternClues: [
      'Find permutation/anagram of short string inside long string',
    ],
    logicExplanation: [
      'If |s1| > |s2|, immediately return false.',
      'Build freq1[26] for s1 and freq2[26] for the first |s1| chars of s2.',
      'Slide window index r from |s1| to |s2|-1: check equality, add s2[r], remove s2[r - |s1|].',
      'Check final window after loop ends.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to check the very last window after the loop.',
      'Forgetting early check when s1 is longer than s2.',
    ],
    interviewRelevance:
      'Direct twin of Find All Anagrams in a String — mastering one immediately solves both!',
  },
  'tp-11': {
    title: 'Find All Anagrams in a String',
    difficulty: 'medium',
    pattern: 'Fixed Window + Frequency Match',
    tags: ['String', 'Sliding Window', 'Hashing'],
    complexity: { time: 'O(n)', space: 'O(1) extra' },
    sampleIO: {
      input: 's = "cbaebabacd", p = "abc"',
      output: '[0, 6]',
      explain: '"cba" at index 0 and "bac" at index 6 are both anagrams of "abc".',
    },
    introduction:
      'Same idea as Permutation in String — except instead of stopping at the first match, collect EVERY starting index where an anagram of p begins in s.',
    whatItAsks:
      'Return a list of all starting indices of p’s anagrams inside s.',
    realLifeExample:
      'Highlighting every scrambled hit of a pattern across a DNA genome string.',
    prerequisites: ['Permutation in String', 'Fixed window frequency arrays'],
    fundamentalRefs: [
      {
        refId: 'slidingWindow',
        howItHelps:
          'Slide a window of fixed length |p| across s and record start index (i - |p| + 1) whenever windowFreq matches pFreq.',
      },
    ],
    terminology: [
      { term: 'Matches Counter', meaning: 'Optional optimization tracking how many of the 26 letters currently match — avoids 26-element compare each step.' },
    ],
    whyNeeded:
      'Sorting every substring of length k takes O(n × k log k). Sliding frequency array runs linearly in O(n).',
    patternClues: [
      'Return ALL start indices of anagram substrings',
    ],
    logicExplanation: [
      'Return empty if |p| > |s|.',
      'Fill need[26] from p.',
      'Expand r from 0 to |s|-1: increment win[s[r]-"a"].',
      'If window size > |p|, decrement win[s[l++]-"a"].',
      'If win == need, push l into result.',
    ],
    mistakesAndEdgeCases: [
      'Pushing r instead of l (window start index!).',
      'Off-by-one when shrinking window (shrink when r - l + 1 > p.size()).',
    ],
    interviewRelevance:
      'Great follow-up question: "Optimize the inner array comparison from O(26) to O(1) using a match counter."',
  },
  'tp-12': {
    title: 'Minimum Window Substring',
    difficulty: 'hard',
    pattern: 'Variable Window (Need / Have)',
    tags: ['String', 'Sliding Window', 'Hash Map', 'Classic Hard'],
    complexity: { time: 'O(n + m)', space: 'O(1)' },
    sampleIO: {
      input: 's = "ADOBECODEBANC", t = "ABC"',
      output: '"BANC"',
      explain: '"BANC" is the shortest substring containing A, B, and C.',
    },
    introduction:
      'The boss battle of Sliding Window! Find the shortest contiguous substring in s that contains every character of t (including duplicate counts!).',
    whatItAsks:
      'Return the minimum-length substring of s covering all characters of t with sufficient frequency, or "" if impossible.',
    realLifeExample:
      'Finding the shortest paragraph inside a book that contains every required keyword at least the requested number of times.',
    prerequisites: ['Variable sliding window', 'Frequency map accounting'],
    fundamentalRefs: [
      {
        refId: 'slidingWindow',
        howItHelps:
          'Expand right until the window satisfies ALL required characters (have == required). Then shrink left aggressively to trim extra fluff while staying valid!',
      },
      {
        refId: 'hashMap',
        howItHelps:
          'Tracks need counts from t and current window counts in O(1) per character.',
      },
    ],
    terminology: [
      { term: 'have vs required', meaning: 'required = count of UNIQUE chars in t; have increments ONLY when window[ch] exactly hits need[ch].' },
    ],
    whyNeeded:
      'Brute force checks O(n²) substrings with O(n) validation each -> O(n³). Need/have sliding window nails it in O(n + m).',
    patternClues: [
      'Shortest substring covering ALL target characters with multiplicity',
    ],
    logicExplanation: [
      'Count frequencies of t in need; set required = number of unique keys in need, have = 0.',
      'Expand r across s: increment window[ch]. If need contains ch and window[ch] == need[ch], have++.',
      'While have == required: record best [l, r] if shorter, then remove s[l] from window; if need contains s[l] and window[s[l]] < need[s[l]], have--; advance l++.',
      'Return best substring (or "" if never valid).',
    ],
    mistakesAndEdgeCases: [
      'Incrementing have on >= instead of == (double-counts duplicates like "AAAA" when t only needs 1 "A"!).',
      'Case sensitivity: uppercase "A" and lowercase "a" are DIFFERENT characters (use array[128] or map, not array[26]!).',
    ],
    interviewRelevance:
      'Premier Hard interview problem. Write down have/required clearly before coding and interviewers will be impressed.',
  },
}
