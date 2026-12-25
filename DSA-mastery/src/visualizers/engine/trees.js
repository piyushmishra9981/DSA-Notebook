import { makeStep } from './stepHelper.js'

const STD_TREE = [
  { id: 0, val: 4, x: 50, y: 16, left: 1, right: 2 },
  { id: 1, val: 2, x: 26, y: 48, left: 3, right: 4 },
  { id: 2, val: 6, x: 74, y: 48, left: 5, right: 6 },
  { id: 3, val: 1, x: 14, y: 80, left: null, right: null },
  { id: 4, val: 3, x: 38, y: 80, left: null, right: null },
  { id: 5, val: 5, x: 62, y: 80, left: null, right: null },
  { id: 6, val: 7, x: 86, y: 80, left: null, right: null },
]

function buildOrderSteps(order, modeName, ruleDesc, hinglish) {
  const out = []
  const steps = []
  for (let i = 0; i < order.length; i += 1) {
    const id = order[i]
    const node = STD_TREE[id]
    out.push(node.val)
    steps.push(
      makeStep({
        title: `${modeName}: Visit Node ${node.val}`,
        what: `Visited node ${node.val} following ${ruleDesc}.`,
        why: modeName === 'Inorder' ? 'Inorder on a BST outputs all values strictly sorted!' : `Standard ${modeName} order visits every node exactly once in O(n).`,
        changed: `output = [${out.join(', ')}]`,
        observe: `Amber node is active; green nodes are already visited.`,
        next: i < order.length - 1 ? `Next visit: Node ${STD_TREE[order[i + 1]].val}.` : `Done! [${out.join(', ')}].`,
        hinglish,
        vars: { order: modeName, step: `${i + 1}/${order.length}`, current: node.val, output: `[${out.join(',')}]` },
        state: {
          renderer: 'tree',
          nodes: STD_TREE,
          active: [id],
          visited: order.slice(0, i),
          footerText: `${modeName}: [${out.join(' → ')}]`,
        },
      })
    )
  }
  return steps
}

/* 79–81 Traversals */
export function traceInorder() {
  return {
    inputLabel: 'BST root=4 (Left → Root → Right)',
    steps: buildOrderSteps([3, 1, 4, 0, 5, 2, 6], 'Inorder', 'Left → Root → Right', 'Left jao, Root print karo, Right jao — BST mein hamesha sorted!'),
  }
}
export function tracePreorder() {
  return {
    inputLabel: 'BST root=4 (Root → Left → Right)',
    steps: buildOrderSteps([0, 1, 3, 4, 2, 5, 6], 'Preorder', 'Root → Left → Right', 'Pehle Root, phir Left subtree, phir Right subtree!'),
  }
}
export function tracePostorder() {
  return {
    inputLabel: 'BST root=4 (Left → Right → Root)',
    steps: buildOrderSteps([3, 4, 1, 5, 6, 2, 0], 'Postorder', 'Left → Right → Root', 'Dono bacche finish hone ke baad hi parent process karo!'),
  }
}

/* 82. Max Depth */
export function traceMaxDepth() {
  const order = [3, 4, 1, 5, 6, 2, 0]
  const heights = { 3: 1, 4: 1, 1: 2, 5: 1, 6: 1, 2: 2, 0: 3 }
  return {
    inputLabel: 'Balanced tree (depth = 3)',
    steps: order.map((id, idx) =>
      makeStep({
        title: `Compute height(${STD_TREE[id].val}) = ${heights[id]}`,
        what: `1 + max(leftHeight, rightHeight) = ${heights[id]}.`,
        why: 'Postorder computes children before returning height up to parent.',
        changed: `h(${STD_TREE[id].val}) = ${heights[id]}`,
        observe: 'Root returns final depth = 3.',
        next: idx < order.length - 1 ? 'Return height to parent.' : 'Done! Max Depth = 3.',
        vars: { node: STD_TREE[id].val, height: heights[id] },
        state: {
          renderer: 'tree',
          nodes: STD_TREE,
          active: [id],
          visited: order.slice(0, idx),
          labels: Object.fromEntries(order.slice(0, idx + 1).map((k) => [k, `h=${heights[k]}`])),
        },
      })
    ),
  }
}

/* 83. Invert Binary Tree */
export function traceInvertTree() {
  const orig = STD_TREE.map((n) => ({ ...n }))
  const swapped = orig.map((n) => ({ ...n, left: n.right, right: n.left, x: 100 - n.x }))
  return {
    inputLabel: 'Mirror swap left ↔ right at every node',
    steps: [
      makeStep({ title: 'Original Tree', what: 'Before mirroring: left values are smaller (1,2,3), right larger (5,6,7).', why: 'Swap children recursively at every node.', changed: 'Initial', observe: 'Observe left/right symmetry.', next: 'Swap children recursively.', vars: { stage: 'Original' }, state: { renderer: 'tree', nodes: orig, active: [0] } }),
      makeStep({ title: 'Mirrored / Inverted Tree!', what: 'Every node swapped its left and right subtrees.', why: 'Works cleanly in Preorder, Postorder, OR BFS.', changed: 'All subtrees mirrored', observe: '7,6,5 moved left and 3,2,1 moved right!', next: 'Return root.', vars: { stage: 'Inverted' }, state: { renderer: 'tree', nodes: swapped, visited: [0, 1, 2, 3, 4, 5, 6] } }),
    ],
  }
}

/* 84. Level Order Traversal (BFS) */
export function traceLevelOrder() {
  const levels = [[0], [1, 2], [3, 4, 5, 6]]
  const visited = []
  return {
    inputLabel: 'Queue BFS level-by-level snapshots',
    steps: levels.map((lvl, idx) => {
      const vals = lvl.map((id) => STD_TREE[id].val)
      const prev = [...visited]
      visited.push(...lvl)
      return makeStep({
        title: `Level ${idx}: [${vals.join(', ')}]`,
        what: `Snapshot queue size (${lvl.length}) pops the entire row together!`,
        why: 'Freezing q.size() separates levels without needing null markers.',
        changed: `level ${idx} = [${vals.join(', ')}]`,
        observe: `Amber nodes belong to exact Level ${idx}.`,
        next: idx < levels.length - 1 ? `Process Level ${idx + 1}.` : 'Done! 3 levels collected.',
        vars: { level: idx, qSize: lvl.length, values: `[${vals.join(',')}]` },
        state: { renderer: 'tree', nodes: STD_TREE, active: lvl, visited: prev, footerText: `Level ${idx}: [${vals.join(', ')}]` },
      })
    }),
  }
}

/* 85. Diameter */
export function traceDiameter() {
  return {
    inputLabel: 'Longest edge path = 4 edges (1→2→4→6→7)',
    steps: [
      makeStep({ title: 'Subtree Left Height = 2, Right Height = 2', what: 'At root (4), turning path = leftH + rightH = 2 + 2 = 4 edges!', why: 'Single postorder pass tracks global max diameter while returning heights.', changed: 'bestDiameter = 4', observe: 'Green path highlights diameter across root.', next: 'Return 1 + max(2,2) = 3 if parent existed.', vars: { node: 4, L: 2, R: 2, diameter: 4 }, state: { renderer: 'tree', nodes: STD_TREE, found: [3, 1, 0, 2, 6] } }),
    ],
  }
}

/* 86. Balanced Binary Tree */
export function traceBalancedTree() {
  return {
    inputLabel: 'Check |leftH - rightH| <= 1 at every node',
    steps: [
      makeStep({ title: 'Check node 2: |h(1)-h(3)| = |1-1| = 0 ✓', what: 'Balanced subtree returns height 2.', why: 'Return -1 sentinel immediately on imbalance.', changed: 'node 2 OK', observe: 'No subtree exceeds height diff 1.', next: 'Check root 4.', vars: { node: 2, diff: 0, balanced: 'true' }, state: { renderer: 'tree', nodes: STD_TREE, active: [1], visited: [3, 4] } }),
      makeStep({ title: 'Check root 4: |h(2)-h(6)| = |2-2| = 0 ✓', what: 'Returns 3 (!= -1) → Entire tree IS balanced!', why: 'O(n) single postorder pass avoids O(n²) recomputation.', changed: 'result = true', observe: 'All nodes turn green!', next: 'Done!', vars: { node: 4, diff: 0, balanced: 'true' }, state: { renderer: 'tree', nodes: STD_TREE, found: [0, 1, 2, 3, 4, 5, 6] } }),
    ],
  }
}

/* 87. Lowest Common Ancestor */
export function traceLCA() {
  return {
    inputLabel: 'Find LCA(p = 1, q = 3) → Node 2',
    steps: [
      makeStep({ title: 'Locate p=1 (left) and q=3 (right) under Node 2', what: 'Both left and right recursive calls under Node 2 return non-null!', why: 'First node where p and q split into different subtrees IS the LCA.', changed: 'LCA = Node 2', observe: 'Node 2 glows green as the split point.', next: 'Bubble Node 2 straight up to root.', vars: { p: 1, q: 3, leftHit: 1, rightHit: 3, LCA: 2 }, state: { renderer: 'tree', nodes: STD_TREE, active: [3, 4], found: [1] } }),
      makeStep({ title: 'Root returns Node 2!', what: 'Right subtree of root returned NULL; left bubbled up Node 2.', why: 'O(n) single pass with zero path arrays needed.', changed: 'return Node 2', observe: 'Final answer: Node 2.', next: 'Complete!', vars: { LCA: 2 }, state: { renderer: 'tree', nodes: STD_TREE, found: [1], visited: [3, 4] } }),
    ],
  }
}

/* 88. Validate BST */
export function traceValidateBST() {
  const checks = [
    { id: 0, range: '(-∞, +∞)', ok: true },
    { id: 1, range: '(-∞, 4)', ok: true },
    { id: 3, range: '(-∞, 2)', ok: true },
    { id: 4, range: '(2, 4)', ok: true },
    { id: 2, range: '(4, +∞)', ok: true },
    { id: 5, range: '(4, 6)', ok: true },
    { id: 6, range: '(6, +∞)', ok: true },
  ]
  return {
    inputLabel: 'Strict bounds (minVal, maxVal) check',
    steps: checks.map((c, idx) =>
      makeStep({
        title: `Check ${STD_TREE[c.id].val} ∈ ${c.range} ✓`,
        what: `Passed strict ancestor bounds ${c.range} down to node ${STD_TREE[c.id].val}.`,
        why: 'Checking only immediate children misses deep grandchildren violations!',
        changed: `node=${STD_TREE[c.id].val} VALID`,
        observe: `Every node stays strictly inside its allowed interval.`,
        next: idx < checks.length - 1 ? 'Check next node.' : 'All valid → TRUE!',
        vars: { node: STD_TREE[c.id].val, bounds: c.range, valid: 'true' },
        state: {
          renderer: 'tree',
          nodes: STD_TREE,
          active: [c.id],
          visited: checks.slice(0, idx).map((x) => x.id),
          labels: Object.fromEntries(checks.slice(0, idx + 1).map((x) => [x.id, x.range])),
        },
      })
    ),
  }
}

/* 89. Kth Smallest in BST */
export function traceKthSmallestBST() {
  const order = [3, 1, 4, 0]
  const k = 3
  return {
    inputLabel: 'Find k = 3rd smallest using Inorder early stop',
    steps: order.slice(0, k).map((id, idx) =>
      makeStep({
        title: idx === k - 1 ? `Count ${k} == k → Answer is ${STD_TREE[id].val}!` : `Inorder visit #${idx + 1}: ${STD_TREE[id].val}`,
        what: `Incremented visit count to ${idx + 1}.`,
        why: 'Inorder traversal yields sorted order, so stop immediately at k!',
        changed: `count = ${idx + 1}`,
        observe: idx === k - 1 ? 'Stopped early without visiting nodes 4, 5, 6, 7!' : 'Moving toward next smallest.',
        next: idx === k - 1 ? 'Return ' + STD_TREE[id].val : 'Continue inorder.',
        vars: { count: idx + 1, k, current: STD_TREE[id].val },
        state: { renderer: 'tree', nodes: STD_TREE, active: idx === k - 1 ? [] : [id], found: idx === k - 1 ? [id] : [], visited: order.slice(0, idx) },
      })
    ),
  }
}

/* 90. Path Sum */
export function tracePathSum() {
  return {
    inputLabel: 'targetSum = 9 (path 4 → 2 → 3)',
    steps: [
      makeStep({ title: 'At Root 4: rem = 9 - 4 = 5', what: 'Subtract current node value heading downward.', why: 'Only accept match when reaching a true LEAF (!left && !right).', changed: 'rem = 5', observe: 'Explore left child (2).', next: 'Recurse left.', vars: { node: 4, remaining: 5 }, state: { renderer: 'tree', nodes: STD_TREE, active: [0] } }),
      makeStep({ title: 'At Node 2: rem = 5 - 2 = 3', what: 'Not a leaf yet — keep descending.', why: 'Must match strictly at a leaf.', changed: 'rem = 3', observe: 'Right child is leaf 3!', next: 'Check leaf 3.', vars: { node: 2, remaining: 3 }, state: { renderer: 'tree', nodes: STD_TREE, visited: [0], active: [1] } }),
      makeStep({ title: 'Leaf 3 matches rem = 3 → TRUE!', what: '4 + 2 + 3 = 9 ending right at leaf node 3!', why: 'Both left and right children of 3 are null.', changed: 'return true', observe: 'Green highlights winning root-to-leaf path!', next: 'Complete!', vars: { node: 3, remaining: 0, found: 'true' }, state: { renderer: 'tree', nodes: STD_TREE, found: [0, 1, 4] } }),
    ],
  }
}
