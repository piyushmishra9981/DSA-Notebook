/**
 * Phase 8 — Binary Tree + BST (Questions 79–90)
 */
export const PHASE_08_LESSONS = {
  'bt-01': {
    title: 'Inorder Traversal',
    difficulty: 'easy',
    pattern: 'DFS (Left → Root → Right)',
    tags: ['Binary Tree', 'DFS', 'Traversal'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [1, null, 2, 3]',
      output: '[1, 3, 2]',
      explain: 'Visit Left subtree, then Root, then Right subtree.',
    },
    introduction:
      'Visit every node in a binary tree in Left → Root → Right order. On a Binary Search Tree, this magically outputs all values in SORTED order!',
    whatItAsks:
      'Return the inorder list of node values (try both recursive AND iterative stack solutions!).',
    realLifeExample:
      'Printing sorted records stored inside a database search index tree.',
    prerequisites: ['TreeNode { val, left, right }', 'Recursion basics'],
    fundamentalRefs: [
      {
        refId: 'treeTraversal',
        howItHelps:
          'DFS dives all the way left before recording the parent, naturally guaranteeing Left → Root → Right ordering.',
      },
    ],
    terminology: [
      { term: 'h (Tree Height)', meaning: 'O(log n) for balanced trees, up to O(n) for a skewed chain.' },
    ],
    whyNeeded:
      'Foundation for Validate BST and Kth Smallest Element in BST.',
    patternClues: [
      'Sorted sequence extraction from a BST',
    ],
    logicExplanation: [
      'Base case: if node == nullptr, return.',
      'Recurse inorder(node->left).',
      'Push node->val into result.',
      'Recurse inorder(node->right).',
    ],
    mistakesAndEdgeCases: [
      'Empty tree -> return [].',
      'Mixing up push order (Root first = Preorder, Root middle = Inorder, Root last = Postorder).',
    ],
    interviewRelevance:
      'Be ready to write the ITERATIVE stack version (push left spine -> pop/visit -> go right).',
  },
  'bt-02': {
    title: 'Preorder Traversal',
    difficulty: 'easy',
    pattern: 'DFS (Root → Left → Right)',
    tags: ['Binary Tree', 'DFS', 'Traversal'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [1, null, 2, 3]',
      output: '[1, 2, 3]',
      explain: 'Record Root immediately, then explore Left, then Right.',
    },
    introduction:
      'Record the current node FIRST before visiting its left and right subtrees — Root → Left → Right.',
    whatItAsks:
      'Return the preorder traversal values of a binary tree.',
    realLifeExample:
      'Serializing/saving a folder hierarchy or copying a tree where parent must be created before children.',
    prerequisites: ['TreeNode basics', 'Recursion / Stack'],
    fundamentalRefs: [
      {
        refId: 'treeTraversal',
        howItHelps:
          'Processing parent first passes context top-down (used heavily in Path Sum, Validate BST, and Tree cloning).',
      },
    ],
    terminology: [
      { term: 'Top-Down Processing', meaning: 'Work happens at the node BEFORE recursing into its children.' },
    ],
    whyNeeded:
      'Core traversal for cloning, serialization, and top-down constraints.',
    patternClues: [
      'Need to process parent before its children',
    ],
    logicExplanation: [
      'If node == nullptr return.',
      'Push node->val.',
      'Recurse preorder(node->left).',
      'Recurse preorder(node->right).',
    ],
    mistakesAndEdgeCases: [
      'In iterative stack version, push RIGHT child before LEFT child so LEFT pops first!',
    ],
    interviewRelevance:
      'Standard traversal check alongside Inorder and Postorder.',
  },
  'bt-03': {
    title: 'Postorder Traversal',
    difficulty: 'easy',
    pattern: 'DFS (Left → Right → Root)',
    tags: ['Binary Tree', 'DFS', 'Traversal'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [1, null, 2, 3]',
      output: '[3, 2, 1]',
      explain: 'Both children finish completely before the parent is recorded.',
    },
    introduction:
      'Visit Left and Right children COMPLETELY before processing their parent — Left → Right → Root.',
    whatItAsks:
      'Return the postorder traversal values of a binary tree.',
    realLifeExample:
      'Deleting a directory tree (must delete files inside before deleting the folder) or evaluating AST expression trees.',
    prerequisites: ['TreeNode basics', 'Recursion'],
    fundamentalRefs: [
      {
        refId: 'treeTraversal',
        howItHelps:
          'Bottom-up tree problems (Height, Diameter, Balanced Tree, LCA) ALL rely on Postorder because parent needs child answers first!',
      },
    ],
    terminology: [
      { term: 'Bottom-Up Processing', meaning: 'Wait for child results to return, then combine them at the parent.' },
    ],
    whyNeeded:
      'Unlocks nearly every Medium/Hard tree calculation.',
    patternClues: [
      'Parent answer depends on answers computed from both children',
    ],
    logicExplanation: [
      'If node == nullptr return.',
      'Recurse postorder(node->left).',
      'Recurse postorder(node->right).',
      'Push node->val.',
    ],
    mistakesAndEdgeCases: [
      'Using reversed Preorder trick (Root -> Right -> Left, then reverse) is valid & super easy iteratively!',
    ],
    interviewRelevance:
      'Always connect Postorder to real bottom-up use cases like freeing memory or computing folder sizes.',
  },
  'bt-04': {
    title: 'Maximum Depth of Binary Tree',
    difficulty: 'easy',
    pattern: 'Bottom-Up DFS Height',
    tags: ['Binary Tree', 'DFS', 'Recursion'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [3, 9, 20, null, null, 15, 7]',
      output: '3',
      explain: 'Longest root-to-leaf path passes through 3 nodes (3 -> 20 -> 15 or 7).',
    },
    introduction:
      'Find the number of nodes along the longest path from the root down to the deepest leaf.',
    whatItAsks:
      'Return maximum depth (height in node count) of the binary tree.',
    realLifeExample:
      'Calculating the maximum nesting depth of folders or UI components.',
    prerequisites: ['Recursion base case', 'Postorder thinking'],
    fundamentalRefs: [
      {
        refId: 'treeTraversal',
        howItHelps:
          'Ask left child for its depth, ask right child for its depth, then return 1 + max(left, right)!',
      },
    ],
    terminology: [
      { term: 'Node Depth vs Edge Depth', meaning: 'Standard problems count NODES (empty tree = 0, single root = 1).' },
    ],
    whyNeeded:
      'The single cleanest 3-line recursive formula reused inside Diameter and Balanced Binary Tree.',
    patternClues: [
      'Longest path / height from root to leaf',
    ],
    logicExplanation: [
      'If root == nullptr return 0.',
      'Return 1 + max(maxDepth(root->left), maxDepth(root->right)).',
    ],
    mistakesAndEdgeCases: [
      'Empty tree returning 1 instead of 0.',
      'Single node returning 0 instead of 1.',
    ],
    interviewRelevance:
      'Essential tree recursion warmup; also know BFS level-counting alternative.',
  },
  'bt-05': {
    title: 'Invert Binary Tree',
    difficulty: 'easy',
    pattern: 'Recursive Mirror Swap',
    tags: ['Binary Tree', 'DFS', 'Classic'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [4, 2, 7, 1, 3, 6, 9]',
      output: '[4, 7, 2, 9, 6, 3, 1]',
      explain: 'Every node swaps its left and right subtrees.',
    },
    introduction:
      'Flip a binary tree horizontally like looking at it in a mirror — swap every node’s left and right child!',
    whatItAsks:
      'Invert the binary tree in-place and return its root.',
    realLifeExample:
      'Mirroring a left-to-right layout tree into right-to-left (RTL) orientation.',
    prerequisites: ['Pointer swap', 'Tree recursion'],
    fundamentalRefs: [
      {
        refId: 'treeTraversal',
        howItHelps:
          'Swap root->left and root->right, then recursively invert both children — works in Preorder, Postorder, OR BFS!',
      },
    ],
    terminology: [
      { term: 'Mirror Reflection', meaning: 'Swapping children at every single node flips the entire tree symmetrically.' },
    ],
    whyNeeded:
      'Classic confidence builder demonstrating effortless pointer mutation during recursion.',
    patternClues: [
      'Flip/mirror left & right children across whole tree',
    ],
    logicExplanation: [
      'If root == nullptr return nullptr.',
      'swap(root->left, root->right).',
      'invertTree(root->left); invertTree(root->right).',
      'Return root.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to return root (or returning nullptr).',
      'Overwriting root->left before saving it (use std::swap!).',
    ],
    interviewRelevance:
      'Famous warm-up interview problem; keep it clean and concise.',
  },
  'bt-06': {
    title: 'Level Order Traversal',
    difficulty: 'medium',
    pattern: 'Queue BFS Level Snapshots',
    tags: ['Binary Tree', 'BFS', 'Queue', 'Top Interview'],
    complexity: { time: 'O(n)', space: 'O(w)' },
    sampleIO: {
      input: 'root = [3, 9, 20, null, null, 15, 7]',
      output: '[[3], [9, 20], [15, 7]]',
      explain: 'Nodes grouped strictly level by level from top to bottom.',
    },
    introduction:
      'Visit a binary tree row by row (level 0, level 1, level 2...) grouping each level into its own inner list.',
    whatItAsks:
      'Return a 2D list containing node values grouped per depth level.',
    realLifeExample:
      'Displaying an organization chart row by row: CEO -> VPs -> Managers -> Engineers.',
    prerequisites: ['Queue FIFO operations'],
    fundamentalRefs: [
      {
        refId: 'queueDeque',
        howItHelps:
          'Snapshot int levelSize = q.size() BEFORE the inner for-loop so you pop EXACTLY the nodes belonging to the current level!',
      },
    ],
    terminology: [
      { term: 'Level Snapshot', meaning: 'Freezing q.size() before pushing children separates levels cleanly without null markers.' },
    ],
    whyNeeded:
      'Unlocks Right Side View, Zigzag Level Order, Minimum Depth, and Rotting Oranges!',
    patternClues: [
      'Process or group tree nodes level by level',
    ],
    logicExplanation: [
      'If root == nullptr return []. Push root into queue q.',
      'While !q.empty(): freeze sz = q.size(), create empty level array.',
      'Loop sz times: pop front node, record val, push non-null left & right children.',
      'Append level array to result.',
    ],
    mistakesAndEdgeCases: [
      'Writing for (i = 0; i < q.size(); i++) directly — BUG! q.size() grows while pushing children inside the loop!',
      'Pushing nullptr into the queue.',
    ],
    interviewRelevance:
      'Must-know BFS template reused across both trees and graphs.',
  },
  'bt-07': {
    title: 'Diameter of Binary Tree',
    difficulty: 'easy',
    pattern: 'Postorder Height + Global Max',
    tags: ['Binary Tree', 'DFS', 'Postorder'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [1, 2, 3, 4, 5]',
      output: '3',
      explain: 'Longest path is 4 -> 2 -> 1 -> 3 (3 edges!). May or may not pass through root.',
    },
    introduction:
      'Find the longest path (measured in EDGES!) between ANY two nodes in the tree — it might NOT even pass through the root!',
    whatItAsks:
      'Return maximum edge count connecting any two nodes in the binary tree.',
    realLifeExample:
      'Measuring the longest communication hop between any two servers inside a network tree.',
    prerequisites: ['Maximum Depth recursion'],
    fundamentalRefs: [
      {
        refId: 'treeTraversal',
        howItHelps:
          'At every node during postorder height calculation, the longest path turning AT that node is (leftHeight + rightHeight)! Track its global max while returning 1 + max(leftH, rightH) upward.',
      },
    ],
    terminology: [
      { term: 'Edge Count vs Node Count', meaning: 'Diameter counts EDGES (leftH + rightH), NOT nodes!' },
    ],
    whyNeeded:
      'Calling height() separately for every node takes O(n²). Computing both in ONE postorder pass achieves optimal O(n).',
    patternClues: [
      'Longest path between ANY two nodes (turning point need not be root)',
    ],
    logicExplanation: [
      'Maintain member/reference best = 0.',
      'dfs(node): if null return 0. L = dfs(node->left), R = dfs(node->right).',
      'Update best = max(best, L + R).',
      'Return 1 + max(L, R) to parent.',
    ],
    mistakesAndEdgeCases: [
      'Assuming the diameter always passes through root — fails when one subtree is huge and deep!',
      'Returning 1 + L + R instead of L + R (off by 1: nodes vs edges).',
    ],
    interviewRelevance:
      'Classic pattern leading directly into Binary Tree Maximum Path Sum (Hard)!',
  },
  'bt-08': {
    title: 'Balanced Binary Tree',
    difficulty: 'easy',
    pattern: 'Postorder Height with -1 Sentinel',
    tags: ['Binary Tree', 'DFS', 'Postorder'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [3, 9, 20, null, null, 15, 7]',
      output: 'true',
      explain: 'Every node has |leftHeight - rightHeight| <= 1.',
    },
    introduction:
      'Check if EVERY node in the tree is height-balanced (left and right subtree heights differ by AT MOST 1).',
    whatItAsks:
      'Return true if height-balanced everywhere, else false — in O(n) time!',
    realLifeExample:
      'How AVL/self-balancing search trees verify they haven’t skewed into slow O(n) chains.',
    prerequisites: ['Maximum Depth', 'Sentinel return value (-1)'],
    fundamentalRefs: [
      {
        refId: 'treeTraversal',
        howItHelps:
          'Return -1 immediately the moment ANY subtree becomes unbalanced, bubbling failure straight up in O(n) without recomputing heights!',
      },
    ],
    terminology: [
      { term: 'Sentinel -1', meaning: 'Real heights are >= 0, so -1 cleanly signals "UNBALANCED — abort early!"' },
    ],
    whyNeeded:
      'Top-down checking calls height() repeatedly in O(n²). Sentinel postorder finishes in strictly O(n).',
    patternClues: [
      'Verify height difference condition at EVERY node',
    ],
    logicExplanation: [
      'height(node): if null return 0.',
      'L = height(node->left); if L == -1 return -1.',
      'R = height(node->right); if R == -1 return -1.',
      'If abs(L - R) > 1 return -1. Else return 1 + max(L, R).',
      'Tree is balanced iff height(root) != -1.',
    ],
    mistakesAndEdgeCases: [
      'Checking ONLY at the root node — misses imbalance hidden deep inside a child subtree!',
    ],
    interviewRelevance:
      'Great test of upgrading O(n²) brute tree checks to O(n) single-pass postorder.',
  },
  'bt-09': {
    title: 'Lowest Common Ancestor',
    difficulty: 'medium',
    pattern: 'Postorder Match Bubbling',
    tags: ['Binary Tree', 'DFS', 'LCA', 'Top Interview'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [3,5,1,6,2,0,8], p = 5, q = 1',
      output: 'Node(3)',
      explain: 'Node 3 is the deepest node having both 5 and 1 as descendants.',
    },
    introduction:
      'Find the deepest shared ancestor node of two target nodes p and q inside a general Binary Tree (NOT necessarily a BST!).',
    whatItAsks:
      'Return the Lowest Common Ancestor node of p and q (a node counts as a descendant of itself!).',
    realLifeExample:
      'Finding the closest shared manager in an org chart or the merge-base commit in Git.',
    prerequisites: ['Postorder recursion'],
    fundamentalRefs: [
      {
        refId: 'treeTraversal',
        howItHelps:
          'Ask left and right subtrees if they contain p or q. If BOTH return non-null -> current node IS the split point (LCA)! Otherwise bubble whichever non-null side found one upward!',
      },
    ],
    terminology: [
      { term: 'Split Point', meaning: 'The unique node where p lives in one subtree and q lives in the other (or one node equals the root itself).' },
    ],
    whyNeeded:
      'Elegant O(n) single-pass solution needing zero extra root-to-node path arrays.',
    patternClues: [
      'Shared ancestor / distance between two nodes in a binary tree',
    ],
    logicExplanation: [
      'Base case: if !root || root == p || root == q, return root.',
      'left = LCA(root->left, p, q); right = LCA(root->right, p, q).',
      'If left && right: return root (found split point!).',
      'Return left ? left : right.',
    ],
    mistakesAndEdgeCases: [
      'Assuming p and q are in different subtrees (what if p IS an ancestor of q? Base case handles it seamlessly!).',
    ],
    interviewRelevance:
      'Top-10 placement interview question. Also know the faster O(h) version when the tree IS a BST.',
  },
  'bt-10': {
    title: 'Validate Binary Search Tree',
    difficulty: 'medium',
    pattern: 'Range Bounds (min, max) DFS',
    tags: ['BST', 'DFS', 'Top Interview'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [5, 1, 4, null, null, 3, 6]',
      output: 'false',
      explain: 'Right child 4 is smaller than root 5 — violates BST invariant!',
    },
    introduction:
      'Verify whether a binary tree strictly obeys the BST rule everywhere — including deep grandchildren!',
    whatItAsks:
      'Return true if every node satisfies ALL left < node < ALL right strictly.',
    realLifeExample:
      'Integrity checking a database B-tree index after disk recovery.',
    prerequisites: ['BST global invariant', 'LLONG_MIN / LLONG_MAX bounds'],
    fundamentalRefs: [
      {
        refId: 'bstProperty',
        howItHelps:
          'Checking only immediate children fails on sneaky trees like root=5, right=7, right->left=3! Passing strict (minVal, maxVal) bounds down catches EVERY violation.',
      },
    ],
    terminology: [
      { term: 'Strict Inequality', meaning: 'Duplicate values are NOT allowed in standard strict BSTs: min < val < max.' },
    ],
    whyNeeded:
      'Catches the #1 beginner BST bug (only checking immediate left/right child!).',
    patternClues: [
      'Validate global BST ordering property',
    ],
    logicExplanation: [
      'Start dfs(root, LLONG_MIN, LLONG_MAX).',
      'If !node return true.',
      'If node->val <= minVal || node->val >= maxVal return false.',
      'Return dfs(node->left, minVal, node->val) && dfs(node->right, node->val, maxVal).',
    ],
    mistakesAndEdgeCases: [
      'Using INT_MIN/INT_MAX when a node literally holds INT_MIN or INT_MAX — use long long LLONG_MIN / LLONG_MAX!',
      'Using < / > instead of <= / >= (misses equal duplicates!).',
    ],
    interviewRelevance:
      'Mention the alternative too: Inorder traversal must be strictly increasing!',
  },
  'bt-11': {
    title: 'Kth Smallest Element in BST',
    difficulty: 'medium',
    pattern: 'Inorder Early Stop',
    tags: ['BST', 'Inorder', 'DFS'],
    complexity: { time: 'O(h + k)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [3, 1, 4, null, 2], k = 1',
      output: '1',
      explain: 'Sorted inorder sequence is [1, 2, 3, 4]; 1st smallest is 1.',
    },
    introduction:
      'Because Inorder Traversal visits a BST in ascending sorted order, finding the Kth smallest element is simply stopping on the Kth visit!',
    whatItAsks:
      'Return the kth smallest (1-indexed) node value in the BST.',
    realLifeExample:
      'Finding the Kth lowest score or price inside a live sorted leaderboard tree.',
    prerequisites: ['Inorder Traversal', 'BST sorted invariant'],
    fundamentalRefs: [
      {
        refId: 'bstProperty',
        howItHelps:
          'Left→Root→Right order visits values strictly ascending — stop immediately when count hits k!',
      },
    ],
    terminology: [
      { term: '1-Indexed K', meaning: 'k = 1 means the minimum value in the entire BST.' },
    ],
    whyNeeded:
      'No need to collect all n values into an array or re-sort — stop early after visiting just k nodes!',
    patternClues: [
      'Kth smallest / largest inside a BST',
    ],
    logicExplanation: [
      'Track count = 0 (or decrement k by reference).',
      'Inorder recurse left.',
      'Decrement k; if k == 0 save answer = node->val and return immediately.',
      'Inorder recurse right.',
    ],
    mistakesAndEdgeCases: [
      'Collecting the entire tree instead of stopping early at k.',
      'Forgetting k is passed by reference (or iterative stack) so recursive calls share the decrement!',
    ],
    interviewRelevance:
      'Expect the classic systems follow-up: "If the BST is modified frequently, how do you make Kth smallest O(h)?" (augment each node with leftSubtreeSize!).',
  },
  'bt-12': {
    title: 'Path Sum',
    difficulty: 'easy',
    pattern: 'Top-Down Remainder DFS',
    tags: ['Binary Tree', 'DFS'],
    complexity: { time: 'O(n)', space: 'O(h)' },
    sampleIO: {
      input: 'root = [5,4,8,11,null,13,4,7,2], targetSum = 22',
      output: 'true',
      explain: 'Path 5 -> 4 -> 11 -> 2 sums to 22 and ends at a LEAF.',
    },
    introduction:
      'Check if there exists ANY root-to-LEAF path whose node values add up exactly to targetSum.',
    whatItAsks:
      'Return true if a path ending strictly at a leaf node equals targetSum.',
    realLifeExample:
      'Checking whether any complete decision branch matches an exact budget or weight target.',
    prerequisites: ['Leaf node definition (!left && !right)', 'Top-down recursion'],
    fundamentalRefs: [
      {
        refId: 'treeTraversal',
        howItHelps:
          'Subtract node->val from targetSum going down. Only declare success at a true LEAF node where remaining == node->val!',
      },
    ],
    terminology: [
      { term: 'Leaf Node', meaning: 'A node with BOTH left == nullptr AND right == nullptr.' },
    ],
    whyNeeded:
      'Clean top-down subtraction pattern leading directly into Path Sum II (collect all paths) and Path Sum III (prefix sum on trees!).',
    patternClues: [
      'Root-to-leaf path matching exact target sum',
    ],
    logicExplanation: [
      'If root == nullptr return false.',
      'If !root->left && !root->right: return root->val == targetSum.',
      'Return hasPathSum(root->left, targetSum - root->val) || hasPathSum(root->right, targetSum - root->val).',
    ],
    mistakesAndEdgeCases: [
      'Stopping at a null child when parent still has one non-null child (e.g. [1, 2], target = 1 MUST return FALSE because 1 is NOT a leaf!).',
      'Empty tree with targetSum = 0 -> MUST return false!',
    ],
    interviewRelevance:
      'Classic trap check for negative numbers and true leaf-node checks.',
  },
}
