import { Play, Pause, SkipForward, FastForward, RotateCcw } from 'lucide-react'
import { Button } from '../../components/ui/Button'
import type { PlayState } from '../../hooks/useWave'

interface Props {
  playState: PlayState
  onPlay: () => void
  onPause: () => void
  onStep: () => void
  onFinish: () => void
  onReset: () => void
}

export function PlaybackButtons({ playState, onPlay, onPause, onStep, onFinish, onReset }: Props) {
  const isPlaying = playState === 'playing'
  const isDone = playState === 'done'

  return (
    <div className="flex flex-wrap gap-2">
      {!isPlaying ? (
        <Button onClick={onPlay} disabled={isDone} variant="primary">
          <Play size={13} />
          Старт
        </Button>
      ) : (
        <Button onClick={onPause} variant="secondary">
          <Pause size={13} />
          Пауза
        </Button>
      )}

      <Button onClick={onStep} disabled={isDone || isPlaying} variant="secondary">
        <SkipForward size={13} />
        Шаг
      </Button>

      <Button onClick={onFinish} disabled={isDone || isPlaying} variant="success">
        <FastForward size={13} />
        До конца
      </Button>

      <Button onClick={onReset} variant="ghost">
        <RotateCcw size={13} />
        Сброс
      </Button>
    </div>
  )
}
