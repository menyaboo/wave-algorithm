import { useGraphContext } from '../context/GraphContext'
import { useWaveContext } from '../context/WaveContext'
import { NODE_COLORS, waveColor } from '../utils/colors'

const CELL = 70

export function GridGraphView() {
  const { graph, source, target, setSource, setTarget } = useGraphContext()
  const { waveState, playState } = useWaveContext()

  const cols = graph.gridCols ?? 7
  const rows = graph.gridRows ?? 7
  const walls = graph.walls ?? new Set<string>()

  const maxWave = waveState ? Math.max(0, ...waveState.waveMap.values()) : 0
  const pathSet = new Set(waveState?.path ?? [])
  const frontierSet = new Set(waveState?.frontier ?? [])

  const svgW = cols * CELL + 20
  const svgH = rows * CELL + 20

  function getNodeFill(id: string): string {
    if (id === source) return NODE_COLORS.source
    if (id === target) return NODE_COLORS.target
    if (pathSet.has(id)) return NODE_COLORS.path
    if (frontierSet.has(id)) return NODE_COLORS.frontier
    if (waveState?.waveMap.has(id)) return waveColor(waveState.waveMap.get(id)!, maxWave)
    return '#334155'
  }

  function getWaveLabel(id: string): string | null {
    if (id === source) return 'S'
    if (id === target) return 'T'
    const w = waveState?.waveMap.get(id)
    return w !== undefined ? String(w) : null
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
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => {
          const id = `r${r}c${c}`
          const cx = c * CELL + 10 + CELL / 2
          const cy = r * CELL + 10 + CELL / 2
          const isWall = walls.has(id)
          const fill = isWall ? NODE_COLORS.wall : getNodeFill(id)
          const label = !isWall ? getWaveLabel(id) : null
          const isPath = pathSet.has(id) && !isWall
          const isFrontier = frontierSet.has(id) && !isWall

          return (
            <g
              key={id}
              onClick={() => !isWall && handleNodeClick(id)}
              onContextMenu={e => !isWall && handleNodeRightClick(e, id)}
              className={!isWall ? 'cursor-pointer' : ''}
            >
              <rect
                x={c * CELL + 12}
                y={r * CELL + 12}
                width={CELL - 8}
                height={CELL - 8}
                rx={isWall ? 4 : 10}
                fill={fill}
                stroke={isPath ? '#eab308' : isFrontier ? '#818cf8' : '#1e293b'}
                strokeWidth={isPath || isFrontier ? 2.5 : 1}
                className="transition-all duration-200"
              />
              {label && (
                <text
                  x={cx}
                  y={cy + 5}
                  textAnchor="middle"
                  fontSize={label.length > 1 ? 13 : 16}
                  fontWeight="bold"
                  fill={id === source || id === target ? '#fff' : isPath ? '#1a1a1a' : '#e2e8f0'}
                  className="select-none pointer-events-none"
                >
                  {label}
                </text>
              )}
            </g>
          )
        })
      )}
    </svg>
  )
}
