import { useState } from 'react'

/** Yanlış yapılan madde kuyruğun sonuna döner; puan ilk denemeye göre verilir. */
export function useQueue<T extends { id: string }>(items: readonly T[]) {
  const [queue, setQueue] = useState<readonly T[]>(items)
  const [missed, setMissed] = useState<ReadonlySet<string>>(new Set())
  /** Aynı madde art arda gelse de kart sıfırlansın diye her yanıtta artar. */
  const [turn, setTurn] = useState(0)
  const current = queue[0]
  const advance = (isRight: boolean): { isFinished: boolean; score: number } => {
    const nextMissed = isRight || !current ? missed : new Set([...missed, current.id])
    const rest = queue.slice(1)
    const next = isRight || !current ? rest : [...rest, current]
    setMissed(nextMissed)
    setQueue(next)
    setTurn(turn + 1)
    return { isFinished: next.length === 0, score: (items.length - nextMissed.size) / items.length }
  }
  return { current, turn, left: queue.length, total: items.length, isRetry: current ? missed.has(current.id) : false, advance }
}
