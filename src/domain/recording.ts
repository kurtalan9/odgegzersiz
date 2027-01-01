/** Ses kaydından tempo ve duraklama ölçümü. Telaffuzun doğruluğunu ölçmez. */
export interface VoiceReport { seconds: number; speaking: number; pauses: number; longestPause: number; syllablesPerSecond: number; isQuiet: boolean }

const FRAME_S = 0.02
const MIN_PAUSE_S = 0.25
const QUIET_LEVEL = 0.01

function levels(samples: Float32Array, sampleRate: number): number[] {
  const size = Math.max(1, Math.round(sampleRate * FRAME_S))
  return Array.from({ length: Math.floor(samples.length / size) }, (_, f) => {
    let sum = 0
    for (let i = f * size; i < (f + 1) * size; i++) sum += (samples[i] ?? 0) ** 2
    return Math.sqrt(sum / size)
  })
}

export function analyze(samples: Float32Array, sampleRate: number, syllables: number): VoiceReport {
  const frames = levels(samples, sampleRate)
  const loud = [...frames].sort((a, b) => a - b)[Math.floor(frames.length * 0.95)] ?? 0
  const empty = { seconds: 0, speaking: 0, pauses: 0, longestPause: 0, syllablesPerSecond: 0, isQuiet: true }
  if (loud < QUIET_LEVEL) return empty
  const threshold = loud * 0.12
  const first = frames.findIndex((v) => v > threshold)
  const last = frames.findLastIndex((v) => v > threshold)
  const gaps: number[] = []
  let run = 0
  for (const level of frames.slice(first, last + 1)) {
    if (level > threshold) {
      if (run * FRAME_S >= MIN_PAUSE_S) gaps.push(run * FRAME_S)
      run = 0
    } else run += 1
  }
  const seconds = (last - first + 1) * FRAME_S
  const speaking = seconds - gaps.reduce((a, b) => a + b, 0)
  return { seconds, speaking, pauses: gaps.length, longestPause: Math.max(0, ...gaps), syllablesPerSecond: speaking > 0 ? syllables / speaking : 0, isQuiet: false }
}
