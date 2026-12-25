/**
 * Phase 5 — Linked List (Questions 51–60)
 */
export const PHASE_05_LESSONS = {
  'll-01': {
    title: 'Reverse Linked List',
    difficulty: 'easy',
    pattern: 'Iterative 3-Pointer Reversal',
    tags: ['Linked List', 'Pointers', 'Must-Do'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: '1 → 2 → 3 → 4 → 5 → NULL',
      output: '5 → 4 → 3 → 2 → 1 → NULL',
      explain: 'Every next pointer flips direction so the old tail becomes the new head.',
    },
    introduction:
      'The single most fundamental Linked List operation in all of DSA: flip every arrow backward without losing access to the rest of the list!',
    whatItAsks:
      'Reverse a singly linked list in-place and return the new head node.',
    realLifeExample:
      'Reversing a one-way playlist queue or train cars pointing backward.',
    prerequisites: ['Node { val, next } structure', 'Pointer reassignment order'],
    fundamentalRefs: [
      {
        refId: 'linkedListBasics',
        howItHelps:
          'Save next = curr->next BEFORE flipping curr->next = prev. That single habit prevents losing the remainder of the list!',
      },
    ],
    terminology: [
      { term: 'prev / curr / next', meaning: 'Three rolling pointers: already reversed part, current node, and saved unvisited tail.' },
    ],
    whyNeeded:
      'Reused directly inside Palindrome Linked List, Reverse in K-Group, and Add Two Numbers.',
    patternClues: [
      'Flip direction of singly linked list links',
    ],
    logicExplanation: [
      'Start prev = nullptr, curr = head.',
      'While curr != nullptr: (1) save next = curr->next, (2) flip curr->next = prev, (3) advance prev = curr, (4) advance curr = next.',
      'Return prev (new head!).',
    ],
    mistakesAndEdgeCases: [
      'Returning curr (which is NULL!) instead of prev.',
      'Empty list or single-node list -> handled seamlessly.',
    ],
    interviewRelevance:
      'Must be able to write both iterative O(1)-space AND recursive versions effortlessly.',
  },
  'll-02': {
    title: 'Middle of the Linked List',
    difficulty: 'easy',
    pattern: 'Fast & Slow Pointers',
    tags: ['Linked List', 'Fast & Slow'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: '1 → 2 → 3 → 4 → 5',
      output: '3 → 4 → 5',
      explain: 'Node 3 sits at the exact midpoint (for even length, return the second middle).',
    },
    introduction:
      'Find the middle node of a linked list in ONE single pass — without counting length first!',
    whatItAsks:
      'Return the middle node (if two middles exist on even length, return the second one).',
    realLifeExample:
      'Finding the halfway stop on a train route without knowing total station count in advance.',
    prerequisites: ['Linked list traversal', 'Null pointer guards'],
    fundamentalRefs: [
      {
        refId: 'fastSlowPointers',
        howItHelps:
          'When fast jumps 2 steps for every 1 step of slow, fast hits the end right as slow reaches the middle!',
      },
    ],
    terminology: [
      { term: 'Second Middle Convention', meaning: 'Starting both slow and fast at head makes slow land on node 4 in [1,2,3,4,5,6].' },
    ],
    whyNeeded:
      'Two-pass counting works, but Fast & Slow does it in one clean pass and powers Merge Sort on Linked Lists and Palindrome Linked List.',
    patternClues: [
      'Midpoint / split linked list in half',
    ],
    logicExplanation: [
      'Set slow = head, fast = head.',
      'While fast != nullptr && fast->next != nullptr:',
      'slow = slow->next; fast = fast->next->next.',
      'Return slow.',
    ],
    mistakesAndEdgeCases: [
      'Writing fast->next != nullptr && fast != nullptr (WRONG order — crashes dereferencing nullptr!).',
      'Even length [1,2,3,4]: loop gives node 3 (second middle), matching standard spec.',
    ],
    interviewRelevance:
      'Quick warm-up building block for harder linked-list problems.',
  },
  'll-03': {
    title: 'Linked List Cycle',
    difficulty: 'easy',
    pattern: "Floyd's Cycle Detection",
    tags: ['Linked List', 'Fast & Slow'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: '3 → 2 → 0 → -4 (tail connects back to node 2)',
      output: 'true',
      explain: 'Following next pointers loops forever between 2, 0, and -4.',
    },
    introduction:
      'Detect whether a linked list contains an endless loop where the tail points back to an earlier node.',
    whatItAsks:
      'Return true if a cycle exists anywhere in the list, else false.',
    realLifeExample:
      'Catching circular symbolic links or infinite redirect loops in a web crawler.',
    prerequisites: ['Fast & Slow Pointers'],
    fundamentalRefs: [
      {
        refId: 'fastSlowPointers',
        howItHelps:
          'Inside a cycle, fast gains 1 node on slow per turn — they MUST collide eventually!',
      },
    ],
    terminology: [
      { term: 'Pointer Equality', meaning: 'Compare node addresses (slow == fast), NOT node values (slow->val == fast->val)!' },
    ],
    whyNeeded:
      'Hash Set uses O(n) extra space. Floyd’s guarantees O(1) extra space.',
    patternClues: [
      'Detect loop / cycle with O(1) space',
    ],
    logicExplanation: [
      'Start slow = head, fast = head.',
      'While fast && fast->next: move slow 1 step, fast 2 steps.',
      'If slow == fast, return true.',
      'If loop exits (fast hit null), return false.',
    ],
    mistakesAndEdgeCases: [
      'Checking slow == fast BEFORE moving them (always immediately true on start!).',
      'Comparing values instead of node pointers when duplicate values exist.',
    ],
    interviewRelevance:
      'One of the most famous O(1)-space pointer proofs in interviews.',
  },
  'll-04': {
    title: 'Linked List Cycle II',
    difficulty: 'medium',
    pattern: "Floyd's Cycle Entry",
    tags: ['Linked List', 'Fast & Slow', 'Math Proof'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: '3 → 2 → 0 → -4 (tail loops to node 2)',
      output: 'Node(2)',
      explain: 'Node 2 is the exact entrance where the cycle starts.',
    },
    introduction:
      'Not just "is there a cycle?" — pinpoint the EXACT node where the tail hooks back into the list!',
    whatItAsks:
      'Return the node where the cycle begins, or null if no cycle exists.',
    realLifeExample:
      'Pinpointing the exact URL causing a redirect loop rather than just reporting an error.',
    prerequisites: ['Linked List Cycle I'],
    fundamentalRefs: [
      {
        refId: 'fastSlowPointers',
        howItHelps:
          'Distance from head to cycle entry equals distance from collision point to cycle entry (mod cycle length)! So resetting one pointer to head and walking both at speed 1 lands straight on the entry!',
      },
    ],
    terminology: [
      { term: 'Two-Phase Floyd', meaning: 'Phase 1 detects meeting point inside loop. Phase 2 walks head & meeting point at speed 1 until equal.' },
    ],
    whyNeeded:
      'Solves cycle entry discovery in strict O(1) memory — and unlocks Find the Duplicate Number too!',
    patternClues: [
      'Find START node of a cycle in O(1) space',
    ],
    logicExplanation: [
      'Run Phase 1 (slow 1 step, fast 2 steps). If fast hits null, return nullptr.',
      'Phase 2: set entry = head. Keep slow at meeting spot.',
      'While entry != slow: move both 1 step forward.',
      'Return entry.',
    ],
    mistakesAndEdgeCases: [
      'Single node pointing to itself (cycle starts at head -> works cleanly!).',
      'Forgetting to return nullptr when list has no cycle.',
    ],
    interviewRelevance:
      'Be ready to explain the algebra L = k*C - d so you can prove Phase 2 works!',
  },
  'll-05': {
    title: 'Merge Two Sorted Lists',
    difficulty: 'easy',
    pattern: 'Dummy Head Stitch',
    tags: ['Linked List', 'Dummy Node'],
    complexity: { time: 'O(n + m)', space: 'O(1)' },
    sampleIO: {
      input: 'list1 = 1→2→4, list2 = 1→3→4',
      output: '1→1→2→3→4→4',
      explain: 'Splice existing nodes together in non-decreasing order.',
    },
    introduction:
      'Combine two already-sorted linked lists into one single sorted linked list by rewiring existing nodes cleanly.',
    whatItAsks:
      'Return the head of the merged sorted linked list using O(1) extra space.',
    realLifeExample:
      'Merging two chronologically sorted message logs from separate servers.',
    prerequisites: ['Dummy head node pattern'],
    fundamentalRefs: [
      {
        refId: 'linkedListBasics',
        howItHelps:
          'Creating a fake dummy node eliminates all ugly "which head goes first?" if-else branches! Attach smaller node to tail->next and return dummy.next.',
      },
    ],
    terminology: [
      { term: 'Tail Splicing', meaning: 'Attaching the remaining non-empty list in ONE O(1) pointer assignment after loop ends.' },
    ],
    whyNeeded:
      'Core subroutine of Merge Sort on Linked Lists AND Merge K Sorted Lists.',
    patternClues: [
      'Building a new linked list from scratch whose head isn’t known upfront',
    ],
    logicExplanation: [
      'Create dummy node and set tail = &dummy.',
      'While l1 && l2: attach smaller node to tail->next, advance that list, advance tail.',
      'Attach leftover list: tail->next = l1 ? l1 : l2.',
      'Return dummy.next.',
    ],
    mistakesAndEdgeCases: [
      'Creating new nodes instead of reusing existing ones (wastes memory!).',
      'One or both lists empty -> handled effortlessly by dummy.',
    ],
    interviewRelevance:
      'Classic easy starter checking clean pointer hygiene.',
  },
  'll-06': {
    title: 'Remove Nth Node From End',
    difficulty: 'medium',
    pattern: 'Fixed Gap Two Pointers + Dummy',
    tags: ['Linked List', 'Two Pointers', 'Dummy Node'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: '1 → 2 → 3 → 4 → 5, n = 2',
      output: '1 → 2 → 3 → 5',
      explain: 'Node 4 is 2nd from the end and gets unlinked.',
    },
    introduction:
      'Delete the Nth node counted from the END of a singly linked list — in ONE single pass!',
    whatItAsks:
      'Remove the Nth node from the tail and return the updated head.',
    realLifeExample:
      'Deleting the 3rd-most-recent entry from a history list when total length is unknown.',
    prerequisites: ['Dummy node pattern', 'Two-pointer spacing'],
    fundamentalRefs: [
      {
        refId: 'linkedListBasics',
        howItHelps:
          'Starting dummy before head lets us delete the very first node (when n == length!) with zero special cases.',
      },
    ],
    terminology: [
      { term: 'Predecessor Stop', meaning: 'To unlink node X, slow must stop at the node RIGHT BEFORE X!' },
    ],
    whyNeeded:
      'Avoids needing a first pass just to count list length.',
    patternClues: [
      'Target position measured from the END of a singly linked list',
    ],
    logicExplanation: [
      'Create dummy -> head. Start slow = &dummy, fast = &dummy.',
      'Advance fast exactly n + 1 steps (creating a gap so slow stops BEFORE target).',
      'While fast != nullptr: move both slow and fast 1 step.',
      'Bypass target: slow->next = slow->next->next. Return dummy.next.',
    ],
    mistakesAndEdgeCases: [
      'Deleting the head node itself (e.g. [1, 2], n=2 -> [2], or [1], n=1 -> []). Dummy handles it smoothly!',
      'Advancing fast n steps instead of n+1 steps (slow lands ON target instead of before it!).',
    ],
    interviewRelevance:
      'One of the cleanest tests of dummy-head fluency.',
  },
  'll-07': {
    title: 'Palindrome Linked List',
    difficulty: 'easy',
    pattern: 'Find Mid + Reverse Half + Compare',
    tags: ['Linked List', 'Fast & Slow', 'Reversal'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: '1 → 2 → 2 → 1',
      output: 'true',
      explain: 'Reads identically forward and backward.',
    },
    introduction:
      'Check if a linked list reads the same forward and backward — in O(n) time and O(1) extra space!',
    whatItAsks:
      'Return true if node values form a palindrome.',
    realLifeExample:
      'Validating symmetric linked token sequences without copying them to an array.',
    prerequisites: ['Middle of Linked List', 'Reverse Linked List'],
    fundamentalRefs: [
      {
        refId: 'fastSlowPointers',
        howItHelps:
          'Locate the exact midpoint in one pass, then reverse the second half in-place and compare both halves head-to-head.',
      },
      {
        refId: 'linkedListBasics',
        howItHelps:
          'Combines reversal and pointer comparison cleanly without O(n) auxiliary array memory.',
      },
    ],
    terminology: [
      { term: 'Half-Reversal', meaning: 'Flipping only the second half cuts memory cost to O(1).' },
    ],
    whyNeeded:
      'Copying to a vector uses O(n) space. Combining Mid + Reverse gives optimal O(1) space.',
    patternClues: [
      'Symmetry check on a singly linked list (no backward prev pointers!)',
    ],
    logicExplanation: [
      'Use slow/fast to find midpoint.',
      'Reverse the second half starting at slow.',
      'Compare p1 (head) and p2 (reversed half head) while p2 != nullptr; mismatch -> false.',
      '(Bonus good habit) Reverse second half back to restore original list!',
    ],
    mistakesAndEdgeCases: [
      'Forgetting odd length list [1,2,3,2,1] -> middle 3 matches itself safely if looping while p2 != nullptr.',
      'Asking interviewer whether mutating the input list is allowed (restoring it impresses every interviewer!).',
    ],
    interviewRelevance:
      'Combines TWO classic fundamentals (ll-01 + ll-02) inside one interview question!',
  },
  'll-08': {
    title: 'Intersection of Two Linked Lists',
    difficulty: 'easy',
    pattern: 'Two-Pointer Track Switching',
    tags: ['Linked List', 'Two Pointers'],
    complexity: { time: 'O(m + n)', space: 'O(1)' },
    sampleIO: {
      input: 'ListA: 4→1→[8→4→5], ListB: 5→6→1→[8→4→5]',
      output: 'Node(8)',
      explain: 'Both lists share the exact same memory node 8 onward.',
    },
    introduction:
      'Two singly linked lists may merge into a single Y-shaped tail. Find the exact node where they meet (in O(1) space!).',
    whatItAsks:
      'Return the first shared node by REFERENCE (pointer address), or null if disjoint.',
    realLifeExample:
      'Finding the first shared merge commit inside two Git commit histories.',
    prerequisites: ['Pointer identity vs value equality'],
    fundamentalRefs: [
      {
        refId: 'linkedListBasics',
        howItHelps:
          'When pointer A hits null, redirect it to headB. When B hits null, redirect to headA! Both walk exact length (lenA + lenB) and align perfectly!',
      },
    ],
    terminology: [
      { term: 'Length Equalization', meaning: 'Switching heads forces both pointers to cover identical total distance (a + c + b = b + c + a).' },
    ],
    whyNeeded:
      'Hash Set costs O(m) memory. Track-switching achieves a jaw-dropping 4-line O(1)-space solution!',
    patternClues: [
      'Two lists merging into shared tail (Y-shape)',
    ],
    logicExplanation: [
      'Start pA = headA, pB = headB.',
      'While pA != pB:',
      'pA = (pA == nullptr) ? headB : pA->next.',
      'pB = (pB == nullptr) ? headA : pB->next.',
      'Return pA (either intersection node OR nullptr if disjoint!).',
    ],
    mistakesAndEdgeCases: [
      'Comparing values instead of node pointers!',
      'Using infinite loop if disjoint -> doesn’t happen! Both hit nullptr simultaneously after lenA + lenB steps.',
    ],
    interviewRelevance:
      'Absolute interview gem — short code, brilliant invariant!',
  },
  'll-09': {
    title: 'Add Two Numbers',
    difficulty: 'medium',
    pattern: 'Digit-by-Digit Carry Simulation',
    tags: ['Linked List', 'Math', 'Dummy Node'],
    complexity: { time: 'O(max(m, n))', space: 'O(max(m, n))' },
    sampleIO: {
      input: 'l1 = 2→4→3 (342), l2 = 5→6→4 (465)',
      output: '7→0→8 (807)',
      explain: 'Digits are stored in reverse order — units place comes first, matching elementary addition!',
    },
    introduction:
      'Two big non-negative integers are stored in reverse digit order inside linked lists. Add them cleanly without converting to built-in int!',
    whatItAsks:
      'Return the sum as a new linked list in reverse digit order.',
    realLifeExample:
      'Arbitrary-precision big-integer arithmetic used in cryptography and scientific calculators.',
    prerequisites: ['Carry digit addition (sum % 10, sum / 10)', 'Dummy head'],
    fundamentalRefs: [
      {
        refId: 'linkedListBasics',
        howItHelps:
          'Dummy node collects each newly created digit node seamlessly while we track carry across mismatched list lengths.',
      },
    ],
    terminology: [
      { term: 'Carry-over', meaning: 'sum / 10 moves into the next higher digit position.' },
    ],
    whyNeeded:
      'Converting linked lists to int/long overflows immediately for 100-digit numbers!',
    patternClues: [
      'Digits stored reverse-order across linked lists / strings',
    ],
    logicExplanation: [
      'Create dummy node, tail = &dummy, carry = 0.',
      'While l1 || l2 || carry:',
      'sum = carry + (l1 ? l1->val : 0) + (l2 ? l2->val : 0).',
      'carry = sum / 10; append new Node(sum % 10); advance l1/l2 if non-null.',
      'Return dummy.next.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting || carry in the while loop — loses final carry digit on 99 + 1 = 100!',
      'Different list lengths like 9999 + 1.',
    ],
    interviewRelevance:
      'Very common Amazon/Microsoft question testing clean loop conditions.',
  },
  'll-10': {
    title: 'Reverse Nodes in K-Group',
    difficulty: 'hard',
    pattern: 'Group Reverse + Reconnect',
    tags: ['Linked List', 'Hard Classic', 'Pointers'],
    complexity: { time: 'O(n)', space: 'O(1)' },
    sampleIO: {
      input: '1→2→3→4→5, k = 2',
      output: '2→1→4→3→5',
      explain: 'Groups of 2 reverse; leftover node 5 (< k) stays untouched.',
    },
    introduction:
      'Reverse the linked list in chunks of k nodes at a time. If the final chunk has fewer than k nodes, leave it exactly as it is!',
    whatItAsks:
      'Reverse every full group of k nodes in-place using O(1) extra space.',
    realLifeExample:
      'Chunked packet reordering where only full batches are flipped while partial trailing packets stay intact.',
    prerequisites: ['Reverse Linked List', 'Dummy node', 'Strict pointer rewiring'],
    fundamentalRefs: [
      {
        refId: 'linkedListBasics',
        howItHelps:
          'Keep groupPrev pointing right BEFORE the chunk. Check if k nodes exist ahead; reverse them cleanly and reconnect groupPrev -> newGroupHead and oldGroupHead -> nextGroup!',
      },
    ],
    terminology: [
      { term: 'Group Anchors', meaning: 'groupPrev (node before chunk) and groupNext (node right after chunk).' },
    ],
    whyNeeded:
      'Ultimate test of singly-linked pointer mastery with zero room for dangling references.',
    patternClues: [
      'Reverse sub-chunks of exact size k, leaving remainder untouched',
    ],
    logicExplanation: [
      'Attach dummy -> head; groupPrev = &dummy.',
      'Find kth node ahead from groupPrev. If fewer than k nodes remain, break!',
      'Save groupNext = kth->next. Reverse nodes from groupPrev->next up to kth (starting prev = groupNext!).',
      'Reconnect: save oldStart = groupPrev->next; groupPrev->next = kth; groupPrev = oldStart.',
    ],
    mistakesAndEdgeCases: [
      'Reversing the leftover incomplete group at the tail!',
      'Setting prev = nullptr instead of groupNext — disconnects the reversed chunk from the rest of the list.',
      'k = 1 -> list stays unchanged.',
    ],
    interviewRelevance:
      'Top Hard linked-list interview question. Drawing boxes & arrows step by step saves you from 100% of bugs.',
  },
}
