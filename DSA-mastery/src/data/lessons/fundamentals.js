/**
 * Deep, beginner-friendly fundamental concept guides referenced by all 120 questions.
 * Primary language: simple English, with natural Hinglish intuition where it helps concepts click.
 *
 * Every fundamental contains all 6 required teaching sections:
 * 1. whatItIs       — clear, accurate definition without jargon overload
 * 2. whyItExists    — the exact bottleneck or problem it solves
 * 3. howItWorks     — step-by-step mental model of mechanics
 * 4. analogy        — relatable real-life analogy
 * 5. smallExample   — concrete miniature dry-run example
 * 6. baseRole       — general role in DSA (supplemented per-question by howItHelps)
 */

export const FUNDAMENTALS = {
  hashMap: {
    id: 'hashMap',
    title: 'Hash Map (Key → Value Table)',
    hinglishTag: 'Instant lookup dictionary — ek baar scan, sidha answer',
    whatItIs:
      'A Hash Map (in C++: unordered_map) stores data in key-value pairs. You give it a key (like a number or string), and it instantly gives back the linked value in O(1) average time.',
    whyItExists:
      'Without a hash map, finding whether a value exists inside an array takes O(n) linear scan every single time. When you do that inside another loop, total time becomes O(n²). Hash map converts repeated searching into instant lookup.',
    howItWorks:
      'Internally, a hash function converts your key into an array bucket index. When you insert or look up a key, it jumps directly to that bucket instead of scanning from index 0 to n-1. Collisions are handled inside the bucket.',
    analogy:
      'Imagine a huge library where every book has a smart shelf-code printed on its title slip. Instead of checking every shelf one by one (O(n)), you compute the shelf number and walk straight to it (O(1)). Hinglish mein: jaise phone contacts mein naam daalte hi number mil jaata hai.',
    smallExample:
      'Array: [2, 7, 11]. Insert (2 -> index 0). Next element is 7. Ask map: "Does key (9 - 7 = 2) exist?" Yes! Value is 0. Instant match in 1 check.',
    baseRole:
      'Trades a little extra O(n) memory to slash search time from O(n) down to O(1) average.',
  },
  hashSet: {
    id: 'hashSet',
    title: 'Hash Set (Unique Membership Store)',
    hinglishTag: 'Duplicate pakadne ka fastest guard',
    whatItIs:
      'A Hash Set (in C++: unordered_set) stores only unique keys with no duplicates and no associated value. It answers one question super fast: "Have I seen this before?" in O(1) average time.',
    whyItExists:
      'Often we do not need counts or indices — we only need uniqueness checks or duplicate detection. Sorting takes O(n log n) and rearranges data; a Hash Set checks membership in O(1) while preserving original array order.',
    howItWorks:
      'It uses the same hashing mechanism as a Hash Map, keeping keys only. Inserting an existing key does nothing; querying set.count(x) jumps straight to x’s hash bucket.',
    analogy:
      'Think of a wedding guest entry register where the guard checks each guest’s token number and ticks it off. If the same token arrives again, the guard immediately flags a duplicate.',
    smallExample:
      'Input: [4, 2, 4]. Insert 4 -> {4}. Insert 2 -> {4, 2}. See 4 again -> already in set! Duplicate found immediately.',
    baseRole:
      'Gives O(1) average duplicate detection, seen-tracking, and sequence start checks.',
  },
  prefixSum: {
    id: 'prefixSum',
    title: 'Prefix Sum (Running Total)',
    hinglishTag: 'Pehle se cumulative sum ready rakho',
    whatItIs:
      'A Prefix Sum tracks the cumulative sum from index 0 up to the current index i: prefix[i] = nums[0] + nums[1] + ... + nums[i].',
    whyItExists:
      'Computing the sum of many subarrays repeatedly takes O(n) per subarray. With prefix sums, ANY subarray sum from l to r becomes one subtraction: prefix[r] - prefix[l - 1] in O(1).',
    howItWorks:
      'Walk once left to right keeping a running variable sum += nums[i]. Combine it with a Hash Map of earlier prefix sums whenever you want to count subarrays matching a target sum k (check if sum - k appeared earlier).',
    analogy:
      'Like your bank passbook running balance. If your balance was ₹1,000 on Monday and ₹2,500 on Friday, you spent/earned ₹1,500 between them — no need to re-add every single SMS receipt.',
    smallExample:
      'nums = [1, 2, 3, -1]. prefix = [1, 3, 6, 5]. Sum of indices [1..2] = prefix[2] - prefix[0] = 6 - 1 = 5 (check: 2 + 3 = 5).',
    baseRole:
      'Transforms repeated subarray sum queries into instant O(1) subtractions.',
  },
  kadane: {
    id: 'kadane',
    title: "Kadane's Algorithm (Keep or Restart)",
    hinglishTag: 'Pichla bojha negative ho toh chhod do, fresh start lo',
    whatItIs:
      'Kadane’s Algorithm is a linear O(n) dynamic programming technique that finds the best contiguous subarray sum in a single pass.',
    whyItExists:
      'Checking all subarrays (start, end) takes O(n²) or O(n³). Kadane realizes we only ever need one decision at index i: extend the previous subarray or start fresh at nums[i].',
    howItWorks:
      'Maintain currentSum (best subarray ending right here) and bestSum (global maximum). At each element x: currentSum = max(x, currentSum + x), then bestSum = max(bestSum, currentSum).',
    analogy:
      'Suppose you run a shop. Yesterday left you with a net debt (-500). Today you earn +800. Carrying yesterday’s loss drags you down to +300 — better to forget the losing streak and start fresh from today (+800).',
    smallExample:
      'nums = [-2, 1, -3, 4, -1, 2]. currentSum: -2, 1, -2, 4, 3, 5. bestSum becomes 5 (subarray [4, -1, 2]).',
    baseRole:
      'Solves contiguous maximum sum problems in O(n) time and O(1) extra space.',
  },
  boyerMoore: {
    id: 'boyerMoore',
    title: 'Boyer–Moore Majority Voting',
    hinglishTag: 'Alag-alag elements ek dusre ko cancel kar dete hain',
    whatItIs:
      'Boyer–Moore Voting finds an element that appears strictly more than n/2 times using O(n) time and O(1) extra space.',
    whyItExists:
      'A Hash Map uses O(n) memory and sorting uses O(n log n) time. When a majority element is guaranteed, pairing different elements cancels them out, leaving the true majority standing.',
    howItWorks:
      'Track candidate and count. When count == 0, pick current element as candidate. If current == candidate, count++. Else count--. Think of every non-majority cancelling one vote of candidate.',
    analogy:
      'Imagine a classroom fight where two students from different teams knock each other out and sit down. If one team has more than half the entire class, at least one member of that team MUST remain standing at the end.',
    smallExample:
      'nums = [2, 2, 1, 1, 2]. (cand=2,c=1) -> (2,2) -> (2,1) -> (2,0) -> (2,1). Winner: 2.',
    baseRole:
      'Guarantees finding the majority winner in one pass with zero extra storage.',
  },
  xorProperty: {
    id: 'xorProperty',
    title: 'Bitwise XOR Cancellation',
    hinglishTag: 'Same number twice = ZERO, zero ke saath XOR = same number',
    whatItIs:
      'XOR (^) is a bitwise operator returning 1 when two bits differ and 0 when they match. Its magic rules are: a ^ a = 0, a ^ 0 = a, and order does not matter (commutative & associative).',
    whyItExists:
      'When numbers appear in pairs except for one single or missing number, Hash Maps spend O(n) space. XOR cancels every matching pair automatically in O(1) space.',
    howItWorks:
      'Initialize ans = 0 and XOR every element (and optionally every index 0..n). Every duplicate or matched pair collapses to 0, leaving only the unmatched value.',
    analogy:
      'Think of toggling a light switch. Flipping it twice brings it back to OFF (0). Only the switch flipped an odd number of times stays ON.',
    smallExample:
      '[4, 1, 2, 1, 2] -> 4 ^ (1^1) ^ (2^2) = 4 ^ 0 ^ 0 = 4.',
    baseRole:
      'Finds unique or missing elements in O(n) time with O(1) memory and zero overflow risk.',
  },
  inPlacePointers: {
    id: 'inPlacePointers',
    title: 'In-Place Read / Write Pointers',
    hinglishTag: 'Ek pointer padhta hai, dusra clean area mein likhta hai',
    whatItIs:
      'An in-place two-index technique where a fast read pointer scans every element and a slow write pointer places valid elements directly at the front of the same array.',
    whyItExists:
      'Creating a second temporary array costs O(n) extra space. Read/write pointers modify the array safely in O(1) extra space without overwriting unread elements.',
    howItWorks:
      'Since write <= read always holds, everything at indices >= read is untouched. Whenever nums[read] passes your condition, copy or swap it to nums[write] and increment write.',
    analogy:
      'Organizing books on one shelf: your right hand inspects each book one by one, and your left hand packs the keepers neatly starting from the left edge.',
    smallExample:
      '[0, 1, 0, 3]. read=0(0 skip), read=1(1 -> swap with w=0 -> [1,0,0,3], w=1), read=3(3 -> swap with w=1 -> [1,3,0,0], w=2).',
    baseRole:
      'Keeps space strictly O(1) when filtering, deduplicating, or compacting arrays.',
  },
  threeWayPartition: {
    id: 'threeWayPartition',
    title: 'Three-Way Partition (Dutch National Flag)',
    hinglishTag: 'Teen regions ek hi pass mein arrange karo',
    whatItIs:
      'A three-pointer partitioning algorithm (low, mid, high) that separates an array into three distinct groups in a single O(n) pass and O(1) space.',
    whyItExists:
      'Normal sorting takes O(n log n) and counting sort needs two passes. When values belong to only 3 categories (like 0, 1, 2), three pointers partition everything in one pass.',
    howItWorks:
      'Maintain invariant: [0..low-1] are 0s, [low..mid-1] are 1s, [mid..high] are unknown, [high+1..n-1] are 2s. Swap 0 to low (advance low & mid), keep 1 (advance mid), swap 2 to high (shrink high only — re-check swapped value!).',
    analogy:
      'Sorting laundry into White (left), Grey (middle), and Black (right) baskets while picking from an unexamined pile in front of you.',
    smallExample:
      '[2,0,1] -> mid sees 2, swap with high -> [1,0,2], high shrinks. mid sees 1 -> mid++. mid sees 0 -> swap with low -> [0,1,2].',
    baseRole:
      'Achieves single-pass in-place categorization with strict loop invariants.',
  },
  intervals: {
    id: 'intervals',
    title: 'Sorting & Interval Merging',
    hinglishTag: 'Start time ke order mein lagao, overlap turant dikh jayega',
    whatItIs:
      'An interval is a range [start, end]. By sorting intervals by start time (or end time for greedy scheduling), overlapping ranges become immediate neighbors.',
    whyItExists:
      'Comparing every interval against every other interval takes O(n²). Sorting brings potentially overlapping intervals right next to each other so one linear sweep handles everything.',
    howItWorks:
      'Sort ascending by start. Compare current interval [s, e] with the last merged interval [ls, le]. If s <= le, they overlap — merge into [ls, max(le, e)]. Otherwise push a new interval.',
    analogy:
      'Booking a conference room: list all meetings chronologically on a whiteboard. Whenever a new meeting begins before the previous one ends, they clash (overlap).',
    smallExample:
      '[[1,3],[2,6],[8,10]]. [2,6] starts at 2 <= 3, so merge -> [1,6]. [8,10] starts at 8 > 6, keep separate -> [[1,6],[8,10]].',
    baseRole:
      'Turns messy schedule/range overlap problems into clean O(n log n) sort + O(n) scan.',
  },
  matrixBoundaries: {
    id: 'matrixBoundaries',
    title: 'Matrix Boundaries & Coordinate Markers',
    hinglishTag: 'Chaar walls (top, bottom, left, right) ko andar shrink karte jao',
    whatItIs:
      'A disciplined way to traverse or modify 2D grids using explicit boundary pointers (top, bottom, left, right) or reusing row 0 / col 0 as marker arrays.',
    whyItExists:
      'Hardcoding tricky index formulas on 2D grids leads to off-by-one bugs, duplicate prints, or out-of-bounds crashes. Explicit shrinking walls make state crystal clear.',
    howItWorks:
      'For traversal: walk top row -> right col -> bottom row -> left col, updating each boundary right after finishing it and checking top <= bottom / left <= right before reverse walks.',
    analogy:
      'Peeling a square onion layer by layer from the outside wall inward until nothing remains in the center.',
    smallExample:
      '2x3 matrix [[1,2,3],[4,5,6]]: top row 1,2,3 (top becomes 1) -> right col 6 (right becomes 1) -> bottom row 5,4 (bottom becomes 0). Stop.',
    baseRole:
      'Eliminates duplicate visits and saves extra O(m*n) memory on 2D matrix problems.',
  },
  twoPointers: {
    id: 'twoPointers',
    title: 'Opposite-End Two Pointers',
    hinglishTag: 'Ek left se, ek right se — beech mein milkar kaam khatam',
    whatItIs:
      'Using two indices (left = 0, right = n - 1) that move toward each other based on a logical comparison, discarding impossible candidates at every step.',
    whyItExists:
      'When arrays are sorted or symmetric (like palindromes or container widths), checking all pairs takes O(n²). Moving the right pointer eliminates an entire row or column of useless pairs at once.',
    howItWorks:
      'Compare state at (left, right). If sum is too small, only moving left++ can increase it. If too large, only moving right-- can decrease it. Repeat while left < right.',
    analogy:
      'Two friends checking a sorted price list from cheapest and costliest ends to match an exact budget — if total is over budget, drop the costliest item immediately.',
    smallExample:
      'Sorted [1, 2, 4, 6, 9], target=6. 1+9=10 > 6 (right--). 1+6=7 > 6 (right--). 1+4=5 < 6 (left++). 2+4=6 MATCH!',
    baseRole:
      'Drops O(n²) pair checks down to O(n) time and O(1) space.',
  },
  slidingWindow: {
    id: 'slidingWindow',
    title: 'Sliding Window (Fixed & Variable)',
    hinglishTag: 'Rubber band ki tarah expand karo, invalid ho toh shrink karo',
    whatItIs:
      'A contiguous subarray/substring technique maintaining a window [left..right]. You expand right to include new elements and shrink left when constraints are violated (or size exceeds k).',
    whyItExists:
      'Recomputing sums, character counts, or validity for every substring from scratch repeats work over overlapping elements. Sliding window updates state incrementally in O(1) per pointer move.',
    howItWorks:
      'Fixed window: add right element, remove element at right - k. Variable window: grow right every loop, while window is invalid (or already valid for minimum-size problems), update answer and shrink left.',
    analogy:
      'Looking through a magnifying frame sliding across a newspaper line. Each nudge brings one new letter in from the right and drops one old letter off the left.',
    smallExample:
      'Max sum size 2 of [2, 5, 1, 8]: first [2,5]=7. Slide: 7 - 2 + 1 = 6. Slide: 6 - 5 + 8 = 9. Answer = 9.',
    baseRole:
      'Solves contiguous substring/subarray problems in O(n) instead of O(n²).',
  },
  binarySearch: {
    id: 'binarySearch',
    title: 'Binary Search (Halving the Search Space)',
    hinglishTag: 'Har step mein aadha kachra phenk do',
    whatItIs:
      'Binary Search locates a target or boundary in a monotonic/sorted search space by repeatedly cutting the remaining range in half.',
    whyItExists:
      'Scanning 1,000,000 items linearly takes up to 1,000,000 checks. Binary Search needs at most 20 checks (log₂ 1,000,000 ≈ 20).',
    howItWorks:
      'Maintain search interval [left, right]. Compute mid = left + (right - left) / 2 (prevents integer overflow!). Compare mid with target to discard either [left..mid] or [mid..right].',
    analogy:
      'Guessing a number between 1 and 100: you guess 50 first. Hearing "too high" immediately wipes out 50–100 in a single second.',
    smallExample:
      'Sorted [3, 8, 15, 22, 30], target=22. mid=15 (<22 -> left=3). mid=22 MATCH in just 2 steps.',
    baseRole:
      'Achieves logarithmic O(log n) lookup and boundary detection.',
  },
  bsOnAnswer: {
    id: 'bsOnAnswer',
    title: 'Binary Search on Answer Space',
    hinglishTag: 'Array sorted na ho toh answer range pe binary search lagao',
    whatItIs:
      'When you are asked for the minimum/maximum valid value (speed, capacity, days), you binary search the numeric answer range [low, high] using a yes/no feasibility helper function.',
    whyItExists:
      'Testing every possible answer 1, 2, 3, ..., max takes O(max * n), which times out when max is huge (like 10⁹). If feasibility flips once from NO -> YES (monotonic), Binary Search drops it to O(n log max).',
    howItWorks:
      'Define canFinish(candidate). Identify tight min/max answer bounds. Test mid: if canFinish(mid) is true, record answer and try smaller (high = mid - 1); else increase (low = mid + 1).',
    analogy:
      'Choosing the smallest moving truck that fits your furniture in one trip. If a 10-ton truck fits, 12-ton also fits; if 5-ton fails, 4-ton also fails. Halve truck sizes to find the exact minimum!',
    smallExample:
      'Speed feasibility: [NO, NO, NO, YES, YES, YES]. Binary search cleanly lands on the FIRST YES.',
    baseRole:
      'Solves optimization problems ("minimize the maximum" / "maximize the minimum") reliably.',
  },
  stringManipulation: {
    id: 'stringManipulation',
    title: 'String Parsing & Character Arithmetic',
    hinglishTag: 'Strings actually characters ka array hai with ASCII math',
    whatItIs:
      'Core string operations covering ASCII offset math (ch - \'a\'), fixed 26-letter frequency arrays, trimming/parsing rules, and building output strings cleanly without repeated O(n) concatenations.',
    whyItExists:
      'Real-world input arrives as messy text (extra spaces, signs, overflows, mixed case). Mastering character indexing and frequency buckets avoids slow sorting and nasty edge-case crashes.',
    howItWorks:
      'For lowercase letters, int freq[26] acts as an ultra-fast O(1)-space hash map. For parsing, process states strictly in order: skip spaces -> read sign -> consume digits with overflow checks.',
    analogy:
      'Reading a handwritten cheque carefully: ignore blank margins, notice the currency/minus sign, read digits one by one, and stop at the first weird smudge.',
    smallExample:
      'freq[\'c\' - \'a\'] accesses index 2 directly. Comparing two 26-element arrays always costs O(26) = O(1).',
    baseRole:
      'Powers anagrams, palindromes, prefix checks, and safe number parsing.',
  },
  linkedListBasics: {
    id: 'linkedListBasics',
    title: 'Linked List Pointers & Dummy Head',
    hinglishTag: 'Agla link todne se pehle next ko save kar lo!',
    whatItIs:
      'A Linked List stores nodes scattered in memory where each node holds val and a next pointer. A dummy (sentinel) node is a temporary fake head placed before head to simplify edge cases.',
    whyItExists:
      'Arrays shift elements in O(n) on insert/delete. Linked lists rewire pointers in O(1) — but losing a reference breaks the whole chain, and changing the real head normally needs special if/else code.',
    howItWorks:
      'Always save next = curr->next before changing curr->next. Attach dummy.next = head so deleting or inserting at position 0 follows the exact same code path as the middle. Return dummy.next.',
    analogy:
      'A treasure hunt chain where each clue card points to the next hiding spot. Before changing clue #2 to point backward, memorize clue #3 so you don’t lose the rest of the hunt!',
    smallExample:
      '1 -> 2 -> 3. Save next=2, point 1->prev(null), shift prev=1, curr=2. Repeat until curr==null -> 3->2->1.',
    baseRole:
      'Prevents null-pointer crashes and cleans up head modification logic.',
  },
  fastSlowPointers: {
    id: 'fastSlowPointers',
    title: "Fast & Slow Pointers (Floyd's Tortoise & Hare)",
    hinglishTag: 'Fast 2 kadam chalta hai, slow 1 — circle mein milna tay hai',
    whatItIs:
      'Two pointers moving through a sequence at different speeds: slow moves 1 step per iteration while fast moves 2 steps.',
    whyItExists:
      'You cannot jump to index n/2 in a Linked List without counting length first, and storing visited nodes in a Hash Set costs O(n) memory. Speed ratio 2:1 solves both in O(1) space.',
    howItWorks:
      'For middle node: when fast reaches the end, slow is halfway. For cycle detection: inside a loop, fast closes the gap to slow by 1 step every turn, so they MUST collide if a cycle exists.',
    analogy:
      'Two runners on a track: if the track is straight, the faster runner hits the finish line first. If the track is circular, the faster runner eventually laps the slower one from behind.',
    smallExample:
      '1 -> 2 -> 3 -> 4 -> 5. (s=1,f=1) -> (s=2,f=3) -> (s=3,f=5). f->next is null, slow sits at middle node 3!',
    baseRole:
      'Detects cycles, finds cycle entry points, and locates list midpoints in O(1) space.',
  },
  stackLifo: {
    id: 'stackLifo',
    title: 'Stack (LIFO — Last In, First Out)',
    hinglishTag: 'Plate stack: jo sabse upar rakhi, wahi pehle uthegi',
    whatItIs:
      'A Stack only lets you push and pop from one end (top). The most recently added element is always the first one removed.',
    whyItExists:
      'Whenever a task has nested structure (brackets, undo history, function calls, expressions), the latest unresolved item must always close or execute first.',
    howItWorks:
      'push(x) places x on top in O(1). pop() removes the top item in O(1). top() peeks without removing in O(1).',
    analogy:
      'A stack of cafeteria plates or your browser’s Back button — clicking Back returns you to the MOST recent page you visited.',
    smallExample:
      'Push "(", push "[". Next char is "]". Peek top: "[" matches! Pop "[". Next char is ")". Matches "("! Empty -> valid.',
    baseRole:
      'Tracks pending items, reverses order, and validates nested structures cleanly.',
  },
  monotonicStack: {
    id: 'monotonicStack',
    title: 'Monotonic Stack (Ordered Waiting Room)',
    hinglishTag: 'Stack hamesha increasing ya decreasing order mein rakho',
    whatItIs:
      'A Stack that maintains elements (or indices) in strictly increasing or decreasing order. When a new element breaks the order, we pop older elements — and that new element IS their answer!',
    whyItExists:
      'Finding the Next Greater or Previous Smaller element for every index takes O(n²) with nested loops. Because every element is pushed once and popped at most once, Monotonic Stack solves it in O(n).',
    howItWorks:
      'Keep unresolved indices waiting on the stack. When a stronger/warmer/smaller element arrives, pop all waiting indices that it beats and record their answers immediately.',
    analogy:
      'Students waiting in a line by height waiting for a taller person to stand behind them. The moment a 6-footer arrives, every shorter person in front instantly gets their answer and leaves the waiting line.',
    smallExample:
      'Temps [73, 74, 71, 75]: 73 waits. 74 pops 73 (wait 1 day). 74, 71 wait. 75 pops 71 (1 day) and 74 (2 days)!',
    baseRole:
      'Solves next-greater, next-smaller, span, and histogram area problems in O(n).',
  },
  queueDeque: {
    id: 'queueDeque',
    title: 'Queue & Monotonic Deque',
    hinglishTag: 'FIFO line ya dono sides se open super-queue',
    whatItIs:
      'A Queue (FIFO) removes elements in the order they arrived. A Deque (Double-Ended Queue) allows O(1) push and pop at BOTH front and back.',
    whyItExists:
      'Queues naturally drive level-by-level processing (BFS). Adding front-popping lets a Monotonic Deque keep the maximum/minimum of a moving sliding window in O(1) amortized time.',
    howItWorks:
      'In a sliding window max deque: drop expired indices from the front, drop smaller useless values from the back, push current index at the back. The front always holds the window maximum.',
    analogy:
      'A VIP ticket line where old expired tickets leave from the front gate, and weaker candidates behind a stronger newcomer leave from the back because they can never win.',
    smallExample:
      'Window [1, 3, -1] (k=3): deque keeps indices of [3, -1]. Front is 3. Slide in 5 -> pops -1 and 3 -> deque=[5]. Max=5.',
    baseRole:
      'Powers BFS traversals and O(n) sliding window extrema.',
  },
  recursion: {
    id: 'recursion',
    title: 'Recursion & The Call Stack',
    hinglishTag: 'Bade problem ko chhota karke khud ko call karo, base case mat bhulna',
    whatItIs:
      'Recursion solves a problem by having a function call itself on a strictly smaller subproblem until it hits a base case that returns directly.',
    whyItExists:
      'Trees, graphs, nested choices, and divide-and-conquer problems are naturally self-similar. Recursion expresses their logic in a few crystal-clear lines without manual stack bookkeeping.',
    howItWorks:
      'Every recursive call pushes a frame onto the call stack holding local variables and return address. Once the base case hits, frames unwind back up combining results.',
    analogy:
      'Opening Russian nesting dolls: you keep opening the next smaller doll until you reach the tiniest solid doll (base case), then close them back up in reverse order.',
    smallExample:
      'sum(3) -> 3 + sum(2) -> 3 + (2 + sum(1)) -> 3 + 2 + 1 = 6.',
    baseRole:
      'Forms the backbone of backtracking, trees, graphs, and top-down dynamic programming.',
  },
  backtracking: {
    id: 'backtracking',
    title: 'Backtracking (Choose → Explore → Unchoose)',
    hinglishTag: 'Try karo, aage dekho, aur wapas aake undo karna mat bhulo',
    whatItIs:
      'Backtracking builds candidate solutions step by step along a decision tree. If a choice finishes or violates constraints, it undoes that choice and tries the next branch.',
    whyItExists:
      'When asked for ALL valid subsets, permutations, combinations, or paths, no greedy shortcut skips generating them. Backtracking explores every valid branch cleanly while pruning dead ends early.',
    howItWorks:
      'Three golden lines inside a loop: (1) path.push(choice), (2) recurse(nextState), (3) path.pop() to restore state cleanly for the next sibling branch.',
    analogy:
      'Solving a maze with a pencil: walk down a corridor drawing a line; if you hit a dead end, erase back to the last junction and try the other hallway.',
    smallExample:
      'Subsets of [1,2]: include 1 -> include 2 ([1,2]) -> undo 2 ([1]) -> undo 1 ([]) -> include 2 ([2]).',
    baseRole:
      'Systematically explores decision trees without leaking state between branches.',
  },
  treeTraversal: {
    id: 'treeTraversal',
    title: 'Binary Tree DFS (Pre, In, Post) & BFS',
    hinglishTag: 'Root ko kab visit karte ho — bas usi se naam badalta hai',
    whatItIs:
      'Tree traversals visit every node in a binary tree exactly once. DFS dives deep down branches (Preorder: Root-L-R, Inorder: L-Root-R, Postorder: L-R-Root). BFS visits level by level using a queue.',
    whyItExists:
      'Unlike arrays, trees branch in two directions and have no single linear index. Choosing the right traversal order aligns with what the parent needs from its children.',
    howItWorks:
      'Use Preorder when building/copying root first. Use Inorder on BSTs to get sorted output. Use Postorder when parent needs answers from left & right children first (height, diameter, LCA). Use BFS for shortest depth or level views.',
    analogy:
      'Exploring a family tree: BFS meets every generation together (grandparents, then parents, then kids). DFS follows one child’s entire lineage down to the youngest before moving to the next sibling.',
    smallExample:
      'Tree: root=2, left=1, right=3. Pre: 2,1,3 | In: 1,2,3 (sorted!) | Post: 1,3,2 | Level: 2,1,3.',
    baseRole:
      'Unlocks nearly every binary tree computation cleanly in O(n) time.',
  },
  bstProperty: {
    id: 'bstProperty',
    title: 'Binary Search Tree (BST) Invariant',
    hinglishTag: 'Left mein sab chhote, right mein sab bade — har node pe!',
    whatItIs:
      'A BST is a binary tree where for every node, ALL values in its entire left subtree are strictly smaller, and ALL values in its entire right subtree are strictly larger.',
    whyItExists:
      'The ordering invariant lets you prune half the tree at every step (like binary search on a linked structure) and guarantees Inorder Traversal produces a sorted list.',
    howItWorks:
      'Never just compare node->val with its immediate children — pass allowed bounds (minVal, maxVal) down recursively so deep grandchildren cannot violate an ancestor’s rule!',
    analogy:
      'A signposted crossroads: every village down the left road has a smaller postal code than this town, and every village down the right road has a larger code.',
    smallExample:
      'Valid BST check: root 10 passes (-inf, 10) left and (10, +inf) right. A node 12 inside left subtree fails because 12 is not < 10.',
    baseRole:
      'Enables O(h) search, LCA routing, validation, and sorted Kth-smallest queries.',
  },
  heapPriorityQueue: {
    id: 'heapPriorityQueue',
    title: 'Heap / Priority Queue (Min-Heap & Max-Heap)',
    hinglishTag: 'Sabse bada ya sabse chhota hamesha top pe ready',
    whatItIs:
      'A Heap (in C++: priority_queue) is a complete binary tree that keeps the maximum (max-heap) or minimum (min-heap) element instantly accessible at the top.',
    whyItExists:
      'Re-sorting a list every time a new element arrives costs O(n log n). A Heap inserts or pops the top element in O(log n) while peeking takes O(1).',
    howItWorks:
      'Stored compactly inside a flat array. Insert adds at the end and bubbles up; pop swaps root with last and sifts down. To find Top-K largest, keep a min-heap of size K — pop the smallest whenever size exceeds K!',
    analogy:
      'An emergency room triage desk: patients don’t strictly go first-come-first-served — the most critical patient always gets called next regardless of arrival time.',
    smallExample:
      'Top-2 largest in [5, 1, 9, 3]: min-heap keeps [5, 9] (1 and 3 get popped). Top holds the 2nd largest: 5!',
    baseRole:
      'Solves Top-K, K-way merge, scheduling, and streaming median problems efficiently.',
  },
  graphTraversal: {
    id: 'graphTraversal',
    title: 'Graph Representation, BFS, DFS & Visited Set',
    hinglishTag: 'Graph mein cycles hoti hain — visited array lagana kabhi mat bhulo',
    whatItIs:
      'A Graph models nodes (vertices) connected by edges, stored as an adjacency list (or implicitly as a 2D grid). DFS explores deeply; BFS expands in waves (shortest path in unweighted graphs).',
    whyItExists:
      'Networks, maps, friendships, and dependencies aren’t hierarchical like trees — they can have cycles and disconnected islands. Tracking visited prevents infinite loops.',
    howItWorks:
      'Mark a node visited the MOMENT you enqueue/enter it (not after popping!) to avoid duplicate work. Run BFS for shortest hop distance or multi-source spreading; DFS for connectivity and component counting.',
    analogy:
      'Dropping pebbles in a pond (BFS ripples expand ring by ring — first wave hits closest points first) vs exploring a cave holding chalk to mark every tunnel you already visited (DFS).',
    smallExample:
      'Grid island count: double-loop cells; on unseen \'1\', increment count and DFS/BFS to sink its connected \'1\'s to \'0\'.',
    baseRole:
      'Powers connected components, flood fills, cloning, cycles, and unweighted shortest paths.',
  },
  topologicalSort: {
    id: 'topologicalSort',
    title: "Topological Sort (Kahn's Algorithm)",
    hinglishTag: 'Jis subject ka prerequisite zero hai, pehle wahi padho',
    whatItIs:
      'An ordering of a Directed Acyclic Graph (DAG) where for every edge u → v, u appears before v. Kahn’s Algorithm finds it using node in-degrees and a queue.',
    whyItExists:
      'Dependency problems (courses, build pipelines, tasks) fail if a cycle exists (A needs B, B needs A). Kahn’s algorithm both produces a valid order AND detects cycles automatically.',
    howItWorks:
      'Count in-degree (incoming prerequisites) for each node. Enqueue all nodes with in-degree 0. Pop u, decrement in-degree of neighbors v; if v hits 0, enqueue v. If processed count < total nodes, a cycle exists!',
    analogy:
      'Unlocking university courses: you can immediately enroll in subjects with 0 prerequisites. Completing them unlocks the next batch whose remaining prerequisites drop to 0.',
    smallExample:
      '0 -> 1, 1 -> 2. indeg=[0,1,1]. Pop 0 (indeg[1]=0 -> push). Pop 1 (indeg[2]=0 -> push). Pop 2. Order: 0,1,2 (valid!).',
    baseRole:
      'Resolves prerequisite scheduling and detects cycles in directed graphs.',
  },
  unionFind: {
    id: 'unionFind',
    title: 'Union-Find / Disjoint Set Union (DSU)',
    hinglishTag: 'Teams merge karo aur check karo do log ek hi group mein hain ya nahi',
    whatItIs:
      'A lightweight data structure that tracks groups of connected items. It supports two super-fast operations: find(x) (who is x’s group leader?) and union(a, b) (merge the groups of a and b).',
    whyItExists:
      'Running full BFS/DFS after every new edge is slow. Union-Find with path compression & union by rank answers connectivity and edge-cycle checks in near-constant O(α(n)) time.',
    howItWorks:
      'Each node initially is its own parent. find(x) follows parent links to the root and flattens the path along the way. union(a,b) connects the smaller root under the larger root.',
    analogy:
      'Friend circles merging on a campus: each group has one captain. To merge two groups, one captain simply starts reporting to the other captain!',
    smallExample:
      'Nodes {0,1,2}. union(0,1) -> 0-1 share leader. union(1,2) -> all share leader. Checking (0,2) returns same leader -> 1 component.',
    baseRole:
      'Ideal for dynamic connectivity, counting provinces, and undirected cycle detection.',
  },
  dijkstra: {
    id: 'dijkstra',
    title: "Dijkstra's Shortest Path Algorithm",
    hinglishTag: 'Sabse sasta raasta pehle kholo (weighted positive graph)',
    whatItIs:
      'Dijkstra finds the shortest path cost from a source node to all other nodes in a graph with NON-negative edge weights using a min-heap.',
    whyItExists:
      'Normal BFS counts hops (edges), not travel time or cost. A 2-edge detour of cost 1+1=2 beats a direct edge of cost 10. Min-heap greedily finalizes the cheapest reachable node next.',
    howItWorks:
      'Set dist[src]=0, others=∞. Push (0, src) into min-heap. Pop cheapest (d, u); if d > dist[u] skip stale entry. For each edge (u->v, w): if d + w < dist[v], update dist[v] and push (d+w, v).',
    analogy:
      'Google Maps navigating city traffic: roads have different minute weights. You always expand the fastest reachable intersection first until every destination’s best time is locked in.',
    smallExample:
      'A->B(4), A->C(1), C->B(2). Heap pops C(1), relaxes B from 4 down to 1+2=3!',
    baseRole:
      'Standard optimal algorithm for weighted shortest paths with non-negative weights.',
  },
  greedy: {
    id: 'greedy',
    title: 'Greedy Choice Property',
    hinglishTag: 'Abhi ka best local decision lo jo aage bhi optimal rahe',
    whatItIs:
      'Greedy builds a solution step by step, always making the choice that looks best right now without reconsidering past decisions.',
    whyItExists:
      'Unlike DP (which tests multiple subproblems), Greedy runs in blazing O(n) or O(n log n) with minimal memory — whenever the greedy choice can be proven safe.',
    howItWorks:
      'Sort or track the strongest constraint (earliest finish time, farthest reach, smallest cookie). Always commit to the option leaving maximum room/flexibility for the future.',
    analogy:
      'Attending maximum back-to-back workshops in a day: always pick the workshop that FINISHED earliest, leaving the most free time left for remaining workshops.',
    smallExample:
      'Assign cookies [1,2] to greed [1,2,3]: give smallest cookie 1 to least-greedy child 1 — never waste cookie 2 on child 1.',
    baseRole:
      'Solves scheduling, reachability, and matching problems rapidly when no backtracking is needed.',
  },
  dp1d: {
    id: 'dp1d',
    title: '1D Dynamic Programming (State + Transition)',
    hinglishTag: 'Jo calculate kar liya, usko save karke dobara use karo',
    whatItIs:
      'Dynamic Programming breaks a problem into overlapping subproblems, saves their answers (memoization or tabulation), and reuses them instead of recomputing.',
    whyItExists:
      'Pure recursion like fib(n) recomputes the same values exponentially — O(2ⁿ)! DP collapses exponential trees into clean linear O(n) loops.',
    howItWorks:
      'Always define 3 things first: (1) What does dp[i] mean in plain English? (2) Base cases (dp[0], dp[1]). (3) Transition formula relating dp[i] to earlier states.',
    analogy:
      'Climbing stairs with sticky notes: instead of recounting ways to reach step 4 from scratch every time, read the number already written on step 4 and step 3!',
    smallExample:
      'Stairs: dp[1]=1, dp[2]=2, dp[3]=dp[2]+dp[1]=3, dp[4]=dp[3]+dp[2]=5.',
    baseRole:
      'Converts exponential choice trees (take/skip, step sizes, min coins) into fast polynomial code.',
  },
  dp2d: {
    id: 'dp2d',
    title: '2D Dynamic Programming & Subproblem Grid',
    hinglishTag: 'Do variables badal rahe hain toh ek table banao (i, j)',
    whatItIs:
      'When a subproblem depends on TWO parameters (such as index i in string A and index j in string B, or row r and column c, or index i and remaining sum), DP stores answers in a 2D table dp[i][j].',
    whyItExists:
      'Comparing two strings, navigating grids, or hitting an exact subset sum creates combinations of two states that repeat heavily in naive recursion.',
    howItWorks:
      'Fill base row and column first, then compute each cell from already-computed neighbors (top dp[i-1][j], left dp[i][j-1], or diagonal dp[i-1][j-1]).',
    analogy:
      'A mileage/score chart in a notebook where every box builds on the box just above it, just to its left, or diagonally up-left.',
    smallExample:
      'Grid paths: ways(r, c) = ways(r-1, c) + ways(r, c-1) — you can only arrive from top or left!',
    baseRole:
      'Handles grid paths, string matching (LCS), and knapsack/subset-sum problems cleanly.',
  },
  lisPattern: {
    id: 'lisPattern',
    title: 'Subsequence DP (LIS Intuition)',
    hinglishTag: 'Contiguous hona zaroori nahi — skip allowed hai!',
    whatItIs:
      'A subsequence keeps relative left-to-right order while allowing elements to be skipped. dp[i] represents the best subsequence ENDING at index i.',
    whyItExists:
      'Unlike subarrays (contiguous), skipping elements opens 2ⁿ subsets. Asking "what is the best chain ending RIGHT at i?" lets us check earlier smaller j < i in O(n²) — or optimize to O(n log n) with tails + binary search.',
    howItWorks:
      'Start every dp[i] = 1 (element alone). For each j < i: if nums[j] < nums[i], extend chain: dp[i] = max(dp[i], dp[j] + 1). Answer is max across all dp[i].',
    analogy:
      'Building the tallest rising staircase of stepping stones from left to right where you can skip stones that ruin the upward climb.',
    smallExample:
      '[10, 9, 2, 5, 3, 7] -> dp=[1, 1, 1, 2, 2, 3]. Longest increasing subsequence length = 3 (e.g. 2,5,7).',
    baseRole:
      'Classic interview pattern bridging basic 1D DP and greedy binary-search optimization.',
  },
}
