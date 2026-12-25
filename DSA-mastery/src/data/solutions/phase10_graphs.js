/**
 * Phase 10 — Graphs C++17 Master Solutions (Questions 97–106)
 */
export const PHASE_10_SOLUTIONS = {
  'gr-01': {
    constraints: '1 <= m, n <= 300, grid chars "0" or "1".',
    thinking: {
      observeFirst: 'Each unvisited "1" triggers a flood-fill DFS/BFS that sinks its whole island!',
      hints: ['Only 4 directions (up/down/left/right).', 'Mark visited immediately upon discovery/enqueue.'],
    },
    brute: {
      overview: 'Separate visited[m][n] matrix with DFS.',
      steps: ['Works cleanly if input grid must stay read-only!'],
      code: `// Same O(m*n) time; uses O(m*n) visited matrix to preserve input.`,
      lineByLine: [['Note', 'Ask interviewer whether mutating grid in-place is allowed.']],
      dryRun: { headers: ['Islands'], rows: [['Component 1 + Component 2 = 2']], finalOutput: '2' },
      time: 'O(m × n)',
      space: 'O(m × n)',
      whySlow: 'Same time; in-place sinking saves visited matrix memory.',
    },
    optimal: {
      name: 'In-Place Flood-Fill DFS',
      discovery: 'Flipping "1" -> "0" marks visited directly inside grid.',
      steps: ['Scan every cell.', 'On "1": ++islands, sink entire 4-connected cluster.'],
      code: `void sinkIsland(vector<vector<char>>& g, int r, int c) {
    int m = g.size(), n = g[0].size();
    if (r < 0 || r >= m || c < 0 || c >= n || g[r][c] != '1') return;
    g[r][c] = '0';
    sinkIsland(g, r + 1, c); sinkIsland(g, r - 1, c);
    sinkIsland(g, r, c + 1); sinkIsland(g, r, c - 1);
}
int numIslands(vector<vector<char>>& grid) {
    int islands = 0;
    for (int r = 0; r < static_cast<int>(grid.size()); ++r)
        for (int c = 0; c < static_cast<int>(grid[0].size()); ++c)
            if (grid[r][c] == '1') { ++islands; sinkIsland(grid, r, c); }
    return islands;
}`,
      lineByLine: [['Line 4', 'Sink immediately before recursing neighbors to avoid infinite cycles!']],
      dryRun: { headers: ['Hit', 'Action', 'Count'], rows: [['(0,0)', 'sink 3 cells', '1'], ['(1,3)', 'sink 3 cells', '2']], finalOutput: '2' },
      time: 'O(m × n)',
      space: 'O(m × n) worst stack',
    },
    edgeCases: ['All water -> 0.', 'All land -> 1.', 'Diagonal cells do NOT connect.'],
    interview: {
      script: 'Each unseen "1" starts a DFS that sinks the entire 4-connected component in O(m × n) total time. If input cannot be mutated, I use a visited matrix or BFS queue.',
      followUps: ['Number of Distinct Islands', 'Max Area of Island.'],
      whenNotToUse: 'Use BFS queue if grid is huge and recursion depth risks stack overflow.',
    },
    remember: {
      coreObservation: 'Mark visited immediately upon entry!',
      oneLiner: 'On "1": count++, DFS sink 4 neighbors to "0".',
      formula: '4-dir only (no diagonals)',
      trap: 'Forgetting to mark cell visited before enqueueing in BFS version.',
    },
  },
  'gr-02': {
    constraints: '1 <= m, n <= 50, guard origColor == newColor!',
    thinking: {
      observeFirst: 'IF image[sr][sc] == color, return IMMEDIATELY or DFS loops infinitely!',
      hints: ['Save origColor before starting DFS.'],
    },
    brute: {
      overview: 'BFS queue flood fill.',
      steps: ['Iterative alternative using queue<pair<int,int>>.'],
      code: `// Same O(m*n) complexity; iterative BFS avoids deep recursion.`,
      lineByLine: [['Note', 'Always include orig == color guard in both DFS and BFS!']],
      dryRun: { headers: ['Recolored'], rows: [['5 pixels -> 2']], finalOutput: 'Recolored image' },
      time: 'O(m × n)',
      space: 'O(m × n)',
      whySlow: 'Same time; DFS is shorter.',
    },
    optimal: {
      name: 'Guarded 4-Dir DFS',
      discovery: 'Instant early return on orig == color prevents infinite self-visits.',
      steps: ['Save orig = img[sr][sc].', 'If orig == color return img.', 'DFS repaint connected orig pixels.'],
      code: `void paintDFS(vector<vector<int>>& img, int r, int c, int orig, int color) {
    int m = img.size(), n = img[0].size();
    if (r < 0 || r >= m || c < 0 || c >= n || img[r][c] != orig) return;
    img[r][c] = color;
    paintDFS(img, r + 1, c, orig, color); paintDFS(img, r - 1, c, orig, color);
    paintDFS(img, r, c + 1, orig, color); paintDFS(img, r, c - 1, orig, color);
}
vector<vector<int>> floodFill(vector<vector<int>>& image, int sr, int sc, int color) {
    int orig = image[sr][sc];
    if (orig != color) paintDFS(image, sr, sc, orig, color);
    return image;
}`,
      lineByLine: [['Line 10', 'CRITICAL guard preventing infinite loop!']],
      dryRun: { headers: ['Seed', 'orig', 'color'], rows: [['(1,1)', '1', '2 -> 5 painted']], finalOutput: 'Updated grid' },
      time: 'O(m × n)',
      space: 'O(m × n) stack',
    },
    edgeCases: ['origColor ALREADY equals newColor!'],
    interview: {
      script: 'The key trap here is origColor == newColor causing infinite recursion. Guarding that up front makes 4-directional DFS clean and O(m × n).',
      followUps: ['Coloring a Border.'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'orig == newColor causes infinite recursion!',
      oneLiner: 'if (orig != color) dfsPaint(sr, sc, orig, color).',
      formula: 'if (orig == color) return image;',
      trap: 'Omitting same-color guard.',
    },
  },
  'gr-03': {
    constraints: '1 <= m, n <= 10, 0=empty, 1=fresh, 2=rotten.',
    thinking: {
      observeFirst: 'Simultaneous spreading from multiple rotten oranges requires MULTI-SOURCE BFS!',
      hints: ['Enqueue ALL initially rotten oranges at minute 0.', 'Count fresh oranges; return 0 immediately if fresh == 0.'],
    },
    brute: {
      overview: 'Simulate whole grid copy each minute until no new oranges rot.',
      steps: ['O((m*n)²) worst case.'],
      code: `// Re-scanning entire grid every minute wastes massive work — BFS visits each cell once!`,
      lineByLine: [['Note', 'Queue BFS handles parallel waves cleanly in O(m*n).']],
      dryRun: { headers: ['Min', 'Fresh'], rows: [['0', '6'], ['4', '0']], finalOutput: '4' },
      time: 'O((m×n)²)',
      space: 'O(m × n)',
      whySlow: 'Scans unchanged cells repeatedly.',
    },
    optimal: {
      name: 'Multi-Source Level BFS',
      discovery: 'Seeding queue with all sources computes exact minimum wave time in one pass!',
      steps: ['Count fresh & enqueue all rotten.', 'While !q.empty() && fresh > 0: process level, ++minutes.'],
      code: `int orangesRotting(vector<vector<int>>& grid) {
    int m = grid.size(), n = grid[0].size(), fresh = 0;
    queue<pair<int, int>> q;
    for (int r = 0; r < m; ++r)
        for (int c = 0; c < n; ++c) {
            if (grid[r][c] == 2) q.push({r, c});
            else if (grid[r][c] == 1) ++fresh;
        }
    int mins = 0, dr[4] = {1,-1,0,0}, dc[4] = {0,0,1,-1};
    while (!q.empty() && fresh > 0) {
        ++mins;
        for (int sz = q.size(); sz > 0; --sz) {
            auto [r, c] = q.front(); q.pop();
            for (int d = 0; d < 4; ++d) {
                int nr = r + dr[d], nc = c + dc[d];
                if (nr >= 0 && nr < m && nc >= 0 && nc < n && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2; --fresh; q.push({nr, nc});
                }
            }
        }
    }
    return fresh == 0 ? mins : -1;
}`,
      lineByLine: [['Line 10', 'Checking fresh > 0 stops incrementing mins after the last orange already rotted!']],
      dryRun: { headers: ['Minute', 'Fresh Left'], rows: [['0', '6'], ['1', '4'], ['2', '2'], ['3', '1'], ['4', '0']], finalOutput: '4' },
      time: 'O(m × n)',
      space: 'O(m × n)',
    },
    edgeCases: ['0 fresh oranges initially -> returns 0 (NOT -1!).', 'Isolated fresh orange -> -1.'],
    interview: {
      script: 'Because all rotten oranges spread simultaneously, Multi-Source BFS seeds every rotten cell at t=0 and loops while !q.empty() && fresh > 0 to avoid off-by-one timing.',
      followUps: ['01 Matrix / Walls and Gates (exact same Multi-Source BFS!).'],
      whenNotToUse: 'DFS fails to guarantee simultaneous minimum wave time.',
    },
    remember: {
      coreObservation: 'Simultaneous spread = Multi-Source BFS!',
      oneLiner: 'Seed all 2s; loop while (!q.empty() && fresh > 0).',
      formula: 'return fresh == 0 ? mins : -1',
      trap: 'Off-by-one minute count when last wave rots nothing.',
    },
  },
  'gr-04': {
    constraints: '0 <= nodes <= 100, connected undirected graph (may contain cycles).',
    thinking: {
      observeFirst: 'Map original Node* -> cloned Node* BEFORE recursing neighbors!',
      hints: ['If orig already in map, return map[orig] immediately (stops cycles!).'],
    },
    brute: {
      overview: 'BFS clone using unordered_map<Node*, Node*>.',
      steps: ['Iterative BFS equivalent using exact same map.'],
      code: `// Both DFS and BFS run in O(V + E) time and O(V) space.`,
      lineByLine: [['Note', 'Save clone in map BEFORE visiting neighbors in both approaches!']],
      dryRun: { headers: ['Nodes'], rows: [['Cloned 1..4 cleanly']], finalOutput: 'Deep copy root' },
      time: 'O(V + E)',
      space: 'O(V)',
      whySlow: 'Same asymptotic cost.',
    },
    optimal: {
      name: 'DFS + Old→New Identity Map',
      discovery: 'Registering clone in map before recursing breaks cycles automatically.',
      steps: ['If !node return null.', 'If map.count(node) return map[node].', 'Create clone, save in map, recurse neighbors.'],
      code: `Node* cloneDFS(Node* node, unordered_map<Node*, Node*>& mp) {
    if (!node) return nullptr;
    auto it = mp.find(node);
    if (it != mp.end()) return it->second;
    Node* copy = new Node(node->val);
    mp[node] = copy;
    for (Node* nei : node->neighbors) {
        copy->neighbors.push_back(cloneDFS(nei, mp));
    }
    return copy;
}
Node* cloneGraph(Node* node) {
    unordered_map<Node*, Node*> mp;
    return cloneDFS(node, mp);
}`,
      lineByLine: [['Line 6', 'MUST happen BEFORE the neighbor loop or cycles stack-overflow!']],
      dryRun: { headers: ['Node', 'Map Created First?'], rows: [['1..4', 'Yes -> links reattached']], finalOutput: 'Deep copy' },
      time: 'O(V + E)',
      space: 'O(V)',
    },
    edgeCases: ['Empty graph (nullptr).', 'Single node with no neighbors.'],
    interview: {
      script: 'An unordered_map from original to cloned node breaks cycles and ensures every node is cloned exactly once in O(V + E) time.',
      followUps: ['Copy List with Random Pointer.'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Save clone in map BEFORE recursing neighbors.',
      oneLiner: 'mp[orig] = copy; then clone neighbors.',
      formula: 'if (mp.count(node)) return mp[node];',
      trap: 'Inserting into map after loop causes infinite recursion.',
    },
  },
  'gr-05': {
    constraints: '1 <= numCourses <= 2000, prerequisites pairs [course, prereq].',
    thinking: {
      observeFirst: 'Can finish all courses IFF directed prerequisite graph has NO cycle (DAG)!',
      hints: ['Kahn’s Algorithm: track indegree[], enqueue all 0-indegree courses.', 'Check taken == numCourses.'],
    },
    brute: {
      overview: '3-color DFS cycle detection (0=unvisited, 1=visiting, 2=done).',
      steps: ['Hitting state 1 inside DFS means directed cycle!'],
      code: `// DFS 3-color also runs in O(V + E); Kahn's BFS naturally unlocks Course Schedule II!`,
      lineByLine: [['Note', 'Kahn’s BFS is cleaner and yields exact order too.']],
      dryRun: { headers: ['Result'], rows: [['No cycle -> true']], finalOutput: 'true' },
      time: 'O(V + E)',
      space: 'O(V + E)',
      whySlow: 'Same asymptotic cost.',
    },
    optimal: {
      name: "Kahn's Algorithm (Topological Sort)",
      discovery: 'Repeatedly peeling 0-prerequisite nodes leaves cycles stuck forever!',
      steps: ['Build adj[pre] -> course and indeg[course]++.', 'Enqueue indeg == 0.', 'BFS decrementing neighbors; return taken == numCourses.'],
      code: `bool canFinish(int numCourses, const vector<vector<int>>& prereqs) {
    vector<vector<int>> adj(numCourses);
    vector<int> indeg(numCourses, 0);
    for (const auto& p : prereqs) {
        adj[p[1]].push_back(p[0]);
        ++indeg[p[0]];
    }
    queue<int> q;
    for (int i = 0; i < numCourses; ++i)
        if (indeg[i] == 0) q.push(i);
    int taken = 0;
    while (!q.empty()) {
        int u = q.front(); q.pop();
        ++taken;
        for (int v : adj[u])
            if (--indeg[v] == 0) q.push(v);
    }
    return taken == numCourses;
}`,
      lineByLine: [['Lines 5-6', 'Edge direction: prerequisite p[1] unlocks course p[0].'], ['Line 18', 'Cycle nodes never drop to indegree 0!']],
      dryRun: { headers: ['Pop', 'taken'], rows: [['0', '1'], ['1', '2 -> 2==2 true']], finalOutput: 'true' },
      time: 'O(V + E)',
      space: 'O(V + E)',
    },
    edgeCases: ['Disconnected courses.', 'Self-loop [0, 0] -> false.', 'Empty prerequisites -> true.'],
    interview: {
      script: 'Kahn’s algorithm processes courses as their in-degree reaches 0. Any cycle traps nodes above 0, so taken == numCourses checks DAG validity in O(V + E).',
      followUps: ['Course Schedule II (return the valid order vector!).'],
      whenNotToUse: 'No downside for directed cycle/ordering problems.',
    },
    remember: {
      coreObservation: 'Cycle exists iff Kahn processes < V nodes.',
      oneLiner: 'Enqueue indeg 0 -> pop, decrement neighbors -> check taken == V.',
      formula: 'return taken == numCourses;',
      trap: 'Reversing prerequisite edge direction.',
    },
  },
  'gr-06': {
    constraints: '1 <= n <= 200, symmetric n×n adjacency matrix.',
    thinking: {
      observeFirst: 'Count connected components across n cities using DFS or Union-Find!',
      hints: ['Start provinces = n; decrement whenever union(i, j) merges two separate groups.'],
    },
    brute: {
      overview: 'DFS marking visited[n] from each unvisited city.',
      steps: ['Loop i = 0..n-1; if !vis[i], ++count, dfs(i).'],
      code: `void dfsProv(int u, const vector<vector<int>>& g, vector<bool>& vis) {
    vis[u] = true;
    for (int v = 0; v < static_cast<int>(g.size()); ++v)
        if (g[u][v] == 1 && !vis[v]) dfsProv(v, g, vis);
}
int findCircleNumDFS(const vector<vector<int>>& isConnected) {
    int n = isConnected.size(), cnt = 0;
    vector<bool> vis(n, false);
    for (int i = 0; i < n; ++i)
        if (!vis[i]) { ++cnt; dfsProv(i, isConnected, vis); }
    return cnt;
}`,
      lineByLine: [['Line 10', 'Each fresh DFS launch discovers one new province.']],
      dryRun: { headers: ['Provinces'], rows: [['{0,1}, {2} -> 2']], finalOutput: '2' },
      time: 'O(n²)',
      space: 'O(n)',
      whySlow: 'Same O(n²) matrix read; DSU shines when edges arrive dynamically!',
    },
    optimal: {
      name: 'Disjoint Set Union (Union-Find)',
      discovery: 'Path compression + merging upper triangle (j = i+1) cleanly counts components.',
      steps: ['Init parent[i]=i, count=n.', 'For j>i where connected: union(i, j) decrements count on merge.'],
      code: `int findCircleNum(const vector<vector<int>>& isConnected) {
    int n = isConnected.size(), count = n;
    vector<int> parent(n);
    iota(parent.begin(), parent.end(), 0);
    function<int(int)> find = [&](int x) {
        return parent[x] == x ? x : parent[x] = find(parent[x]);
    };
    for (int i = 0; i < n; ++i) {
        for (int j = i + 1; j < n; ++j) {
            if (isConnected[i][j] == 1) {
                int a = find(i), b = find(j);
                if (a != b) { parent[a] = b; --count; }
            }
        }
    }
    return count;
}`,
      lineByLine: [['Line 6', 'Path compression flattens tree for near-O(1) lookups!']],
      dryRun: { headers: ['Edge', 'count'], rows: [['(0,1)', '3 -> 2']], finalOutput: '2' },
      time: 'O(n² α(n))',
      space: 'O(n)',
    },
    edgeCases: ['All isolated cities -> n.', 'All connected -> 1.'],
    interview: {
      script: 'Both DFS and Union-Find solve this in O(n²) reading the matrix. Union-Find with path compression is ideal if connections arrive dynamically as an edge stream.',
      followUps: ['Redundant Connection (cycle detection with DSU).'],
      whenNotToUse: 'DFS is slightly simpler for static small graphs.',
    },
    remember: {
      coreObservation: 'Every successful union() cuts component count by 1.',
      oneLiner: 'Start count = n; merge upper triangle; decrement on new merge.',
      formula: 'parent[x] = find(parent[x])',
      trap: 'Confusing matrix node indices with 2D grid islands.',
    },
  },
  'gr-07': {
    constraints: 'Undirected graph possibly disconnected.',
    thinking: {
      observeFirst: 'In an undirected graph, seeing your immediate PARENT is normal — seeing any OTHER visited node = CYCLE!',
      hints: ['Pass parent into DFS(node, parent).', 'Loop over ALL vertices 0..V-1 for disconnected components!'],
    },
    brute: {
      overview: 'BFS storing {node, parent} pairs inside queue.',
      steps: ['Iterative BFS alternative avoiding recursion stack.'],
      code: `// Same O(V + E); DFS and Union-Find are ultra-concise.`,
      lineByLine: [['Note', 'Always skip edge back to immediate parent.']],
      dryRun: { headers: ['Triangle'], rows: [['2->0 != parent(1) -> CYCLE']], finalOutput: 'true' },
      time: 'O(V + E)',
      space: 'O(V)',
      whySlow: 'Same complexity.',
    },
    optimal: {
      name: 'DFS with Parent Tracking',
      discovery: 'Track parent so back-edge detection is one clean check: nei != parent.',
      steps: ['Loop i = 0..V-1: if !vis[i] && dfs(i, -1) return true.'],
      code: `bool cycleDFS(int u, int parent, const vector<vector<int>>& adj, vector<bool>& vis) {
    vis[u] = true;
    for (int v : adj[u]) {
        if (!vis[v]) {
            if (cycleDFS(v, u, adj, vis)) return true;
        } else if (v != parent) {
            return true;
        }
    }
    return false;
}
bool hasUndirectedCycle(int V, const vector<vector<int>>& adj) {
    vector<bool> vis(V, false);
    for (int i = 0; i < V; ++i)
        if (!vis[i] && cycleDFS(i, -1, adj, vis)) return true;
    return false;
}`,
      lineByLine: [['Line 6', 'Visited non-parent neighbor proves a cycle exists!']],
      dryRun: { headers: ['u', 'parent', 'v'], rows: [['1', '0', '2 (unvis)'], ['2', '1', '0 (vis, !=1) -> TRUE']], finalOutput: 'true' },
      time: 'O(V + E)',
      space: 'O(V)',
    },
    edgeCases: ['Disconnected graph where cycle hides outside component 0!'],
    interview: {
      script: 'Tracking parent avoids flagging undirected reverse edges as cycles. A visited non-parent neighbor proves a cycle in O(V + E). For edge lists, Union-Find is even cleaner.',
      followUps: ['Contrast with Directed Cycle Detection (recursion stack / Kahn’s).'],
      whenNotToUse: 'Wrong method for DIRECTED graphs!',
    },
    remember: {
      coreObservation: 'Visited && neighbor != parent => undirected cycle.',
      oneLiner: 'Loop all components calling dfs(i, -1).',
      formula: 'else if (v != parent) return true;',
      trap: 'Checking only component 0 on disconnected graphs.',
    },
  },
  'gr-08': {
    constraints: '1 <= n <= 100, undirected adjacency list (may be disconnected).',
    thinking: {
      observeFirst: 'Bipartite == 2-colorable (no edge connects same color, i.e., NO odd cycle!).',
      hints: ['color(n, -1); assign 0 to unvisited start, paint neighbors 1 - color[u].'],
    },
    brute: {
      overview: 'DFS 2-coloring equivalent.',
      steps: ['Same O(V+E) time.'],
      code: `// Both BFS and DFS 2-coloring run in O(V + E) time and O(V) space.`,
      lineByLine: [['Note', 'Remember to loop every node for disconnected components!']],
      dryRun: { headers: ['4-cycle'], rows: [['0(B),1(R),2(B),3(R) -> true']], finalOutput: 'true' },
      time: 'O(V + E)',
      space: 'O(V)',
      whySlow: 'Same complexity.',
    },
    optimal: {
      name: 'BFS 2-Coloring',
      discovery: 'Assign opposite color (1 - c) to every neighbor; any clash returns false immediately.',
      steps: ['color(n, -1).', 'For every uncolored node i: BFS setting neighbors 1 - color[u].'],
      code: `bool isBipartite(const vector<vector<int>>& graph) {
    int n = graph.size();
    vector<int> color(n, -1);
    for (int i = 0; i < n; ++i) {
        if (color[i] != -1) continue;
        queue<int> q;
        color[i] = 0;
        q.push(i);
        while (!q.empty()) {
            int u = q.front(); q.pop();
            for (int v : graph[u]) {
                if (color[v] == -1) {
                    color[v] = 1 - color[u];
                    q.push(v);
                } else if (color[v] == color[u]) {
                    return false;
                }
            }
        }
    }
    return true;
}`,
      lineByLine: [['Line 13', 'Flipping 0 ↔ 1 cleanly with `1 - color[u]`.']],
      dryRun: { headers: ['Node', 'Color'], rows: [['0,2', '0 (Blue)'], ['1,3', '1 (Red)']], finalOutput: 'true' },
      time: 'O(V + E)',
      space: 'O(V)',
    },
    edgeCases: ['Disconnected odd cycle (triangle in component 2).', 'Isolated nodes (valid bipartite).'],
    interview: {
      script: 'A graph is bipartite iff it is 2-colorable (zero odd cycles). BFS colors every connected component with alternating 0/1 colors in O(V + E).',
      followUps: ['Possible Bipartition.'],
      whenNotToUse: 'No downside.',
    },
    remember: {
      coreObservation: 'Odd cycle = NOT bipartite!',
      oneLiner: 'Color neighbors 1 - color[u]; clash = false.',
      formula: 'color[v] = 1 - color[u]',
      trap: 'Starting BFS only from node 0.',
    },
  },
  'gr-09': {
    constraints: '1 <= n <= 100, 8-directional moves across 0 cells.',
    thinking: {
      observeFirst: 'Equal step cost 1 -> BFS guarantees shortest path on FIRST arrival!',
      hints: ['Check blocked start (0,0) OR blocked end (n-1,n-1) immediately!', 'Start distance = 1 (counts cells, not edges!).'],
    },
    brute: {
      overview: 'DFS exploring all simple paths (exponential TLE!).',
      steps: ['Never use DFS for shortest path in unweighted graphs!'],
      code: `// DFS explores exponential paths — ALWAYS use BFS for unweighted shortest path!`,
      lineByLine: [['Note', 'BFS visits each cell at most once -> O(n²).']],
      dryRun: { headers: ['Path'], rows: [['(0,0)->(1,1)->(2,2) = 3']], finalOutput: '3' },
      time: 'O(8^(n²))',
      space: 'O(n²)',
      whySlow: 'Catastrophic exponential blowup.',
    },
    optimal: {
      name: '8-Directional BFS',
      discovery: 'Wavefront expansion hits target in guaranteed minimal cell count.',
      steps: ['Guard start/end blocked.', 'Enqueue (0,0) dist=1, mark visited.', 'Expand all 8 dirs.'],
      code: `int shortestPathBinaryMatrix(vector<vector<int>>& grid) {
    int n = grid.size();
    if (grid[0][0] == 1 || grid[n - 1][n - 1] == 1) return -1;
    queue<tuple<int, int, int>> q;
    q.push({0, 0, 1});
    grid[0][0] = 1;
    while (!q.empty()) {
        auto [r, c, d] = q.front(); q.pop();
        if (r == n - 1 && c == n - 1) return d;
        for (int dr = -1; dr <= 1; ++dr) {
            for (int dc = -1; dc <= 1; ++dc) {
                int nr = r + dr, nc = c + dc;
                if (nr >= 0 && nr < n && nc >= 0 && nc < n && grid[nr][nc] == 0) {
                    grid[nr][nc] = 1;
                    q.push({nr, nc, d + 1});
                }
            }
        }
    }
    return -1;
}`,
      lineByLine: [['Line 14', 'Mark visited immediately upon push to prevent duplicate queue entries!']],
      dryRun: { headers: ['Step', 'Cell', 'dist'], rows: [['1', '(0,0)', '1'], ['2', '(1,1)', '2'], ['3', '(2,2)', '3 -> HIT']], finalOutput: '3' },
      time: 'O(n²)',
      space: 'O(n²)',
    },
    edgeCases: ['1×1 grid [[0]] -> 1.', 'Blocked start [[1,...]] -> -1.'],
    interview: {
      script: 'Because every move costs 1, BFS guarantees the first visit to (n-1,n-1) is optimal in O(n²) time and space.',
      followUps: ['A* heuristic optimization for giant grids.'],
      whenNotToUse: 'Use Dijkstra if cells have varying travel costs!',
    },
    remember: {
      coreObservation: 'Unweighted shortest path = BFS, NEVER DFS.',
      oneLiner: '8-dir BFS starting dist=1; guard start & end.',
      formula: 'dr, dc ∈ {-1, 0, 1}',
      trap: 'Forgetting blocked start/end check or counting edges instead of cells.',
    },
  },
  'gr-10': {
    constraints: '1 <= n <= 100, non-negative directed weights w >= 0.',
    thinking: {
      observeFirst: 'Weighted positive edges -> BFS fails, Dijkstra’s Min-Heap wins!',
      hints: ['Nodes are 1-indexed (size n+1!).', 'Skip stale heap entries with if (d > dist[u]) continue.'],
    },
    brute: {
      overview: 'Bellman-Ford relaxing all E edges V-1 times.',
      steps: ['O(V × E) — handles negative weights too, though slower than Dijkstra for positive weights!'],
      code: `// Bellman-Ford runs in O(V * E); Dijkstra runs in O(E log V) for w >= 0!`,
      lineByLine: [['Note', 'Mention Bellman-Ford when asked about negative edge weights!']],
      dryRun: { headers: ['dist'], rows: [['[0, 1, 1, 2] -> max=2']], finalOutput: '2' },
      time: 'O(V × E)',
      space: 'O(V)',
      whySlow: 'Slower when all edge weights are non-negative.',
    },
    optimal: {
      name: "Dijkstra's Shortest Path",
      discovery: 'Min-heap greedily settles lowest arrival time next and relaxes outgoing edges.',
      steps: ['dist(n+1, INF), dist[k]=0.', 'Min-heap {d, u}.', 'Relax edges; answer = max(dist[1..n]).'],
      code: `int networkDelayTime(const vector<vector<int>>& times, int n, int k) {
    vector<vector<pair<int, int>>> adj(n + 1);
    for (const auto& t : times) adj[t[0]].push_back({t[1], t[2]});
    const int INF = 1e9;
    vector<int> dist(n + 1, INF);
    dist[k] = 0;
    using P = pair<int, int>;
    priority_queue<P, vector<P>, greater<P>> pq;
    pq.push({0, k});
    while (!pq.empty()) {
        auto [d, u] = pq.top(); pq.pop();
        if (d > dist[u]) continue;
        for (auto [v, w] : adj[u]) {
            if (d + w < dist[v]) {
                dist[v] = d + w;
                pq.push({dist[v], v});
            }
        }
    }
    int ans = 0;
    for (int i = 1; i <= n; ++i) {
        if (dist[i] == INF) return -1;
        ans = max(ans, dist[i]);
    }
    return ans;
}`,
      lineByLine: [['Line 12', 'Skips outdated heap duplicates cleanly!']],
      dryRun: { headers: ['Pop', 'Relaxed dist'], rows: [['(0,2)', '1:1, 3:1'], ['(1,3)', '4:2 -> max 2']], finalOutput: '2' },
      time: 'O(E log V)',
      space: 'O(V + E)',
    },
    edgeCases: ['1-indexed nodes (loop 1..n, NOT 0..n-1!).', 'Unreachable node -> return -1.'],
    interview: {
      script: 'Dijkstra computes shortest arrival times from node k in O(E log V). The time until every node receives the signal is the maximum across dist[1..n] (or -1 if any remains INF).',
      followUps: ['Negative weights? Use Bellman-Ford!'],
      whenNotToUse: 'FAILS on negative edge weights!',
    },
    remember: {
      coreObservation: 'Positive weights + shortest path = Dijkstra.',
      oneLiner: 'Min-heap {d, u}; skip stale d > dist[u]; relax edges.',
      formula: 'if (d + w < dist[v]) update & push',
      trap: 'Using Dijkstra with negative edges or 0-indexing 1..n nodes.',
    },
  },
}
