import type { Graph } from '../domain/entities/Graph'
import type { WaveState } from '../domain/entities/WaveState'
import { WaveAlgorithmUseCase } from '../domain/usecases/WaveAlgorithm'

const algorithm = new WaveAlgorithmUseCase()

export const WaveService = {
  start(source: string, target: string): WaveState {
    return algorithm.initialize(source, target)
  },

  step(state: WaveState, graph: Graph): WaveState {
    return algorithm.step(state, graph)
  },

  runToEnd(state: WaveState, graph: Graph): WaveState {
    return algorithm.runToEnd(state, graph)
  },
}
