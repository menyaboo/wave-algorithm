export type WaveMap = Map<string, number>

export type AlgorithmStatus = 'idle' | 'running' | 'found' | 'unreachable'

export interface StepEvent {
  wave: number
  expanded: string[]
  discovered: string[]
}

export interface WaveState {
  waveMap: WaveMap
  frontier: string[]
  path: string[]
  parents: Map<string, string | null>
  source: string
  target: string
  currentWave: number
  status: AlgorithmStatus
  exploredCount: number
  events: StepEvent[]
}

export function createInitialWaveState(source: string, target: string): WaveState {
  return {
    waveMap: new Map([[source, 0]]),
    frontier: [source],
    path: [],
    parents: new Map([[source, null]]),
    source,
    target,
    currentWave: 0,
    status: 'idle',
    exploredCount: 1,
    events: [],
  }
}
