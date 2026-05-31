import { useCallback, useEffect, useRef, useState } from 'react'
import type { Graph } from '../../domain/entities/Graph'
import type { WaveState } from '../../domain/entities/WaveState'
import { WaveService } from '../../application/WaveService'

export type PlayState = 'idle' | 'playing' | 'paused' | 'done'

export function useWave(graph: Graph, source: string, target: string) {
  const [waveState, setWaveState] = useState<WaveState | null>(null)
  const [playState, setPlayState] = useState<PlayState>('idle')
  const [speed, setSpeed] = useState(400) // ms per step
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)
  const waveRef = useRef<WaveState | null>(null)

  const clearInterval_ = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current)
      intervalRef.current = null
    }
  }, [])

  const reset = useCallback(() => {
    clearInterval_()
    setWaveState(null)
    setPlayState('idle')
    waveRef.current = null
  }, [clearInterval_])

  useEffect(() => {
    reset()
  }, [graph.id, source, target, reset])

  const initialize = useCallback(() => {
    const state = WaveService.start(source, target)
    setWaveState(state)
    waveRef.current = state
    return state
  }, [graph, source, target])

  const stepOnce = useCallback(() => {
    const current = waveRef.current ?? initialize()
    if (current.status !== 'running') return

    const next = WaveService.step(current, graph)
    waveRef.current = next
    setWaveState(next)

    if (next.status !== 'running') {
      clearInterval_()
      setPlayState('done')
    }
  }, [graph, initialize, clearInterval_])

  const play = useCallback(() => {
    if (!waveRef.current) initialize()
    setPlayState('playing')

    intervalRef.current = setInterval(() => {
      const current = waveRef.current
      if (!current || current.status !== 'running') {
        clearInterval_()
        setPlayState('done')
        return
      }
      const next = WaveService.step(current, graph)
      waveRef.current = next
      setWaveState(next)
      if (next.status !== 'running') {
        clearInterval_()
        setPlayState('done')
      }
    }, speed)
  }, [graph, initialize, clearInterval_, speed])

  const pause = useCallback(() => {
    clearInterval_()
    setPlayState('paused')
  }, [clearInterval_])

  const finish = useCallback(() => {
    clearInterval_()
    const current = waveRef.current ?? initialize()
    const final = WaveService.runToEnd(current, graph)
    waveRef.current = final
    setWaveState(final)
    setPlayState('done')
  }, [graph, initialize, clearInterval_])

  useEffect(() => {
    if (playState === 'playing') {
      clearInterval_()
      intervalRef.current = setInterval(() => {
        const current = waveRef.current
        if (!current || current.status !== 'running') {
          clearInterval_()
          setPlayState('done')
          return
        }
        const next = WaveService.step(current, graph)
        waveRef.current = next
        setWaveState(next)
        if (next.status !== 'running') {
          clearInterval_()
          setPlayState('done')
        }
      }, speed)
    }
  }, [speed])

  useEffect(() => () => clearInterval_(), [clearInterval_])

  return { waveState, playState, speed, setSpeed, play, pause, stepOnce, finish, reset }
}
