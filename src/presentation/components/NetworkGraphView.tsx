import type { GraphNode } from '../../domain/entities/Graph'
import { useGraphContext } from '../context/GraphContext'
import { useWaveContext } from '../context/WaveContext'
import { NODE_COLORS, waveColor } from '../utils/colors'

const R = 22

export function NetworkGraphView() {
  const { graph, source, target, setSource, setTarget } = useGraphContext()
  const { waveState, playState } = useWaveContext()

  const maxWave = waveState ? Math.max(0, ...waveState.waveMap.values()) : 0
  const pathSet = new Set(waveState?.path ?? [])
  const frontierSet = new Set(waveState?.frontier ?? [])
  const pathEdges = buildPathEdgeSet(waveState?.path ?? [])

  const nodeMap = new Map<string, GraphNode>(graph.nodes.map(n => [n.id, n]))

  const svgW = 620
  const svgH = 560

  function getNodeFill(id: string): string {
    if (id === source) return NODE_COLORS.source
    if (id === target) return NODE_COLORS.target
    if (pathSet.has(id)) return NODE_COLORS.path
    if (frontierSet.has(id)) return NODE_COLORS.frontier
    if (waveState?.waveMap.has(id)) return waveColor(waveState.waveMap.get(id)!, maxWave)
    return '#334155'
  }

  const handleNodeClick = (id: string) => {
    if (playState === 'idle') setTarget(id)
  }

  const handleNodeRightClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault()
    if (playState === 'idle') setSource(id)
  }

  return (
    <svg
      viewBox={`0 0 ${svgW} ${svgH}`}
      className="w-full h-full"
      style={{ maxHeight: 520 }}
      onContextMenu={e => e.preventDefault()}
    >
      <defs>
        <marker id="arrow" viewBox="0 0 10 10" refX="10" refY="5"
          markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#64748b" />
        </marker>
        <marker id="arrow-path" viewBox="0 0 10 10" refX="10" refY="5"
          markerWidth="6" markerHeight="6" orient="auto">
          <path d="M 0 0 L 10 5 L 0 10 z" fill="#eab308" />
        </marker>
      </defs>

      {/* Edges */}
      {graph.edges.map(edge => {
        const from = nodeMap.get(edge.from)
        const to = nodeMap.get(edge.to)
        if (!from || !to) return null

        const edgeKey = `${edge.from}->${edge.to}`
        const isPath = pathEdges.has(edgeKey)

        const dx = to.x - from.x
        const dy = to.y - from.y
        const len = Math.sqrt(dx * dx + dy * dy)
        const ux = dx / len
        const uy = dy / len

        const x1 = from.x + ux * (R + 2)
        const y1 = from.y + uy * (R + 2)
        const x2 = to.x - ux * (R + (edge.directed ? 10 : 4))
        const y2 = to.y - uy * (R + (edge.directed ? 10 : 4))

        const mx = (from.x + to.x) / 2
        const my = (from.y + to.y) / 2

        return (
          <g key={edge.id}>
            <line
              x1={x1} y1={y1} x2={x2} y2={y2}
              stroke={isPath ? '#eab308' : '#475569'}
              strokeWidth={isPath ? 3 : 1.5}
              markerEnd={edge.directed ? (isPath ? 'url(#arrow-path)' : 'url(#arrow)') : undefined}
              className="transition-colors duration-300"
            />
            <text x={mx} y={my - 6} textAnchor="middle" fontSize={11}
              fill={isPath ? '#fde047' : '#94a3b8'} className="select-none">
              {edge.weight}
            </text>
          </g>
        )
      })}

      {/* Nodes */}
      {graph.nodes.map(node => {
        const fill = getNodeFill(node.id)
        const isPath = pathSet.has(node.id)
        const isFrontier = frontierSet.has(node.id)
        const waveNum = waveState?.waveMap.get(node.id)

        return (
          <g
            key={node.id}
            onClick={() => handleNodeClick(node.id)}
            onContextMenu={e => handleNodeRightClick(e, node.id)}
            className="cursor-pointer"
          >
            <circle
              cx={node.x} cy={node.y} r={R + (isPath || isFrontier ? 3 : 0)}
              fill={fill}
              stroke={isPath ? '#eab308' : isFrontier ? '#818cf8' : '#1e293b'}
              strokeWidth={isPath || isFrontier ? 2.5 : 1.5}
              className="transition-all duration-200"
            />
            <text x={node.x} y={node.y - 4} textAnchor="middle" fontSize={14}
              fontWeight="bold" fill="white" className="select-none pointer-events-none">
              {node.label}
            </text>
            {waveNum !== undefined && (
              <text x={node.x} y={node.y + 10} textAnchor="middle" fontSize={10}
                fill="rgba(255,255,255,0.7)" className="select-none pointer-events-none">
                {waveNum}
              </text>
            )}
          </g>
        )
      })}
    </svg>
  )
}

function buildPathEdgeSet(path: string[]): Set<string> {
  const s = new Set<string>()
  for (let i = 0; i < path.length - 1; i++) {
    s.add(`${path[i]}->${path[i + 1]}`)
    s.add(`${path[i + 1]}->${path[i]}`)
  }
  return s
}
