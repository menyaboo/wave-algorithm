import { BarChart2, CheckCircle2, XCircle, Loader2, Clock, Route, Hash } from 'lucide-react'
import { useGraphContext } from '../context/GraphContext'
import { useWaveContext } from '../context/WaveContext'

const STATUS_META: Record<string, { label: string; color: string; Icon: typeof CheckCircle2 }> = {
  idle:        { label: 'Ожидание',        color: 'text-slate-400',  Icon: Clock },
  running:     { label: 'Выполняется',     color: 'text-indigo-400', Icon: Loader2 },
  found:       { label: 'Путь найден',     color: 'text-green-400',  Icon: CheckCircle2 },
  unreachable: { label: 'Недостижимо',     color: 'text-red-400',    Icon: XCircle },
}

export function StatsPanel() {
  const { graph } = useGraphContext()
  const { waveState, playState } = useWaveContext()

  const status = waveState?.status ?? 'idle'
  const wave = waveState?.currentWave ?? 0
  const explored = waveState?.exploredCount ?? 0
  const pathLen = waveState?.path.length ?? 0

  const meta = STATUS_META[status] ?? STATUS_META.idle
  const StatusIcon = meta.Icon

  return (
    <div className="bg-slate-800 rounded-xl p-4 space-y-3 text-sm">
      <h3 className="flex items-center gap-2 text-slate-300 font-semibold uppercase tracking-wider text-xs">
        <BarChart2 size={13} />
        Статистика
      </h3>

      <Row label="Статус" icon={<StatusIcon size={13} className={meta.color} />}>
        <span className={`font-medium ${meta.color}`}>{meta.label}</span>
      </Row>

      <Row label="Волна" icon={<Hash size={12} className="text-indigo-400" />}>
        <span className="text-indigo-300 font-mono font-bold">{wave}</span>
      </Row>

      <Row label="Посещено" icon={<BarChart2 size={12} className="text-slate-400" />}>
        <span className="font-mono text-slate-200">
          {explored}
          <span className="text-slate-500"> / {graph.nodes.length}</span>
        </span>
      </Row>

      {status === 'found' && (
        <Row label="Длина пути" icon={<Route size={12} className="text-yellow-400" />}>
          <span className="text-yellow-400 font-mono font-bold">{pathLen - 1} рёбер</span>
        </Row>
      )}

      {status === 'idle' && playState === 'idle' && (
        <p className="text-slate-500 text-xs pt-1">Нажмите «Старт» или «Шаг»</p>
      )}

      <div className="border-t border-slate-700 pt-3 space-y-1.5">
        <p className="text-slate-500 text-xs font-semibold uppercase tracking-wide">Легенда</p>
        <Legend color="bg-green-500"  label="Источник (S)" />
        <Legend color="bg-orange-500" label="Цель (T)" />
        <Legend color="bg-yellow-500" label="Путь" />
        <Legend color="bg-indigo-400" label="Граница волны" />
        <Legend color="bg-blue-500"   label="Посещено" />
        <Legend color="bg-slate-700"  label="Стена / не посещено" />
      </div>
    </div>
  )
}

function Row({ label, icon, children }: { label: string; icon: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="flex justify-between items-center gap-2">
      <span className="flex items-center gap-1.5 text-slate-400">
        {icon}
        {label}
      </span>
      {children}
    </div>
  )
}

function Legend({ color, label }: { color: string; label: string }) {
  return (
    <div className="flex items-center gap-2">
      <span className={`w-3 h-3 rounded-sm ${color} shrink-0`} />
      <span className="text-slate-400 text-xs">{label}</span>
    </div>
  )
}
