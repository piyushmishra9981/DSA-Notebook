/**
 * Phase 9 — Heap + Priority Queue C++17 Master Solutions (Questions 91–96)
 */
export const PHASE_09_SOLUTIONS = {
  'hp-01': {
    constraints: '1 <= k <= n <= 10⁵, solve without full sort if possible.',
    thinking: {
      observeFirst: 'To keep the K largest elements, kick out the SMALLEST whenever size exceeds K -> Min-Heap!',
      hints: ['Full sort costs O(n log n).', 'Min-Heap of size K costs O(n log k) and works on streams!'],
    },
    brute: {
      overview: 'Sort array descending and return nums[k - 1].',
      steps: ['sort(rbegin, rend); return nums[k-1].'],
      code: `int findKthSort(vector<int> nums, int k) {
    sort(nums.begin(), nums.end(), greater<int>());
    return nums[k - 1];
}`,
      lineByLine: [['Line 2', 'Costs O(n log n) even when k = 2!']],
      dryRun: { headers: ['Sorted Desc', 'k=2'], rows: [['[6,5,4,3,2,1]', '5']], finalOutput: '5' },
      time: 'O(n log n)',
      space: 'O(1)',
      whySlow: 'Unnecessarily sorts all n items.',
    },
    optimal: {
      name: 'Min-Heap of Size K',
      discovery: 'Min-Heap gatekeeper evicts smaller values, leaving the Kth largest right at top!',
      steps: ['priority_queue<int, vector<int>, greater<int>> pq.', 'Push each x; if size > k pop.', 'Return pq.top().'],
      code: `int findKthLargest(const vector<int>& nums, int k) {
    priority_queue<int, vector<int>, greater<int>> minPQ;
    for (int x : nums) {
        minPQ.push(x);
        if (static_cast<int>(minPQ.size()) > k) minPQ.pop();
    }
    return minPQ.top();
}`,
      lineByLine: [['Line 2', 'C++ min-heap syntax uses greater<int>.'], ['Line 5', 'Evicts smallest item so top holds exact kth largest.']],
      dryRun: { headers: ['Push', 'Heap (size<=2)'], rows: [['3', '[3]'], ['2', '[2,3]'], ['1', '[2,3]'], ['5', '[3,5]'], ['6', '[5,6]'], ['4', '[5,6] -> top=5']], finalOutput: '5' },
      time: 'O(n log k)',
      space: 'O(k)',
    },
    edgeCases: ['Duplicate values: [3,2,3,1,2,4,5,5,6], k=4 -> 4.', 'k == 1 -> global max.'],
    interview: {
      script: 'A size-K min-heap beats sorting when k << n and works on live streams in O(n log k) time and O(k) space. For O(n) average in-memory, Quickselect is an alternative.',
      followUps: ['Quickselect O(n) average algorithm.'],
      whenNotToUse: 'If k is near n, sorting or Quickselect is faster.',
    },
    remember: {
      coreObservation: 'Kth LARGEST -> MIN-heap. Kth SMALLEST -> MAX-heap!',
      oneLiner: 'Push into min-heap; if size > k pop; return top.',
      formula: 'priority_queue<int, vector<int>, greater<int>>',
      trap: 'Accidentally using default max-heap.',
    },
  },
  'hp-02': {
    constraints: '1 <= n <= 10⁵, better than O(n log n) required.',
    thinking: {
      observeFirst: 'Step 1: count frequencies with Hash Map. Step 2: extract top K using Min-Heap OR Bucket Sort!',
      hints: ['Push {freq, val} into size-K min-heap (O(n log k)).', 'Bucket sort by freq achieves pure O(n)!'],
    },
    brute: {
      overview: 'Sort all unique {freq, val} pairs descending.',
      steps: ['Count freq -> copy to vector -> sort -> take first k.'],
      code: `vector<int> topKHeap(const vector<int>& nums, int k) {
    unordered_map<int, int> cnt;
    for (int x : nums) ++cnt[x];
    using P = pair<int, int>;
    priority_queue<P, vector<P>, greater<P>> pq;
    for (auto& [val, f] : cnt) {
        pq.push({f, val});
        if (static_cast<int>(pq.size()) > k) pq.pop();
    }
    vector<int> out;
    while (!pq.empty()) { out.push_back(pq.top().second); pq.pop(); }
    return out;
}`,
      lineByLine: [['Line 7', 'Put freq FIRST in pair so heap orders by frequency!']],
      dryRun: { headers: ['Heap Top-2'], rows: [['(2,2), (3,1)']], finalOutput: '[1, 2]' },
      time: 'O(n log k)',
      space: 'O(n)',
      whySlow: 'Already strong! Bucket sort shaves off the log k factor for pure O(n).',
    },
    optimal: {
      name: 'O(n) Bucket Sort',
      discovery: 'Max possible frequency is n, so vector<vector<int>> buckets(n+1) indexes frequencies directly!',
      steps: ['Count freq.', 'Group val into buckets[freq].', 'Walk buckets from n down to 1 collecting k items.'],
      code: `vector<int> topKFrequent(const vector<int>& nums, int k) {
    unordered_map<int, int> cnt;
    for (int x : nums) ++cnt[x];
    int n = nums.size();
    vector<vector<int>> buckets(n + 1);
    for (auto& [val, f] : cnt) buckets[f].push_back(val);
    vector<int> out;
    for (int f = n; f >= 1 && static_cast<int>(out.size()) < k; --f) {
        for (int val : buckets[f]) {
            out.push_back(val);
            if (static_cast<int>(out.size()) == k) break;
        }
    }
    return out;
}`,
      lineByLine: [['Line 8', 'Walk highest frequency buckets downward until k collected.']],
      dryRun: { headers: ['Bucket', 'Vals'], rows: [['3', '[1]'], ['2', '[2]'], ['1', '[3]']], finalOutput: '[1, 2]' },
      time: 'O(n)',
      space: 'O(n)',
    },
    edgeCases: ['All elements identical -> [x].', 'Negative element values (handled seamlessly by unordered_map).'],
    interview: {
      script: 'First I give the O(n log k) Hash Map + Min-Heap solution. Then I optimize to pure O(n) using frequency buckets since max frequency never exceeds n.',
      followUps: ['Top K Frequent Words (tie-break lexicographically).'],
      whenNotToUse: 'Use Min-Heap when streaming unbounded frequencies.',
    },
    remember: {
      coreObservation: 'Frequency is bounded by n -> Bucket Sort gives O(n)!',
      oneLiner: 'Count map -> buckets[freq] -> collect from n down to 1.',
      formula: 'buckets.size() == n + 1',
      trap: 'Putting {val, freq} instead of {freq, val} in heap pair.',
    },
  },
  'hp-03': {
    constraints: '1 <= k <= points.size() <= 10⁴.',
    thinking: {
      observeFirst: 'Compare squared distance x² + y² (avoid slow/inexact sqrt)!',
      hints: ['For K SMALLEST distances, keep a MAX-HEAP of size K and evict farthest!'],
    },
    brute: {
      overview: 'Sort all points by x² + y² and take first k.',
      steps: ['O(n log n) full sort.'],
      code: `vector<vector<int>> kClosestSort(vector<vector<int>> pts, int k) {
    sort(pts.begin(), pts.end(), [](const auto& a, const auto& b) {
        return 1LL * a[0]*a[0] + 1LL * a[1]*a[1] < 1LL * b[0]*b[0] + 1LL * b[1]*b[1];
    });
    pts.resize(k);
    return pts;
}`,
      lineByLine: [['Line 3', 'Use 1LL to prevent integer overflow on large coordinates!']],
      dryRun: { headers: ['Distances²'], rows: [['18, 20, 26']], finalOutput: '[[3,3],[-2,4]]' },
      time: 'O(n log n)',
      space: 'O(1)',
      whySlow: 'Sorts all n points when only k nearest are needed.',
    },
    optimal: {
      name: 'Max-Heap of Size K',
      discovery: 'Keep k closest inside a max-heap; pop farthest whenever size > k.',
      steps: ['Push {dist2, idx}.', 'Pop if size > k.', 'Return remaining k points.'],
      code: `vector<vector<int>> kClosest(const vector<vector<int>>& pts, int k) {
    priority_queue<pair<long long, int>> maxPQ;
    for (int i = 0; i < static_cast<int>(pts.size()); ++i) {
        long long d2 = 1LL * pts[i][0] * pts[i][0] + 1LL * pts[i][1] * pts[i][1];
        maxPQ.push({d2, i});
        if (static_cast<int>(maxPQ.size()) > k) maxPQ.pop();
    }
    vector<vector<int>> out;
    while (!maxPQ.empty()) {
        out.push_back(pts[maxPQ.top().second]);
        maxPQ.pop();
    }
    return out;
}`,
      lineByLine: [['Line 4', 'Exact integer squared distance avoids sqrt() overhead and precision bugs.']],
      dryRun: { headers: ['Point', 'd²', 'Heap'], rows: [['(3,3)', '18', '[18]'], ['(5,-1)', '26', '[26,18]'], ['(-2,4)', '20', '[20,18] (pop 26)']], finalOutput: '[[3,3],[-2,4]]' },
      time: 'O(n log k)',
      space: 'O(k)',
    },
    edgeCases: ['Origin (0,0) included.', 'Large coordinates overflowing 32-bit x*x.'],
    interview: {
      script: 'Skipping sqrt via x²+y² keeps comparisons exact. A size-K max-heap evicts the farthest point in O(n log k) time and O(k) space.',
      followUps: ['Quickselect O(n) average for in-memory arrays.'],
      whenNotToUse: 'No downside for streaming nearest neighbors.',
    },
    remember: {
      coreObservation: 'K smallest -> MAX-heap!',
      oneLiner: 'Compare x²+y² inside size-K max-heap; pop farthest.',
      formula: 'd² = 1LL*x*x + 1LL*y*y',
      trap: 'Using min-heap instead of max-heap.',
    },
  },
  'hp-04': {
    constraints: 'Up to 5×10⁴ calls to addNum / findMedian.',
    thinking: {
      observeFirst: 'Split seen numbers into two balanced halves: Max-Heap (left) & Min-Heap (right)!',
      hints: ['Always route addNum(x): push left -> move left.top() to right -> rebalance if right > left.'],
    },
    brute: {
      overview: 'Store in vector and sort on every findMedian().',
      steps: ['O(n log n) per median call -> TLE!'],
      code: `// Re-sorting on every query explodes to O(n² log n)!`,
      lineByLine: [['Note', 'Two heaps keep both halves balanced in O(log n) insert / O(1) query.']],
      dryRun: { headers: ['Stream'], rows: [['1,2,3 -> median 2.0']], finalOutput: '2.0' },
      time: 'O(n log n) query',
      space: 'O(n)',
      whySlow: 'Far too slow for online streams.',
    },
    optimal: {
      name: 'Two Heaps (Max Left + Min Right)',
      discovery: 'Invariant: leftMax.size() == rightMin.size() OR +1, and leftMax.top() <= rightMin.top().',
      steps: ['Push num -> left; move left.top -> right; if right > left move right.top -> left.'],
      code: `class MedianFinder {
    priority_queue<int> leftMax;
    priority_queue<int, vector<int>, greater<int>> rightMin;
public:
    void addNum(int num) {
        leftMax.push(num);
        rightMin.push(leftMax.top());
        leftMax.pop();
        if (rightMin.size() > leftMax.size()) {
            leftMax.push(rightMin.top());
            rightMin.pop();
        }
    }
    double findMedian() const {
        if (leftMax.size() > rightMin.size()) return leftMax.top();
        return (leftMax.top() + rightMin.top()) / 2.0;
    }
};`,
      lineByLine: [['Lines 6-8', 'Routing through left -> right guarantees left.top <= right.top ALWAYS!']],
      dryRun: { headers: ['add', 'leftMax', 'rightMin', 'Median'], rows: [['1', '[1]', '[]', '1.0'], ['2', '[1]', '[2]', '1.5'], ['3', '[2,1]', '[3]', '2.0']], finalOutput: '2.0' },
      time: 'O(log n) add, O(1) median',
      space: 'O(n)',
    },
    edgeCases: ['Negative numbers.', 'Single element stream.', 'Even total count requires / 2.0!'],
    interview: {
      script: 'Two heaps partition the stream into lower and upper halves so the median sits right at the tops: O(log n) insert and O(1) median lookup.',
      followUps: ['What if all numbers lie in [0..100]? (Frequency bucket array O(100)!).'],
      whenNotToUse: 'No downside for arbitrary unbounded streams.',
    },
    remember: {
      coreObservation: 'Left = Max-Heap; Right = Min-Heap.',
      oneLiner: 'push left -> move top to right -> pull back if right > left.',
      formula: 'left.size() == right.size() or +1',
      trap: 'Skipping the left->right relay breaks ordering invariant!',
    },
  },
  'hp-05': {
    constraints: 'k <= 10⁴ lists, total nodes N <= 10⁴.',
    thinking: {
      observeFirst: 'At any moment, the global next smallest node sits among the K current list heads!',
      hints: ['Min-Heap stores at most K frontier nodes -> O(N log k).', 'Remember to skip nullptr list heads!'],
    },
    brute: {
      overview: 'Collect all N node values, sort, rebuild list.',
      steps: ['O(N log N) ignores that each list is already sorted!'],
      code: `// Re-sorting ignores sorted lists and allocates N new nodes.`,
      lineByLine: [['Note', 'Min-heap reuses existing nodes in O(N log k)!']],
      dryRun: { headers: ['Merged'], rows: [['1→1→2→3→4→4→5→6']], finalOutput: '1→1→2→3→4→4→5→6' },
      time: 'O(N log N)',
      space: 'O(N)',
      whySlow: 'Does not exploit pre-sorted lists.',
    },
    optimal: {
      name: 'Min-Heap K-Way Merge',
      discovery: 'Only k heads occupy the heap at any instant!',
      steps: ['Push every non-null list head.', 'Pop min -> attach to dummy tail -> push node->next if non-null.'],
      code: `struct NodeCmp {
    bool operator()(const ListNode* a, const ListNode* b) const {
        return a->val > b->val; // min-heap!
    }
};
ListNode* mergeKLists(const vector<ListNode*>& lists) {
    priority_queue<ListNode*, vector<ListNode*>, NodeCmp> pq;
    for (ListNode* head : lists) if (head) pq.push(head);
    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (!pq.empty()) {
        ListNode* node = pq.top(); pq.pop();
        tail->next = node;
        tail = node;
        if (node->next) pq.push(node->next);
    }
    return dummy.next;
}`,
      lineByLine: [['Line 3', 'std::priority_queue comparator is inverted: > builds a MIN-heap!'], ['Line 8', 'Always guard if (head) to avoid pushing nullptr!']],
      dryRun: { headers: ['Pop', 'Push Next', 'Merged Tail'], rows: [['1(L1)', '4', '1'], ['1(L2)', '3', '1→1'], ['2(L3)', '6', '1→1→2']], finalOutput: '1→1→2→3→4→4→5→6' },
      time: 'O(N log k)',
      space: 'O(k)',
    },
    edgeCases: ['Empty lists vector.', 'Vector containing nullptr lists [[], []].'],
    interview: {
      script: 'Maintaining a min-heap of the k current list heads merges N total nodes in O(N log k) time and O(k) space. Pairwise divide-and-conquer also achieves O(N log k) with O(1) extra space.',
      followUps: ['Divide & Conquer pairwise merge.'],
      whenNotToUse: 'For k == 2, simple Merge Two Sorted Lists is faster.',
    },
    remember: {
      coreObservation: 'Global min is always one of the k front heads.',
      oneLiner: 'Pop min node, stitch, push node->next if exists.',
      formula: 'return a->val > b->val (min-heap)',
      trap: 'Pushing nullptr heads into the priority queue!',
    },
  },
  'hp-06': {
    constraints: '1 <= n <= 30, 1 <= stones[i] <= 1000.',
    thinking: {
      observeFirst: 'Repeatedly pop the two largest items and optionally push their difference back -> Max-Heap!',
      hints: ['C++ priority_queue<int> is a MAX-heap by default.'],
    },
    brute: {
      overview: 'Sort vector repeatedly after every smash.',
      steps: ['O(n² log n).'],
      code: `// Re-sorting every smash wastes time; max-heap does each smash in O(log n)!`,
      lineByLine: [['Note', 'Classic simulation showcase for priority_queue.']],
      dryRun: { headers: ['Smash'], rows: [['8,7->1; 4,2->2; 2,1->1; 1,1->0']], finalOutput: '1' },
      time: 'O(n² log n)',
      space: 'O(1)',
      whySlow: 'Unnecessary full sorts.',
    },
    optimal: {
      name: 'Max-Heap Simulation',
      discovery: 'Heap construction O(n) + at most n smashes at O(log n).',
      steps: ['Init max-heap from stones.', 'While size > 1: pop y, pop x; if y!=x push y-x.', 'Return empty ? 0 : top.'],
      code: `int lastStoneWeight(const vector<int>& stones) {
    priority_queue<int> pq(stones.begin(), stones.end());
    while (pq.size() > 1) {
        int y = pq.top(); pq.pop();
        int x = pq.top(); pq.pop();
        if (y != x) pq.push(y - x);
    }
    return pq.empty() ? 0 : pq.top();
}`,
      lineByLine: [['Line 2', 'Range constructor heapifies in linear O(n) time!']],
      dryRun: { headers: ['y', 'x', 'Push'], rows: [['8', '7', '1'], ['4', '2', '2'], ['2', '1', '1'], ['1', '1', '-']], finalOutput: '1' },
      time: 'O(n log n)',
      space: 'O(n)',
    },
    edgeCases: ['All stones smash to zero ([2,2] -> 0).', 'Single stone -> returns itself.'],
    interview: {
      script: 'Heapifying takes O(n) and each smash pops two max elements in O(log n), finishing in O(n log n) time cleanly.',
      followUps: ['Last Stone Weight II (turns into Partition Subset Sum DP!).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Repeatedly grab top-2 -> Max-Heap!',
      oneLiner: 'while (pq.size() > 1) { y=pop; x=pop; if (y!=x) push(y-x); }',
      formula: 'return pq.empty() ? 0 : pq.top();',
      trap: 'Calling pq.top() on empty heap when last two stones cancel!',
    },
  },
}
