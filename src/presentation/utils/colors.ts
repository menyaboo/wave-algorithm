/** Returns a Tailwind-compatible HSL color for a wave number */
export function waveColor(wave: number, maxWave: number): string {
  if (maxWave === 0) return 'hsl(210, 70%, 55%)'
  const ratio = wave / maxWave
  // From blue (220°) to red (0°) as wave number increases
  const hue = Math.round(220 - ratio * 220)
  const saturation = 75
  const lightness = 52
  return `hsl(${hue}, ${saturation}%, ${lightness}%)`
}

export const NODE_COLORS = {
  source: '#22c55e',
  target: '#f97316',
  path: '#eab308',
  frontier: '#818cf8',
  wall: '#333333',
  unvisited: '#1e293b',
} as const
