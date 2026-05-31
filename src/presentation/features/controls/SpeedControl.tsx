import { Gauge } from 'lucide-react'

interface Props {
  speed: number
  onChange: (v: number) => void
}

export function SpeedControl({ speed, onChange }: Props) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-xs text-slate-400">
        <span className="flex items-center gap-1.5">
          <Gauge size={12} />
          Скорость
        </span>
        <span className="font-mono text-slate-300">{speed} мс/шаг</span>
      </div>
      <input
        type="range"
        min={50}
        max={1000}
        step={50}
        value={speed}
        onChange={e => onChange(Number(e.target.value))}
        className="w-full accent-indigo-500"
      />
      <div className="flex justify-between text-xs text-slate-600">
        <span>Быстро</span>
        <span>Медленно</span>
      </div>
    </div>
  )
}
