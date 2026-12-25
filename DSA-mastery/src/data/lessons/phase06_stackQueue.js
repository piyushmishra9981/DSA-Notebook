/**
 * Phase 6 — Stack + Queue (Questions 61–70)
 */
export const PHASE_06_LESSONS = {
  'sq-01': {
    title: 'Valid Parentheses',
    difficulty: 'easy',
    pattern: 'Bracket Matching Stack',
    tags: ['Stack', 'String', 'Beginner Must-Do'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    sampleIO: {
      input: 's = "({[]})"',
      output: 'true',
      explain: 'Every opening bracket closes in exact reverse (LIFO) order.',
    },
    introduction:
      'Check whether a string of brackets (), {}, [] is properly balanced and nested.',
    whatItAsks:
      'Return true if every opening bracket matches the exact closing bracket in proper nesting order.',
    realLifeExample:
      'Code compilers checking matching braces and HTML/JSX tag nesting.',
    prerequisites: ['Stack LIFO behavior', 'Char matching'],
    fundamentalRefs: [
      {
        refId: 'stackLifo',
        howItHelps:
          'The most recently opened bracket MUST close first — exact match for a Stack’s top element!',
      },
    ],
    terminology: [
      { term: 'Proper Nesting', meaning: '"([)]" has equal counts yet is INVALID because ] closes before ( does.' },
    ],
    whyNeeded:
      'Counting opens/closes alone fails completely on interleaved invalid cases like "([)]".',
    patternClues: [
      'Balanced nested pairs (brackets, tags, folders)',
    ],
    logicExplanation: [
      'Create empty stack st.',
      'For each ch in s: if opening bracket, push onto st.',
      'If closing bracket: if st empty OR top does not match ch, return false; else pop.',
      'At the end return st.empty() (catches leftover unclosed "("!).',
    ],
    mistakesAndEdgeCases: [
      'Calling st.top() without checking st.empty() first (crash on input "]").',
      'Returning true unconditionally instead of st.empty() (fails on input "((").',
    ],
    interviewRelevance:
      'Almost every beginner technical screen opens with or references Valid Parentheses.',
  },
  'sq-02': {
    title: 'Implement Stack Using Queues',
    difficulty: 'easy',
    pattern: 'Queue Rotation Simulation',
    tags: ['Stack', 'Queue', 'Design'],
    complexity: { time: 'O(n) push, O(1) pop/top', space: 'O(n)' },
    sampleIO: {
      input: 'push(1), push(2), top(), pop()',
      output: 'top=2, pop=2',
      explain: 'Rotating queue after push places newest item right at the front.',
    },
    introduction:
      'Build a LIFO Stack using only standard FIFO Queue operations (push to back, pop from front, size, empty).',
    whatItAsks:
      'Support push, pop, top, and empty correctly using queue primitives.',
    realLifeExample:
      'Classic systems design exercise testing whether you understand exact ADT behaviors.',
    prerequisites: ['Queue FIFO vs Stack LIFO'],
    fundamentalRefs: [
      {
        refId: 'queueDeque',
        howItHelps:
          'Even ONE queue works! After pushing x to the back, pop and re-push the (size - 1) older elements behind it so x sits at the front!',
      },
    ],
    terminology: [
      { term: 'ADT (Abstract Data Type)', meaning: 'Behavior contract (LIFO vs FIFO) independent of internal storage.' },
    ],
    whyNeeded:
      'Sharpens understanding of how data structures can simulate one another.',
    patternClues: [
      'Design data structure A using only primitive operations of structure B',
    ],
    logicExplanation: [
      'Keep single queue q.',
      'push(x): q.push(x). Repeat q.size() - 1 times: q.push(q.front()); q.pop().',
      'pop(): return & remove q.front().',
      'top(): return q.front().',
    ],
    mistakesAndEdgeCases: [
      'Rotating q.size() times instead of q.size() - 1 (puts everything back where it started!).',
    ],
    interviewRelevance:
      'Pair question with Implement Queue Using Stacks — know both trade-offs!',
  },
  'sq-03': {
    title: 'Implement Queue Using Stacks',
    difficulty: 'easy',
    pattern: 'Two Stacks (Amortized O(1))',
    tags: ['Queue', 'Stack', 'Design'],
    complexity: { time: 'O(1) amortized', space: 'O(n)' },
    sampleIO: {
      input: 'push(1), push(2), peek(), pop()',
      output: 'peek=1, pop=1',
      explain: 'Reversing inStack into outStack flips LIFO twice back into FIFO!',
    },
    introduction:
      'Build a FIFO Queue using only TWO LIFO Stacks — with amortized O(1) operations!',
    whatItAsks:
      'Implement push, pop, peek, and empty using two stacks.',
    realLifeExample:
      'Message buffers that flip incoming batches only when the outgoing tray empties.',
    prerequisites: ['Stack LIFO double-reversal intuition'],
    fundamentalRefs: [
      {
        refId: 'stackLifo',
        howItHelps:
          'Pouring stack1 into stack2 reverses order once, putting the OLDEST item right on top of stack2! Transfer ONLY when stack2 is empty.',
      },
    ],
    terminology: [
      { term: 'Amortized O(1)', meaning: 'Each element is pushed to inStack once, moved to outStack once, and popped once -> O(1) average per call.' },
    ],
    whyNeeded:
      'Classic demonstration of amortized complexity analysis in interviews.',
    patternClues: [
      'Simulate FIFO with LIFO stacks in amortized O(1)',
    ],
    logicExplanation: [
      'Maintain two stacks: inStack and outStack.',
      'push(x): simply inStack.push(x).',
      'shift(): ONLY if outStack is empty, move all items from inStack -> outStack.',
      'pop()/peek(): call shift(), then pop/top from outStack.',
    ],
    mistakesAndEdgeCases: [
      'Shifting into outStack while outStack is STILL non-empty — completely scrambles FIFO order!',
    ],
    interviewRelevance:
      'Interviewers LOVE asking: "Why is pop() amortized O(1) instead of O(n)?"',
  },
  'sq-04': {
    title: 'Min Stack',
    difficulty: 'medium',
    pattern: 'Auxiliary Running-Min Stack',
    tags: ['Stack', 'Design', 'Top Interview'],
    complexity: { time: 'O(1) all ops', space: 'O(n)' },
    sampleIO: {
      input: 'push(-2), push(0), push(-3), getMin(), pop(), getMin()',
      output: '-3, then -2',
      explain: 'Each stack level remembers the minimum at or below that level.',
    },
    introduction:
      'Design a normal stack that ALSO returns the smallest element currently inside it in strict O(1) time!',
    whatItAsks:
      'Support push, pop, top, and getMin all in constant O(1) time.',
    realLifeExample:
      'Undo stack in a trading/analytics tool instantly reporting the lowest value still active in history.',
    prerequisites: ['Stack operations'],
    fundamentalRefs: [
      {
        refId: 'stackLifo',
        howItHelps:
          'Store (value, minSoFar) pairs together OR maintain a parallel minStack. When the top pops, the previous minimum is instantly waiting beneath it!',
      },
    ],
    terminology: [
      { term: 'Snapshot Minimum', meaning: 'Every stack entry records min(val, previousMin) at push time.' },
    ],
    whyNeeded:
      'A single global minVal variable breaks completely the moment that min value gets popped!',
    patternClues: [
      'Stack + O(1) min/max query across arbitrary pops',
    ],
    logicExplanation: [
      'Maintain stack of pairs {val, currentMin}.',
      'push(x): m = st.empty() ? x : min(x, st.top().second); st.push({x, m}).',
      'pop(): st.pop().',
      'top(): st.top().first. getMin(): st.top().second.',
    ],
    mistakesAndEdgeCases: [
      'Popping duplicates of the minimum prematurely when using a sparse second stack — use <= when pushing duplicates onto minStack (or store pairs!).',
    ],
    interviewRelevance:
      'Clean, high-frequency design question. Pair approach is super bug-free!',
  },
  'sq-05': {
    title: 'Next Greater Element I',
    difficulty: 'easy',
    pattern: 'Monotonic Decreasing Stack + Map',
    tags: ['Stack', 'Monotonic Stack', 'Hash Map'],
    complexity: { time: 'O(n + m)', space: 'O(n)' },
    sampleIO: {
      input: 'nums1 = [4,1,2], nums2 = [1,3,4,2]',
      output: '[-1, 3, -1]',
      explain: 'Right of 4: none (-1). Right of 1: first bigger is 3. Right of 2: none (-1).',
    },
    introduction:
      'Your gateway problem into Monotonic Stack! For each element in nums1, find the FIRST strictly bigger number to its RIGHT inside nums2.',
    whatItAsks:
      'Return array of next-greater values (or -1 if none exists to the right).',
    realLifeExample:
      'Finding the next higher salary or stock price day to the right of each milestone.',
    prerequisites: ['Hash Map lookup', 'Stack LIFO'],
    fundamentalRefs: [
      {
        refId: 'monotonicStack',
        howItHelps:
          'Walk nums2 keeping waiting values in decreasing order on the stack. When a bigger value x arrives, it resolves EVERY smaller value sitting on top!',
      },
    ],
    terminology: [
      { term: 'Monotonic Decreasing Stack', meaning: 'Stack values drop from bottom to top — waiting for a taller newcomer.' },
    ],
    whyNeeded:
      'Checking right side with nested loops takes O(n²). Monotonic Stack computes ALL answers in one linear pass.',
    patternClues: [
      'First greater / smaller element to the right or left',
    ],
    logicExplanation: [
      'Scan x across nums2: while !st.empty() && x > st.top(), set nextGreater[st.top()] = x and pop.',
      'Push x onto st.',
      'For each q in nums1: answer is nextGreater.count(q) ? nextGreater[q] : -1.',
    ],
    mistakesAndEdgeCases: [
      'Leftover items still in the stack at the end have NO next greater element -> default to -1.',
    ],
    interviewRelevance:
      'Gateway straight into Daily Temperatures and Largest Rectangle in Histogram!',
  },
  'sq-06': {
    title: 'Daily Temperatures',
    difficulty: 'medium',
    pattern: 'Monotonic Decreasing Stack (Indices)',
    tags: ['Stack', 'Monotonic Stack', 'Top Interview'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    sampleIO: {
      input: 'temperatures = [73,74,75,71,69,72,76,73]',
      output: '[1,1,4,2,1,1,0,0]',
      explain: 'Day 2 (75°) waits 4 days until Day 6 (76°) arrives.',
    },
    introduction:
      'For every day, calculate how many days you must WAIT to see a strictly warmer temperature!',
    whatItAsks:
      'Return array answer where answer[i] = distance to next warmer day (0 if never warmer).',
    realLifeExample:
      'Weather forecasting alerts showing waiting window until the next temperature peak.',
    prerequisites: ['Next Greater Element I', 'Storing INDICES on stack'],
    fundamentalRefs: [
      {
        refId: 'monotonicStack',
        howItHelps:
          'Push INDICES (not values!) onto the stack. When day i is warmer than temps[st.top()], pop prevIdx and record answer[prevIdx] = i - prevIdx!',
      },
    ],
    terminology: [
      { term: 'Index Stack Trick', meaning: 'Storing index i gives you BOTH the temperature (temps[i]) AND the distance (i - prevIdx)!' },
    ],
    whyNeeded:
      'Brute force scanning ahead takes O(n²). Storing indices on a monotonic stack hits O(n).',
    patternClues: [
      'Distance/days until next strictly larger value',
    ],
    logicExplanation: [
      'Initialize ans(n, 0) and empty index stack st.',
      'Loop i from 0 to n - 1.',
      'While !st.empty() && temps[i] > temps[st.top()]: idx = st.top(); st.pop(); ans[idx] = i - idx.',
      'Push i onto st.',
    ],
    mistakesAndEdgeCases: [
      'Using >= instead of > (prompt demands STRICTLY warmer!).',
      'Storing temperatures instead of indices and struggling to compute day gap.',
    ],
    interviewRelevance:
      'One of the cleanest monotonic stack interview questions ever written.',
  },
  'sq-07': {
    title: 'Largest Rectangle in Histogram',
    difficulty: 'hard',
    pattern: 'Monotonic Increasing Stack',
    tags: ['Stack', 'Monotonic Stack', 'Hard Classic'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    sampleIO: {
      input: 'heights = [2, 1, 5, 6, 2, 3]',
      output: '10',
      explain: 'Bars [5, 6] form a rectangle of height 5 and width 2 -> area = 10.',
    },
    introduction:
      'The ultimate Monotonic Stack boss! Find the largest rectangular area that fits neatly inside a histogram of bar heights.',
    whatItAsks:
      'Return maximum area rectangle across contiguous histogram bars.',
    realLifeExample:
      'Maximal Rectangle in binary matrices (CAD layout, warehouse floor-space planning) reduces directly to this!',
    prerequisites: ['Monotonic Stack', 'Next & Previous Smaller boundaries'],
    fundamentalRefs: [
      {
        refId: 'monotonicStack',
        howItHelps:
          'When a shorter bar arrives, popped bar h has found its RIGHT boundary (i). The new stack top right underneath it IS its LEFT boundary! width = i - leftIdx - 1.',
      },
    ],
    terminology: [
      { term: 'Sentinel 0 Bar', meaning: 'Pretending there is a final bar of height 0 forces EVERY remaining bar on the stack to pop and compute its area!' },
    ],
    whyNeeded:
      'Checking all bar spans takes O(n²). One monotonic pass finds exact left/right limits for every bar in O(n).',
    patternClues: [
      'Largest rectangle restricted by minimum bar height over width',
    ],
    logicExplanation: [
      'Keep increasing index stack st, maxArea = 0.',
      'Loop i from 0 to n (inclusive! At i == n, treat height as 0 sentinel).',
      'While !st.empty() && currH < heights[st.top()]: pop h = heights[st.top()]; width = st.empty() ? i : i - st.top() - 1; maxArea = max(maxArea, h * width).',
      'Push i.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to flush remaining bars at the end (using sentinel i == n solves it cleanly!).',
      'Width off-by-one when stack becomes empty (if empty, bar extends all the way from index 0 -> width = i!).',
    ],
    interviewRelevance:
      'Iconic Hard interview problem — directly unlocks Maximal Rectangle (2D matrix)!',
  },
  'sq-08': {
    title: 'Evaluate Reverse Polish Notation',
    difficulty: 'medium',
    pattern: 'Operand Stack Evaluator',
    tags: ['Stack', 'Expression Parsing'],
    complexity: { time: 'O(n)', space: 'O(n)' },
    sampleIO: {
      input: 'tokens = ["2", "1", "+", "3", "*"]',
      output: '9',
      explain: '((2 + 1) * 3) = 9.',
    },
    introduction:
      'Evaluate a postfix math expression (operators come AFTER operands) cleanly using a stack — zero parentheses needed!',
    whatItAsks:
      'Return the evaluated integer result (integer division truncates toward zero).',
    realLifeExample:
      'How compilers, calculators, and JVM/WebAssembly bytecode engines actually execute arithmetic!',
    prerequisites: ['Stack push/pop', 'stoi() conversion'],
    fundamentalRefs: [
      {
        refId: 'stackLifo',
        howItHelps:
          'Push numbers onto the stack. On seeing an operator, pop the top two operands, compute, and push the result right back!',
      },
    ],
    terminology: [
      { term: 'Operand Order', meaning: 'First popped value is RIGHT operand (b); second popped value is LEFT operand (a)! Critical for - and /.' },
    ],
    whyNeeded:
      'Postfix eliminates operator-precedence ambiguity completely.',
    patternClues: [
      'Evaluate expression tokens where operator follows operands',
    ],
    logicExplanation: [
      'Loop token t in tokens.',
      'If t is "+", "-", "*", "/": pop b = st.top(), pop a = st.top(), push apply(a, t, b).',
      'Else push stoi(t).',
      'Return st.top().',
    ],
    mistakesAndEdgeCases: [
      'Swapping a and b for subtraction or division (4 2 / is 4/2=2, NOT 2/4=0!).',
      'Checking isdigit(t[0]) fails on negative numbers like "-11" — check explicit operator strings instead!',
    ],
    interviewRelevance:
      'Super clean stack evaluation question often tested alongside calculator problems.',
  },
  'sq-09': {
    title: 'Online Stock Span',
    difficulty: 'medium',
    pattern: 'Monotonic Stack (Price, Span)',
    tags: ['Stack', 'Monotonic Stack', 'Streaming'],
    complexity: { time: 'O(1) amortized', space: 'O(n)' },
    sampleIO: {
      input: 'prices = [100, 80, 60, 70, 60, 75, 85]',
      output: '[1, 1, 1, 2, 1, 4, 6]',
      explain: 'On 85, consecutive previous days <= 85 count 6 total days.',
    },
    introduction:
      'Prices stream in one day at a time. Each day, return how many consecutive days ending TODAY had price <= today’s price.',
    whatItAsks:
      'Implement next(price) returning the current stock span online.',
    realLifeExample:
      'Financial dashboards marking consecutive breakout streaks as live quotes arrive.',
    prerequisites: ['Monotonic stack', 'Streaming state design'],
    fundamentalRefs: [
      {
        refId: 'monotonicStack',
        howItHelps:
          'Compress popped days into ONE running span count! Store {price, span}; while top price <= today’s price, absorb its span and pop!',
      },
    ],
    terminology: [
      { term: 'Span Compression', meaning: 'Popping a smaller price transfers its entire streak count straight into today’s span.' },
    ],
    whyNeeded:
      'Re-scanning past days backward takes O(n) per quote. Compressing spans gives O(1) amortized per call!',
    patternClues: [
      'Streaming "consecutive previous elements <= current"',
    ],
    logicExplanation: [
      'Maintain stack of pairs {price, span}.',
      'In next(price): start span = 1.',
      'While !st.empty() && st.top().first <= price: span += st.top().second; st.pop().',
      'Push {price, span} and return span.',
    ],
    mistakesAndEdgeCases: [
      'Using < instead of <= (equal prices DO count toward today’s span!).',
    ],
    interviewRelevance:
      'Elegant streaming twist on Monotonic Stack.',
  },
  'sq-10': {
    title: 'Sliding Window Maximum',
    difficulty: 'hard',
    pattern: 'Monotonic Decreasing Deque',
    tags: ['Deque', 'Sliding Window', 'Hard Classic'],
    complexity: { time: 'O(n)', space: 'O(k)' },
    sampleIO: {
      input: 'nums = [1,3,-1,-3,5,3,6,7], k = 3',
      output: '[3,3,5,5,6,7]',
      explain: 'Window max reported as the size-3 window slides step by step.',
    },
    introduction:
      'Track the MAXIMUM element inside a sliding window of size k as it glides across the array — in blazing O(n) time!',
    whatItAsks:
      'Return an array of the maximum value inside every contiguous window of length k.',
    realLifeExample:
      'Real-time latency/CPU spike monitoring over a rolling 60-second window.',
    prerequisites: ['Sliding Window', 'Deque front/back ops'],
    fundamentalRefs: [
      {
        refId: 'queueDeque',
        howItHelps:
          'Maintain candidate indices in decreasing value order inside a deque. Front = current max; pop expired indices from front, pop weaker values from back!',
      },
    ],
    terminology: [
      { term: 'Double-Ended Pruning', meaning: 'Front removes old indices outside window; back removes smaller values beaten by newcomer.' },
    ],
    whyNeeded:
      'Scanning k items per step takes O(n*k). Heap takes O(n log k). Monotonic Deque hits true optimal O(n)!',
    patternClues: [
      'Max/min of every sliding window of size k in O(n)',
    ],
    logicExplanation: [
      'Loop i from 0 to n - 1 with deque dq (storing indices).',
      '1. Drop expired front: if !dq.empty() && dq.front() <= i - k, dq.pop_front().',
      '2. Drop weaker back: while !dq.empty() && nums[dq.back()] <= nums[i], dq.pop_back().',
      '3. dq.push_back(i). Once i >= k - 1, append nums[dq.front()] to output.',
    ],
    mistakesAndEdgeCases: [
      'Storing VALUES instead of INDICES — cannot tell when an old maximum exits the left window edge!',
      'Using if instead of while on the back pop.',
    ],
    interviewRelevance:
      'Gold-standard Hard question combining Sliding Window + Deque seamlessly.',
  },
}
