import { useEffect, useState } from 'react'
import { ProgressBar } from '../../components/ui'
import { WARMUPS } from '../../content/practice'
import { useElapsed } from '../../data/hooks'
import type { ExerciseProps } from './types'

export function Warmup({ onDone }: ExerciseProps) {
  const [index, setIndex] = useState(0)
  const elapsed = useElapsed(true, index)
  const move = WARMUPS[index]!
  const isLast = index === WARMUPS.length - 1
  const isOver = elapsed >= move.seconds
  const next = () => (isLast ? onDone({ score: null, detail: {}, summary: 'Yüzün ve sesin ısındı.' }) : setIndex(index + 1))
  // Son hareket dışında kendiliğinden ilerler; eller serbest kalsın.
  useEffect(() => { if (isOver && !isLast) setIndex((i) => i + 1) }, [isOver, isLast])
  return (
    <>
      <p className="mb-2 text-muted">{index + 1} / {WARMUPS.length}</p>
      <ProgressBar value={elapsed / move.seconds} label="Hareket süresi" />
      <div className="grid flex-1 content-center gap-4">
        <h2 className="text-5xl">{move.title}</h2>
        <p className="text-xl">{move.how}</p>
        <p className="text-6xl font-bold tabular-nums">{Math.max(0, Math.ceil(move.seconds - elapsed))}</p>
      </div>
      <div className="action-bar"><button type="button" className={`btn ${isLast && isOver ? 'btn-main' : 'btn-soft'}`} onClick={next}>{isLast ? 'Bitir' : 'Sonraki hareket'}</button></div>
    </>
  )
}
