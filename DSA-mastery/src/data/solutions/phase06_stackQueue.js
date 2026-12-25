/**
 * Phase 6 — Stack + Queue C++17 Master Solutions (Questions 61–70)
 */
export const PHASE_06_SOLUTIONS = {
  'sq-01': {
    constraints: '1 <= s.size() <= 10⁴, characters strictly in (){}[].',
    thinking: {
      observeFirst: 'The most recently opened bracket MUST always close first (LIFO).',
      hints: ['Push opening brackets onto stack.', 'On closing bracket, stack must be non-empty and top must match!', 'Return st.empty() at end.'],
    },
    brute: {
      overview: 'Repeatedly erase "()", "[]", "{}" substrings until none remain.',
      steps: ['Loop erasing adjacent valid pairs.'],
      code: `bool isValidErase(string s) {
    while (true) {
        size_t p;
        if ((p = s.find("()")) != string::npos) s.erase(p, 2);
        else if ((p = s.find("[]")) != string::npos) s.erase(p, 2);
        else if ((p = s.find("{}")) != string::npos) s.erase(p, 2);
        else break;
    }
    return s.empty();
}`,
      lineByLine: [['Lines 4-6', 'Erasing inside string costs O(n) per pass -> O(n²).']],
      dryRun: { headers: ['Pass', 's'], rows: [['1', '({[]}) -> ({})'], ['2', '({}) -> () -> ""']], finalOutput: 'true' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Too slow on deeply nested 10⁴-char inputs.',
    },
    optimal: {
      name: 'LIFO Matching Stack',
      discovery: 'Stack matches opening/closing pairs in exact reverse order in one pass!',
      steps: ['Push openers.', 'Match and pop on closers.', 'Return st.empty().'],
      code: `bool isValid(const string& s) {
    stack<char> st;
    for (char c : s) {
        if (c == '(' || c == '{' || c == '[') {
            st.push(c);
        } else {
            if (st.empty()) return false;
            char t = st.top(); st.pop();
            if ((c == ')' && t != '(') ||
                (c == '}' && t != '{') ||
                (c == ']' && t != '[')) return false;
        }
    }
    return st.empty();
}`,
      lineByLine: [['Line 7', 'Always guard empty before calling top()/pop()!'], ['Line 14', 'Catches leftover unclosed openers like "((".']],
      dryRun: { headers: ['ch', 'Action', 'Stack'], rows: [['(', 'push', '('], ['{', 'push', '({'], ['[', 'push', '({['], [']', 'pop [', '({'], ['}', 'pop {', '('], [')', 'pop (', 'empty']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(n)',
    },
    edgeCases: ['Starts with closing bracket "]".', 'Unclosed openers "(((" .', 'Interleaved invalid "([)]".'],
    interview: {
      script: 'Because nested brackets close in LIFO order, a stack matches every closer against the latest opener in O(n) time and O(n) space.',
      followUps: ['Minimum Add to Make Parentheses Valid (counter-only O(1) space for single bracket type).'],
      whenNotToUse: 'If only "(" and ")" exist, a single balance int uses O(1) space!',
    },
    remember: {
      coreObservation: 'Last opened must close first.',
      oneLiner: 'Push openers, match/pop closers, return st.empty().',
      formula: 'if (st.empty()) return false;',
      trap: 'Forgetting return st.empty() passes "(((".',
    },
  },
  'sq-02': {
    constraints: 'Use only standard queue ops (push, pop, front, size, empty).',
    thinking: {
      observeFirst: 'Rotate older queue items behind the newly pushed item so newest sits at front!',
      hints: ['Even ONE queue suffices.', 'After pushing x, rotate q.size() - 1 items from front to back.'],
    },
    brute: {
      overview: 'Two queues moving all elements on every pop.',
      steps: ['Transfer n-1 elements each pop -> O(n) pop.'],
      code: `// Single-queue rotation gives cleaner code with same O(n) push, O(1) pop/top!`,
      lineByLine: [['Note', 'One queue saves memory and halves code length.']],
      dryRun: { headers: ['Op', 'q'], rows: [['push(1)', '[1]'], ['push(2)', '[2,1]']], finalOutput: 'top=2' },
      time: 'O(n) pop',
      space: 'O(n)',
      whySlow: 'Two queues aren’t needed.',
    },
    optimal: {
      name: 'Single Queue Rotation',
      discovery: 'Rotating size-1 old items moves the newest push right to front.',
      steps: ['q.push(x).', 'Repeat sz-1 times: q.push(q.front()); q.pop().'],
      code: `class MyStack {
    queue<int> q;
public:
    void push(int x) {
        int sz = q.size();
        q.push(x);
        while (sz--) {
            q.push(q.front());
            q.pop();
        }
    }
    int pop() { int v = q.front(); q.pop(); return v; }
    int top() const { return q.front(); }
    bool empty() const { return q.empty(); }
};`,
      lineByLine: [['Line 5', 'Save old size BEFORE pushing x!']],
      dryRun: { headers: ['Op', 'Before Rot', 'After Rot'], rows: [['push(2)', '[1,2]', '[2,1]'], ['pop()', '-', 'returns 2']], finalOutput: '2' },
      time: 'O(n) push, O(1) pop/top',
      space: 'O(n)',
    },
    edgeCases: ['Calling push on empty queue (sz == 0 -> loop skips cleanly).'],
    interview: {
      script: 'By rotating the previous size elements behind the new push, the single queue always keeps the LIFO top ready at front for O(1) pop and top.',
      followUps: ['Compare trade-off: costly push vs costly pop.'],
      whenNotToUse: 'Use std::stack in real code.',
    },
    remember: {
      coreObservation: 'Rotate old items behind new item.',
      oneLiner: 'Capture sz, push(x), rotate sz times.',
      formula: 'for (sz--) q.push(q.front()), q.pop();',
      trap: 'Rotating after including x in sz leaves order unchanged!',
    },
  },
  'sq-03': {
    constraints: 'Use only standard stack ops. Follow-up: amortized O(1)!',
    thinking: {
      observeFirst: 'Reversing LIFO twice (inStack -> outStack) restores FIFO order!',
      hints: ['Transfer inStack -> outStack ONLY when outStack is empty!'],
    },
    brute: {
      overview: 'Pour all items back and forth on every single push.',
      steps: ['Costs O(n) every single push!'],
      code: `// Naive double-pour on every push costs O(n) per push — lazy transfer achieves O(1) amortized!`,
      lineByLine: [['Note', 'Lazy transfer touches each element at most 3 times total.']],
      dryRun: { headers: ['Op', 'Cost'], rows: [['naive push', 'O(n)']], finalOutput: 'Suboptimal' },
      time: 'O(n) push',
      space: 'O(n)',
      whySlow: 'Moves already-reversed items repeatedly.',
    },
    optimal: {
      name: 'Lazy Two-Stack Queue',
      discovery: 'Only pour inStack into outStack when outStack is completely empty!',
      steps: ['push -> inStack.push.', 'shift() transfers only if outStack.empty().', 'pop/peek read outStack.'],
      code: `class MyQueue {
    stack<int> in, out;
    void shift() {
        if (out.empty()) {
            while (!in.empty()) {
                out.push(in.top());
                in.pop();
            }
        }
    }
public:
    void push(int x) { in.push(x); }
    int pop() { shift(); int v = out.top(); out.pop(); return v; }
    int peek() { shift(); return out.top(); }
    bool empty() const { return in.empty() && out.empty(); }
};`,
      lineByLine: [['Line 4', 'Critical guard! Pouring while out non-empty ruins FIFO order.']],
      dryRun: { headers: ['Op', 'in', 'out'], rows: [['push(1,2)', '[1,2]', '[]'], ['peek()', '[]', '[2,1] -> 1'], ['pop()', '[]', '[2] -> 1']], finalOutput: '1' },
      time: 'O(1) amortized',
      space: 'O(n)',
    },
    edgeCases: ['Interleaved pushes and pops while outStack still has older items!'],
    interview: {
      script: 'Each element is pushed to `in` once, moved to `out` at most once, and popped once — giving strictly O(1) amortized time per operation.',
      followUps: ['Prove amortized O(1) using aggregate analysis.'],
      whenNotToUse: 'Strict real-time systems needing worst-case O(1) per single call.',
    },
    remember: {
      coreObservation: 'Double LIFO = FIFO.',
      oneLiner: 'Pour in->out ONLY when out is empty.',
      formula: 'if (out.empty()) transfer()',
      trap: 'Forgetting the if (out.empty()) check.',
    },
  },
  'sq-04': {
    constraints: 'push, pop, top, getMin must ALL run in O(1) time!',
    thinking: {
      observeFirst: 'Store the running minimum alongside EVERY element on the stack!',
      hints: ['A single int minVal breaks the moment the min gets popped.', 'Use stack<pair<int,int>> storing {val, minSoFar}.'],
    },
    brute: {
      overview: 'Scan the entire stack to find min on every getMin().',
      steps: ['Takes O(n) per getMin().'],
      code: `// Scanning stack on getMin violates the strict O(1) requirement!`,
      lineByLine: [['Note', 'Snapshot min per level fixes getMin in O(1).']],
      dryRun: { headers: ['getMin()'], rows: [['scan', 'O(n)']], finalOutput: 'Too slow' },
      time: 'O(n) getMin',
      space: 'O(n)',
      whySlow: 'Violates O(1) contract.',
    },
    optimal: {
      name: 'Snapshot Pair Min Stack',
      discovery: 'Every stack frame remembers min(x, prevMin) automatically.',
      steps: ['push(x): minVal = empty ? x : min(x, st.top().second).', 'getMin(): return st.top().second.'],
      code: `class MinStack {
    stack<pair<int, int>> st;
public:
    void push(int val) {
        int mn = st.empty() ? val : min(val, st.top().second);
        st.push({val, mn});
    }
    void pop() { st.pop(); }
    int top() const { return st.top().first; }
    int getMin() const { return st.top().second; }
};`,
      lineByLine: [['Lines 5-6', 'Immune to duplicate minimums unlike careless 2-stack implementations!']],
      dryRun: { headers: ['Op', 'Top Pair', 'getMin'], rows: [['push(-2)', '(-2,-2)', '-2'], ['push(0)', '(0,-2)', '-2'], ['push(-3)', '(-3,-3)', '-3'], ['pop()', '(0,-2)', '-2']], finalOutput: '-2' },
      time: 'O(1) all ops',
      space: 'O(n)',
    },
    edgeCases: ['Duplicate minimum values pushed and popped.', 'Negative numbers and INT_MIN.'],
    interview: {
      script: 'Storing {val, minSoFar} per frame keeps every operation strictly O(1) and naturally handles duplicate minimum pops without bugs.',
      followUps: ['O(1) extra space math encoding trick (2*x - minVal).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Minimum state is scoped strictly to stack depth.',
      oneLiner: 'Push {val, min(val, top.min)}.',
      formula: 'getMin() = st.top().second',
      trap: 'Using < instead of <= when maintaining a separate sparse minStack.',
    },
  },
  'sq-05': {
    constraints: 'Distinct integers, nums1 is subset of nums2, len <= 1000.',
    thinking: {
      observeFirst: 'Wait inside a decreasing monotonic stack until a strictly larger value arrives!',
      hints: ['Scan nums2 once building nextGreater map via monotonic stack.', 'Answer nums1 queries in O(1) each from map.'],
    },
    brute: {
      overview: 'Find q in nums2 and scan rightward for first bigger element.',
      steps: ['Nested loops -> O(n × m).'],
      code: `vector<int> nextGreaterBrute(const vector<int>& a, const vector<int>& b) {
    vector<int> out;
    for (int x : a) {
        int i = 0; while (b[i] != x) ++i;
        int ans = -1;
        for (int j = i + 1; j < static_cast<int>(b.size()); ++j)
            if (b[j] > x) { ans = b[j]; break; }
        out.push_back(ans);
    }
    return out;
}`,
      lineByLine: [['Line 7', 'Rescans right side repeatedly.']],
      dryRun: { headers: ['q', 'Next >'], rows: [['4', '-1'], ['1', '3'], ['2', '-1']], finalOutput: '[-1,3,-1]' },
      time: 'O(n × m)',
      space: 'O(1)',
      whySlow: 'Quadratic scanning on right subarrays.',
    },
    optimal: {
      name: 'Monotonic Decreasing Stack + Map',
      discovery: 'Every element is pushed once and popped at most once -> O(n + m)!',
      steps: ['Scan x in nums2.', 'While st not empty and x > st.top(): mp[pop] = x.', 'Push x. Lookup nums1 in mp.'],
      code: `vector<int> nextGreaterElement(const vector<int>& nums1, const vector<int>& nums2) {
    unordered_map<int, int> ng;
    stack<int> st;
    for (int x : nums2) {
        while (!st.empty() && x > st.top()) {
            ng[st.top()] = x;
            st.pop();
        }
        st.push(x);
    }
    vector<int> out;
    for (int x : nums1) out.push_back(ng.count(x) ? ng[x] : -1);
    return out;
}`,
      lineByLine: [['Line 5', 'Popped items immediately learn their first greater right neighbor!']],
      dryRun: { headers: ['x', 'Popped -> x', 'Stack'], rows: [['1', '-', '1'], ['3', '1→3', '3'], ['4', '3→4', '4'], ['2', '-', '4,2']], finalOutput: '[-1,3,-1]' },
      time: 'O(n + m)',
      space: 'O(n)',
    },
    edgeCases: ['Elements left on stack default to -1.', 'Strictly decreasing nums2 -> all -1.'],
    interview: {
      script: 'A monotonic decreasing stack stores unresolved values. Each newcomer pops and resolves every smaller value in amortized O(1), yielding O(n+m) total.',
      followUps: ['Next Greater Element II (circular array — loop 0..2n-1!).'],
      whenNotToUse: 'If duplicates exist, store INDICES instead of values.',
    },
    remember: {
      coreObservation: 'First greater right = monotonic decreasing stack.',
      oneLiner: 'While x > top: map[top] = x, pop; push x.',
      formula: 'Each element: 1 push + ≤1 pop = O(n)',
      trap: 'Assuming leftover stack items have a next greater (they are -1!).',
    },
  },
  'sq-06': {
    constraints: '1 <= n <= 10⁵, temperatures[i] in [30, 100].',
    thinking: {
      observeFirst: 'Push INDICES (not values!) onto the decreasing monotonic stack so distance is just i - prevIdx!',
      hints: ['When temps[i] > temps[st.top()], pop prevIdx and set ans[prevIdx] = i - prevIdx.'],
    },
    brute: {
      overview: 'For each day i, scan right until finding a strictly warmer day j.',
      steps: ['Store j - i on first warmer day.'],
      code: `vector<int> dailyTempsBrute(const vector<int>& t) {
    int n = t.size();
    vector<int> ans(n, 0);
    for (int i = 0; i < n; ++i)
        for (int j = i + 1; j < n; ++j)
            if (t[j] > t[i]) { ans[i] = j - i; break; }
    return ans;
}`,
      lineByLine: [['Line 6', 'Breaks on first strictly warmer temperature.']],
      dryRun: { headers: ['Day', 'Wait'], rows: [['2 (75°)', '4 (Day 6: 76°)']], finalOutput: '[1,1,4,2,1,1,0,0]' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'TLE on 10⁵ decreasing temperatures.',
    },
    optimal: {
      name: 'Monotonic Stack of Indices',
      discovery: 'Index stack gives BOTH value lookup and day distance in O(1).',
      steps: ['ans(n, 0), stack<int> st.', 'While temps[i] > temps[st.top()]: pop idx, ans[idx] = i - idx.', 'st.push(i).'],
      code: `vector<int> dailyTemperatures(const vector<int>& temps) {
    int n = temps.size();
    vector<int> ans(n, 0);
    stack<int> st;
    for (int i = 0; i < n; ++i) {
        while (!st.empty() && temps[i] > temps[st.top()]) {
            int idx = st.top(); st.pop();
            ans[idx] = i - idx;
        }
        st.push(i);
    }
    return ans;
}`,
      lineByLine: [['Line 6', 'Use strict > (equal temperature does NOT count as warmer!).']],
      dryRun: { headers: ['i', 'temp', 'Resolved', 'Stack'], rows: [['0', '73', '-', '0'], ['1', '74', 'ans[0]=1', '1'], ['6', '76', 'ans[5]=1,4=2,3=3,2=4', '6']], finalOutput: '[1,1,4,2,1,1,0,0]' },
      time: 'O(n)',
      space: 'O(n)',
    },
    edgeCases: ['Strictly decreasing temps -> all 0s.', 'Equal temps -> must wait for STRICTLY higher.'],
    interview: {
      script: 'Storing unresolved indices in a decreasing monotonic stack resolves every day’s waiting time in one O(n) pass.',
      followUps: ['O(1) extra space backward jump trick using ans[] itself!'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Need distance? Push INDICES, not values!',
      oneLiner: 'ans[popped] = i - popped when temps[i] > temps[top].',
      formula: 'distance = i - prevIdx',
      trap: 'Using >= instead of strictly >.',
    },
  },
  'sq-07': {
    constraints: '1 <= n <= 10⁵, 0 <= heights[i] <= 10⁴.',
    thinking: {
      observeFirst: 'For each bar h, its max rectangle stretches between previous smaller left and next smaller right!',
      hints: ['Use monotonic INCREASING stack of indices.', 'When shorter bar i arrives, popped bar’s width = st.empty() ? i : i - st.top() - 1!', 'Loop through i == n with sentinel height 0 to flush remaining bars!'],
    },
    brute: {
      overview: 'Expand left and right from every bar i while neighbor >= heights[i].',
      steps: ['O(n²) expansion across bars.'],
      code: `int largestRectBrute(const vector<int>& h) {
    int n = h.size(), best = 0;
    for (int i = 0; i < n; ++i) {
        int l = i, r = i;
        while (l > 0 && h[l - 1] >= h[i]) --l;
        while (r + 1 < n && h[r + 1] >= h[i]) ++r;
        best = max(best, h[i] * (r - l + 1));
    }
    return best;
}`,
      lineByLine: [['Lines 5-6', 'Scans outward per bar.']],
      dryRun: { headers: ['Bar 5', 'Width'], rows: [['h=5', '2 -> area 10']], finalOutput: '10' },
      time: 'O(n²)',
      space: 'O(1)',
      whySlow: 'Times out on flat arrays of 10⁵ identical bars.',
    },
    optimal: {
      name: 'Monotonic Increasing Stack + Sentinel',
      discovery: 'One pass finds exact left & right boundaries simultaneously for every popped bar.',
      steps: ['Loop i = 0..n (height 0 at i==n).', 'Pop taller bars computing width = st.empty() ? i : i - st.top() - 1.', 'Push i.'],
      code: `int largestRectangleArea(const vector<int>& heights) {
    int n = heights.size(), maxArea = 0;
    stack<int> st;
    for (int i = 0; i <= n; ++i) {
        int currH = (i == n) ? 0 : heights[i];
        while (!st.empty() && currH < heights[st.top()]) {
            int h = heights[st.top()]; st.pop();
            int w = st.empty() ? i : i - st.top() - 1;
            maxArea = max(maxArea, h * w);
        }
        st.push(i);
    }
    return maxArea;
}`,
      lineByLine: [['Line 5', 'Sentinel 0 forces all remaining bars to pop cleanly.'], ['Line 8', 'If stack becomes empty, bar spans all the way from index 0 -> width i!']],
      dryRun: { headers: ['i', 'Popped h', 'width', 'Area', 'max'], rows: [['2(1)', '2', '1', '2', '2'], ['4(2)', '6', '1', '6', '6'], ['4(2)', '5', '2', '10', '10']], finalOutput: '10' },
      time: 'O(n)',
      space: 'O(n)',
    },
    edgeCases: ['Single bar [5] -> 5.', 'All zeroes -> 0.', 'Strictly increasing [1,2,3,4] -> sentinel flushes correctly.'],
    interview: {
      script: 'An increasing monotonic stack discovers both the previous smaller (new top) and next smaller (current i) in one O(n) pass. Adding a virtual height-0 sentinel at i==n handles cleanup cleanly.',
      followUps: ['Maximal Rectangle in 2D binary matrix (apply this per row!).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Pop reveals BOTH left and right boundaries immediately!',
      oneLiner: 'w = st.empty() ? i : i - st.top() - 1; sentinel 0 at i == n.',
      formula: 'area = h * (st.empty() ? i : i - st.top() - 1)',
      trap: 'Forgetting i <= n sentinel leaves taller bars unpopped!',
    },
  },
  'sq-08': {
    constraints: '1 <= tokens.size() <= 10⁴, valid RPN, division truncates toward zero.',
    thinking: {
      observeFirst: 'Postfix operators always apply to the TWO most recent operands -> Stack!',
      hints: ['First popped value is RIGHT operand b; second popped is LEFT operand a!'],
    },
    brute: {
      overview: 'Repeatedly replace triplets (a, b, op) in vector until size 1.',
      steps: ['Erasing inside vector costs O(n²).'],
      code: `// Vector erasing wastes O(n²); stack evaluates strictly in O(n)!`,
      lineByLine: [['Note', 'Postfix was literally invented for stack machines.']],
      dryRun: { headers: ['Tokens'], rows: [['2 1 + 3 * -> 9']], finalOutput: '9' },
      time: 'O(n²)',
      space: 'O(n)',
      whySlow: 'Unnecessary shifts inside array.',
    },
    optimal: {
      name: 'Operand Stack Evaluator',
      discovery: 'Single left-to-right sweep pushing numbers and reducing operators in O(1).',
      steps: ['If operator: pop b, pop a, push apply(a, op, b).', 'Else push stoi(token).'],
      code: `int evalRPN(const vector<string>& tokens) {
    stack<long long> st;
    for (const string& t : tokens) {
        if (t == "+" || t == "-" || t == "*" || t == "/") {
            long long b = st.top(); st.pop();
            long long a = st.top(); st.pop();
            if (t == "+") st.push(a + b);
            else if (t == "-") st.push(a - b);
            else if (t == "*") st.push(a * b);
            else st.push(a / b);
        } else {
            st.push(stoll(t));
        }
    }
    return static_cast<int>(st.top());
}`,
      lineByLine: [['Line 4', 'Explicit string comparison handles negative numbers like "-11" safely!'], ['Lines 5-6', 'Pop b FIRST, then a!']],
      dryRun: { headers: ['tok', 'Stack'], rows: [['2', '[2]'], ['1', '[2,1]'], ['+', '[3]'], ['3', '[3,3]'], ['*', '[9]']], finalOutput: '9' },
      time: 'O(n)',
      space: 'O(n)',
    },
    edgeCases: ['Negative numbers like "-4".', 'Division truncating toward zero (C++ integer / does this natively!).'],
    interview: {
      script: 'Scanning tokens left-to-right with a stack of long long operands handles order sensitivity (a op b) and negative tokens cleanly in O(n)/O(n).',
      followUps: ['Basic Calculator (infix with parentheses).'],
      whenNotToUse: 'Infix needs Shunting Yard / precedence parsing first.',
    },
    remember: {
      coreObservation: 'First pop = b (right); second pop = a (left).',
      oneLiner: 'Match exact operator strings; pop b, pop a, push a op b.',
      formula: 'b = pop(); a = pop(); push(a op b);',
      trap: 'Checking isdigit(t[0]) misclassifies "-11" as subtraction!',
    },
  },
  'sq-09': {
    constraints: 'At most 10⁴ calls to next(price).',
    thinking: {
      observeFirst: 'Store {price, span} pairs so popping smaller days transfers their whole streak in O(1)!',
      hints: ['Start span = 1.', 'While st.top().first <= price: span += st.top().second; st.pop().'],
    },
    brute: {
      overview: 'Store all prices in a vector and walk backward every call.',
      steps: ['O(n) per query -> O(n²) total!'],
      code: `// Walking backward on every quote degrades to O(n²) on increasing prices!`,
      lineByLine: [['Note', 'Span compression makes each day push/pop once.']],
      dryRun: { headers: ['Price', 'Span'], rows: [['85', '6']], finalOutput: '6' },
      time: 'O(n) per call',
      space: 'O(n)',
      whySlow: 'Re-scans popped smaller days repeatedly.',
    },
    optimal: {
      name: 'Compressed Monotonic Stack',
      discovery: 'Accumulate popped spans directly into today’s span -> amortized O(1)!',
      steps: ['stack<pair<int,int>> st.', 'While top.price <= price: span += pop.span.', 'Push {price, span}; return span.'],
      code: `class StockSpanner {
    stack<pair<int, int>> st; // {price, span}
public:
    int next(int price) {
        int span = 1;
        while (!st.empty() && st.top().first <= price) {
            span += st.top().second;
            st.pop();
        }
        st.push({price, span});
        return span;
    }
};`,
      lineByLine: [['Line 6', 'Use <= because equal previous prices DO count in span!']],
      dryRun: { headers: ['price', 'span', 'Stack'], rows: [['100', '1', '(100,1)'], ['80', '1', '(100,1),(80,1)'], ['70', '2', '...(70,2)'], ['85', '6', '(100,1),(85,6)']], finalOutput: '6' },
      time: 'O(1) amortized',
      space: 'O(n)',
    },
    edgeCases: ['Equal consecutive prices like 50, 50, 50 -> spans 1, 2, 3.'],
    interview: {
      script: 'Compressing popped days into {price, span} pairs ensures every quote enters and leaves the stack at most once — amortized O(1) per call.',
      followUps: ['Compare with offline Daily Temperatures.'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Absorb popped spans instead of rescanning!',
      oneLiner: 'while (top.p <= price) span += pop().s; push({price, span}).',
      formula: '<= (equal prices count!)',
      trap: 'Using strict < instead of <=.',
    },
  },
  'sq-10': {
    constraints: '1 <= k <= n <= 10⁵, required O(n) time!',
    thinking: {
      observeFirst: 'Older elements smaller than the newcomer can NEVER become max again!',
      hints: ['Max-Heap takes O(n log n).', 'Use a deque storing indices in decreasing value order: drop expired front, drop weaker back!'],
    },
    brute: {
      overview: 'Scan k elements for every window.',
      steps: ['O(n × k) nested loop.'],
      code: `// O(n*k) times out for n=10^5, k=50000!`,
      lineByLine: [['Note', 'Monotonic deque cuts O(n*k) straight to O(n).']],
      dryRun: { headers: ['Window', 'Max'], rows: [['[1,3,-1]', '3'], ['[5,3,6]', '6']], finalOutput: '[3,3,5,5,6,7]' },
      time: 'O(n × k)',
      space: 'O(1)',
      whySlow: 'Re-scans k-1 elements each step.',
    },
    optimal: {
      name: 'Monotonic Decreasing Deque',
      discovery: 'Front always holds current window maximum in O(1)!',
      steps: ['Pop expired front (<= i - k).', 'Pop weaker back (<= nums[i]).', 'Push i; record nums[dq.front()] once i >= k - 1.'],
      code: `vector<int> maxSlidingWindow(const vector<int>& nums, int k) {
    deque<int> dq;
    vector<int> out;
    for (int i = 0; i < static_cast<int>(nums.size()); ++i) {
        if (!dq.empty() && dq.front() <= i - k) dq.pop_front();
        while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();
        dq.push_back(i);
        if (i >= k - 1) out.push_back(nums[dq.front()]);
    }
    return out;
}`,
      lineByLine: [['Line 5', 'Stores indices so expiration check i - k is exact!'], ['Line 6', 'while (not if!) clears every beaten weaker element.']],
      dryRun: { headers: ['i', 'nums[i]', 'dq vals', 'Added'], rows: [['2', '-1', '3,-1', '3'], ['3', '-3', '3,-1,-3', '3'], ['4', '5', '5', '5'], ['7', '7', '7', '7']], finalOutput: '[3,3,5,5,6,7]' },
      time: 'O(n)',
      space: 'O(k)',
    },
    edgeCases: ['k == 1 -> returns copy of nums.', 'k == n -> single max element.'],
    interview: {
      script: 'A monotonic decreasing deque of indices evicts out-of-window fronts and smaller backs. Every element enters and leaves the deque at most once — true O(n) time and O(k) space.',
      followUps: ['Shortest Subarray with Sum at Least K (prefix sums + monotonic deque).'],
      whenNotToUse: 'If window size changes arbitrarily with median queries, use two heaps/multiset.',
    },
    remember: {
      coreObservation: 'Weaker older items are permanently useless!',
      oneLiner: 'Drop expired front, pop weaker back, push i, read front.',
      formula: 'expired iff dq.front() <= i - k',
      trap: 'Storing values instead of indices.',
    },
  },
}
