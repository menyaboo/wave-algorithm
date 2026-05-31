export interface GraphNode {
  id: string
  label: string
  x: number
  y: number
}

export interface GraphEdge {
  id: string
  from: string
  to: string
  weight: number
  directed: boolean
}

export type GraphType = 'grid' | 'network' | 'directed'

export interface Graph {
  id: string
  name: string
  description: string
  type: GraphType
  nodes: GraphNode[]
  edges: GraphEdge[]
  gridCols?: number
  gridRows?: number
  walls?: Set<string>
}

export function getNeighbors(graph: Graph, nodeId: string): Array<{ id: string; weight: number }> {
  const neighbors: Array<{ id: string; weight: number }> = []

  for (const edge of graph.edges) {
    if (edge.from === nodeId) {
      neighbors.push({ id: edge.to, weight: edge.weight })
    }
    if (!edge.directed && edge.to === nodeId) {
      neighbors.push({ id: edge.from, weight: edge.weight })
    }
  }

  return neighbors
}
