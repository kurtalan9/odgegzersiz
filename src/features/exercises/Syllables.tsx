import { useEffect, useState } from 'react'
import { SYLLABLE_SOUNDS, VOWEL_ORDER } from '../../content/practice'
import { soundOfDay } from '../../domain/plan'
import { tick, unlockSound } from '../../services/sound'
import type { ExerciseProps } from './types'

const SPEEDS = [70, 100, 130] as const
function rowsOf(sounds: readonly string[]): string[][] {
  return sounds.flatMap((c) => {
    const open = VOWEL_ORDER.map((v) => `${c}${v}`)
    return c.length === 1 ? [open, VOWEL_ORDER.map((v) => `${v}${c}`)] : [open]
  }).slice(0, 6)
}

export function Syllables({ day, onDone }: ExerciseProps) {
  const rows = rowsOf(SYLLABLE_SOUNDS[soundOfDay(day)])
  const [row, setRow] = useState(0)
  const [beat, setBeat] = useState(-1)
  const [bpm, setBpm] = useState<number>(SPEEDS[0])
  const [isRunning, setRunning] = useState(false)
  const current = rows[row] ?? []
  useEffect(() => {
    if (!isRunning) return
    let count = -1
    const timer = setInterval(() => {
      count += 1
      tick(count % 4 === 0)
      setBeat(count % VOWEL_ORDER.length)
    }, 60_000 / bpm)
    return () => clearInterval(timer)
  }, [isRunning, bpm])
  const next = () => {
    setBeat(-1)
    if (row < rows.length - 1) setRow(row + 1)
    else onDone({ score: null, detail: { bpm }, summary: `${rows.length} hece dizisi, dakikada ${bpm} vuruş.` })
  }
  return (
    <>
      <p className="text-muted">Dizi {row + 1} / {rows.length}. Her vuruşta bir hece; ağzının biçimini abart.</p>
      <ol className="grid flex-1 grid-cols-4 content-center gap-2">
        {current.map((s, i) => <li key={s} className={`say grid min-h-24 place-items-center rounded-2xl ${i === beat ? 'bg-voice text-on-tone' : 'bg-surface'}`}>{s}</li>)}
      </ol>
      <div className="action-bar">
        <div className="grid grid-cols-3 gap-2">{SPEEDS.map((s) => <button key={s} type="button" aria-pressed={bpm === s} className={`btn px-2 ${bpm === s ? 'btn-soft' : 'btn-line'}`} onClick={() => setBpm(s)}>{s} vuruş</button>)}</div>
        <div className="grid grid-cols-2 gap-2">
          <button type="button" className={`btn ${isRunning ? 'btn-soft' : 'btn-main'}`} onClick={() => { unlockSound(); setRunning(!isRunning) }}>{isRunning ? 'Duraklat' : 'Metronomu başlat'}</button>
          <button type="button" className={`btn ${isRunning ? 'btn-main' : 'btn-soft'}`} onClick={next}>{row < rows.length - 1 ? 'Sonraki dizi' : 'Bitir'}</button>
        </div>
      </div>
    </>
  )
}
