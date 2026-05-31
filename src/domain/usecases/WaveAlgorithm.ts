import { type Graph, getNeighbors } from '../entities/Graph'
import { type WaveState, type StepEvent, createInitialWaveState } from '../entities/WaveState'

/**
 * Волновой алгоритм (алгоритм Ли / BFS-поиск кратчайшего пути).
 *
 * Состоит из двух фаз:
 *
 * Фаза 1 — Распространение волны (expandWaveFront):
 *   Источник получает номер волны 0.
 *   На каждом шаге все узлы текущей границы (frontier) раскрываются:
 *   каждый не посещённый сосед получает номер волны k+1 и добавляется
 *   в следующую границу. Процесс продолжается до достижения цели или
 *   исчерпания достижимых узлов.
 *   Аналог дискретизации уравнения Эйконала |∇u| = 1 на сетке.
 *
 * Фаза 2 — Восстановление пути (reconstructPath):
 *   От цели идём к источнику, выбирая узел-родитель с меньшим номером
 *   волны. Гарантирует кратчайший путь по числу рёбер.
 */

// ─── Фаза 1: расширение одной волны ──────────────────────────────────────────

interface ExpansionResult {
  nextFrontier: string[]
  nextWaveMap: Map<string, number>
  nextParents: Map<string, string | null>
  targetFound: string | null
}

function expandWaveFront(
  frontier: string[],
  nextWave: number,
  graph: Graph,
  waveMap: Map<string, number>,
  parents: Map<string, string | null>,
  target: string
): ExpansionResult {
  const nextFrontier: string[] = []
  const nextWaveMap = new Map(waveMap)
  const nextParents = new Map(parents)

  for (const nodeId of frontier) {
    for (const { id: neighborId } of getNeighbors(graph, nodeId)) {
      if (nextWaveMap.has(neighborId)) continue  // уже посещён

      nextWaveMap.set(neighborId, nextWave)
      nextParents.set(neighborId, nodeId)
      nextFrontier.push(neighborId)

      if (neighborId === target) {
        // Цель достигнута — дальнейшее расширение не нужно
        return { nextFrontier, nextWaveMap, nextParents, targetFound: target }
      }
    }
  }

  return { nextFrontier, nextWaveMap, nextParents, targetFound: null }
}

// ─── Фаза 2: восстановление пути ─────────────────────────────────────────────

function reconstructPath(
  parents: Map<string, string | null>,
  source: string,
  target: string
): string[] {
  const path: string[] = []
  let current: string | null = target

  while (current !== null && current !== undefined) {
    path.unshift(current)
    if (current === source) break
    current = parents.get(current) ?? null
  }

  return path
}

// ─── Use Case ─────────────────────────────────────────────────────────────────

export class WaveAlgorithmUseCase {
  initialize(source: string, target: string): WaveState {
    const state = createInitialWaveState(source, target)
    state.status = 'running'

    if (source === target) {
      state.path = [source]
      state.status = 'found'
    }

    return state
  }

  /** Выполняет один шаг: расширяет текущую границу волны на один уровень */
  step(state: WaveState, graph: Graph): WaveState {
    if (state.status !== 'running') return state
    if (state.frontier.length === 0) {
      return { ...state, status: 'unreachable' }
    }

    const nextWave = state.currentWave + 1
    const { nextFrontier, nextWaveMap, nextParents, targetFound } = expandWaveFront(
      state.frontier, nextWave, graph, state.waveMap, state.parents, state.target
    )

    const event: StepEvent = {
      wave: nextWave,
      expanded: state.frontier,
      discovered: nextFrontier,
    }

    if (targetFound) {
      const path = reconstructPath(nextParents, state.source, state.target)
      return {
        ...state,
        waveMap: nextWaveMap,
        frontier: nextFrontier,
        parents: nextParents,
        path,
        currentWave: nextWave,
        status: 'found',
        exploredCount: nextWaveMap.size,
        events: [...state.events, event],
      }
    }

    return {
      ...state,
      waveMap: nextWaveMap,
      frontier: nextFrontier,
      parents: nextParents,
      currentWave: nextWave,
      status: nextFrontier.length === 0 ? 'unreachable' : 'running',
      exploredCount: nextWaveMap.size,
      events: [...state.events, event],
    }
  }

  /** Прогоняет алгоритм до конца */
  runToEnd(state: WaveState, graph: Graph): WaveState {
    let current = state
    let guard = 0
    while (current.status === 'running' && guard++ < 10000) {
      current = this.step(current, graph)
    }
    return current
  }
}
