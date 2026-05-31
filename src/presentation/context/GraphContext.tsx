import {createContext, useCallback, useContext, useMemo, useState} from 'react'
import {DEFAULT_SOURCES, DEFAULT_TARGETS, PRESET_GRAPHS} from '../../infrastructure/data/presetGraphs'
import {useGraphEditor} from '../hooks/useGraphEditor'

interface GraphContextValue {
  graphId: string
  graph: ReturnType<typeof useGraphEditor>['graph']
  source: string
  target: string
  selectGraph: (id: string) => void
  setSource: (id: string) => void
  setTarget: (id: string) => void
  resetGraph: () => void
}

const GraphContext = createContext<GraphContextValue | null>(null)

export function GraphProvider({ children }: { children: React.ReactNode }) {
  const [graphId, setGraphId] = useState('grid')
  const preset = PRESET_GRAPHS.find(g => g.id === graphId) ?? PRESET_GRAPHS[0]

  const [source, setSource] = useState(DEFAULT_SOURCES[graphId])
  const [target, setTarget] = useState(DEFAULT_TARGETS[graphId])

  const { graph, reset: resetGraph } = useGraphEditor(preset)

  const selectGraph = useCallback((id: string) => {
    setGraphId(id)
    setSource(DEFAULT_SOURCES[id])
    setTarget(DEFAULT_TARGETS[id])
  }, [])

  const value = useMemo<GraphContextValue>(
    () => ({
      graphId, graph, source, target,
      selectGraph, setSource, setTarget,
      resetGraph,
    }),
    [graphId, graph, source, target, selectGraph, resetGraph]
  )

  return <GraphContext.Provider value={value}>{children}</GraphContext.Provider>
}

export function useGraphContext(): GraphContextValue {
  const ctx = useContext(GraphContext)
  if (!ctx) throw new Error('useGraphContext must be used inside GraphProvider')
  return ctx
}
