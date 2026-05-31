import { SlidersHorizontal } from 'lucide-react'
import { useWaveContext } from '../context/WaveContext'
import { useGraphContext } from '../context/GraphContext'
import { PlaybackButtons } from '../features/controls/PlaybackButtons'
import { SpeedControl } from '../features/controls/SpeedControl'

export function ControlPanel() {
  const { playState, speed, setSpeed, play, pause, stepOnce, finish, reset: resetWave } = useWaveContext()
  const { resetGraph } = useGraphContext()

  const handleReset = () => {
    resetWave()
    resetGraph()
  }

  return (
    <div className="bg-slate-800 rounded-xl p-4 space-y-4">
      <h3 className="flex items-center gap-2 text-slate-300 font-semibold uppercase tracking-wider text-xs">
        <SlidersHorizontal size={13} />
        Управление
      </h3>
      <PlaybackButtons
        playState={playState}
        onPlay={play}
        onPause={pause}
        onStep={stepOnce}
        onFinish={finish}
        onReset={handleReset}
      />
      <SpeedControl speed={speed} onChange={setSpeed} />
    </div>
  )
}
