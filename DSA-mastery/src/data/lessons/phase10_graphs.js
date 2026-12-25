/**
 * Phase 10 — Graphs (Questions 97–106)
 */
export const PHASE_10_LESSONS = {
  'gr-01': {
    title: 'Number of Islands',
    difficulty: 'medium',
    pattern: 'Grid DFS / BFS Flood Fill',
    tags: ['Graph', 'Grid', 'DFS', 'BFS', 'Top Interview'],
    complexity: { time: 'O(m × n)', space: 'O(m × n) worst' },
    sampleIO: {
      input: 'grid of "1" (land) and "0" (water)',
      output: 'count of disconnected land islands',
      explain: 'Each connected 4-directional component of "1"s counts as 1 island.',
    },
    introduction:
      'Count how many separate islands ("1"s connected horizontally or vertically) exist in a 2D ocean map of "0"s.',
    whatItAsks:
      'Return the total number of connected land components.',
    realLifeExample:
      'Satellite image segmentation counting separate objects or connected blobs.',
    prerequisites: ['2D grid traversal', '4-direction offset array'],
    fundamentalRefs: [
      {
        refId: 'graphTraversal',
        howItHelps:
          'Whenever double loop encounters unseen "1", increment count and sink the entire connected island to "0" with DFS/BFS so we never count it twice!',
      },
    ],
    terminology: [
      { term: 'Connected Component', meaning: 'A group of land cells reachable from each other using up/down/left/right moves.' },
    ],
    whyNeeded:
      'Classic #1 gateway problem into every Graph interview question!',
    patternClues: [
      'Count separate clusters/regions on a 2D grid',
    ],
    logicExplanation: [
      'Loop r = 0..m-1, c = 0..n-1.',
      'If grid[r][c] == "1": islands++, call sink(r, c) (DFS or BFS).',
      'sink marks cell "0" and visits all 4 in-bounds land neighbors.',
    ],
    mistakesAndEdgeCases: [
      'Counting diagonal cells (problem explicitly specifies 4-directional only!).',
      'Marking visited AFTER popping from BFS queue instead of when pushing (causes duplicate pushes & MLE/TLE!).',
    ],
    interviewRelevance:
      'Probably the single most-asked Graph question in placement interviews.',
  },
  'gr-02': {
    title: 'Flood Fill',
    difficulty: 'easy',
    pattern: '4-Directional DFS / BFS',
    tags: ['Graph', 'Grid', 'DFS'],
    complexity: { time: 'O(m × n)', space: 'O(m × n) worst' },
    sampleIO: {
      input: 'image = [[1,1,1],[1,1,0],[1,0,1]], sr=1, sc=1, color=2',
      output: '[[2,2,2],[2,2,0],[2,0,1]]',
      explain: 'All connected pixels sharing original color 1 turn into 2.',
    },
    introduction:
      'Build the Paint Bucket tool! Click a starting pixel and recolor it plus every connected same-color neighbor.',
    whatItAsks:
      'Recolor the 4-connected component starting at (sr, sc) to new color.',
    realLifeExample:
      'Photoshop / MS Paint bucket fill tool.',
    prerequisites: ['Grid DFS/BFS'],
    fundamentalRefs: [
      {
        refId: 'graphTraversal',
        howItHelps:
          'Record origColor first; visit only in-bounds neighbors matching origColor and paint them color!',
      },
    ],
    terminology: [
      { term: 'Infinite Loop Trap', meaning: 'If origColor == newColor, returning immediately prevents recursing forever!' },
    ],
    whyNeeded:
      'Friendly warm-up to cement grid recursion and base-case discipline.',
    patternClues: [
      'Recolor/spread starting from one seed coordinate',
    ],
    logicExplanation: [
      'orig = image[sr][sc]. If orig == color, return image immediately!',
      'DFS(r, c): guard bounds & image[r][c] == orig. Paint image[r][c] = color, recurse 4 directions.',
    ],
    mistakesAndEdgeCases: [
      'Missing if (orig == color) return image — causes infinite recursion / Stack Overflow!',
    ],
    interviewRelevance:
      'Quick screening warm-up before Rotting Oranges.',
  },
  'gr-03': {
    title: 'Rotting Oranges',
    difficulty: 'medium',
    pattern: 'Multi-Source BFS',
    tags: ['Graph', 'BFS', 'Multi-Source', 'Top Interview'],
    complexity: { time: 'O(m × n)', space: 'O(m × n)' },
    sampleIO: {
      input: 'grid: 0=empty, 1=fresh, 2=rotten',
      output: 'minimum minutes until all fresh rot (or -1)',
      explain: 'All initially rotten oranges spread simultaneously wave by wave each minute.',
    },
    introduction:
      'Every minute, every rotten orange rots all 4 adjacent fresh oranges simultaneously! Find the minimum minutes until zero fresh oranges remain.',
    whatItAsks:
      'Return minimum elapsed minutes, or -1 if any fresh orange is unreachable.',
    realLifeExample:
      'Modeling simultaneous wildfire spread, virus waves, or parallel cache invalidation.',
    prerequisites: ['Level-order BFS queue'],
    fundamentalRefs: [
      {
        refId: 'graphTraversal',
        howItHelps:
          'DFS cannot calculate simultaneous minimum time! Push ALL initially rotten oranges into the queue at minute 0 -> Multi-Source BFS guarantees exact earliest rot wave!',
      },
    ],
    terminology: [
      { term: 'Multi-Source BFS', meaning: 'Seeding the queue with ALL starting sources before the while-loop starts.' },
    ],
    whyNeeded:
      'Teaches the exact moment BFS beats DFS: minimum time/distance from multiple simultaneous origins!',
    patternClues: [
      'Minimum minutes/steps spreading simultaneously from multiple cells',
    ],
    logicExplanation: [
      'Scan grid: enqueue all rotten (2) cells; count fresh (1) oranges.',
      'If fresh == 0 return 0.',
      'Run level-by-level BFS: each level increments minutes, rots adjacent fresh cells (fresh--), and enqueues them.',
      'Return fresh == 0 ? minutes : -1.',
    ],
    mistakesAndEdgeCases: [
      'Off-by-one on final minute (increment minutes only when current wave actually rotted at least one fresh orange, or check fresh > 0 inside loop!).',
      'Grid starting with 0 fresh oranges -> MUST return 0, not -1!',
    ],
    interviewRelevance:
      'Super high-frequency Amazon & Microsoft interview classic.',
  },
  'gr-04': {
    title: 'Clone Graph',
    difficulty: 'medium',
    pattern: 'DFS/BFS + Old→New Hash Map',
    tags: ['Graph', 'Hash Map', 'DFS'],
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    sampleIO: {
      input: 'Undirected connected graph node pointer',
      output: 'Deep copy of the entire graph',
      explain: 'Every cloned node has fresh memory address with cloned neighbor links.',
    },
    introduction:
      'Create a TRUE deep copy of an undirected graph that may contain cycles — reusing zero original node objects!',
    whatItAsks:
      'Return the cloned copy of the starting node preserving full connectivity.',
    realLifeExample:
      'Deep-cloning cyclic object graphs or dependency snapshots in memory.',
    prerequisites: ['Hash Map pointers', 'Graph DFS/BFS'],
    fundamentalRefs: [
      {
        refId: 'graphTraversal',
        howItHelps:
          'Map originalNode -> clonedNode! Store the clone in the map BEFORE recursing into neighbors so cycles reconnect safely without looping forever.',
      },
    ],
    terminology: [
      { term: 'Deep Copy', meaning: 'Every node object is freshly allocated; mutating the clone never affects the original.' },
    ],
    whyNeeded:
      'Classic test of cycle-safe graph traversal with identity mapping.',
    patternClues: [
      'Clone/deep-copy cyclic pointer structure',
    ],
    logicExplanation: [
      'If !node return nullptr.',
      'dfs(orig): if map contains orig, return map[orig].',
      'Create clone = new Node(orig->val); save map[orig] = clone.',
      'For each neighbor nei: clone->neighbors.push_back(dfs(nei)). Return clone.',
    ],
    mistakesAndEdgeCases: [
      'Saving map[orig] = clone AFTER recursing neighbors -> infinite cycle Stack Overflow!',
      'Empty graph (node == nullptr).',
    ],
    interviewRelevance:
      'Direct twin of Copy List with Random Pointer!',
  },
  'gr-05': {
    title: 'Course Schedule',
    difficulty: 'medium',
    pattern: "Kahn's Algorithm (Topological Sort)",
    tags: ['Graph', 'Topological Sort', 'DAG', 'Top Interview'],
    complexity: { time: 'O(V + E)', space: 'O(V + E)' },
    sampleIO: {
      input: 'numCourses = 2, prerequisites = [[1, 0]]',
      output: 'true',
      explain: 'Take course 0 first, then course 1 -> valid schedule with no cycle.',
    },
    introduction:
      'Some courses require completing prerequisite courses first. Determine if it is mathematically possible to finish ALL courses (i.e., no circular dependency!).',
    whatItAsks:
      'Return true if the prerequisite directed graph is a DAG (cycle-free), else false.',
    realLifeExample:
      'Build systems (npm, webpack, make), university course planners, spreadsheet formula cycle detection.',
    prerequisites: ['Adjacency list', 'Directed graph in-degree'],
    fundamentalRefs: [
      {
        refId: 'topologicalSort',
        howItHelps:
          'Peel off courses with 0 remaining prerequisites using a queue. If completed count == numCourses, no cycle exists!',
      },
    ],
    terminology: [
      { term: 'In-Degree', meaning: 'Count of incoming prerequisite edges waiting before a node can unlock.' },
    ],
    whyNeeded:
      'Detects cycles cleanly in directed graphs without messy 3-color recursion state (though DFS 3-state also works!).',
    patternClues: [
      'Prerequisites / task ordering / dependency cycle check',
    ],
    logicExplanation: [
      'Build directed edge pre -> course and increment indegree[course]++.',
      'Enqueue all courses with indegree == 0.',
      'Pop u, taken++. For neighbor v: indegree[v]--; if indegree[v] == 0, push v.',
      'Return taken == numCourses.',
    ],
    mistakesAndEdgeCases: [
      'Reversing edge direction (either direction works for cycle check alone, NOT for Course Schedule II order!).',
      'Disconnected components (Kahn handles them automatically!).',
    ],
    interviewRelevance:
      'Cornerstone directed-graph interview question. Follow-up is instantly Course Schedule II (return the order!).',
  },
  'gr-06': {
    title: 'Number of Provinces',
    difficulty: 'medium',
    pattern: 'Connected Components (DSU / DFS)',
    tags: ['Graph', 'Union-Find', 'DFS'],
    complexity: { time: 'O(n²)', space: 'O(n)' },
    sampleIO: {
      input: 'isConnected = [[1,1,0],[1,1,0],[0,0,1]]',
      output: '2',
      explain: 'Cities {0,1} form province 1; city {2} forms province 2.',
    },
    introduction:
      'Count how many isolated friend-groups/provinces exist when connections are given as an n×n adjacency matrix.',
    whatItAsks:
      'Return total connected components across n cities.',
    realLifeExample:
      'Detecting isolated network clusters or separate user communities.',
    prerequisites: ['Adjacency matrix loop', 'DFS or Union-Find'],
    fundamentalRefs: [
      {
        refId: 'unionFind',
        howItHelps:
          'Start with provinces = n. For every connected pair (i, j), if union(i, j) merges two separate groups, decrement provinces--!',
      },
      {
        refId: 'graphTraversal',
        howItHelps:
          'Equivalently, launch DFS from each unvisited city and increment count.',
      },
    ],
    terminology: [
      { term: 'Adjacency Matrix', meaning: 'isConnected[i][j] == 1 means direct undirected road between city i and city j.' },
    ],
    whyNeeded:
      'Shows graph inputs aren’t always edge lists — sometimes they arrive as n×n matrices.',
    patternClues: [
      'Count groups / provinces given symmetric matrix',
    ],
    logicExplanation: [
      'DFS way: visited(n, false). Loop i = 0..n-1; if !visited[i], provinces++, dfs(i).',
      'In dfs(u): mark visited[u] = true; for v = 0..n-1 if isConnected[u][v] == 1 && !visited[v], dfs(v).',
    ],
    mistakesAndEdgeCases: [
      'Confusing this with Number of Islands (grid cells vs matrix nodes representing city indices!).',
    ],
    interviewRelevance:
      'Great opportunity to showcase Union-Find cleanly alongside DFS.',
  },
  'gr-07': {
    title: 'Detect Cycle in an Undirected Graph',
    difficulty: 'medium',
    pattern: 'DFS (Track Parent) / Union-Find',
    tags: ['Graph', 'Cycle Detection', 'Union-Find'],
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    sampleIO: {
      input: 'Edges: (0-1), (1-2), (2-0)',
      output: 'true',
      explain: 'Edge (2-0) connects back to already-visited node 0 which is NOT parent 1!',
    },
    introduction:
      'In an undirected graph, every edge goes both ways (0↔1). So seeing your immediate parent again is NORMAL — seeing any OTHER visited node means a TRUE cycle!',
    whatItAsks:
      'Return true if ANY connected component of the undirected graph contains a cycle.',
    realLifeExample:
      'Validating whether a network topology is a loop-free spanning tree.',
    prerequisites: ['Graph DFS/BFS', 'Undirected parent rule'],
    fundamentalRefs: [
      {
        refId: 'graphTraversal',
        howItHelps:
          'Pass parent along in DFS(node, parent). If neighbor nei is ALREADY visited AND nei != parent -> CYCLE found!',
      },
      {
        refId: 'unionFind',
        howItHelps:
          'Even simpler for edge lists: if find(u) == find(v) BEFORE union(u, v), that edge closes a cycle!',
      },
    ],
    terminology: [
      { term: 'Back Edge', meaning: 'An edge pointing to an already visited non-parent vertex.' },
    ],
    whyNeeded:
      'Classic distinction: undirected cycle check (skip parent) vs directed cycle check (needs recursion stack / Kahn’s).',
    patternClues: [
      'Check if undirected graph is a valid tree / contains loop',
    ],
    logicExplanation: [
      'Loop all vertices 0..V-1 (handles disconnected components!).',
      'If !visited[i]: call dfs(i, -1).',
      'Mark visited[u]=true. For nei in adj[u]: if !visited[nei] recurse(nei, u); else if nei != parent return true.',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to check ALL disconnected components (only launching DFS from node 0 misses cycles elsewhere!).',
      'Flagging edge back to parent as a cycle.',
    ],
    interviewRelevance:
      'Interviewers often ask you to contrast Undirected vs Directed cycle detection immediately after.',
  },
  'gr-08': {
    title: 'Is Graph Bipartite?',
    difficulty: 'medium',
    pattern: '2-Coloring BFS / DFS',
    tags: ['Graph', 'BFS', 'Coloring'],
    complexity: { time: 'O(V + E)', space: 'O(V)' },
    sampleIO: {
      input: 'graph = [[1,3],[0,2],[1,3],[0,2]]',
      output: 'true',
      explain: 'Nodes split cleanly into {0, 2} (blue) and {1, 3} (red) with zero same-color edges.',
    },
    introduction:
      'Can you paint every node either Blue (0) or Red (1) such that NO edge connects two nodes of the same color?',
    whatItAsks:
      'Return true if the graph is 2-colorable (no odd-length cycle!), else false.',
    realLifeExample:
      'Splitting people into two conflict-free teams or matching jobs to workers.',
    prerequisites: ['BFS/DFS coloring array'],
    fundamentalRefs: [
      {
        refId: 'graphTraversal',
        howItHelps:
          'Color unvisited node 0; paint every neighbor with opposite color (1 - currColor). If a neighbor already matches currColor -> IMPOSSIBLE!',
      },
    ],
    terminology: [
      { term: 'Odd Cycle Theorem', meaning: 'A graph is bipartite IFF it contains zero odd-length cycles (like a triangle).' },
    ],
    whyNeeded:
      'Gateway into graph matching and conflict-partitioning problems (like Possible Bipartition).',
    patternClues: [
      'Split nodes into two sets where edges only cross between sets',
    ],
    logicExplanation: [
      'Initialize color(n, -1).',
      'Loop start node i = 0..n-1 (graph can be disconnected!).',
      'If color[i] != -1 continue. Set color[i] = 0 and BFS.',
      'For neighbor v: if color[v] == -1 set 1 - color[u] and push; else if color[v] == color[u] return false.',
    ],
    mistakesAndEdgeCases: [
      'Checking only component starting at node 0 — misses odd cycle in disconnected component!',
    ],
    interviewRelevance:
      'Very clean conceptual question testing coloring + disconnected graph awareness.',
  },
  'gr-09': {
    title: 'Shortest Path in Binary Matrix',
    difficulty: 'medium',
    pattern: '8-Directional BFS',
    tags: ['Graph', 'BFS', 'Shortest Path'],
    complexity: { time: 'O(n²)', space: 'O(n²)' },
    sampleIO: {
      input: 'grid = [[0,1],[1,0]]',
      output: '2',
      explain: 'Diagonal step (0,0) -> (1,1) passes through 2 clear cells.',
    },
    introduction:
      'Find the shortest clear path (cells with 0) from top-left (0,0) to bottom-right (n-1,n-1) — and DIAGONAL moves ARE allowed (8 directions)!',
    whatItAsks:
      'Return the minimum number of cells along a clear 8-directional path, or -1 if blocked.',
    realLifeExample:
      'Grid-based game pathfinding (like king moves on a chessboard) and robotics navigation.',
    prerequisites: ['Unweighted BFS shortest path', '8-direction vector'],
    fundamentalRefs: [
      {
        refId: 'graphTraversal',
        howItHelps:
          'Every step has equal cost 1, so BFS guarantees the VERY first wave to hit (n-1, n-1) is mathematically the shortest path!',
      },
    ],
    terminology: [
      { term: '8-Directional Moves', meaning: 'All dx, dy in {-1, 0, +1} excluding (0, 0).' },
    ],
    whyNeeded:
      'Demonstrates why unweighted shortest path belongs to BFS (never DFS!).',
    patternClues: [
      'Minimum steps in unweighted 2D maze/grid with 8 directions',
    ],
    logicExplanation: [
      'If grid[0][0] == 1 || grid[n-1][n-1] == 1 return -1.',
      'Push (0, 0, dist=1) into queue and mark grid[0][0] = 1.',
      'Pop (r, c, d): if r == n-1 && c == n-1 return d.',
      'For all 8 neighbors with grid[nr][nc] == 0: mark 1 immediately and enqueue (nr, nc, d+1).',
    ],
    mistakesAndEdgeCases: [
      'Forgetting to check blocked START (0,0) or blocked END (n-1,n-1)!',
      'Counting edges instead of CELLS (start cell counts as dist = 1!).',
    ],
    interviewRelevance:
      'Classic check of 8-direction BFS and start/end guard checks.',
  },
  'gr-10': {
    title: 'Network Delay Time',
    difficulty: 'medium',
    pattern: "Dijkstra's Shortest Path",
    tags: ['Graph', 'Dijkstra', 'Heap', 'Top Interview'],
    complexity: { time: 'O(E log V)', space: 'O(V + E)' },
    sampleIO: {
      input: 'times = [[2,1,1],[2,3,1],[3,4,1]], n = 4, k = 2',
      output: '2',
      explain: 'Signal from 2 reaches 1 (t=1), 3 (t=1), 4 (t=2). Slowest node arrives at t=2.',
    },
    introduction:
      'A signal fires from node k across a weighted directed network. How long until EVERY single node receives it?',
    whatItAsks:
      'Return maximum shortest-path time from k to all nodes, or -1 if any node is unreachable.',
    realLifeExample:
      'Network broadcast latency, GPS route timing, and microservice fan-out delays.',
    prerequisites: ['Adjacency list with weights', 'Min-Heap priority_queue'],
    fundamentalRefs: [
      {
        refId: 'dijkstra',
        howItHelps:
          'Edge weights vary (>= 0), so BFS fails! Dijkstra finds exact minimum arrival time to every node; answer is max(dist[1..n]).',
      },
    ],
    terminology: [
      { term: 'Edge Relaxation', meaning: 'Updating dist[v] = min(dist[v], dist[u] + weight) whenever a faster path via u is discovered.' },
    ],
    whyNeeded:
      'The single best textbook interview problem for practicing Dijkstra’s Algorithm cleanly!',
    patternClues: [
      'Weighted directed/undirected graph with non-negative times/costs',
      'Shortest time to reach one or ALL nodes',
    ],
    logicExplanation: [
      'Build weighted adj[u] -> {v, w}. Init dist(n+1, INF), dist[k] = 0.',
      'Min-heap stores {time, node}. Push {0, k}.',
      'Pop {d, u}: if d > dist[u] continue (stale entry!).',
      'Relax every outgoing edge (v, w): if d + w < dist[v], update and push {d+w, v}.',
      'Answer = max(dist[1..n]); return -1 if any remains INF.',
    ],
    mistakesAndEdgeCases: [
      '1-indexed nodes (1..n) causing out-of-bounds on size-n arrays!',
      'Using BFS instead of Dijkstra on weighted edges.',
      'Forgetting stale-entry skip if (d > dist[u]) continue.',
    ],
    interviewRelevance:
      'Master this once — it unlocks Cheapest Flights, Path with Minimum Effort, and Swim in Rising Water!',
  },
}
