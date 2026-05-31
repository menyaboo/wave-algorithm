import { Activity, ArrowRight } from 'lucide-react'
import { useWaveContext } from '../../context/WaveContext'

export function WaveTrace() {
  const { waveState } = useWaveContext()

  if (!waveState || waveState.events.length === 0) return null

  const isFound = waveState.status === 'found'

  return (
    <details className="bg-slate-800/50 rounded-xl border border-slate-700/50">
      <summary className="px-4 py-3 cursor-pointer list-none flex justify-between items-center select-none group">
        <span className="flex items-center gap-2 text-sm font-semibold text-slate-400 group-hover:text-white transition-colors">
          <Activity size={14} />
          Трассировка волн
          <span className="text-slate-600 font-normal text-xs">({waveState.events.length} шагов)</span>
        </span>
        <span className="text-slate-600 text-xs">▼</span>
      </summary>

      <div className="px-4 pb-4 mt-2 space-y-2">
        {waveState.events.map((event) => {
          const isLastStep = event.wave === waveState.currentWave
          const pathSet = new Set(waveState.path)

          return (
            <div
              key={event.wave}
              className={`rounded-lg px-3 py-2 text-xs border ${
                isLastStep && isFound
                  ? 'bg-emerald-950/40 border-emerald-800/50'
                  : 'bg-slate-900 border-slate-800'
              }`}
            >
              <div className="flex items-center gap-2 mb-1.5">
                <span className="text-indigo-400 font-bold font-mono">Волна {event.wave}</span>
                {isLastStep && isFound && (
                  <span className="text-emerald-400 text-xs">· цель достигнута</span>
                )}
              </div>

              <div className="flex flex-col gap-1 text-slate-400">
                <div className="flex items-start gap-1.5">
                  <span className="text-slate-600 w-20 shrink-0">раскрыто</span>
                  <span className="font-mono break-all text-slate-300">
                    {event.expanded.join(', ')}
                  </span>
                </div>
                <div className="flex items-start gap-1.5">
                  <span className="text-slate-600 w-20 shrink-0">обнаружено</span>
                  <span className="font-mono break-all">
                    {event.discovered.length === 0
                      ? <span className="text-slate-600 italic">нет новых</span>
                      : event.discovered.map((id, i) => (
                          <span key={id}>
                            {i > 0 && ', '}
                            <span className={pathSet.has(id) ? 'text-yellow-400' : 'text-slate-300'}>
                              {id}
                            </span>
                          </span>
                        ))
                    }
                  </span>
                </div>
              </div>
            </div>
          )
        })}

        {isFound && waveState.path.length > 0 && (
          <div className="rounded-lg px-3 py-2 text-xs bg-yellow-950/30 border border-yellow-800/40 mt-3">
            <div className="flex items-center gap-1.5 mb-1">
              <ArrowRight size={11} className="text-yellow-400" />
              <span className="text-yellow-400 font-bold">Фаза 2 — восстановление пути</span>
            </div>
            <span className="font-mono text-yellow-300">
              {waveState.path.join(' → ')}
            </span>
          </div>
        )}
      </div>
    </details>
  )
}
