import { makeStep } from './stepHelper.js'

/* 61. Valid Parentheses */
export function traceValidParentheses() {
  const s = '({[]})'.split('')
  const match = { ')': '(', ']': '[', '}': '{' }
  const st = []
  const steps = []

  for (let i = 0; i < s.length; i += 1) {
    const ch = s[i]
    if (!match[ch]) {
      st.push(ch)
      steps.push(
        makeStep({
          title: `Push opening '${ch}'`,
          what: `'${ch}' is an opening bracket → push onto Stack.`,
          why: 'Most recent opener must close first (LIFO).',
          changed: `stack = [${st.join(' ')}]`,
          observe: 'Stack grows vertically from bottom to top.',
          next: 'Read next bracket.',
          vars: { i, ch, action: 'PUSH', size: st.length },
          state: { renderer: 'stackQueue', mode: 'stack', input: s, activeIdx: i, container: [...st] },
        })
      )
    } else {
      const top = st.pop()
      steps.push(
        makeStep({
          title: `Match '${top}' with '${ch}' → Pop!`,
          what: `Top '${top}' matches closing '${ch}'! Pop it.`,
          why: 'Proper nesting verified!',
          changed: `stack = [${st.join(' ')}]`,
          observe: 'Stack shrinks cleanly.',
          next: i < s.length - 1 ? 'Next char.' : 'Stack empty → VALID!',
          vars: { i, ch, popped: top, action: 'POP', size: st.length },
          state: { renderer: 'stackQueue', mode: 'stack', input: s, activeIdx: i, container: [...st] },
        })
      )
    }
  }
  return { inputLabel: 's = "({[]})"', steps }
}

/* 62. Stack Using Queues */
export function traceStackViaQueue() {
  const steps = [
    makeStep({ title: 'push(1)', what: 'Push 1 to back of queue.', why: 'Single element is already front.', changed: 'q = [1]', observe: 'Front = 1.', next: 'push(2).', vars: { op: 'push(1)', top: 1 }, state: { renderer: 'stackQueue', mode: 'queue', input: ['push 1', 'push 2', 'top', 'pop'], activeIdx: 0, container: [1] } }),
    makeStep({ title: 'push(2) + rotate 1 old item', what: 'Enqueue 2 → [1,2], rotate front 1 to back → [2,1]!', why: 'Newest item now sits at queue front = stack top!', changed: 'q = [2, 1]', observe: 'Front holds LIFO top (2).', next: 'pop().', vars: { op: 'push(2)', top: 2 }, state: { renderer: 'stackQueue', mode: 'queue', input: ['push 1', 'push 2', 'top', 'pop'], activeIdx: 1, container: [2, 1] } }),
    makeStep({ title: 'pop() → returns 2 in O(1)!', what: 'Pop front item (2) directly.', why: 'LIFO order achieved using FIFO queue rotation.', changed: 'q = [1], returned = 2', observe: 'Remaining front is 1.', next: 'Done!', vars: { op: 'pop()', returned: 2 }, state: { renderer: 'stackQueue', mode: 'queue', input: ['push 1', 'push 2', 'top', 'pop'], activeIdx: 3, container: [1] } }),
  ]
  return { inputLabel: 'push(1), push(2), top(), pop()', steps }
}

/* 63. Queue Using Stacks */
export function traceQueueViaStacks() {
  const steps = [
    makeStep({ title: 'push(1), push(2) into inStack', what: 'Push items lazily to inStack → [1, 2].', why: 'Push is always O(1).', changed: 'in=[1,2], out=[]', observe: 'Oldest item 1 is buried at bottom of inStack.', next: 'pop() triggers transfer!', vars: { op: 'push', inSize: 2, outSize: 0 }, state: { renderer: 'stackQueue', mode: 'stack', input: ['push 1', 'push 2', 'pop'], activeIdx: 1, container: [1, 2] } }),
    makeStep({ title: 'Pour inStack → outStack (reverses!)', what: 'Pop 2, then 1 into outStack → [2, 1] (1 on top!).', why: 'Double LIFO reversal equals FIFO!', changed: 'in=[], out=[2,1]', observe: 'Oldest item 1 now sits right at top!', next: 'Pop top of outStack.', vars: { op: 'transfer', inSize: 0, outSize: 2 }, state: { renderer: 'stackQueue', mode: 'stack', input: ['push 1', 'push 2', 'pop'], activeIdx: 2, container: [2, 1] } }),
    makeStep({ title: 'pop() → returns 1 (FIFO!)', what: 'Pop top of outStack = 1!', why: 'Amortized O(1) per element.', changed: 'returned=1, out=[2]', observe: '2 is next in line.', next: 'Done!', vars: { op: 'pop()', returned: 1 }, state: { renderer: 'stackQueue', mode: 'stack', input: ['push 1', 'push 2', 'pop'], activeIdx: 2, container: [2] } }),
  ]
  return { inputLabel: 'push(1), push(2), pop()', steps }
}

/* 64. Min Stack */
export function traceMinStack() {
  const ops = [
    { label: 'push(-2)', stack: ['(-2 | min:-2)'], min: -2 },
    { label: 'push(0)', stack: ['(-2 | min:-2)', '(0 | min:-2)'], min: -2 },
    { label: 'push(-3)', stack: ['(-2 | min:-2)', '(0 | min:-2)', '(-3 | min:-3)'], min: -3 },
    { label: 'pop()', stack: ['(-2 | min:-2)', '(0 | min:-2)'], min: -2 },
  ]
  return {
    inputLabel: 'push(-2), push(0), push(-3), getMin(), pop(), getMin()',
    steps: ops.map((o, i) =>
      makeStep({
        title: `${o.label} → getMin() = ${o.min}`,
        what: `Each entry stores (val | minSoFar). Current O(1) min is ${o.min}.`,
        why: 'Popping automatically uncovers the previous minimum snapshot!',
        changed: `getMin() = ${o.min}`,
        observe: 'Top snapshot always gives instant O(1) min.',
        next: i < ops.length - 1 ? `Next: ${ops[i + 1].label}` : 'Complete!',
        vars: { op: o.label, getMin: o.min },
        state: { renderer: 'stackQueue', mode: 'stack', input: ops.map((x) => x.label), activeIdx: i, container: o.stack },
      })
    ),
  }
}

/* 65. Next Greater Element I */
export function traceNextGreater() {
  const nums = [2, 1, 2, 4, 3]
  const st = []
  const ans = Array(nums.length).fill(-1)
  const steps = []

  for (let i = 0; i < nums.length; i += 1) {
    while (st.length && nums[i] > nums[st[st.length - 1]]) {
      const idx = st.pop()
      ans[idx] = nums[i]
      steps.push(
        makeStep({
          title: `${nums[i]} beats waiting ${nums[idx]} (idx ${idx})!`,
          what: `Pop idx ${idx} and record ans[${idx}] = ${nums[i]}.`,
          why: 'First bigger newcomer resolves every smaller waiting element on stack.',
          changed: `ans[${idx}] = ${nums[i]}`,
          observe: `Answers so far: [${ans.join(', ')}].`,
          next: 'Check remaining stack top.',
          vars: { i, curr: nums[i], resolvedIdx: idx, ans: `[${ans.join(',')}]` },
          state: { renderer: 'stackQueue', mode: 'stack', input: nums, activeIdx: i, container: st.map((k) => nums[k]) },
        })
      )
    }
    st.push(i)
    steps.push(
      makeStep({
        title: `Push ${nums[i]} (idx ${i}) to monotonic stack`,
        what: `Waiting stack holds decreasing values: [${st.map((k) => nums[k]).join(', ')}].`,
        why: 'Waits until a strictly larger value arrives on the right.',
        changed: `push(${nums[i]})`,
        observe: 'Stack stays strictly decreasing bottom→top!',
        next: i < nums.length - 1 ? `Scan index ${i + 1}.` : `Done! [${ans.join(', ')}].`,
        vars: { i, curr: nums[i], stackSize: st.length, ans: `[${ans.join(',')}]` },
        state: { renderer: 'stackQueue', mode: 'stack', input: nums, activeIdx: i, container: st.map((k) => nums[k]) },
      })
    )
  }
  return { inputLabel: 'nums = [2, 1, 2, 4, 3]', steps }
}

/* 66. Daily Temperatures */
export function traceDailyTemperatures() {
  const temps = [73, 74, 75, 71, 69, 72, 76, 73]
  const st = []
  const ans = Array(temps.length).fill(0)
  const steps = []

  for (let i = 0; i < temps.length; i += 1) {
    while (st.length && temps[i] > temps[st[st.length - 1]]) {
      const prev = st.pop()
      ans[prev] = i - prev
      steps.push(
        makeStep({
          title: `Day ${i} (${temps[i]}°) warms Day ${prev} (${temps[prev]}°)!`,
          what: `Pop idx ${prev}; wait = ${i} - ${prev} = ${ans[prev]} day(s).`,
          why: 'Storing INDICES lets us read temps AND subtract distances in O(1)!',
          changed: `ans[${prev}] = ${ans[prev]}`,
          observe: `Wait array: [${ans.join(', ')}].`,
          next: 'Continue popping cooler days.',
          vars: { day: i, temp: temps[i], wait: ans[prev] },
          state: { renderer: 'stackQueue', mode: 'stack', input: temps, activeIdx: i, container: st.map((k) => `d${k}:${temps[k]}°`) },
        })
      )
    }
    st.push(i)
    steps.push(
      makeStep({
        title: `Push Day ${i} (${temps[i]}°)`,
        what: `Waiting for a warmer day ahead.`,
        why: 'Every index is pushed once & popped at most once → O(n).',
        changed: `push d${i}`,
        observe: 'Temperatures decrease from bottom to top.',
        next: i < temps.length - 1 ? `Check Day ${i + 1}.` : `Done! [${ans.join(', ')}].`,
        vars: { day: i, temp: temps[i], waiting: st.length },
        state: { renderer: 'stackQueue', mode: 'stack', input: temps, activeIdx: i, container: st.map((k) => `d${k}:${temps[k]}°`) },
      })
    )
  }
  return { inputLabel: 'temperatures = [73,74,75,71,69,72,76,73]', steps }
}

/* 67. Largest Rectangle in Histogram */
export function traceHistogram() {
  const heights = [2, 1, 5, 6, 2, 3]
  const st = []
  let maxArea = 0
  const steps = []

  for (let i = 0; i <= heights.length; i += 1) {
    const h = i === heights.length ? 0 : heights[i]
    while (st.length && h < heights[st[st.length - 1]]) {
      const topIdx = st.pop()
      const barH = heights[topIdx]
      const width = st.length === 0 ? i : i - st[st.length - 1] - 1
      const area = barH * width
      maxArea = Math.max(maxArea, area)
      steps.push(
        makeStep({
          title: `Pop bar h=${barH} → width=${width}, area=${area}!`,
          what: `Shorter bar (${h}) caps right edge at ${i}; new stack top sets left edge!`,
          why: 'Sentinel 0 bar at the end forces every leftover bar to compute its max area.',
          changed: `area=${area}, maxArea=${maxArea}`,
          observe: `Best rectangle area so far = ${maxArea}.`,
          next: 'Check next bar on stack.',
          vars: { i, barH, width, area, maxArea },
          state: { renderer: 'array', items: heights, mode: 'bars', pointers: { i: Math.min(i, heights.length - 1) }, found: [topIdx] },
        })
      )
    }
    st.push(i)
  }
  return { inputLabel: 'heights = [2, 1, 5, 6, 2, 3] (ans = 10)', steps }
}

/* 68. Evaluate Reverse Polish Notation */
export function traceRPN() {
  const tokens = ['2', '1', '+', '3', '*']
  const st = []
  const steps = []
  for (let i = 0; i < tokens.length; i += 1) {
    const t = tokens[i]
    if (['+', '-', '*', '/'].includes(t)) {
      const b = st.pop()
      const a = st.pop()
      const res = t === '+' ? a + b : t === '-' ? a - b : t === '*' ? a * b : Math.trunc(a / b)
      st.push(res)
      steps.push(makeStep({ title: `Compute ${a} ${t} ${b} = ${res}`, what: `Popped b=${b} (first!) and a=${a} (second!). Pushed ${res}.`, why: 'Order matters for subtraction and division!', changed: `stack = [${st.join(', ')}]`, observe: 'Result sits ready on top.', next: 'Next token.', vars: { token: t, a, b, res }, state: { renderer: 'stackQueue', mode: 'stack', input: tokens, activeIdx: i, container: [...st] } }))
    } else {
      st.push(Number(t))
      steps.push(makeStep({ title: `Push operand ${t}`, what: `Pushed number ${t} onto operand stack.`, why: 'Waits for its operator.', changed: `stack = [${st.join(', ')}]`, observe: 'Stack grows.', next: 'Next token.', vars: { token: t, top: t }, state: { renderer: 'stackQueue', mode: 'stack', input: tokens, activeIdx: i, container: [...st] } }))
    }
  }
  return { inputLabel: '["2", "1", "+", "3", "*"] = 9', steps }
}

/* 69. Online Stock Span */
export function traceStockSpan() {
  const prices = [100, 80, 60, 70, 60, 75, 85]
  const st = []
  const steps = []
  for (let i = 0; i < prices.length; i += 1) {
    let span = 1
    while (st.length && st[st.length - 1].p <= prices[i]) {
      span += st.pop().s
    }
    st.push({ p: prices[i], s: span })
    steps.push(
      makeStep({
        title: `Price ${prices[i]} → Span = ${span}`,
        what: `Absorbed spans of all popped smaller/equal previous days.`,
        why: 'Compressing popped runs gives amortized O(1) per day!',
        changed: `push (${prices[i]}, span:${span})`,
        observe: `Compressed stack has ${st.length} items.`,
        next: i < prices.length - 1 ? 'Next streaming price.' : 'Done!',
        vars: { price: prices[i], span, stackLen: st.length },
        state: { renderer: 'stackQueue', mode: 'stack', input: prices, activeIdx: i, container: st.map((x) => `${x.p} (×${x.s})`) },
      })
    )
  }
  return { inputLabel: 'prices = [100,80,60,70,60,75,85]', steps }
}

/* 70. Sliding Window Maximum — Deque */
export function traceSlidingWindowMax() {
  const nums = [1, 3, -1, -3, 5, 3, 6, 7]
  const k = 3
  const dq = []
  const out = []
  const steps = []

  for (let i = 0; i < nums.length; i += 1) {
    if (dq.length && dq[0] <= i - k) dq.shift()
    while (dq.length && nums[dq[dq.length - 1]] <= nums[i]) dq.pop()
    dq.push(i)
    if (i >= k - 1) out.push(nums[dq[0]])
    steps.push(
      makeStep({
        title: i >= k - 1 ? `Window [${i - k + 1}..${i}] Max = ${nums[dq[0]]}` : `Warmup idx ${i} (${nums[i]})`,
        what: `Deque keeps indices in decreasing value order: [${dq.map((idx) => nums[idx]).join(', ')}].`,
        why: 'Drop expired from front, drop weaker from back → O(n) total!',
        changed: `dq = [${dq.map((idx) => nums[idx]).join(', ')}]`,
        observe: `Front ALWAYS holds window maximum! Output: [${out.join(', ')}].`,
        next: i < nums.length - 1 ? 'Slide window right.' : 'Complete!',
        vars: { i, max: i >= k - 1 ? nums[dq[0]] : '-', outLen: out.length },
        state: { renderer: 'stackQueue', mode: 'queue', input: nums, activeIdx: i, container: dq.map((idx) => `i${idx}:${nums[idx]}`) },
      })
    )
  }
  return { inputLabel: 'nums = [1,3,-1,-3,5,3,6,7], k = 3', steps }
}
