/**
 * Phase 5 — Linked List C++17 Master Solutions (Questions 51–60)
 */
export const PHASE_05_SOLUTIONS = {
  'll-01': {
    constraints: '0 <= nodes <= 5000.',
    thinking: {
      observeFirst: 'Before pointing curr->next backward to prev, ALWAYS save curr->next first!',
      hints: ['Track 3 pointers: prev, curr, next.', 'Return prev (NOT curr, which ends as nullptr!).'],
    },
    brute: {
      overview: 'Store values inside a vector and rewrite node values backward.',
      steps: ['Copy values.', 'Write back reversed.'],
      code: `// Rewriting values fails pointer-relinking interview requirements!`,
      lineByLine: [['Note', 'Always reverse actual node links in interviews.']],
      dryRun: { headers: ['Before', 'After'], rows: [['1→2→3→4', '4→3→2→1']], finalOutput: '4→3→2→1' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Uses O(n) extra space and mutates values instead of links.',
    },
    optimal: {
      name: 'Iterative 3-Pointer Reversal',
      discovery: 'Flip one link per node in-place using prev, curr, next.',
      steps: ['prev = nullptr, curr = head.', 'Save next -> flip curr->next = prev -> shift prev, curr.'],
      code: `ListNode* reverseList(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;
    while (curr != nullptr) {
        ListNode* next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}`,
      lineByLine: [['Lines 5-8', 'Exact 4-line golden pointer dance — never lose remaining list!']],
      dryRun: { headers: ['curr', 'next', 'Flipped', 'prev'], rows: [['1', '2', '1→null', '1'], ['2', '3', '2→1', '2'], ['3', 'null', '3→2', '3']], finalOutput: '3→2→1' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Empty list (nullptr).', 'Single node.'],
    interview: {
      script: 'Saving next before flipping curr->next = prev reverses the list in-place in O(n) time and O(1) space. Returning prev gives the new head.',
      followUps: ['Recursive reversal (O(n) stack space).'],
      whenNotToUse: 'Recursive version risks stack overflow on huge lists.',
    },
    remember: {
      coreObservation: 'Save next before breaking link!',
      oneLiner: 'next=curr->next; curr->next=prev; prev=curr; curr=next.',
      formula: 'return prev;',
      trap: 'Returning curr (which is nullptr!).',
    },
  },
  'll-02': {
    constraints: '1 <= nodes <= 100, return second middle if even length.',
    thinking: {
      observeFirst: 'If fast moves 2× speed of slow, slow is halfway when fast hits the end.',
      hints: ['Two-pass counting works.', 'Fast & Slow does it in one single pass!'],
    },
    brute: {
      overview: 'Count length n in pass 1, walk n/2 steps in pass 2.',
      steps: ['Count n.', 'Advance head n/2 times.'],
      code: `ListNode* middleCount(ListNode* head) {
    int n = 0;
    for (ListNode* c = head; c; c = c->next) ++n;
    for (int i = 0; i < n / 2; ++i) head = head->next;
    return head;
}`,
      lineByLine: [['Line 4', 'Second pass walks half the list.']],
      dryRun: { headers: ['n', 'n/2', 'Middle'], rows: [['5', '2', 'Node(3)']], finalOutput: 'Node(3)' },
      time: 'O(n) (2 pass)',
      space: 'O(1)',
      whySlow: 'Requires two traversals.',
    },
    optimal: {
      name: 'Fast & Slow Pointers',
      discovery: '2:1 speed ratio finds midpoint in one single pass.',
      steps: ['slow = fast = head.', 'While fast && fast->next: slow 1×, fast 2×.'],
      code: `ListNode* middleNode(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;
    while (fast != nullptr && fast->next != nullptr) {
        slow = slow->next;
        fast = fast->next->next;
    }
    return slow;
}`,
      lineByLine: [['Line 4', 'Check fast BEFORE fast->next to avoid nullptr dereference!']],
      dryRun: { headers: ['slow', 'fast'], rows: [['1', '1'], ['2', '3'], ['3', '5 (stop)']], finalOutput: 'Node(3)' },
      time: 'O(n) (1 pass)',
      space: 'O(1)',
    },
    edgeCases: ['Even length [1,2,3,4] -> returns Node(3) (second middle).', 'Single node -> returns head.'],
    interview: {
      script: 'Moving fast two steps per slow step guarantees slow arrives at the exact midpoint in one pass with O(1) space.',
      followUps: ['Return FIRST middle for Merge Sort splitting.'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: '2× speed reaches end right when 1× hits half.',
      oneLiner: 'while (fast && fast->next) { slow=slow->next; fast=fast->next->next; }',
      formula: 'return slow;',
      trap: 'Checking fast->next before fast crashes on empty list.',
    },
  },
  'll-03': {
    constraints: '0 <= nodes <= 10⁴, O(1) extra space follow-up.',
    thinking: {
      observeFirst: 'Inside a cycle, fast runner ALWAYS laps slow runner!',
      hints: ['Hash set stores visited node addresses.', 'Floyd’s detects collision in O(1) memory.'],
    },
    brute: {
      overview: 'Store visited ListNode* pointers in unordered_set.',
      steps: ['Return true if pointer already in set.'],
      code: `bool hasCycleSet(ListNode* head) {
    unordered_set<ListNode*> seen;
    while (head) {
        if (!seen.insert(head).second) return true;
        head = head->next;
    }
    return false;
}`,
      lineByLine: [['Line 4', 'Compare addresses, NOT node values!']],
      dryRun: { headers: ['Node', 'Seen?'], rows: [['3,2,0,-4,2', '2 already seen -> true']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Uses O(n) extra space.',
    },
    optimal: {
      name: "Floyd's Tortoise & Hare",
      discovery: 'Fast closes gap to slow by 1 step every iteration inside a loop.',
      steps: ['slow=fast=head.', 'Advance 1× vs 2×; return true if equal.'],
      code: `bool hasCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) return true;
    }
    return false;
}`,
      lineByLine: [['Line 6', 'Check equality AFTER advancing both pointers!']],
      dryRun: { headers: ['Step', 'slow', 'fast'], rows: [['1', '2', '0'], ['2', '0', '2'], ['3', '-4', '-4 (HIT!)']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Empty list.', 'Single node pointing to itself.'],
    interview: {
      script: 'Comparing node pointers inside Floyd’s algorithm catches any cycle in O(n) time and O(1) extra space.',
      followUps: ['Find cycle start node (#54).'],
      whenNotToUse: 'Never compare vals — duplicates exist without cycles!',
    },
    remember: {
      coreObservation: 'Compare pointer addresses, not values.',
      oneLiner: 'Advance slow 1× and fast 2×; equal = cycle.',
      formula: 'if (slow == fast) return true;',
      trap: 'Checking slow == fast before moving them.',
    },
  },
  'll-04': {
    constraints: '0 <= nodes <= 10⁴, return cycle entry node or nullptr.',
    thinking: {
      observeFirst: 'After collision, head-to-entry equals collision-to-entry (mod cycle length)!',
      hints: ['Find collision via Floyd Phase 1.', 'Reset one pointer to head; walk both 1 step until equal.'],
    },
    brute: {
      overview: 'Store visited pointers in unordered_set; return first repeated node.',
      steps: ['Return first node already inside seen.'],
      code: `ListNode* detectCycleSet(ListNode* head) {
    unordered_set<ListNode*> seen;
    while (head) {
        if (!seen.insert(head).second) return head;
        head = head->next;
    }
    return nullptr;
}`,
      lineByLine: [['Line 4', 'Returns entry directly at O(n) space cost.']],
      dryRun: { headers: ['Repeat'], rows: [['Node(2)']], finalOutput: 'Node(2)' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Breaks O(1) space constraint.',
    },
    optimal: {
      name: "Two-Phase Floyd's",
      discovery: 'Math proof: L = k*C - d guarantees equal 1× walks meet right at cycle start.',
      steps: ['Phase 1 collide.', 'Phase 2 reset entry=head; walk entry & slow 1× until equal.'],
      code: `ListNode* detectCycle(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        if (slow == fast) {
            ListNode* entry = head;
            while (entry != slow) {
                entry = entry->next;
                slow = slow->next;
            }
            return entry;
        }
    }
    return nullptr;
}`,
      lineByLine: [['Lines 7-12', 'Handles cycle starting at head too (entry == slow immediately!).']],
      dryRun: { headers: ['Phase', 'entry', 'slow'], rows: [['2', '3', '-4'], ['2', '2', '2 -> return Node(2)']], finalOutput: 'Node(2)' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['No cycle -> nullptr.', 'Cycle starts at head.'],
    interview: {
      script: 'After Phase 1 collision, walking from head and collision at equal speed meets exactly at the cycle entry in O(n) time and O(1) space.',
      followUps: ['Find Duplicate Number (#7) uses this exact proof!'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'L ≡ (C - d) mod C.',
      oneLiner: 'Collide 1×/2×, then walk head & meeting 1×/1×.',
      formula: 'while (entry != slow) step both',
      trap: 'Forgetting to handle no-cycle return nullptr.',
    },
  },
  'll-05': {
    constraints: '0 <= n, m <= 50, both lists sorted non-decreasing.',
    thinking: {
      observeFirst: 'Dummy sentinel node eliminates special code for selecting the head!',
      hints: ['Create ListNode dummy(0); tail = &dummy.', 'Attach smaller list node each step, then splice leftover list.'],
    },
    brute: {
      overview: 'Dump values to vector, sort, create fresh list.',
      steps: ['Costs extra O(n+m) memory.'],
      code: `// Better: stitch existing nodes directly in O(1) space!`,
      lineByLine: [['Note', 'Reusing existing nodes avoids heap allocations.']],
      dryRun: { headers: ['Merged'], rows: [['1→1→2→3→4→4']], finalOutput: '1→1→2→3→4→4' },
      time: 'O((n+m) log(n+m))',
      space: 'O(n+m)',
      whySlow: 'Ignores sorted input and allocates new nodes.',
    },
    optimal: {
      name: 'Dummy Head Stitch',
      discovery: 'Stack-allocated dummy node keeps every pointer step clean and uniform.',
      steps: ['While l1 && l2 attach smaller.', 'tail->next = l1 ? l1 : l2.', 'Return dummy.next.'],
      code: `ListNode* mergeTwoLists(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    while (l1 && l2) {
        if (l1->val <= l2->val) {
            tail->next = l1;
            l1 = l1->next;
        } else {
            tail->next = l2;
            l2 = l2->next;
        }
        tail = tail->next;
    }
    tail->next = l1 ? l1 : l2;
    return dummy.next;
}`,
      lineByLine: [['Line 14', 'Attaches entire remaining sorted tail in O(1)!']],
      dryRun: { headers: ['l1', 'l2', 'Picked'], rows: [['1', '1', 'l1:1'], ['2', '1', 'l2:1'], ['2', '3', 'l1:2']], finalOutput: '1→1→2→3→4→4' },
      time: 'O(n + m)',
      space: 'O(1)',
    },
    edgeCases: ['One or both lists empty.', 'Identical values.'],
    interview: {
      script: 'A stack dummy node cleanly stitches existing nodes in O(n+m) time and O(1) extra space with zero memory leaks.',
      followUps: ['Merge K Sorted Lists (#95).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Dummy node kills head edge-case bugs.',
      oneLiner: 'Attach smaller to tail->next; splice remainder; return dummy.next.',
      formula: 'tail->next = l1 ? l1 : l2;',
      trap: 'Allocating dummy with `new` and forgetting to delete it.',
    },
  },
  'll-06': {
    constraints: '1 <= len <= 30, 1 <= n <= len.',
    thinking: {
      observeFirst: 'Stop slow RIGHT BEFORE the node to unlink — dummy node handles deleting head!',
      hints: ['Advance fast n+1 steps ahead of slow.', 'Slide both until fast == nullptr.'],
    },
    brute: {
      overview: 'Count length L in pass 1, delete index L - n in pass 2.',
      steps: ['Handle deleting head separately if L == n.'],
      code: `ListNode* removeNthTwoPass(ListNode* head, int n) {
    int len = 0;
    for (ListNode* c = head; c; c = c->next) ++len;
    if (n == len) return head->next;
    ListNode* c = head;
    for (int i = 1; i < len - n; ++i) c = c->next;
    c->next = c->next->next;
    return head;
}`,
      lineByLine: [['Line 4', 'Special head deletion branch removed by dummy node.']],
      dryRun: { headers: ['len', 'len-n', 'Removed'], rows: [['5', '3', 'Node(4)']], finalOutput: '1→2→3→5' },
      time: 'O(n) (2 pass)',
      space: 'O(1)',
      whySlow: 'Two passes instead of one.',
    },
    optimal: {
      name: 'Single-Pass Fixed Gap + Dummy',
      discovery: 'Gap of n+1 lands slow strictly on the predecessor of target!',
      steps: ['dummy.next = head.', 'Move fast n+1 steps.', 'Move both until fast==nullptr.', 'slow->next = slow->next->next.'],
      code: `ListNode* removeNthFromEnd(ListNode* head, int n) {
    ListNode dummy(0, head);
    ListNode *slow = &dummy, *fast = &dummy;
    for (int i = 0; i <= n; ++i) fast = fast->next;
    while (fast) {
        slow = slow->next;
        fast = fast->next;
    }
    slow->next = slow->next->next;
    return dummy.next;
}`,
      lineByLine: [['Line 4', 'n+1 steps (0..n inclusive) gives exact predecessor offset!']],
      dryRun: { headers: ['slow', 'fast', 'Result'], rows: [['Node(3)', 'null', 'skip Node(4) -> 1→2→3→5']], finalOutput: '1→2→3→5' },
      time: 'O(n) (1 pass)',
      space: 'O(1)',
    },
    edgeCases: ['Removing the head itself (n == length).', 'Single node list [1], n=1 -> nullptr.'],
    interview: {
      script: 'Starting both pointers at a dummy node and advancing fast n+1 steps stops slow right before the target node in one pass, cleanly supporting head deletion.',
      followUps: ['Remember freeing deleted node memory in production C++.'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'To delete X, stop at node before X.',
      oneLiner: 'dummy->head; fast += n+1; slide until !fast; bypass.',
      formula: 'for (i = 0; i <= n; ++i) fast = fast->next;',
      trap: 'Advancing fast only n steps lands ON target instead of before it.',
    },
  },
  'll-07': {
    constraints: '1 <= nodes <= 10⁵, O(1) extra space follow-up.',
    thinking: {
      observeFirst: 'Reverse ONLY the second half in-place and compare both halves!',
      hints: ['Use #52 (Middle) + #51 (Reverse).', 'Optionally reverse second half back before returning.'],
    },
    brute: {
      overview: 'Copy values into vector and check with two pointers.',
      steps: ['Copy list to vector<int>.', 'Compare ends inward.'],
      code: `bool isPalListVec(ListNode* head) {
    vector<int> v;
    for (; head; head = head->next) v.push_back(head->val);
    int l = 0, r = static_cast<int>(v.size()) - 1;
    while (l < r) if (v[l++] != v[r--]) return false;
    return true;
}`,
      lineByLine: [['Line 2', 'Simple but uses O(n) extra memory.']],
      dryRun: { headers: ['v'], rows: [['[1,2,2,1] -> true']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Violates O(1) space target.',
    },
    optimal: {
      name: 'Midpoint + Reverse Second Half',
      discovery: 'Combines two classic O(1)-space primitives cleanly.',
      steps: ['Find mid via slow/fast.', 'Reverse starting at slow.', 'Compare head vs reversed half.'],
      code: `bool isPalindromeList(ListNode* head) {
    ListNode *slow = head, *fast = head;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }
    ListNode* prev = nullptr;
    while (slow) {
        ListNode* nxt = slow->next;
        slow->next = prev;
        prev = slow;
        slow = nxt;
    }
    ListNode *p1 = head, *p2 = prev;
    while (p2) {
        if (p1->val != p2->val) return false;
        p1 = p1->next;
        p2 = p2->next;
    }
    return true;
}`,
      lineByLine: [['Line 15', 'Looping while (p2) handles both odd and even lengths safely!']],
      dryRun: { headers: ['p1', 'p2', 'Match?'], rows: [['1', '1', 'Yes'], ['2', '2', 'Yes']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['Single node -> true.', 'Odd length [1,2,3,2,1] -> true.'],
    interview: {
      script: 'Finding the midpoint and reversing the second half verifies palindrome symmetry in O(n) time and O(1) space. In production I would also restore the second half before returning.',
      followUps: ['How to avoid mutating input list? (Restore it!)'],
      whenNotToUse: 'If list is read-only and cannot be mutated temporarily.',
    },
    remember: {
      coreObservation: 'Palindrome LL = Mid + Reverse Half + Compare.',
      oneLiner: 'Reverse right half at slow and walk both heads together.',
      formula: 'while (p2) compare p1->val == p2->val',
      trap: 'Comparing p1 instead of p2 on odd-length lists.',
    },
  },
  'll-08': {
    constraints: 'No cycles, return shared node address (or nullptr).',
    thinking: {
      observeFirst: 'If pointer A jumps to headB at null and B jumps to headA at null, both travel identical distance!',
      hints: ['a + c + b == b + c + a.', 'Both hit intersection OR nullptr simultaneously!'],
    },
    brute: {
      overview: 'Store all pointers of A in unordered_set; scan B for first match.',
      steps: ['O(m) extra memory.'],
      code: `ListNode* getIntersectionSet(ListNode* a, ListNode* b) {
    unordered_set<ListNode*> s;
    for (; a; a = a->next) s.insert(a);
    for (; b; b = b->next) if (s.count(b)) return b;
    return nullptr;
}`,
      lineByLine: [['Line 3', 'Stores full list A addresses.']],
      dryRun: { headers: ['First hit'], rows: [['Node(8)']], finalOutput: 'Node(8)' },
      time: 'O(m + n)',
      space: 'O(m)',
      whySlow: 'Uses O(m) extra memory.',
    },
    optimal: {
      name: 'Two-Pointer Track Switching',
      discovery: 'Equalizes total path length in 4 ultra-clean lines!',
      steps: ['pA = headA, pB = headB.', 'Switch to opposite head when hitting nullptr.', 'Return pA when pA == pB.'],
      code: `ListNode* getIntersectionNode(ListNode* headA, ListNode* headB) {
    ListNode *pA = headA, *pB = headB;
    while (pA != pB) {
        pA = pA ? pA->next : headB;
        pB = pB ? pB->next : headA;
    }
    return pA;
}`,
      lineByLine: [['Lines 4-5', 'If disjoint, both hit nullptr together after m+n steps and exit cleanly!']],
      dryRun: { headers: ['Step', 'pA', 'pB'], rows: [['Switch done', 'Node(8)', 'Node(8)']], finalOutput: 'Node(8)' },
      time: 'O(m + n)',
      space: 'O(1)',
    },
    edgeCases: ['Disjoint lists -> returns nullptr.', 'Same head node -> exits immediately.'],
    interview: {
      script: 'Switching heads upon reaching nullptr forces both pointers to walk lenA + lenB, aligning them precisely at the intersection node (or nullptr) in O(1) space.',
      followUps: ['What if lists may contain cycles?'],
      whenNotToUse: 'Requires acyclic lists.',
    },
    remember: {
      coreObservation: 'a + c + b == b + c + a.',
      oneLiner: 'pA = pA ? pA->next : headB; same for pB.',
      formula: 'while (pA != pB)',
      trap: 'Comparing node values instead of pointer addresses.',
    },
  },
  'll-09': {
    constraints: '1 <= len <= 100, digits reversed (units first!).',
    thinking: {
      observeFirst: 'Reverse digit order matches elementary right-to-left addition with carry!',
      hints: ['Do NOT convert to int (overflows on 100 digits!).', 'Loop while (l1 || l2 || carry).'],
    },
    brute: {
      overview: 'Converting to integer fails completely due to 64-bit overflow.',
      steps: ['Always add digit-by-digit instead.'],
      code: `// Never convert 100-digit lists into int/long long — guaranteed overflow!`,
      lineByLine: [['Note', 'Big-integer digit simulation is the only correct approach.']],
      dryRun: { headers: ['Example'], rows: [['342 + 465', '807 -> 7→0→8']], finalOutput: '7→0→8' },
      time: 'Overflow / Invalid',
      space: 'O(1)',
      whySlow: 'Fails constraints completely.',
    },
    optimal: {
      name: 'Digit-by-Digit Carry Simulation',
      discovery: 'Dummy node + carry handles mismatched lengths and final carry effortlessly.',
      steps: ['while (l1 || l2 || carry)', 'sum = carry + d1 + d2; carry = sum/10; append sum%10.'],
      code: `ListNode* addTwoNumbers(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;
    int carry = 0;
    while (l1 || l2 || carry) {
        int sum = carry;
        if (l1) { sum += l1->val; l1 = l1->next; }
        if (l2) { sum += l2->val; l2 = l2->next; }
        carry = sum / 10;
        tail->next = new ListNode(sum % 10);
        tail = tail->next;
    }
    return dummy.next;
}`,
      lineByLine: [['Line 5', '|| carry handles extra leading digit like 99 + 1 = 100!']],
      dryRun: { headers: ['l1', 'l2', 'carry', 'digit'], rows: [['2', '5', '0', '7'], ['4', '6', '1', '0'], ['3', '4', '0', '8']], finalOutput: '7→0→8' },
      time: 'O(max(m, n))',
      space: 'O(max(m, n))',
    },
    edgeCases: ['99 + 1 -> 0→0→1.', 'Different list lengths.', '0 + 0 -> 0.'],
    interview: {
      script: 'Simulating elementary addition node-by-node avoids integer overflow completely and runs in O(max(m,n)) time with one clean loop condition.',
      followUps: ['Add Two Numbers II (most significant digit first -> use stacks!).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Units place is already at the head.',
      oneLiner: 'while (l1 || l2 || carry) append sum%10, carry=sum/10.',
      formula: 'digit = sum % 10, carry = sum / 10',
      trap: 'Forgetting || carry drops the final carry node.',
    },
  },
  'll-10': {
    constraints: '1 <= k <= len <= 5000, leave incomplete tail untouched.',
    thinking: {
      observeFirst: 'Locate kth node ahead BEFORE reversing. Initialize prev to groupNext!',
      hints: ['Attach dummy before head.', 'Keep groupPrev pointing right before each k-node block.'],
    },
    brute: {
      overview: 'Store node values in vector and reverse chunks of k.',
      steps: ['Mutating values violates link-rewiring constraint.'],
      code: `// Value swapping is generally disallowed — rewire pointers directly!`,
      lineByLine: [['Note', 'True O(1) extra space rewires node links cleanly.']],
      dryRun: { headers: ['k=2'], rows: [['1→2→3→4→5', '2→1→4→3→5']], finalOutput: '2→1→4→3→5' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Uses O(n) extra space.',
    },
    optimal: {
      name: 'Iterative Group Reversal',
      discovery: 'Starting prev = groupNext reconnects reversed block seamlessly in O(1) space.',
      steps: ['Check k nodes exist.', 'Reverse [groupStart..kth] starting prev = groupNext.', 'Advance groupPrev = groupStart.'],
      code: `ListNode* reverseKGroup(ListNode* head, int k) {
    ListNode dummy(0, head);
    ListNode* groupPrev = &dummy;
    while (true) {
        ListNode* kth = groupPrev;
        for (int i = 0; i < k && kth; ++i) kth = kth->next;
        if (!kth) break;
        ListNode* groupNext = kth->next;
        ListNode *prev = groupNext, *curr = groupPrev->next;
        while (curr != groupNext) {
            ListNode* nxt = curr->next;
            curr->next = prev;
            prev = curr;
            curr = nxt;
        }
        ListNode* oldStart = groupPrev->next;
        groupPrev->next = kth;
        groupPrev = oldStart;
    }
    return dummy.next;
}`,
      lineByLine: [['Line 9', 'Setting prev = groupNext automatically wires tail to next chunk!'], ['Lines 16-18', 'oldStart becomes tail of reversed chunk = next groupPrev.']],
      dryRun: { headers: ['Group', 'Reversed'], rows: [['[1,2]', '2→1→(3)'], ['[3,4]', '4→3→(5)'], ['[5]', '< k -> stop']], finalOutput: '2→1→4→3→5' },
      time: 'O(n)',
      space: 'O(1)',
    },
    edgeCases: ['k == 1.', 'len % k != 0.', 'k == len (reverses entire list).'],
    interview: {
      script: 'Before each reversal I verify k nodes remain. Starting prev at groupNext stitches the reversed block back into the list in strict O(n) time and O(1) space.',
      followUps: ['Recursive K-group version (O(n/k) stack space).'],
      whenNotToUse: 'Draw pointer boxes on paper when implementing live!',
    },
    remember: {
      coreObservation: 'Check k exist BEFORE reversing; seed prev = groupNext.',
      oneLiner: 'Reverse up to groupNext, link groupPrev->kth, shift groupPrev.',
      formula: 'prev = kth->next',
      trap: 'Reversing a short trailing group or losing link to groupNext.',
    },
  },
}
