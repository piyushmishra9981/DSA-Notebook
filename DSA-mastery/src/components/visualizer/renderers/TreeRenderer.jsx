export default function TreeRenderer({ state }) {
  const { nodes = [], active = [], visited = [], found = [], labels = {}, footerText } = state
  const activeSet = new Set(active)
  const visitedSet = new Set(visited)
  const foundSet = new Set(found)

  const nodeColor = (id) => {
    if (foundSet.has(id)) return { fill: 'rgba(16,185,129,0.28)', stroke: '#34d399', text: '#ecfdf5' }
    if (activeSet.has(id)) return { fill: 'rgba(245,158,11,0.30)', stroke: '#fbbf24', text: '#fef3c7' }
    if (visitedSet.has(id)) return { fill: 'rgba(59,130,246,0.25)', stroke: '#60a5fa', text: '#dbeafe' }
    return { fill: '#0f172a', stroke: '#475569', text: '#f1f5f9' }
  }

  return (
    <div className="space-y-3 flex flex-col items-center min-w-0">
      <div className="w-full max-w-lg mx-auto">
        <svg viewBox="0 0 100 100" className="w-full h-56 sm:h-64 block">
          {/* Edges */}
          {nodes.map((node) => {
            const kids = [node.left, node.right].filter((k) => k !== null && k !== undefined)
            return kids.map((kidId) => {
              const child = nodes.find((n) => n.id === kidId)
              if (!child) return null
              const onFound = foundSet.has(node.id) && foundSet.has(child.id)
              return (
                <line
                  key={`${node.id}-${child.id}`}
                  x1={node.x}
                  y1={node.y}
                  x2={child.x}
                  y2={child.y}
                  stroke={onFound ? '#34d399' : 'rgba(148,163,184,0.35)'}
                  strokeWidth={onFound ? 1.4 : 0.8}
                />
              )
            })
          })}

          {/* Nodes */}
          {nodes.map((node) => {
            const c = nodeColor(node.id)
            const lbl = labels[node.id]
            return (
              <g key={node.id}>
                <circle
                  cx={node.x}
                  cy={node.y}
                  r="6.5"
                  fill={c.fill}
                  stroke={c.stroke}
                  strokeWidth="1.2"
                />
                <text
                  x={node.x}
                  y={node.y + 0.5}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fill={c.text}
                  fontSize="5"
                  fontWeight="700"
                  fontFamily="JetBrains Mono, monospace"
                >
                  {node.val}
                </text>
                {lbl && (
                  <text
                    x={node.x}
                    y={node.y - 9}
                    textAnchor="middle"
                    fill="#93c5fd"
                    fontSize="3.4"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {lbl}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      </div>

      {footerText && (
        <div className="px-3.5 py-2 rounded-xl bg-slate-950/70 border border-slate-800 font-mono text-xs text-blue-200 text-center max-w-full break-words">
          {footerText}
        </div>
      )}
    </div>
  )
}
