import {useCallback, useEffect, useState} from 'react'
import type {Graph} from '../../domain/entities/Graph'

export function useGraphEditor(preset: Graph) {
  const [graph, setGraph] = useState<Graph>(preset)

  useEffect(() => {
    setGraph(preset)
  }, [preset])

  const reset = useCallback(() => {
    setGraph(preset)
  }, [preset])

  return { graph, reset }
}
