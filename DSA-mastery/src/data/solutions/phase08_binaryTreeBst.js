/**
 * Phase 8 — Binary Tree + BST C++17 Master Solutions (Questions 79–90)
 */
export const PHASE_08_SOLUTIONS = {
  'bt-01': {
    constraints: '0 <= nodes <= 100.',
    thinking: {
      observeFirst: 'Inorder = Left -> Root -> Right (outputs sorted order on a BST!).',
      hints: ['Recursive DFS is 3 lines.', 'Iterative uses explicit stack pushing left spine!'],
    },
    brute: {
      overview: 'Recursive DFS traversal.',
      steps: ['Left -> push val -> Right.'],
      code: `void inorderRec(TreeNode* root, vector<int>& out) {
    if (!root) return;
    inorderRec(root->left, out);
    out.push_back(root->val);
    inorderRec(root->right, out);
}`,
      lineByLine: [['Lines 3-5', 'Classic L -> Root -> R order.']],
      dryRun: { headers: ['Order'], rows: [['1, 3, 2']], finalOutput: '[1,3,2]' },
      time: 'O(n)',
      space: 'O(h) call stack',
      whySlow: 'Both recursive and iterative are O(n); iterative avoids call stack overflow on skewed trees.',
    },
    optimal: {
      name: 'Iterative Stack Inorder',
      discovery: 'Explicit stack simulates call stack cleanly for arbitrarily deep skewed trees.',
      steps: ['Push left spine -> pop/visit -> step right.'],
      code: `vector<int> inorderTraversal(TreeNode* root) {
    vector<int> out;
    stack<TreeNode*> st;
    TreeNode* curr = root;
    while (curr || !st.empty()) {
        while (curr) { st.push(curr); curr = curr->left; }
        curr = st.top(); st.pop();
        out.push_back(curr->val);
        curr = curr->right;
    }
    return out;
}`,
      lineByLine: [['Line 6', 'Dive all the way down left spine before visiting parent.']],
      dryRun: { headers: ['Popped'], rows: [['1 -> 3 -> 2']], finalOutput: '[1,3,2]' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['Empty tree (nullptr).', 'Skewed linked-list-like tree.'],
    interview: {
      script: 'Both recursive and iterative run in O(n) time and O(h) space; Morris traversal achieves O(1) space if requested.',
      followUps: ['Morris Inorder Traversal (O(1) space).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'BST Inorder = sorted output.',
      oneLiner: 'Push left spine -> pop & record -> go right.',
      formula: 'Left → Root → Right',
      trap: 'Forgetting curr = curr->right after popping.',
    },
  },
  'bt-02': {
    constraints: '0 <= nodes <= 100.',
    thinking: {
      observeFirst: 'Preorder = Root -> Left -> Right.',
      hints: ['In iterative stack version, push RIGHT child BEFORE LEFT child so LEFT pops first!'],
    },
    brute: {
      overview: 'Recursive DFS.',
      steps: ['Push val -> Left -> Right.'],
      code: `void preorderRec(TreeNode* root, vector<int>& out) {
    if (!root) return;
    out.push_back(root->val);
    preorderRec(root->left, out);
    preorderRec(root->right, out);
}`,
      lineByLine: [['Line 3', 'Parent processed before both children.']],
      dryRun: { headers: ['Order'], rows: [['1, 2, 3']], finalOutput: '[1,2,3]' },
      time: 'O(n)',
      space: 'O(h)',
      whySlow: 'Deep recursion risks stack overflow.',
    },
    optimal: {
      name: 'Iterative Stack Preorder',
      discovery: 'Push right first, then left so LIFO pops left first.',
      steps: ['Push root.', 'Pop -> record -> push right -> push left.'],
      code: `vector<int> preorderTraversal(TreeNode* root) {
    vector<int> out;
    if (!root) return out;
    stack<TreeNode*> st;
    st.push(root);
    while (!st.empty()) {
        TreeNode* node = st.top(); st.pop();
        out.push_back(node->val);
        if (node->right) st.push(node->right);
        if (node->left) st.push(node->left);
    }
    return out;
}`,
      lineByLine: [['Lines 9-10', 'Push RIGHT before LEFT so LEFT sits on top!']],
      dryRun: { headers: ['Popped'], rows: [['1 -> 2 -> 3']], finalOutput: '[1,2,3]' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['Empty root -> {}.'],
    interview: {
      script: 'Preorder visits root before subtrees — ideal for cloning or serializing trees.',
      followUps: ['Serialize and Deserialize Binary Tree.'],
      whenNotToUse: 'Use Postorder when parent needs child answers first.',
    },
    remember: {
      coreObservation: 'Push RIGHT before LEFT on a stack!',
      oneLiner: 'Root -> Left -> Right.',
      formula: 'if (right) push; if (left) push;',
      trap: 'Pushing left first outputs Root-Right-Left instead.',
    },
  },
  'bt-03': {
    constraints: '0 <= nodes <= 100.',
    thinking: {
      observeFirst: 'Postorder = Left -> Right -> Root. Reversing (Root -> Right -> Left) gives Postorder!',
      hints: ['Reverse modified preorder iteratively OR write standard recursion.'],
    },
    brute: {
      overview: 'Recursive DFS.',
      steps: ['Left -> Right -> push val.'],
      code: `void postorderRec(TreeNode* root, vector<int>& out) {
    if (!root) return;
    postorderRec(root->left, out);
    postorderRec(root->right, out);
    out.push_back(root->val);
}`,
      lineByLine: [['Line 5', 'Parent waits until both children complete.']],
      dryRun: { headers: ['Order'], rows: [['3, 2, 1']], finalOutput: '[3,2,1]' },
      time: 'O(n)',
      space: 'O(h)',
      whySlow: 'Same O(n) complexity; iterative avoids recursion stack limit.',
    },
    optimal: {
      name: 'Iterative Reverse-Preorder Trick',
      discovery: 'Collect Root -> Right -> Left then reverse output vector.',
      steps: ['Push left then right.', 'reverse(out).'],
      code: `vector<int> postorderTraversal(TreeNode* root) {
    vector<int> out;
    if (!root) return out;
    stack<TreeNode*> st;
    st.push(root);
    while (!st.empty()) {
        TreeNode* node = st.top(); st.pop();
        out.push_back(node->val);
        if (node->left) st.push(node->left);
        if (node->right) st.push(node->right);
    }
    reverse(out.begin(), out.end());
    return out;
}`,
      lineByLine: [['Line 12', 'Reversing Root-Right-Left produces exact Left-Right-Root!']],
      dryRun: { headers: ['Before rev', 'After rev'], rows: [['[1,2,3]', '[3,2,1]']], finalOutput: '[3,2,1]' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['Empty root -> {}.'],
    interview: {
      script: 'Postorder naturally solves bottom-up tree problems like height, diameter, and deleting nodes safely.',
      followUps: ['Single-stack non-reverse postorder.'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'reverse(Root → Right → Left) = Left → Right → Root.',
      oneLiner: 'Push left then right; reverse output at the end.',
      formula: 'Left → Right → Root',
      trap: 'Confusing push order between Preorder and Postorder.',
    },
  },
  'bt-04': {
    constraints: '0 <= nodes <= 10⁴.',
    thinking: {
      observeFirst: 'Height of empty tree is 0; height of any node is 1 + max(leftH, rightH).',
      hints: ['3-line postorder recursion OR queue BFS level counter.'],
    },
    brute: {
      overview: 'Level-order BFS counting levels.',
      steps: ['Increment depth per BFS level snapshot.'],
      code: `int maxDepthBFS(TreeNode* root) {
    if (!root) return 0;
    queue<TreeNode*> q; q.push(root);
    int depth = 0;
    while (!q.empty()) {
        ++depth;
        for (int sz = q.size(); sz > 0; --sz) {
            TreeNode* cur = q.front(); q.pop();
            if (cur->left) q.push(cur->left);
            if (cur->right) q.push(cur->right);
        }
    }
    return depth;
}`,
      lineByLine: [['Line 7', 'Freeze q.size() before pushing next row!']],
      dryRun: { headers: ['Levels'], rows: [['3 levels']], finalOutput: '3' },
      time: 'O(n)',
      space: 'O(width)',
      whySlow: 'Same O(n); recursive DFS is shorter and cleaner.',
    },
    optimal: {
      name: 'Bottom-Up DFS Height',
      discovery: 'Pure 2-line recurrence relation.',
      steps: ['if (!root) return 0; return 1 + max(maxDepth(left), maxDepth(right)).'],
      code: `int maxDepth(TreeNode* root) {
    if (!root) return 0;
    return 1 + max(maxDepth(root->left), maxDepth(root->right));
}`,
      lineByLine: [['Line 3', 'Base case 0 counts nodes cleanly (root alone returns 1).']],
      dryRun: { headers: ['Node', 'Depth'], rows: [['leaf', '1'], ['root', '3']], finalOutput: '3' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['Empty tree -> 0.', 'Single root -> 1.'],
    interview: {
      script: 'Depth is 1 plus the deeper subtree height. Recursion runs in O(n) time and O(h) space.',
      followUps: ['Minimum Depth of Binary Tree (watch single-child nodes!).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Parent depth = 1 + max(child depths).',
      oneLiner: 'if (!r) return 0; return 1 + max(h(l), h(r)).',
      formula: 'h(node) = 1 + max(h(L), h(R))',
      trap: 'Empty tree returning 1 instead of 0.',
    },
  },
  'bt-05': {
    constraints: '0 <= nodes <= 100.',
    thinking: {
      observeFirst: 'Swap left and right child pointers at every node!',
      hints: ['Recurse both children after swapping.'],
    },
    brute: {
      overview: 'BFS queue swapping children level by level.',
      steps: ['Pop node, swap left/right, enqueue non-null kids.'],
      code: `TreeNode* invertBFS(TreeNode* root) {
    if (!root) return nullptr;
    queue<TreeNode*> q; q.push(root);
    while (!q.empty()) {
        TreeNode* cur = q.front(); q.pop();
        swap(cur->left, cur->right);
        if (cur->left) q.push(cur->left);
        if (cur->right) q.push(cur->right);
    }
    return root;
}`,
      lineByLine: [['Line 6', 'Iterative swap safe for ultra-deep trees.']],
      dryRun: { headers: ['Mirrored'], rows: [['4->(7,2)']], finalOutput: 'Inverted root' },
      time: 'O(n)',
      space: 'O(width)',
      whySlow: 'Same O(n); recursive DFS is even shorter.',
    },
    optimal: {
      name: 'Recursive Mirror Swap',
      discovery: 'Swap children at root then invert both subtrees.',
      steps: ['if (!root) return nullptr; swap(l, r); recurse l, r; return root.'],
      code: `TreeNode* invertTree(TreeNode* root) {
    if (!root) return nullptr;
    swap(root->left, root->right);
    invertTree(root->left);
    invertTree(root->right);
    return root;
}`,
      lineByLine: [['Line 3', 'std::swap prevents losing left child pointer.']],
      dryRun: { headers: ['Root'], rows: [['2↔7, 1↔3, 6↔9']], finalOutput: '[4,7,2,9,6,3,1]' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['Empty tree -> nullptr.'],
    interview: {
      script: 'Swapping left and right pointers recursively at every node mirrors the entire tree in O(n) time and O(h) space.',
      followUps: ['Symmetric Tree check.'],
      whenNotToUse: 'Use BFS iterative version if depth could overflow call stack.',
    },
    remember: {
      coreObservation: 'Mirror entire tree = swap kids at every node.',
      oneLiner: 'swap(left, right); invert(left); invert(right); return root.',
      formula: 'std::swap(root->left, root->right)',
      trap: 'Forgetting return root.',
    },
  },
  'bt-06': {
    constraints: '0 <= nodes <= 2000.',
    thinking: {
      observeFirst: 'Queue processes nodes FIFO; freeze q.size() before inner loop to group each level!',
      hints: ['Never read live q.size() inside the for loop condition!'],
    },
    brute: {
      overview: 'DFS tracking depth parameter pushing into out[depth].',
      steps: ['Resize out when depth == out.size().'],
      code: `void dfsLevel(TreeNode* node, int d, vector<vector<int>>& out) {
    if (!node) return;
    if (d == static_cast<int>(out.size())) out.emplace_back();
    out[d].push_back(node->val);
    dfsLevel(node->left, d + 1, out);
    dfsLevel(node->right, d + 1, out);
}`,
      lineByLine: [['Line 3', 'Creates level bucket on first visit to depth d.']],
      dryRun: { headers: ['Out'], rows: [['[[3],[9,20],[15,7]]']], finalOutput: '[[3],[9,20],[15,7]]' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Standard BFS is more intuitive for level-by-level processing.',
    },
    optimal: {
      name: 'Queue BFS Level Snapshots',
      discovery: 'Freezing sz = q.size() cleanly separates every generation.',
      steps: ['Push root.', 'Loop sz = q.size() times popping row & pushing children.'],
      code: `vector<vector<int>> levelOrder(TreeNode* root) {
    vector<vector<int>> out;
    if (!root) return out;
    queue<TreeNode*> q;
    q.push(root);
    while (!q.empty()) {
        int sz = q.size();
        vector<int> level;
        level.reserve(sz);
        while (sz--) {
            TreeNode* cur = q.front(); q.pop();
            level.push_back(cur->val);
            if (cur->left) q.push(cur->left);
            if (cur->right) q.push(cur->right);
        }
        out.push_back(move(level));
    }
    return out;
}`,
      lineByLine: [['Line 7', 'Snapshot q.size() BEFORE pushing children!']],
      dryRun: { headers: ['Level', 'Row'], rows: [['0', '[3]'], ['1', '[9,20]'], ['2', '[15,7]']], finalOutput: '[[3],[9,20],[15,7]]' },
      time: 'O(n)',
      space: 'O(width)',
    },
    edgeCases: ['Empty tree -> [].'],
    interview: {
      script: 'Level-snapshot BFS pops exact row sizes before enqueuing the next row, visiting every node once in O(n) time.',
      followUps: ['Zigzag Level Order', 'Binary Tree Right Side View.'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Freeze q.size() at the start of every level!',
      oneLiner: 'int sz = q.size(); while (sz--) pop & enqueue kids.',
      formula: 'sz = q.size() snapshot',
      trap: 'Using i < q.size() directly in loop condition.',
    },
  },
  'bt-07': {
    constraints: '1 <= nodes <= 10⁴, count EDGES along longest path between ANY two nodes.',
    thinking: {
      observeFirst: 'At every node, turning path = leftH + rightH. Track global max while returning height!',
      hints: ['Do NOT call maxDepth() separately for every node (O(n²)).', 'Compute BOTH in ONE postorder pass!'],
    },
    brute: {
      overview: 'Call height(left) + height(right) separately at every node.',
      steps: ['Recomputes subtree heights repeatedly -> O(n²).'],
      code: `// Calling maxDepth() at every node wastes O(n²) work!`,
      lineByLine: [['Note', 'Postorder returns height upward while updating global diameter.']],
      dryRun: { headers: ['Diameter'], rows: [['4->2->1->3', '3 edges']], finalOutput: '3' },
      time: 'O(n²)',
      space: 'O(h)',
      whySlow: 'Redundant height traversals on skewed trees.',
    },
    optimal: {
      name: 'Single-Pass Postorder Height',
      discovery: 'Update `best = max(best, L + R)` during normal height calculation.',
      steps: ['dfs computes L and R.', 'best = max(best, L + R).', 'Return 1 + max(L, R).'],
      code: `int diameterDFS(TreeNode* node, int& best) {
    if (!node) return 0;
    int L = diameterDFS(node->left, best);
    int R = diameterDFS(node->right, best);
    best = max(best, L + R);
    return 1 + max(L, R);
}
int diameterOfBinaryTree(TreeNode* root) {
    int best = 0;
    diameterDFS(root, best);
    return best;
}`,
      lineByLine: [['Line 5', 'L + R counts edges turning through node!'], ['Line 6', 'Return single deepest arm height upward to parent.']],
      dryRun: { headers: ['Node', 'L', 'R', 'best'], rows: [['2', '1', '1', '2'], ['1', '2', '1', '3']], finalOutput: '3' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['Longest path doesn’t pass through root.', 'Single node -> 0 edges.'],
    interview: {
      script: 'During one postorder traversal I track L+R as the candidate diameter turning at each node, while returning 1+max(L,R) to the parent — O(n) time.',
      followUps: ['Binary Tree Maximum Path Sum (Hard!).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Diameter counts EDGES (L + R), not nodes.',
      oneLiner: 'best = max(best, L + R); return 1 + max(L, R).',
      formula: 'diameter = max(L + R)',
      trap: 'Assuming diameter always passes through root.',
    },
  },
  'bt-08': {
    constraints: '0 <= nodes <= 5000, |leftH - rightH| <= 1 at EVERY node.',
    thinking: {
      observeFirst: 'Return -1 immediately when any subtree is unbalanced to abort in O(n)!',
      hints: ['Top-down calling height() repeatedly is O(n²).', 'Postorder sentinel -1 upgrades straight to O(n).'],
    },
    brute: {
      overview: 'Check |h(left) - h(right)| <= 1 and recurse both subtrees top-down.',
      steps: ['Recomputes heights repeatedly.'],
      code: `// Top-down height check runs in O(n²) worst case!`,
      lineByLine: [['Note', 'Use sentinel -1 bottom-up instead.']],
      dryRun: { headers: ['Result'], rows: [['Balanced', 'true']], finalOutput: 'true' },
      time: 'O(n²)',
      space: 'O(h)',
      whySlow: 'Redundant subtree height calls.',
    },
    optimal: {
      name: 'Postorder -1 Sentinel',
      discovery: 'Propagate -1 up immediately upon first imbalance.',
      steps: ['If L==-1 || R==-1 || abs(L-R)>1 return -1.', 'Else return 1+max(L,R).'],
      code: `int checkHeight(TreeNode* node) {
    if (!node) return 0;
    int L = checkHeight(node->left);
    if (L == -1) return -1;
    int R = checkHeight(node->right);
    if (R == -1) return -1;
    if (abs(L - R) > 1) return -1;
    return 1 + max(L, R);
}
bool isBalanced(TreeNode* root) {
    return checkHeight(root) != -1;
}`,
      lineByLine: [['Line 4', 'Short-circuits right subtree if left already failed!']],
      dryRun: { headers: ['Subtree', 'Height'], rows: [['9', '1'], ['20', '2'], ['3', '3 -> true']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['Root balanced yet deep child unbalanced!', 'Empty tree -> true.'],
    interview: {
      script: 'Returning -1 as an imbalance sentinel during a single postorder pass avoids O(n²) repeated height queries, guaranteeing O(n) time.',
      followUps: ['How do AVL trees rebalance after imbalance? (Rotations).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: '-1 cleanly encodes unbalanced since real heights >= 0.',
      oneLiner: 'Bubble -1 up on |L-R| > 1; balanced iff height != -1.',
      formula: 'abs(L - R) > 1 => return -1',
      trap: 'Checking balance only at the root node.',
    },
  },
  'bt-09': {
    constraints: '2 <= nodes <= 10⁵, both p and q exist in tree.',
    thinking: {
      observeFirst: 'If BOTH left and right subtrees report finding a target, current node IS the LCA!',
      hints: ['Base case: return root if !root || root == p || root == q.', 'If only one side is non-null, bubble it up.'],
    },
    brute: {
      overview: 'Store root-to-p and root-to-q paths and find last shared node.',
      steps: ['Takes extra O(h) path vectors.'],
      code: `// Postorder match bubbling achieves cleaner code with zero path vectors!`,
      lineByLine: [['Note', 'Both are O(n), bubbling needs no path copying.']],
      dryRun: { headers: ['p, q', 'LCA'], rows: [['5, 1', '3']], finalOutput: 'Node(3)' },
      time: 'O(n)',
      space: 'O(h)',
      whySlow: 'Unnecessary extra vector allocations.',
    },
    optimal: {
      name: 'Postorder Match Bubbling',
      discovery: 'First node where left != null && right != null is exact split point.',
      steps: ['Check base case.', 'Recurse left & right.', 'If both non-null return root; else return whichever is non-null.'],
      code: `TreeNode* lowestCommonAncestor(TreeNode* root, TreeNode* p, TreeNode* q) {
    if (!root || root == p || root == q) return root;
    TreeNode* left = lowestCommonAncestor(root->left, p, q);
    TreeNode* right = lowestCommonAncestor(root->right, p, q);
    if (left && right) return root;
    return left ? left : right;
}`,
      lineByLine: [['Line 2', 'Also handles when p is an ancestor of q directly!']],
      dryRun: { headers: ['Node', 'L', 'R', 'Return'], rows: [['3', '5', '1', 'Node(3)!']], finalOutput: 'Node(3)' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['One target is an ancestor of the other.', 'General binary tree (NOT necessarily BST!).'],
    interview: {
      script: 'Each subtree returns whichever of p or q it finds. The unique node receiving non-null from both sides is the LCA — single O(n) pass.',
      followUps: ['LCA in a BST (O(h) iterative walk!).'],
      whenNotToUse: 'If input IS a BST, use BST ordering for O(h) time / O(1) space!',
    },
    remember: {
      coreObservation: 'Both sides non-null = split point = LCA!',
      oneLiner: 'if (left && right) return root; else return left ? left : right.',
      formula: 'if (!root || root==p || root==q) return root;',
      trap: 'Assuming p and q cannot be ancestor/descendant.',
    },
  },
  'bt-10': {
    constraints: '1 <= nodes <= 10⁴, node vals in [INT_MIN, INT_MAX].',
    thinking: {
      observeFirst: 'Never compare only against immediate parent — pass strict (minVal, maxVal) bounds!',
      hints: ['Use long long LLONG_MIN / LLONG_MAX to survive INT_MIN/INT_MAX nodes!'],
    },
    brute: {
      overview: 'Collect inorder traversal and check strictly increasing.',
      steps: ['Uses O(n) extra array.'],
      code: `bool isValidBSTInorder(TreeNode* root) {
    vector<int> v;
    function<void(TreeNode*)> dfs = [&](TreeNode* n) {
        if (!n) return; dfs(n->left); v.push_back(n->val); dfs(n->right);
    };
    dfs(root);
    for (size_t i = 1; i < v.size(); ++i)
        if (v[i] <= v[i - 1]) return false;
    return true;
}`,
      lineByLine: [['Line 8', 'Strict <= rejects duplicates!']],
      dryRun: { headers: ['Inorder'], rows: [['[1,5,3,4,6] -> 5>=3 FALSE']], finalOutput: 'false' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Allocates extra array.',
    },
    optimal: {
      name: 'Strict Range Bounds DFS',
      discovery: 'Pass (lo, hi) bounds top-down to catch deep ancestor violations instantly!',
      steps: ['If node->val <= lo || node->val >= hi return false.', 'Left gets (lo, val); right gets (val, hi).'],
      code: `bool validateDFS(TreeNode* node, long long lo, long long hi) {
    if (!node) return true;
    if (node->val <= lo || node->val >= hi) return false;
    return validateDFS(node->left, lo, node->val) &&
           validateDFS(node->right, node->val, hi);
}
bool isValidBST(TreeNode* root) {
    return validateDFS(root, LLONG_MIN, LLONG_MAX);
}`,
      lineByLine: [['Line 8', 'long long sentinels prevent false fails on INT_MIN or INT_MAX nodes!']],
      dryRun: { headers: ['Node', 'Range', 'Valid?'], rows: [['5', '(-∞,+∞)', 'Yes'], ['4', '(5,+∞)', 'NO!']], finalOutput: 'false' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['Node equal to INT_MIN or INT_MAX.', 'Duplicate values anywhere in tree -> false!'],
    interview: {
      script: 'Passing strict long long (min, max) bounds enforces the global BST invariant at every descendant in O(n) time and O(h) space.',
      followUps: ['Recover BST (two swapped nodes).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Every node must satisfy lo < val < hi strictly.',
      oneLiner: 'Left gets (lo, val); right gets (val, hi) with LLONG sentinels.',
      formula: 'node->val <= lo || node->val >= hi',
      trap: 'Checking only immediate children misses grandchild bugs.',
    },
  },
  'bt-11': {
    constraints: '1 <= k <= nodes <= 10⁴.',
    thinking: {
      observeFirst: 'Inorder traversal visits BST nodes in ascending sorted order — stop early at visit k!',
      hints: ['Pass k by reference OR use iterative stack inorder.'],
    },
    brute: {
      overview: 'Collect full inorder array and return v[k - 1].',
      steps: ['Always visits ALL n nodes even when k = 1.'],
      code: `// Early-stopping iterative stack stops right at node #k!`,
      lineByLine: [['Note', 'O(h + k) beats O(n) when k is small!']],
      dryRun: { headers: ['Inorder', 'k=1'], rows: [['[1,2,3,4]', '1']], finalOutput: '1' },
      time: 'O(n)',
      space: 'O(n)',
      whySlow: 'Visits unnecessary right subtrees after k.',
    },
    optimal: {
      name: 'Iterative Inorder Early Stop',
      discovery: 'Decrement k upon popping each node; return immediately when k hits 0!',
      steps: ['Push left spine -> pop -> if (--k == 0) return curr->val -> go right.'],
      code: `int kthSmallest(TreeNode* root, int k) {
    stack<TreeNode*> st;
    TreeNode* curr = root;
    while (curr || !st.empty()) {
        while (curr) { st.push(curr); curr = curr->left; }
        curr = st.top(); st.pop();
        if (--k == 0) return curr->val;
        curr = curr->right;
    }
    return -1;
}`,
      lineByLine: [['Line 7', 'Exits instantly after k smallest visits!']],
      dryRun: { headers: ['Popped', 'k left'], rows: [['1', '0 -> return 1']], finalOutput: '1' },
      time: 'O(h + k)',
      space: 'O(h)',
    },
    edgeCases: ['k == 1 (leftmost node).', 'k == n (rightmost node).'],
    interview: {
      script: 'Iterative inorder stops immediately on the kth popped node in O(h + k) time and O(h) space without allocating a full sorted array.',
      followUps: ['Frequent BST updates -> augment each node with subtree size for O(h) queries!'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Inorder visits BST ascending.',
      oneLiner: 'Iterative inorder; if (--k == 0) return curr->val.',
      formula: 'O(h + k)',
      trap: 'Forgetting to pass k by reference in recursive version.',
    },
  },
  'bt-12': {
    constraints: '0 <= nodes <= 5000, negative node values allowed!',
    thinking: {
      observeFirst: 'Match ONLY at a true LEAF node (!left && !right)!',
      hints: ['Subtract root->val going down.', 'Return true only when !left && !right && root->val == rem.'],
    },
    brute: {
      overview: 'Collect all root-to-leaf path sums into a vector and search.',
      steps: ['Uses O(n) extra space unnecessarily.'],
      code: `// Direct top-down subtraction short-circuits on the first matching leaf!`,
      lineByLine: [['Note', 'No path vector needed.']],
      dryRun: { headers: ['Path', 'Sum'], rows: [['5→4→11→2', '22 ✓']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(h)',
      whySlow: 'Unneeded extra storage.',
    },
    optimal: {
      name: 'Top-Down Remainder DFS',
      discovery: 'Pass remaining sum downward and test equality strictly at leaf nodes.',
      steps: ['if (!root) return false.', 'if leaf return val == target.', 'OR left and right with target - val.'],
      code: `bool hasPathSum(TreeNode* root, int targetSum) {
    if (!root) return false;
    if (!root->left && !root->right) return root->val == targetSum;
    int rem = targetSum - root->val;
    return hasPathSum(root->left, rem) || hasPathSum(root->right, rem);
}`,
      lineByLine: [['Line 3', 'Prevents stopping early at an internal node with one null child!']],
      dryRun: { headers: ['Node', 'rem'], rows: [['5', '17'], ['4', '13'], ['11', '2'], ['2 (leaf)', '2 == 2 ✓']], finalOutput: 'true' },
      time: 'O(n)',
      space: 'O(h)',
    },
    edgeCases: ['Empty tree with targetSum = 0 -> false!', '[1, 2], target = 1 -> false (1 is NOT a leaf!).', 'Negative values!'],
    interview: {
      script: 'Checking !left && !right ensures we only accept complete root-to-leaf paths, safely handling negative values in O(n)/O(h).',
      followUps: ['Path Sum II (return all paths).', 'Path Sum III (prefix sum + Hash Map on tree).'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Internal node != Leaf node.',
      oneLiner: 'if (!l && !r) return val == target; else OR children(target - val).',
      formula: 'leaf iff !left && !right',
      trap: 'Checking target == 0 at nullptr instead of at true leaf!',
    },
  },
}
