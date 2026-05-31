import { createContext, useContext, useMemo } from 'react'
import type { WaveState } from '../../domain/entities/WaveState'
import { useWave, type PlayState } from '../hooks/useWave'
import { useGraphContext } from './GraphContext'

interface WaveContextValue {
  waveState: WaveState | null
  playState: PlayState
  speed: number
  setSpeed: (v: number) => void
  play: () => void
  pause: () => void
  stepOnce: () => void
  finish: () => void
  reset: () => void
}

const WaveContext = createContext<WaveContextValue | null>(null)

export function WaveProvider({ children }: { children: React.ReactNode }) {
  const { graph, source, target } = useGraphContext()
  const { waveState, playState, speed, setSpeed, play, pause, stepOnce, finish, reset } =
    useWave(graph, source, target)

  const value = useMemo<WaveContextValue>(
    () => ({ waveState, playState, speed, setSpeed, play, pause, stepOnce, finish, reset }),
    [waveState, playState, speed, setSpeed, play, pause, stepOnce, finish, reset]
  )

  return <WaveContext.Provider value={value}>{children}</WaveContext.Provider>
}

export function useWaveContext(): WaveContextValue {
  const ctx = useContext(WaveContext)
  if (!ctx) throw new Error('useWaveContext must be used inside WaveProvider')
  return ctx
}
