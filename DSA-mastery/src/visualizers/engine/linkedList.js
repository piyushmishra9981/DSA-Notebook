import { makeStep } from './stepHelper.js'

/* 51. Reverse Linked List */
export function traceReverseLinkedList() {
  const nodes = [1, 2, 3, 4]
  const links = [1, 2, 3, null]
  const steps = [
    makeStep({
      title: 'Initial Linked List',
      what: 'Set prev = null, curr = node 1.',
      why: 'Flip every next arrow backward without losing the rest of the list!',
      changed: 'prev=null, curr=0',
      observe: 'Arrows currently point forward 1→2→3→4→NULL.',
      next: 'Save next, flip 1→null, advance prev & curr.',
      hinglish: 'Agla link todne se pehle next save kar lo, warna baki list kho jayegi!',
      vars: { prev: 'null', curr: 1, next: '-' },
      state: { renderer: 'linkedList', nodes, links: [...links], pointers: { curr: 0 } },
    }),
  ]

  let prev = null
  let curr = 0
  while (curr !== null) {
    const nxt = links[curr]
    links[curr] = prev
    steps.push(
      makeStep({
        title: `Flip Node ${nodes[curr]} → ${prev === null ? 'NULL' : nodes[prev]}`,
        what: `Saved next=${nxt === null ? 'null' : nodes[nxt]}, flipped curr->next to ${prev === null ? 'null' : nodes[prev]}.`,
        why: 'Reversed prefix grows by 1 node while unvisited tail stays safe.',
        changed: `prev=${nodes[curr]}, curr=${nxt === null ? 'null' : nodes[nxt]}`,
        observe: 'Watch reversed green arrow grow left-to-right.',
        next: nxt !== null ? `Process node ${nodes[nxt]}.` : `Done! New head is ${nodes[curr]}!`,
        vars: { prev: nodes[curr], curr: nxt === null ? 'null' : nodes[nxt], savedNext: nxt === null ? 'null' : nodes[nxt] },
        state: {
          renderer: 'linkedList',
          nodes,
          links: [...links],
          pointers: { prev: curr, ...(nxt !== null ? { curr: nxt } : {}) },
          found: [curr],
        },
      })
    )
    prev = curr
    curr = nxt
  }

  return { inputLabel: '1 → 2 → 3 → 4 → NULL', steps }
}

/* 52. Middle of Linked List */
export function traceMiddleLinkedList() {
  const nodes = [1, 2, 3, 4, 5]
  const links = [1, 2, 3, 4, null]
  let s = 0, f = 0
  const steps = []

  while (true) {
    const done = f === null || links[f] === null
    steps.push(
      makeStep({
        title: done ? `Middle Found: Node ${nodes[s]}!` : `slow=${nodes[s]}, fast=${nodes[f]}`,
        what: done ? 'fast reached tail; slow sits right at the midpoint!' : 'Move slow 1 step, fast 2 steps.',
        why: '2:1 speed ratio finds the middle in ONE single pass.',
        changed: `slow=${nodes[s]}, fast=${nodes[f]}`,
        observe: done ? `Green marks exact middle node ${nodes[s]}.` : 'Gap widens steadily.',
        next: done ? 'Return slow!' : 'Step both pointers.',
        vars: { slow: nodes[s], fast: nodes[f] },
        state: { renderer: 'linkedList', nodes, links, pointers: { slow: s, fast: f }, found: done ? [s] : [] },
      })
    )
    if (done) break
    s = links[s]
    f = links[links[f]]
  }
  return { inputLabel: '1 → 2 → 3 → 4 → 5', steps }
}

/* 53. Linked List Cycle */
export function traceLinkedListCycle() {
  const nodes = [3, 2, 0, -4]
  const links = [1, 2, 3, 1] // tail loops back to idx 1 (node 2)
  let s = 0, f = 0
  const steps = [
    makeStep({
      title: 'Start Tortoise & Hare at Head',
      what: 'slow=3, fast=3. Tail (-4) loops back to node 2!',
      why: 'In a cycle, fast closes gap by 1 step every iteration.',
      changed: 'slow=0, fast=0',
      observe: 'Arc shows cycle loopback to node 2.',
      next: 'Move slow 1 step, fast 2 steps.',
      vars: { slow: nodes[s], fast: nodes[f], cycle: 'Checking' },
      state: { renderer: 'linkedList', nodes, links, cycleTo: 1, pointers: { slow: s, fast: f } },
    }),
  ]

  for (let t = 0; t < 6; t += 1) {
    s = links[s]
    f = links[links[f]]
    const hit = s === f
    steps.push(
      makeStep({
        title: hit ? `Collision at Node ${nodes[s]} → Cycle!` : `Move: slow=${nodes[s]}, fast=${nodes[f]}`,
        what: hit ? 'slow == fast (same node reference)! Cycle mathematically proven.' : 'Continue chasing inside list.',
        why: 'Uses O(1) space instead of O(n) Hash Set.',
        changed: `slow=${nodes[s]}, fast=${nodes[f]}`,
        observe: hit ? 'Green confirms cycle detected!' : 'Fast laps closer to slow.',
        next: hit ? 'Return true!' : 'Next step.',
        vars: { slow: nodes[s], fast: nodes[f], cycle: hit ? 'TRUE' : 'Checking' },
        state: { renderer: 'linkedList', nodes, links, cycleTo: 1, pointers: { slow: s, fast: f }, found: hit ? [s] : [] },
      })
    )
    if (hit) break
  }
  return { inputLabel: '3 → 2 → 0 → -4 (loops to 2)', steps }
}

/* 54. Linked List Cycle II */
export function traceLinkedListCycleII() {
  const nodes = [3, 2, 0, -4]
  const links = [1, 2, 3, 1]
  const steps = [
    makeStep({ title: 'Phase 1 Collision at Node -4 (idx 3)', what: 'Tortoise & Hare already met at node -4 inside the cycle.', why: 'Distance(head→entry) == Distance(meeting→entry) mod cycleLen.', changed: 'meeting = idx 3', observe: 'Cycle entry is node 2 (idx 1).', next: 'Phase 2: reset entry = head (idx 0).', vars: { phase: 1, meeting: -4 }, state: { renderer: 'linkedList', nodes, links, cycleTo: 1, pointers: { slow: 3, fast: 3 }, selected: [3] } }),
    makeStep({ title: 'Phase 2 Start: entry=head(3), slow=-4', what: 'Move BOTH pointers at equal 1× speed.', why: 'Equal distances guarantee simultaneous arrival at entry!', changed: 'entry=3, slow=-4', observe: 'Pointers are 1 step away from node 2.', next: 'Advance both 1 step.', vars: { phase: 2, entry: 3, slow: -4 }, state: { renderer: 'linkedList', nodes, links, cycleTo: 1, pointers: { entry: 0, slow: 3 } } }),
    makeStep({ title: 'Meet at Cycle Entry: Node 2!', what: 'entry == slow == node 2 (idx 1)!', why: 'Exact entrance pinpointed in O(1) extra space.', changed: 'return Node(2)', observe: 'Green highlights cycle start node 2.', next: 'Done!', vars: { phase: 2, entry: 2, slow: 2 }, state: { renderer: 'linkedList', nodes, links, cycleTo: 1, pointers: { entry: 1, slow: 1 }, found: [1] } }),
  ]
  return { inputLabel: '3 → 2 → 0 → -4 (entry = Node 2)', steps }
}

/* 55. Merge Two Sorted Lists */
export function traceMergeTwoLists() {
  const l1 = [1, 2, 4]
  const l2 = [1, 3, 4]
  const out = []
  let i = 0, j = 0
  const steps = []

  while (i < l1.length || j < l2.length) {
    let pick
    if (j >= l2.length || (i < l1.length && l1[i] <= l2[j])) {
      pick = l1[i]; i += 1
    } else {
      pick = l2[j]; j += 1
    }
    out.push(pick)
    steps.push(
      makeStep({
        title: `Stitch smaller node (${pick}) onto tail`,
        what: `Attached ${pick} to merged dummy list: [${out.join(' → ')}].`,
        why: 'Dummy head removes special if/else logic for the very first node.',
        changed: `merged.push(${pick})`,
        observe: `Merged chain grows in sorted order.`,
        next: i < l1.length || j < l2.length ? 'Compare next front nodes.' : 'Return dummy.next!',
        vars: { l1Ptr: i < l1.length ? l1[i] : 'null', l2Ptr: j < l2.length ? l2[j] : 'null', length: out.length },
        state: { renderer: 'linkedList', nodes: [...out], links: out.map((_, idx) => (idx < out.length - 1 ? idx + 1 : null)), pointers: { tail: out.length - 1 }, found: [out.length - 1] },
      })
    )
  }
  return { inputLabel: 'l1: 1→2→4, l2: 1→3→4', steps }
}

/* 56. Remove Nth Node From End */
export function traceRemoveNthFromEnd() {
  const nodes = [1, 2, 3, 4, 5]
  const links = [1, 2, 3, 4, null]
  const steps = [
    makeStep({ title: 'Create gap of n=2 ahead with fast', what: 'Advance fast 2 steps ahead of slow (both started at dummy/before head).', why: 'Fixed gap stops slow right BEFORE the node to delete!', changed: 'fast=idx 2 (node 3)', observe: 'Gap between slow & fast equals 2.', next: 'Slide both until fast hits end.', vars: { n: 2, slow: 1, fast: 3 }, state: { renderer: 'linkedList', nodes, links, pointers: { slow: 0, fast: 2 } } }),
    makeStep({ title: 'Slide Both Together → slow stops at Node 3', what: 'fast reached tail node 5; slow stopped at node 3 (before target node 4!).', why: 'Single pass without counting list length first.', changed: 'slow=idx 2 (3), fast=idx 4 (5)', observe: 'Target to unlink is node 4.', next: 'Rewire 3->next = 5.', vars: { n: 2, slow: 3, target: 4, fast: 5 }, state: { renderer: 'linkedList', nodes, links, pointers: { slow: 2, fast: 4 }, active: [3] } }),
    makeStep({ title: 'Bypass Node 4 → 3 → 5!', what: 'slow->next = slow->next->next unlinks node 4 cleanly.', why: 'Dummy head makes deleting node 1 equally safe.', changed: 'list = 1→2→3→5', observe: 'Node 4 removed!', next: 'Return dummy.next.', vars: { removed: 4 }, state: { renderer: 'linkedList', nodes: [1, 2, 3, 5], links: [1, 2, 3, null], found: [2, 3] } }),
  ]
  return { inputLabel: '1→2→3→4→5, n = 2', steps }
}

/* 57. Palindrome Linked List */
export function tracePalindromeLinkedList() {
  const steps = [
    makeStep({ title: 'Original List: 1→2→2→1', what: 'Step 1: find middle using slow & fast pointers.', why: 'Reversing only the second half keeps space strictly O(1).', changed: 'mid = idx 2', observe: 'Second half starts at idx 2 (2→1).', next: 'Reverse second half.', vars: { phase: 'Find Mid' }, state: { renderer: 'linkedList', nodes: [1, 2, 2, 1], links: [1, 2, 3, null], pointers: { mid: 2 } } }),
    makeStep({ title: 'Reverse Second Half → 1→2 | 1→2', what: 'Flipped right half backward to 1→2.', why: 'Now both halves can be compared left→right directly!', changed: 'p1=1, p2=1', observe: 'Compare p1 (idx 0) and p2 (idx 2).', next: 'Check equality.', vars: { phase: 'Compare', p1: 1, p2: 1 }, state: { renderer: 'linkedList', nodes: [1, 2, 1, 2], links: [1, null, 3, null], pointers: { p1: 0, p2: 2 }, found: [0, 2] } }),
    makeStep({ title: 'All Pairs Match → Palindrome TRUE!', what: '1==1 and 2==2. Every node matched symmetrically.', why: 'O(n) time and O(1) extra space.', changed: 'result = true', observe: 'Both halves match perfectly!', next: 'Restore list (good habit) and return true.', vars: { phase: 'Done', result: 'true' }, state: { renderer: 'linkedList', nodes: [1, 2, 1, 2], links: [1, null, 3, null], found: [0, 1, 2, 3] } }),
  ]
  return { inputLabel: '1 → 2 → 2 → 1', steps }
}

/* 58. Intersection of Two Linked Lists */
export function traceIntersectionLists() {
  const steps = [
    makeStep({ title: 'Two Lists Share Y-Tail [8→4]', what: 'A: 4→1→8→4 (len 4), B: 5→8→4 (len 3).', why: 'Unequal lengths cause pointers to miss each other on pass 1.', changed: 'pA=4, pB=5', observe: 'Node 8 is the first shared memory node.', next: 'Switch heads upon reaching NULL!', vars: { pA: 4, pB: 5 }, state: { renderer: 'linkedList', nodes: [4, 1, 8, 4], links: [1, 2, 3, null], pointers: { pA: 0 }, selected: [2] } }),
    makeStep({ title: 'Switch Heads Equalizes Distance', what: 'Both walk total distance lenA + lenB = 7.', why: 'a + c + b == b + c + a aligns both pointers right on node 8!', changed: 'aligned at Node 8', observe: 'Both pointers meet simultaneously at Node 8!', next: 'Return Node 8.', vars: { pA: 8, pB: 8 }, state: { renderer: 'linkedList', nodes: [4, 1, 8, 4], links: [1, 2, 3, null], pointers: { pA: 2, pB: 2 }, found: [2] } }),
  ]
  return { inputLabel: 'A: 4→1→[8→4], B: 5→[8→4]', steps }
}

/* 59. Add Two Numbers */
export function traceAddTwoNumbers() {
  const a = [2, 4, 3]
  const b = [5, 6, 4]
  let carry = 0
  const out = []
  const steps = []

  for (let i = 0; i < 3; i += 1) {
    const sum = a[i] + b[i] + carry
    const digit = sum % 10
    carry = Math.floor(sum / 10)
    out.push(digit)
    steps.push(
      makeStep({
        title: `Add ${a[i]} + ${b[i]} → digit ${digit} (carry ${carry})`,
        what: `sum = ${sum}. Append node(${digit}), carry forward ${carry}.`,
        why: 'Reverse storage matches units→tens→hundreds elementary addition!',
        changed: `out=[${out.join('→')}], carry=${carry}`,
        observe: `Result list so far: ${out.join(' → ')}.`,
        next: i < 2 ? 'Add next place value.' : 'Done! 342 + 465 = 807 (7→0→8)!',
        vars: { d1: a[i], d2: b[i], digit, carry },
        state: { renderer: 'linkedList', nodes: [...out], links: out.map((_, idx) => (idx < out.length - 1 ? idx + 1 : null)), found: [out.length - 1] },
      })
    )
  }
  return { inputLabel: '2→4→3 + 5→6→4 (= 7→0→8)', steps }
}

/* 60. Reverse Nodes in K-Group */
export function traceReverseKGroup() {
  const steps = [
    makeStep({ title: 'Original List (k = 2)', what: 'Groups: [1,2], [3,4], leftover [5].', why: 'Only reverse complete groups of size k=2.', changed: 'group 1: [1,2]', observe: 'Node 5 (< k) stays untouched.', next: 'Reverse first pair [1,2].', vars: { k: 2, group: 1 }, state: { renderer: 'linkedList', nodes: [1, 2, 3, 4, 5], links: [1, 2, 3, 4, null], selected: [0, 1] } }),
    makeStep({ title: 'Reverse Group 1 → 2→1→3→4→5', what: 'Flipped [1,2] and reconnected 1->next = 3.', why: 'prev started at groupNext (3), keeping list connected!', changed: '2→1→3→4→5', observe: 'First group finalized green.', next: 'Reverse group 2: [3,4].', vars: { k: 2, group: 2 }, state: { renderer: 'linkedList', nodes: [2, 1, 3, 4, 5], links: [1, 2, 3, 4, null], found: [0, 1], selected: [2, 3] } }),
    makeStep({ title: 'Reverse Group 2 → 2→1→4→3→5', what: 'Flipped [3,4] and reconnected 3->next = 5. Tail [5] has < 2 nodes → stop!', why: 'Strict k-check avoids corrupting trailing partial chunk.', changed: '2→1→4→3→5', observe: 'Final answer complete!', next: 'Return dummy.next.', vars: { k: 2, done: 'Yes' }, state: { renderer: 'linkedList', nodes: [2, 1, 4, 3, 5], links: [1, 2, 3, 4, null], found: [0, 1, 2, 3] } }),
  ]
  return { inputLabel: '1→2→3→4→5, k = 2', steps }
}
