import { makeStep } from './stepHelper.js'

const GRAPH_NODES = [
  { id: 0, label: '0', x: 20, y: 50 },
  { id: 1, label: '1', x: 45, y: 20 },
  { id: 2, label: '2', x: 45, y: 80 },
  { id: 3, label: '3', x: 75, y: 20 },
  { id: 4, label: '4', x: 75, y: 80 },
]
const GRAPH_EDGES = [
  { from: 0, to: 1, w: 1 },
  { from: 0, to: 2, w: 4 },
  { from: 1, to: 2, w: 2 },
  { from: 1, to: 3, w: 5 },
  { from: 2, to: 4, w: 1 },
  { from: 3, to: 4, w: 3 },
]

/* 97. Number of Islands */
export function traceNumberOfIslands() {
  const g1 = [
    [1, 1, 0, 0],
    [1, 0, 0, 1],
    [0, 0, 1, 1],
  ]
  return {
    inputLabel: '3×4 Grid (1=land, 0=water → 2 islands)',
    steps: [
      makeStep({ title: 'Scan Grid: Hit unseen Island #1 at (0,0)', what: 'Increment islands = 1; launch DFS/BFS to sink connected land!', why: 'Sinking prevents recounting the same island later.', changed: 'islands = 1', observe: 'Cells (0,0), (0,1), (1,0) belong to Island #1.', next: 'Mark all connected cells visited.', vars: { islands: 1, cell: '(0,0)' }, state: { renderer: 'matrix', matrix: g1, active: ['0,0'], selected: ['0,1', '1,0'] } }),
      makeStep({ title: 'Island #1 Fully Sunk!', what: 'All 3 connected cells marked visited.', why: 'Only 4-directional neighbors connect (no diagonals!).', changed: 'visited 3 cells', observe: 'Continue scanning grid.', next: 'Find next unvisited 1.', vars: { islands: 1 }, state: { renderer: 'matrix', matrix: g1, visited: ['0,0', '0,1', '1,0'] } }),
      makeStep({ title: 'Hit unseen Island #2 at (1,3)!', what: 'Increment islands = 2 and sink (1,3), (2,3), (2,2)!', why: 'Diagonal (1,0)→(2,2) did NOT connect them.', changed: 'islands = 2', observe: 'All land cells accounted for — return 2!', next: 'Complete!', vars: { islands: 2, cell: '(1,3)' }, state: { renderer: 'matrix', matrix: g1, visited: ['0,0', '0,1', '1,0'], found: ['1,3', '2,3', '2,2'] } }),
    ],
  }
}

/* 98. Flood Fill */
export function traceFloodFill() {
  const before = [[1, 1, 1], [1, 1, 0], [1, 0, 1]]
  const after = [[2, 2, 2], [2, 2, 0], [2, 0, 1]]
  return {
    inputLabel: 'Seed (1,1), origColor=1 → newColor=2',
    steps: [
      makeStep({ title: 'Start at (1,1) — origColor = 1', what: 'Guard: if orig == newColor return immediately!', why: 'Avoids infinite recursion when color doesn’t change.', changed: 'origColor=1', observe: 'Bottom-right (2,2) is disconnected by zeroes.', next: 'Paint connected 4-neighbors to 2.', vars: { r: 1, c: 1, newColor: 2 }, state: { renderer: 'matrix', matrix: before, active: ['1,1'] } }),
      makeStep({ title: 'Recolored Connected Component to 2!', what: 'Painted 5 connected pixels; disconnected (2,2) stays 1.', why: 'Clean 4-directional DFS/BFS.', changed: '5 pixels updated', observe: 'Green cells switched from 1 → 2.', next: 'Done!', vars: { updated: 5 }, state: { renderer: 'matrix', matrix: after, found: ['0,0', '0,1', '0,2', '1,0', '1,1'] } }),
    ],
  }
}

/* 99. Rotting Oranges */
export function traceRottingOranges() {
  const m0 = [[2, 1, 1], [1, 1, 0], [0, 1, 1]]
  const m1 = [[2, 2, 1], [2, 1, 0], [0, 1, 1]]
  const m2 = [[2, 2, 2], [2, 2, 0], [0, 1, 1]]
  const m3 = [[2, 2, 2], [2, 2, 0], [0, 2, 1]]
  const m4 = [[2, 2, 2], [2, 2, 0], [0, 2, 2]]
  const frames = [m0, m1, m2, m3, m4]
  return {
    inputLabel: 'Multi-Source BFS wave (0=empty, 1=fresh, 2=rotten)',
    steps: frames.map((mat, min) =>
      makeStep({
        title: `Minute ${min}: ${min === 4 ? 'All Fresh Rotted!' : 'Rotten Wave Expands'}`,
        what: `Simultaneous BFS layer ${min} spreads from all currently rotten cells.`,
        why: 'Multi-Source BFS guarantees exact MINIMUM time across parallel sources!',
        changed: `minute = ${min}`,
        observe: 'Watch value 2 spread like ripples every minute.',
        next: min < 4 ? `Advance to minute ${min + 1}.` : 'Done! Return 4 minutes.',
        vars: { minute: min, freshLeft: mat.flat().filter((v) => v === 1).length },
        state: {
          renderer: 'matrix',
          matrix: mat,
          found: mat.flatMap((row, r) => row.map((v, c) => (v === 2 ? `${r},${c}` : null)).filter(Boolean)),
        },
      })
    ),
  }
}

/* 100. Clone Graph */
export function traceCloneGraph() {
  const order = [0, 1, 2, 3, 4]
  return {
    inputLabel: 'Deep copy cyclic graph using old → new map',
    steps: order.map((id, i) =>
      makeStep({
        title: `Clone Node ${id} (map[old_${id}] = new_${id})`,
        what: `Store clone in Hash Map BEFORE recursing neighbors!`,
        why: 'Prevents infinite loops when graph edges cycle back to already-cloned nodes.',
        changed: `cloned = ${i + 1}/5`,
        observe: 'All cloned nodes share zero original memory references.',
        next: i < 4 ? 'Clone unvisited neighbor.' : 'Deep clone complete!',
        vars: { current: id, mapSize: i + 1 },
        state: { renderer: 'graph', nodes: GRAPH_NODES, edges: GRAPH_EDGES, active: [id], visited: order.slice(0, i) },
      })
    ),
  }
}

/* 101. Course Schedule — Kahn's Algo */
export function traceCourseSchedule() {
  const nodes = [
    { id: 0, label: 'C0', x: 18, y: 50 },
    { id: 1, label: 'C1', x: 42, y: 25 },
    { id: 2, label: 'C2', x: 42, y: 75 },
    { id: 3, label: 'C3', x: 76, y: 50 },
  ]
  const edges = [
    { from: 0, to: 1 },
    { from: 0, to: 2 },
    { from: 1, to: 3 },
    { from: 2, to: 3 },
  ]
  const seq = [
    { pop: 0, indeg: '[0,1,1,2]→[0,0,0,2]', taken: 1, q: '1,2' },
    { pop: 1, indeg: 'dec C3 → 1', taken: 2, q: '2' },
    { pop: 2, indeg: 'dec C3 → 0 (push!)', taken: 3, q: '3' },
    { pop: 3, indeg: 'All taken!', taken: 4, q: 'empty' },
  ]
  return {
    inputLabel: 'DAG: C0→C1, C0→C2, C1→C3, C2→C3',
    steps: seq.map((s, i) =>
      makeStep({
        title: `Take C${s.pop} (indegree = 0)`,
        what: `Popped C${s.pop}, decremented neighbors' prerequisites (${s.indeg}).`,
        why: 'If taken == numCourses at end, NO circular dependency exists!',
        changed: `taken = ${s.taken}/4`,
        observe: `Queue now holds: [${s.q}].`,
        next: i < 3 ? 'Pop next 0-prerequisite course.' : '4 == 4 → Possible (TRUE)!',
        vars: { popped: `C${s.pop}`, taken: `${s.taken}/4`, queue: s.q },
        state: { renderer: 'graph', nodes, edges, directed: true, active: [s.pop], visited: seq.slice(0, i).map((x) => x.pop) },
      })
    ),
  }
}

/* 102. Number of Provinces */
export function traceProvinces() {
  const nodes = [
    { id: 0, label: '0', x: 25, y: 35 },
    { id: 1, label: '1', x: 45, y: 65 },
    { id: 2, label: '2', x: 75, y: 50 },
  ]
  const edges = [{ from: 0, to: 1 }]
  return {
    inputLabel: 'Cities {0,1} connected, {2} isolated → 2 provinces',
    steps: [
      makeStep({ title: 'Start DFS/DSU at City 0', what: 'Visits 0 and 1 together → Province #1!', why: 'Union(0,1) drops component count from 3 → 2.', changed: 'provinces = 1 discovered', observe: 'Nodes 0 & 1 form one connected cluster.', next: 'Scan city 2.', vars: { component: 1 }, state: { renderer: 'graph', nodes, edges, found: [0, 1] } }),
      makeStep({ title: 'City 2 unvisited → Province #2!', what: 'Isolated node 2 has no edges → total = 2 provinces!', why: 'Loop over ALL cities catches disconnected components.', changed: 'total = 2', observe: 'Two distinct provinces found.', next: 'Return 2.', vars: { totalProvinces: 2 }, state: { renderer: 'graph', nodes, edges, visited: [0, 1], found: [2] } }),
    ],
  }
}

/* 103. Detect Cycle in Undirected Graph */
export function traceUndirectedCycle() {
  const nodes = [
    { id: 0, label: '0', x: 25, y: 65 },
    { id: 1, label: '1', x: 50, y: 25 },
    { id: 2, label: '2', x: 75, y: 65 },
  ]
  const edges = [{ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 0 }]
  return {
    inputLabel: 'Triangle graph (0-1, 1-2, 2-0)',
    steps: [
      makeStep({ title: 'DFS 0 → 1 (parent=0)', what: 'Seeing parent 0 back from 1 is normal, NOT a cycle!', why: 'Undirected edges go both ways.', changed: 'visited={0,1}', observe: 'Continue to neighbor 2.', next: 'Explore node 2.', vars: { node: 1, parent: 0 }, state: { renderer: 'graph', nodes, edges, active: [1], visited: [0] } }),
      makeStep({ title: 'At 2: Neighbor 0 is visited & 0 != parent(1) → CYCLE!', what: 'Back edge (2→0) connects to an already visited non-parent vertex!', why: 'Cycle mathematically confirmed!', changed: 'hasCycle = true', observe: 'All 3 nodes form a closed loop.', next: 'Return true immediately!', vars: { node: 2, parent: 1, backEdge: '0', cycle: 'TRUE' }, state: { renderer: 'graph', nodes, edges, found: [0, 1, 2] } }),
    ],
  }
}

/* 104. Is Graph Bipartite? */
export function traceBipartite() {
  const nodes = [
    { id: 0, label: '0 (B)', x: 25, y: 28 },
    { id: 1, label: '1 (R)', x: 75, y: 28 },
    { id: 2, label: '2 (B)', x: 75, y: 72 },
    { id: 3, label: '3 (R)', x: 25, y: 72 },
  ]
  const edges = [{ from: 0, to: 1 }, { from: 1, to: 2 }, { from: 2, to: 3 }, { from: 3, to: 0 }]
  return {
    inputLabel: '4-cycle: 2-colorable (Bipartite = TRUE)',
    steps: [
      makeStep({ title: 'Color Node 0 = Blue', what: 'Assign start color 0 (Blue).', why: 'Neighbors must receive opposite color 1 (Red).', changed: 'color[0]=Blue', observe: 'BFS colors alternating layers.', next: 'Color neighbors 1 & 3 Red.', vars: { node: 0, color: 'Blue' }, state: { renderer: 'graph', nodes, edges, active: [0] } }),
      makeStep({ title: 'Neighbors 1,3 = Red; Node 2 = Blue ✓', what: 'No edge connects two same-color nodes!', why: 'Even cycles are always bipartite; odd cycles fail.', changed: 'bipartite = true', observe: 'Blue={0,2}, Red={1,3} — zero conflicts!', next: 'Return true!', vars: { conflicts: 0, bipartite: 'TRUE' }, state: { renderer: 'graph', nodes, edges, visited: [0, 2], found: [1, 3] } }),
    ],
  }
}

/* 105. Shortest Path in Binary Matrix */
export function traceShortestBinaryMatrix() {
  const grid = [[0, 0, 1], [1, 0, 1], [1, 0, 0]]
  return {
    inputLabel: '8-directional BFS from (0,0) to (2,2)',
    steps: [
      makeStep({ title: 'Start (0,0), dist = 1', what: 'Guard: both start & end cells must be 0.', why: 'BFS guarantees first hit at target is shortest path!', changed: 'queue=[(0,0,1)]', observe: 'Diagonal moves count as 1 step too!', next: 'Explore 8 neighbors.', vars: { dist: 1 }, state: { renderer: 'matrix', matrix: grid, active: ['0,0'] } }),
      makeStep({ title: 'Diagonal Jump (0,0) → (1,1), dist = 2', what: 'Moved diagonally in just 1 step!', why: '8-dir BFS finds shorter path than 4-dir.', changed: 'dist = 2', observe: 'Now (2,2) is 1 diagonal hop away!', next: 'Jump to (2,2)!', vars: { dist: 2 }, state: { renderer: 'matrix', matrix: grid, visited: ['0,0'], active: ['1,1'] } }),
      makeStep({ title: 'Target (2,2) Reached! dist = 3 ✓', what: 'Path (0,0) → (1,1) → (2,2) covers 3 cells.', why: 'Optimal shortest clear path found.', changed: 'return 3', observe: 'Green marks shortest path!', next: 'Done!', vars: { shortest: 3 }, state: { renderer: 'matrix', matrix: grid, found: ['0,0', '1,1', '2,2'] } }),
    ],
  }
}

/* 106. Network Delay Time — Dijkstra */
export function traceNetworkDelay() {
  const stepsData = [
    { u: 0, dist: '0,∞,∞,∞,∞', note: 'Pop src node 0 (d=0), relax 1(1) & 2(4).' },
    { u: 1, dist: '0,1,3,6,∞', note: 'Pop node 1 (d=1), improves 2 from 4 → 3!' },
    { u: 2, dist: '0,1,3,6,4', note: 'Pop node 2 (d=3), relaxes 4 to 3+1=4!' },
    { u: 4, dist: '0,1,3,6,4', note: 'Pop node 4 (d=4).' },
    { u: 3, dist: '0,1,3,6,4', note: 'Pop node 3 (d=6) → max delay = 6!' },
  ]
  return {
    inputLabel: "Dijkstra's shortest path from node 0 (weighted)",
    steps: stepsData.map((s, i) =>
      makeStep({
        title: `Relax from Node ${s.u}`,
        what: s.note,
        why: 'Min-heap always finalizes the cheapest reachable node first (positive weights!).',
        changed: `dist = [${s.dist}]`,
        observe: 'Notice how detour 0→1→2 (cost 3) beat direct edge 0→2 (cost 4)!',
        next: i < 4 ? 'Pop next cheapest node from heap.' : 'All reached! Max time = 6.',
        hinglish: 'Direct road mehnga ho toh sasta detour lo — Dijkstra sabse sasta node pehle finalize karta hai.',
        vars: { finalized: s.u, dist: s.dist },
        state: { renderer: 'graph', nodes: GRAPH_NODES, edges: GRAPH_EDGES, directed: true, active: [s.u], visited: stepsData.slice(0, i).map((x) => x.u) },
      })
    ),
  }
}
