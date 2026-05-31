import { Grid2X2, Network, GitBranch } from 'lucide-react'
import type { Graph, GraphType } from '../../domain/entities/Graph'
import { useGraphContext } from '../context/GraphContext'

interface Props {
  graphs: Graph[]
}

const TYPE_ICON: Record<GraphType, typeof Grid2X2> = {
  grid:     Grid2X2,
  network:  Network,
  directed: GitBranch,
}

export function GraphSelector({ graphs }: Props) {
  const { graphId, selectGraph } = useGraphContext()

  return (
    <div className="flex gap-2 flex-wrap">
      {graphs.map(g => {
        const Icon = TYPE_ICON[g.type] ?? Grid2X2
        return (
          <button
            key={g.id}
            onClick={() => selectGraph(g.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
              transition-all border cursor-pointer
              ${graphId === g.id
                ? 'bg-indigo-600 border-indigo-400 text-white shadow-lg shadow-indigo-900/40'
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-indigo-500 hover:text-white'
              }
            `}
          >
            <Icon size={14} />
            {g.name}
          </button>
        )
      })}
    </div>
  )
}
