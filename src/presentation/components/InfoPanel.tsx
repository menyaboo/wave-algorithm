import { Info, ChevronDown } from 'lucide-react'
import type { GraphType } from '../../domain/entities/Graph'
import { useGraphContext } from '../context/GraphContext'

const GRAPH_INFO: Record<GraphType, { title: string; description: string }> = {
  grid: {
    title: 'Волновой алгоритм (сетка)',
    description:
      'Из стартовой клетки волна расходится во все четыре стороны, шаг за шагом помечая клетки номером волны — то есть количеством шагов от старта. Когда волна достигает цели, путь восстанавливается в обратную сторону: идём от цели к старту через клетки с убывающим номером. Через стены волна не проходит.',
  },
  network: {
    title: 'Волновой алгоритм на взвешенном графе',
    description:
      'Волна распространяется по рёбрам графа. Без учёта весов алгоритм находит путь с наименьшим числом рёбер (обычный BFS). Если нужно минимизировать сумму весов — включается алгоритм Дейкстры: он расширяет волну не поровну, а сначала в сторону самых «дешёвых» переходов.',
  },
  directed: {
    title: 'Волновой алгоритм на ориентированном графе',
    description:
      'Волна идёт строго по направлению стрелок. Если из узла A нет стрелки в B — волна туда не попадёт. Обратный путь не гарантирован. Узел, до которого волна не дошла, из стартового недостижим.',
  },
}

export function InfoPanel() {
  const { graph } = useGraphContext()
  const info = GRAPH_INFO[graph.type]

  return (
    <details className="bg-slate-800/60 rounded-xl border border-slate-700/50 text-sm group" open>
      <summary className="px-4 py-3 cursor-pointer list-none flex justify-between items-center select-none">
        <span className="flex items-center gap-2 font-semibold text-slate-300 group-hover:text-white transition-colors">
          <Info size={14} />
          {info.title}
        </span>
        <ChevronDown size={14} className="text-slate-500 group-open:rotate-180 transition-transform" />
      </summary>
      <p className="px-4 pb-4 text-slate-400 leading-relaxed">{info.description}</p>
    </details>
  )
}
