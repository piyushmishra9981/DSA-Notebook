import { useId } from 'react'

export default function GraphRenderer({ state }) {
  const arrowId = useId()
  const { nodes = [], edges = [], directed = false, active = [], visited = [], found = [] } = state
  const activeSet = new Set(active)
  const visitedSet = new Set(visited)
  const foundSet = new Set(found)

  const nodeTone = (id) => {
    if (foundSet.has(id)) return { fill: 'rgba(16,185,129,0.28)', stroke: '#34d399', text: '#ecfdf5' }
    if (activeSet.has(id)) return { fill: 'rgba(245,158,11,0.3)', stroke: '#fbbf24', text: '#fef3c7' }
    if (visitedSet.has(id)) return { fill: 'rgba(59,130,246,0.25)', stroke: '#60a5fa', text: '#dbeafe' }
    return { fill: '#0f172a', stroke: '#475569', text: '#f1f5f9' }
  }

  return (
    <div className="w-full max-w-lg mx-auto">
      <svg viewBox="0 0 100 100" className="w-full h-56 sm:h-64 block">
        {directed && (
          <defs>
            <marker
              id={arrowId}
              markerWidth="6"
              markerHeight="6"
              refX="8.5"
              refY="3"
              orient="auto"
            >
              <path d="M0,0 L0,6 L6,3 z" fill="#64748b" />
            </marker>
          </defs>
        )}

        {/* Edges */}
        {edges.map((e, i) => {
          const a = nodes.find((n) => n.id === e.from)
          const b = nodes.find((n) => n.id === e.to)
          if (!a || !b) return null
          const midX = (a.x + b.x) / 2
          const midY = (a.y + b.y) / 2
          return (
            <g key={i}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke="rgba(148,163,184,0.45)"
                strokeWidth="0.9"
                markerEnd={directed ? `url(#${arrowId})` : undefined}
              />
              {e.w !== undefined && (
                <g>
                  <rect x={midX - 3.5} y={midY - 3.5} width="7" height="7" rx="2" fill="#0b1224" />
                  <text
                    x={midX}
                    y={midY + 0.4}
                    textAnchor="middle"
                    dominantBaseline="central"
                    fill="#fbbf24"
                    fontSize="3.8"
                    fontWeight="700"
                    fontFamily="JetBrains Mono, monospace"
                  >
                    {e.w}
                  </text>
                </g>
              )}
            </g>
          )
        })}

        {/* Nodes */}
        {nodes.map((node) => {
          const c = nodeTone(node.id)
          return (
            <g key={node.id}>
              <circle
                cx={node.x}
                cy={node.y}
                r="7.2"
                fill={c.fill}
                stroke={c.stroke}
                strokeWidth="1.2"
              />
              <text
                x={node.x}
                y={node.y + 0.4}
                textAnchor="middle"
                dominantBaseline="central"
                fill={c.text}
                fontSize={node.label.length > 3 ? '3.5' : '4.5'}
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          )
        })}
      </svg>
    </div>
  )
}
