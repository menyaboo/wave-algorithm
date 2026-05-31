import { useGraphContext } from '../context/GraphContext'

export function NodeSelector() {
  const { graph, source, target, setSource, setTarget } = useGraphContext()

  if (graph.type === 'grid') {
    return (
      <p className="text-slate-500 text-xs italic">
        ЛКМ — сменить цель · ПКМ — сменить старт
      </p>
    )
  }

  const nodeIds = graph.nodes.map(n => n.id)

  return (
    <div className="flex gap-4 flex-wrap items-center">
      <label className="flex items-center gap-2 text-sm text-slate-300">
        <span className="w-2.5 h-2.5 rounded-full bg-green-500 shrink-0" />
        Источник
        <select
          value={source}
          onChange={e => setSource(e.target.value)}
          className="bg-slate-700 text-slate-200 text-sm rounded-lg px-2 py-1 border border-slate-600 focus:border-indigo-500 outline-none"
        >
          {nodeIds.map(id => (
            <option key={id} value={id}>{id}</option>
          ))}
        </select>
      </label>

      <label className="flex items-center gap-2 text-sm text-slate-300">
        <span className="w-2.5 h-2.5 rounded-full bg-orange-500 shrink-0" />
        Цель
        <select
          value={target}
          onChange={e => setTarget(e.target.value)}
          className="bg-slate-700 text-slate-200 text-sm rounded-lg px-2 py-1 border border-slate-600 focus:border-indigo-500 outline-none"
        >
          {nodeIds.map(id => (
            <option key={id} value={id}>{id}</option>
          ))}
        </select>
      </label>
    </div>
  )
}
