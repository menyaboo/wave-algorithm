import type { Graph, GraphEdge, GraphNode } from '../../domain/entities/Graph'

// ─── Graph 1: Grid / Maze ────────────────────────────────────────────────────
// 7×7 сетка с препятствиями. Демонстрирует классический волновой алгоритм.
// Узлы именуются "r{row}c{col}". Рёбра — горизонтальные и вертикальные.

function buildGridGraph(): Graph {
  const ROWS = 7
  const COLS = 7
  const CELL_SIZE = 70

  const WALL_SET = new Set([
    'r1c2', 'r2c2', 'r3c2',
    'r1c4', 'r2c4', 'r3c4', 'r4c4',
    'r5c1', 'r5c2',
    'r4c6', 'r5c6',
  ])

  const nodes: GraphNode[] = []
  const edges: GraphEdge[] = []

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      const id = `r${r}c${c}`
      if (!WALL_SET.has(id)) {
        nodes.push({ id, label: '', x: c * CELL_SIZE + 40, y: r * CELL_SIZE + 40 })
      }
    }
  }

  const validIds = new Set(nodes.map(n => n.id))

  const addEdge = (r1: number, c1: number, r2: number, c2: number) => {
    const a = `r${r1}c${c1}`
    const b = `r${r2}c${c2}`
    if (validIds.has(a) && validIds.has(b)) {
      edges.push({ id: `${a}-${b}`, from: a, to: b, weight: 1, directed: false })
    }
  }

  for (let r = 0; r < ROWS; r++) {
    for (let c = 0; c < COLS; c++) {
      if (c + 1 < COLS) addEdge(r, c, r, c + 1)
      if (r + 1 < ROWS) addEdge(r, c, r + 1, c)
    }
  }

  return {
    id: 'grid',
    name: 'Лабиринт (сетка)',
    description: 'Классический волновой алгоритм Ли на сетке с препятствиями. Расстояния — количество шагов.',
    type: 'grid',
    nodes,
    edges,
    gridCols: COLS,
    gridRows: ROWS,
    walls: WALL_SET,
  }
}

// ─── Graph 2: Undirected Weighted Network ────────────────────────────────────
// Социальная сеть / карта городов — неориентированный взвешенный граф.
// Волновой алгоритм находит путь с наименьшим числом рёбер (не взвешенный).
// Для учебных целей рядом показывается сравнение с числом шагов.

function buildNetworkGraph(): Graph {
  const nodes: GraphNode[] = [
    { id: 'A', label: 'A', x: 300, y: 80 },
    { id: 'B', label: 'B', x: 140, y: 180 },
    { id: 'C', label: 'C', x: 460, y: 180 },
    { id: 'D', label: 'D', x: 80,  y: 320 },
    { id: 'E', label: 'E', x: 240, y: 320 },
    { id: 'F', label: 'F', x: 380, y: 320 },
    { id: 'G', label: 'G', x: 520, y: 320 },
    { id: 'H', label: 'H', x: 160, y: 440 },
    { id: 'I', label: 'I', x: 440, y: 440 },
    { id: 'J', label: 'J', x: 300, y: 500 },
  ]

  const rawEdges: [string, string, number][] = [
    ['A', 'B', 4], ['A', 'C', 6],
    ['B', 'D', 3], ['B', 'E', 5],
    ['C', 'F', 2], ['C', 'G', 7],
    ['D', 'H', 4], ['E', 'H', 2],
    ['E', 'F', 3], ['F', 'I', 5],
    ['G', 'I', 4], ['H', 'J', 6],
    ['I', 'J', 3], ['D', 'E', 8],
  ]

  const edges: GraphEdge[] = rawEdges.map(([from, to, weight], i) => ({
    id: `e${i}`,
    from,
    to,
    weight,
    directed: false,
  }))

  return {
    id: 'network',
    name: 'Сеть (неориентированный)',
    description: 'Неориентированный взвешенный граф. Волна расширяется по числу рёбер. Числа на рёбрах — веса для сравнения с алгоритмом Дейкстры.',
    type: 'network',
    nodes,
    edges,
  }
}

// ─── Graph 3: Directed Graph ─────────────────────────────────────────────────
// Ориентированный граф — маршруты городов / граф зависимостей.
// Демонстрирует разницу в достижимости при разных направлениях рёбер.

function buildDirectedGraph(): Graph {
  const nodes: GraphNode[] = [
    { id: 'S',  label: 'S',  x: 60,  y: 260 },
    { id: 'N1', label: '1',  x: 180, y: 140 },
    { id: 'N2', label: '2',  x: 180, y: 380 },
    { id: 'N3', label: '3',  x: 320, y: 80  },
    { id: 'N4', label: '4',  x: 320, y: 260 },
    { id: 'N5', label: '5',  x: 320, y: 440 },
    { id: 'N6', label: '6',  x: 460, y: 160 },
    { id: 'N7', label: '7',  x: 460, y: 360 },
    { id: 'T',  label: 'T',  x: 560, y: 260 },
  ]

  const rawEdges: [string, string, number][] = [
    ['S',  'N1', 2], ['S',  'N2', 4],
    ['N1', 'N3', 3], ['N1', 'N4', 2],
    ['N2', 'N4', 1], ['N2', 'N5', 5],
    ['N3', 'N6', 2], ['N4', 'N6', 3],
    ['N4', 'N7', 4], ['N5', 'N7', 2],
    ['N6', 'T',  1], ['N7', 'T',  3],
    ['N3', 'N4', 1],
  ]

  const edges: GraphEdge[] = rawEdges.map(([from, to, weight], i) => ({
    id: `de${i}`,
    from,
    to,
    weight,
    directed: true,
  }))

  return {
    id: 'directed',
    name: 'Орграф (маршруты)',
    description: 'Ориентированный граф маршрутов. Волна распространяется только по направлению рёбер. Числа — стоимость перехода.',
    type: 'directed',
    nodes,
    edges,
  }
}

export const PRESET_GRAPHS: Graph[] = [
  buildGridGraph(),
  buildNetworkGraph(),
  buildDirectedGraph(),
]

export const DEFAULT_SOURCES: Record<string, string> = {
  grid: 'r0c0',
  network: 'A',
  directed: 'S',
}

export const DEFAULT_TARGETS: Record<string, string> = {
  grid: 'r6c6',
  network: 'J',
  directed: 'T',
}
