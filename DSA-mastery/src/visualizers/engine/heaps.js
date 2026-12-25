import { makeStep } from './stepHelper.js'

/* 91. Kth Largest — Min-Heap of Size K */
export function traceKthLargest() {
  const nums = [3, 2, 1, 5, 6, 4]
  const k = 2
  const heap = []
  const steps = []

  for (let i = 0; i < nums.length; i += 1) {
    const x = nums[i]
    heap.push(x)
    heap.sort((a, b) => a - b)
    let evicted = null
    if (heap.length > k) evicted = heap.shift()
    steps.push(
      makeStep({
        title: evicted !== null ? `Push ${x}, Evict min ${evicted}` : `Push ${x} into Min-Heap`,
        what: evicted !== null ? `Heap exceeded size k=${k}; popped smallest (${evicted})!` : `Heap holds top candidates: [${heap.join(', ')}].`,
        why: 'For Kth LARGEST, a MIN-HEAP of size K keeps the exact Kth largest sitting at index 0!',
        changed: `heap = [${heap.join(', ')}]`,
        observe: `Top (root) is always ${heap[0]}!`,
        next: i < nums.length - 1 ? 'Insert next number.' : `Done! 2nd largest = ${heap[0]}!`,
        hinglish: 'Top-K bada chahiye toh chhota Min-Heap banao — chhote log bahar nikalte jayenge!',
        vars: { i, pushed: x, evicted: evicted ?? '-', top: heap[0] },
        state: { renderer: 'heap', items: [...heap], heapType: 'Min-Heap (size k=2)', input: nums, activeInputIdx: i },
      })
    )
  }
  return { inputLabel: 'nums = [3,2,1,5,6,4], k = 2 (ans = 5)', steps }
}

/* 92. Top K Frequent Elements */
export function traceTopKFrequent() {
  const pairs = [
    { label: '1 (×3)', freq: 3 },
    { label: '2 (×2)', freq: 2 },
    { label: '3 (×1)', freq: 1 },
  ]
  const heap = []
  const steps = []
  for (let i = 0; i < pairs.length; i += 1) {
    heap.push(pairs[i])
    heap.sort((a, b) => a.freq - b.freq)
    let popped = null
    if (heap.length > 2) popped = heap.shift()
    steps.push(
      makeStep({
        title: popped ? `Evict lowest freq: ${popped.label}` : `Insert ${pairs[i].label}`,
        what: popped ? 'Size exceeded k=2 so kicked lowest-frequency entry.' : 'Counted frequencies via Hash Map first, now pushing into Min-Heap.',
        why: 'Final heap contains exact top k frequent keys!',
        changed: `heap = [${heap.map((x) => x.label).join(', ')}]`,
        observe: 'Min-heap root is lowest frequency among current top-2.',
        next: i < pairs.length - 1 ? 'Process next frequency entry.' : 'Done! Top 2 = [1, 2].',
        vars: { k: 2, heapSize: heap.length },
        state: { renderer: 'heap', items: heap.map((x) => x.label), heapType: 'Min-Heap by freq (k=2)', input: pairs.map((x) => x.label), activeInputIdx: i },
      })
    )
  }
  return { inputLabel: 'nums = [1,1,1,2,2,3], k = 2', steps }
}

/* 93. K Closest Points */
export function traceKClosest() {
  const pts = [
    { label: '(3,3):18', d: 18 },
    { label: '(5,-1):26', d: 26 },
    { label: '(-2,4):20', d: 20 },
  ]
  const heap = []
  const steps = []
  for (let i = 0; i < pts.length; i += 1) {
    heap.push(pts[i])
    heap.sort((a, b) => b.d - a.d) // max-heap
    let popped = null
    if (heap.length > 2) popped = heap.shift()
    steps.push(
      makeStep({
        title: popped ? `Evict farthest: ${popped.label}` : `Push ${pts[i].label}`,
        what: 'Compare squared distance x² + y² (zero sqrt needed!).',
        why: 'For K CLOSEST/SMALLEST, use a MAX-HEAP of size K to evict farthest!',
        changed: `heap = [${heap.map((x) => x.label).join(', ')}]`,
        observe: 'Farthest of current top-2 sits at root.',
        next: i < pts.length - 1 ? 'Check next point.' : 'Done! Closest 2 = (3,3) and (-2,4).',
        vars: { k: 2, evicted: popped?.label || '-' },
        state: { renderer: 'heap', items: heap.map((x) => x.label), heapType: 'Max-Heap by d² (k=2)', input: pts.map((x) => x.label), activeInputIdx: i },
      })
    )
  }
  return { inputLabel: 'points = [[3,3],[5,-1],[-2,4]], k = 2', steps }
}

/* 94. Find Median from Data Stream — Two Heaps */
export function traceMedianStream() {
  const seq = [
    { x: 1, left: [1], right: [], med: '1.0' },
    { x: 2, left: [1], right: [2], med: '1.5' },
    { x: 3, left: [2, 1], right: [3], med: '2.0' },
    { x: 4, left: [2, 1], right: [3, 4], med: '2.5' },
  ]
  return {
    inputLabel: 'Stream: add(1), add(2), add(3), add(4)',
    steps: seq.map((s, i) =>
      makeStep({
        title: `add(${s.x}) → Median = ${s.med}`,
        what: `Left Max-Heap: [${s.left.join(', ')}] | Right Min-Heap: [${s.right.join(', ')}].`,
        why: 'Balancing two halves puts the exact middle right at both heap tops → O(1) median!',
        changed: `median = ${s.med}`,
        observe: 'maxHeap size always equals minHeap size (or +1).',
        next: i < seq.length - 1 ? `Add ${seq[i + 1].x}.` : 'Done!',
        vars: { added: s.x, leftTop: s.left[0], rightTop: s.right[0] ?? '-', median: s.med },
        state: { renderer: 'heap', items: s.left, heapType: `Left Max-Heap | Right Min-Heap: [${s.right.join(', ')}]`, input: seq.map((q) => q.x), activeInputIdx: i },
      })
    ),
  }
}

/* 95. Merge K Sorted Lists */
export function traceMergeKLists() {
  const out = []
  const pops = [
    { val: 1, src: 'L1', heap: [1, 2, 4] },
    { val: 1, src: 'L2', heap: [2, 3, 4] },
    { val: 2, src: 'L3', heap: [3, 4, 6] },
    { val: 3, src: 'L2', heap: [4, 4, 6] },
  ]
  return {
    inputLabel: 'L1: 1→4, L2: 1→3→4, L3: 2→6',
    steps: pops.map((p, i) => {
      out.push(p.val)
      return makeStep({
        title: `Pop min ${p.val} (from ${p.src}), push its next!`,
        what: `Attached ${p.val} to merged list: [${out.join(' → ')}].`,
        why: 'Heap only ever holds at most k frontier nodes → O(N log k)!',
        changed: `out = [${out.join('→')}]`,
        observe: 'Watch smallest frontier node always pop next.',
        next: i < pops.length - 1 ? 'Pop next smallest.' : 'Continue until heap empties.',
        vars: { popped: p.val, source: p.src, heapSize: p.heap.length },
        state: { renderer: 'heap', items: p.heap, heapType: 'Min-Heap Frontier (size <= k)', input: out, activeInputIdx: out.length - 1 },
      })
    }),
  }
}

/* 96. Last Stone Weight */
export function traceLastStoneWeight() {
  const h = [2, 7, 4, 1, 8, 1]
  const steps = []
  while (h.length > 1) {
    h.sort((a, b) => b - a)
    const y = h.shift()
    const x = h.shift()
    if (y !== x) h.push(y - x)
    h.sort((a, b) => b - a)
    steps.push(
      makeStep({
        title: y === x ? `Smash ${y} & ${x} → Both Destroyed!` : `Smash ${y} & ${x} → Remainder ${y - x}`,
        what: `Popped two heaviest stones (${y}, ${x}) from Max-Heap.${y !== x ? ` Pushed ${y - x} back.` : ''}`,
        why: 'Max-Heap retrieves the two heaviest stones in O(log n) every turn.',
        changed: `heap = [${h.join(', ')}]`,
        observe: h.length === 1 ? `Last stone standing: ${h[0]}!` : `${h.length} stone(s) left.`,
        next: h.length > 1 ? 'Smash next heaviest pair.' : 'Done!',
        vars: { y, x, left: h.length, top: h[0] ?? 0 },
        state: { renderer: 'heap', items: [...h], heapType: 'Max-Heap (heaviest first)', input: [], activeInputIdx: -1 },
      })
    )
  }
  return { inputLabel: 'stones = [2, 7, 4, 1, 8, 1] (ans = 1)', steps }
}
