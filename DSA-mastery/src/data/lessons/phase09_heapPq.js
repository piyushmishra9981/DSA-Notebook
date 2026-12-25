/**
 * Phase 9 — Heap + Priority Queue (Questions 91–96)
 */
export const PHASE_09_LESSONS = {
  'hp-01': {
    title: 'Kth Largest Element in an Array',
    difficulty: 'medium',
    pattern: 'Min-Heap of Size K',
    tags: ['Heap', 'Priority Queue', 'Top-K', 'Top Interview'],
    complexity: { time: 'O(n log k)', space: 'O(k)' },
    sampleIO: {
      input: 'nums = [3, 2, 1, 5, 6, 4], k = 2',
      output: '5',
      explain: 'Sorted descending: [6, 5, 4, 3, 2, 1]. The 2nd largest is 5.',
    },
    introduction:
      'Find the Kth largest number in an unsorted array WITHOUT sorting the whole array!',
    whatItAsks:
      'Return the kth largest element (in sorted order, NOT kth distinct element).',
    realLifeExample:
      'Finding the 10th highest exam score across 100,000 students in real time.',
    prerequisites: ['Min-Heap priority_queue syntax in C++'],
    fundamentalRefs: [
      {
        refId: 'heapPriorityQueue',
        howItHelps:
          'Counter-intuitive golden trick: for Kth LARGEST, use a MIN-HEAP of size K! Pop smallest whenever size > K; the top sitting at the gate IS the Kth largest!',
      },
    ],
    terminology: [
      { term: 'Min-Heap C++ Syntax', meaning: 'priority_queue<int, vector<int>, greater<int>> pq;' },
    ],
    whyNeeded:
      'Sorting takes O(n log n). Size-K min-heap takes O(n log k) — way faster when k << n and works on live streams!',
    patternClues: [
      'Kth largest / Top K elements in unsorted or streaming data',
    ],
    logicExplanation: [
      'Create a min-heap pq.',
      'For every x in nums: pq.push(x). If pq.size() > k, pq.pop().',
      'After loop ends, return pq.top().',
    ],
    mistakesAndEdgeCases: [
      'Accidentally using a MAX-heap and keeping size k (pops the largest elements instead of keeping them!).',
      'Confusing Kth distinct with Kth in sorted order.',
    ],
    interviewRelevance:
      'Also know Quickselect gives O(n) average time when interviewer asks "Can we beat O(n log k)?"',
  },
  'hp-02': {
    title: 'Top K Frequent Elements',
    difficulty: 'medium',
    pattern: 'Frequency Map + Min-Heap / Bucket Sort',
    tags: ['Heap', 'Hash Map', 'Bucket Sort', 'Top Interview'],
    complexity: { time: 'O(n log k) / O(n) bucket', space: 'O(n)' },
    sampleIO: {
      input: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
      output: '[1, 2]',
      explain: '1 appears 3×, 2 appears 2×, 3 appears 1× -> top 2 are [1, 2].',
    },
    introduction:
      'Return the k values that occur MOST frequently inside an array.',
    whatItAsks:
      'Find any order of the k most frequent elements in better than O(n log n) time.',
    realLifeExample:
      'Trending hashtags, top searched keywords, or hottest API endpoints.',
    prerequisites: ['Frequency Hash Map', 'Min-Heap of pairs {freq, val}'],
    fundamentalRefs: [
      {
        refId: 'hashMap',
        howItHelps:
          'First pass counts frequencies of every distinct element in O(n).',
      },
      {
        refId: 'heapPriorityQueue',
        howItHelps:
          'Push {freq, val} into a min-heap capped at size k so low-frequency items get kicked out automatically!',
      },
    ],
    terminology: [
      { term: 'Bucket Sort Upgrade', meaning: 'Since max frequency <= n, indexing buckets[freq] solves this in pure O(n)!' },
    ],
    whyNeeded:
      'Combined Hash Map + Heap pattern appears constantly in backend/systems interviews.',
    patternClues: [
      'Most frequent / Top K by count',
    ],
    logicExplanation: [
      'Build freq map: val -> count.',
      'Push {count, val} into min-heap. Whenever size > k, pop.',
      'Extract all vals left inside the heap.',
    ],
    mistakesAndEdgeCases: [
      'Putting {val, count} instead of {count, val} in pair heap — sorts by value instead of frequency!',
    ],
    interviewRelevance:
      'Mentioning the O(n) Bucket Sort follow-up really impresses senior interviewers!',
  },
  'hp-03': {
    title: 'K Closest Points to Origin',
    difficulty: 'medium',
    pattern: 'Max-Heap of Size K',
    tags: ['Heap', 'Geometry', 'Top-K'],
    complexity: { time: 'O(n log k)', space: 'O(k)' },
    sampleIO: {
      input: 'points = [[3,3],[5,-1],[-2,4]], k = 2',
      output: '[[3,3],[-2,4]]',
      explain: 'Squared distances: 18, 26, 20 -> smallest two are 18 and 20.',
    },
    introduction:
      'Given 2D coordinates (x, y), pick the k points closest to origin (0, 0).',
    whatItAsks:
      'Return the k points with smallest Euclidean distance to (0, 0).',
    realLifeExample:
      'Food delivery / ride-hailing apps matching the nearest k drivers around a customer.',
    prerequisites: ['Squared distance x² + y²', 'Max-Heap size K'],
    fundamentalRefs: [
      {
        refId: 'heapPriorityQueue',
        howItHelps:
          'For K SMALLEST, use a MAX-HEAP of size K! Pop the farthest point whenever heap exceeds k.',
      },
    ],
    terminology: [
      { term: 'Skip sqrt()', meaning: 'Because sqrt is strictly increasing, comparing x² + y² gives IDENTICAL ordering with exact integers!' },
    ],
    whyNeeded:
      'Shows the clean mirror rule: Top-K Largest = Min-Heap; Top-K Closest/Smallest = Max-Heap.',
    patternClues: [
      'Nearest / smallest K items by distance or score',
    ],
    logicExplanation: [
      'Create max-heap storing {x*x + y*y, idx}.',
      'Push every point; if pq.size() > k, pq.pop() (evicts farthest!).',
      'Return remaining k points.',
    ],
    mistakesAndEdgeCases: [
      'Using a min-heap instead of max-heap when maintaining size k.',
      'Unnecessary sqrt() float math when integer x² + y² is exact and faster.',
    ],
    interviewRelevance:
      'Practical ride-share / geo-search interview favorite.',
  },
  'hp-04': {
    title: 'Find Median from Data Stream',
    difficulty: 'hard',
    pattern: 'Two Heaps (Max Left + Min Right)',
    tags: ['Heap', 'Streaming', 'Hard Classic'],
    complexity: { time: 'O(log n) add, O(1) median', space: 'O(n)' },
    sampleIO: {
      input: 'add(1), add(2), findMedian(), add(3), findMedian()',
      output: '1.5, then 2.0',
      explain: 'Lower half max-heap and upper half min-heap meet right at the median!',
    },
    introduction:
      'Numbers arrive one by one continuously. At ANY moment, instantly report the median of all numbers seen so far!',
    whatItAsks:
      'Implement addNum(num) and findMedian() efficiently on an online stream.',
    realLifeExample:
      'Live p50 API latency dashboards and real-time analytics monitoring.',
    prerequisites: ['Min-Heap & Max-Heap balancing'],
    fundamentalRefs: [
      {
        refId: 'heapPriorityQueue',
        howItHelps:
          'Split stream into two balanced halves: Max-Heap holds smaller left half (top = biggest of left); Min-Heap holds larger right half (top = smallest of right)!',
      },
    ],
    terminology: [
      { term: 'Size Balance Invariant', meaning: 'Always keep maxHeap.size() == minHeap.size() OR maxHeap.size() == minHeap.size() + 1.' },
    ],
    whyNeeded:
      'Re-sorting on every query costs O(n log n). Two Heaps nails O(log n) inserts and O(1) median queries!',
    patternClues: [
      'Dynamic streaming median / rolling partition balance',
    ],
    logicExplanation: [
      'addNum(x): push x into maxHeap (left half), then move maxHeap.top() -> minHeap (right half) to keep ordering valid.',
      'If minHeap.size() > maxHeap.size(): move minHeap.top() back into maxHeap.',
      'findMedian(): if odd (maxHeap bigger) return maxHeap.top(); else return (maxHeap.top() + minHeap.top()) / 2.0.',
    ],
    mistakesAndEdgeCases: [
      'Not passing new x through maxHeap -> minHeap (breaks ordering invariant where left <= right!).',
      'Integer division / 2 instead of / 2.0.',
    ],
    interviewRelevance:
      'Arguably the #1 most famous Heap design Hard question in technical interviews.',
  },
  'hp-05': {
    title: 'Merge K Sorted Lists',
    difficulty: 'hard',
    pattern: 'Min-Heap K-Way Merge',
    tags: ['Heap', 'Linked List', 'Hard Classic'],
    complexity: { time: 'O(N log k)', space: 'O(k)' },
    sampleIO: {
      input: 'lists = [1→4→5, 1→3→4, 2→6]',
      output: '1→1→2→3→4→4→5→6',
      explain: 'Heap holds only the current front node of each of the k lists.',
    },
    introduction:
      'Merge k already-sorted linked lists into ONE single sorted linked list as efficiently as possible!',
    whatItAsks:
      'Combine k sorted lists containing N total nodes in O(N log k) time.',
    realLifeExample:
      'External merge sort combining sorted log shards across k distributed servers.',
    prerequisites: ['Merge Two Sorted Lists', 'Custom Heap comparator'],
    fundamentalRefs: [
      {
        refId: 'heapPriorityQueue',
        howItHelps:
          'Put only the head of each non-empty list into a Min-Heap. Pop smallest node, attach to tail, and push THAT popped node’s ->next back into the heap!',
      },
      {
        refId: 'linkedListBasics',
        howItHelps:
          'Dummy head node cleanly stitches popped nodes together in O(1) per pop.',
      },
    ],
    terminology: [
      { term: 'K-Way Merge', meaning: 'Tracking k live sorted streams simultaneously using a size-k heap.' },
    ],
    whyNeeded:
      'Merging lists sequentially one by one takes O(N × k). Heap keeps it strictly O(N log k)!',
    patternClues: [
      'Merge K sorted lists / arrays / streams',
    ],
    logicExplanation: [
      'Push head of every non-null list into min-heap (ordered by node->val).',
      'Create dummy head, tail = &dummy.',
      'While heap non-empty: pop minNode, attach tail->next = minNode, tail = minNode. If minNode->next exists, push it.',
      'Return dummy.next.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to skip nullptr lists before pushing initially (crash!).',
      'Forgetting C++ priority_queue comparator is reversed (a->val > b->val for MIN-heap!).',
    ],
    interviewRelevance:
      'Huge systems + algorithms favorite. Also mention Divide & Conquer pairwise merge achieves O(N log k) with O(1) heap space!',
  },
  'hp-06': {
    title: 'Last Stone Weight',
    difficulty: 'easy',
    pattern: 'Max-Heap Simulation',
    tags: ['Heap', 'Simulation'],
    complexity: { time: 'O(n log n)', space: 'O(n)' },
    sampleIO: {
      input: 'stones = [2, 7, 4, 1, 8, 1]',
      output: '1',
      explain: 'Smash 8 & 7 -> 1. Smash 4 & 2 -> 2. Smash 2 & 1 -> 1. Smash 1 & 1 -> 0. Left: 1.',
    },
    introduction:
      'Repeatedly pick the two heaviest stones and smash them together! Equal weights destroy both; unequal weights leave |y - x| behind.',
    whatItAsks:
      'Return the weight of the last remaining stone, or 0 if all stones are destroyed.',
    realLifeExample:
      'Any simulation repeatedly grabbing the top 2 highest-priority items and pushing a remainder back.',
    prerequisites: ['Default C++ Max-Heap priority_queue<int>'],
    fundamentalRefs: [
      {
        refId: 'heapPriorityQueue',
        howItHelps:
          'Pop top two largest stones in O(log n), push (y - x) back only if y != x!',
      },
    ],
    terminology: [
      { term: 'Default Max-Heap', meaning: 'C++ std::priority_queue<int> is a MAX-heap by default — biggest item always pops first.' },
    ],
    whyNeeded:
      'Re-sorting after every smash costs O(n² log n). Max-Heap runs cleanly in O(n log n).',
    patternClues: [
      'Repeatedly pop max two items, combine/subtract, push result back',
    ],
    logicExplanation: [
      'Insert all stones into a max-heap.',
      'While heap.size() > 1: pop y (heaviest), pop x (second heaviest). If y != x, push (y - x).',
      'Return heap.empty() ? 0 : heap.top().',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to return 0 when heap ends empty (e.g. stones = [2, 2]).',
    ],
    interviewRelevance:
      'Cleanest introductory problem to practice C++ priority_queue fluency!',
  },
}
