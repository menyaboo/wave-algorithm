import { useWaveContext } from "../context/WaveContext"
import {CheckCircle2, XCircle} from "lucide-react";

export function ResultBanner() {
  const { waveState } = useWaveContext()
  if (!waveState) return null

  if (waveState.status === 'found') {
    return (
      <div className="bg-emerald-900/40 border border-emerald-700/50 rounded-xl px-4 py-3 text-sm text-emerald-300 flex items-start gap-2">
        <CheckCircle2 size={15} className="shrink-0 mt-0.5" />
        <span>
          Путь найден:{' '}
          <span className="font-mono font-bold">{waveState.path.join(' → ')}</span>
          {' '}({waveState.path.length - 1} шагов)
        </span>
      </div>
    )
  }

  if (waveState.status === 'unreachable') {
    return (
      <div className="bg-red-900/40 border border-red-700/50 rounded-xl px-4 py-3 text-sm text-red-300 flex items-center gap-2">
        <XCircle size={15} className="shrink-0" />
        Цель недостижима из выбранного источника.
      </div>
    )
  }

  return null
}