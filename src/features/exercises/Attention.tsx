import { useEffect, useRef, useState } from 'react'
import { FLASH_WORDS } from '../../content/practice'
import { useElapsed } from '../../data/hooks'
import { lastOf } from '../../data/repo'
import { pickOne, type Rng, seeded, shuffle } from '../../domain/random'
import { best } from '../../domain/stats'
import type { ExerciseProps } from './types'

const GRIDS = 2
const SIZES = [3, 4, 5, 6] as const
/** Kutu başına bu sürenin altına inen bir üst boya geçer. */
const LEVEL_UP_SECONDS = 1.3

export function Schulte({ seed, results, onDone }: ExerciseProps) {
  const [size] = useState(() => {
    const last = lastOf(results, 'schulte')?.detail
    if (typeof last?.size !== 'number' || typeof last.time !== 'number') return 4
    const isReady = last.time / last.size ** 2 < LEVEL_UP_SECONDS
    return SIZES.find((s) => s === Math.min(6, Number(last.size) + (isReady ? 1 : 0))) ?? 4
  })
  const [round, setRound] = useState(0)
  const [next, setNext] = useState(1)
  const [times, setTimes] = useState<readonly number[]>([])
  const [wrong, setWrong] = useState<number | null>(null)
  const elapsed = useElapsed(true, round)
  const numbers = shuffle(Array.from({ length: size * size }, (_, i) => i + 1), seeded(`${seed}-${round}`))
  const record = best(results, 'schulte', 'time', 'lower', (r) => r.detail.size === size)
  const tap = (n: number) => {
    if (n !== next) return setWrong(n)
    setWrong(null)
    if (n < size * size) return setNext(n + 1)
    const all = [...times, Number(elapsed.toFixed(1))]
    setTimes(all)
    setNext(1)
    if (round < GRIDS - 1) return setRound(round + 1)
    const time = Math.min(...all)
    onDone({ score: null, detail: { size, time }, summary: `${size}×${size} tabloda en iyi süren ${time} saniye.` })
  }
  return (
    <>
      <div className="flex items-baseline justify-between"><p>Sıradaki <strong className="text-3xl tabular-nums">{next}</strong></p><p className="text-muted tabular-nums">Tablo {round + 1}/{GRIDS} · {elapsed.toFixed(0)} sn{record !== null && ` · en iyi ${record}`}</p></div>
      <div className="my-auto grid gap-1.5" style={{ gridTemplateColumns: `repeat(${size}, minmax(0, 1fr))` }}>
        {numbers.map((n) => <button key={n} type="button" onClick={() => tap(n)} className={`aspect-square rounded-xl text-2xl font-bold tabular-nums ${wrong === n ? 'bg-warn-bg text-warn' : n < next ? 'bg-surface text-muted' : 'bg-raised'}`}>{n}</button>)}
      </div>
      <p className="py-4 text-sm text-muted">Gözünü ortada tutmaya çalış; sayıları yan görüşünle ara.</p>
    </>
  )
}

const TRIALS = 10
const START_MS = 500
const MIN_MS = 80
interface Flash { left: string; right: string; options: readonly string[] }
function makeFlash(rng: Rng, useWords: boolean): Flash {
  const make = () => (useWords ? pickOne(FLASH_WORDS, rng) : String(100 + Math.floor(rng() * 900)))
  const pairs = new Set<string>()
  const left = make()
  const right = make()
  pairs.add(`${left} – ${right}`)
  // Şıklar yalnız bir yanda ayrılır; iki yanı da görmek gerekir.
  while (pairs.size < 4) pairs.add(rng() < 0.5 ? `${left} – ${make()}` : `${make()} – ${right}`)
  return { left, right, options: shuffle([...pairs], rng) }
}
export function Span({ seed, results, onDone }: ExerciseProps) {
  const rng = useRef(seeded(seed))
  const [ms, setMs] = useState(() => Number(lastOf(results, 'span')?.detail.ms ?? START_MS))
  const [trial, setTrial] = useState(0)
  const [right, setRight] = useState(0)
  const [flash, setFlash] = useState<Flash | null>(null)
  const [stage, setStage] = useState<'wait' | 'fix' | 'show' | 'ask' | 'told'>('wait')
  const [picked, setPicked] = useState('')
  useEffect(() => {
    if (stage !== 'fix' && stage !== 'show') return
    const timer = setTimeout(() => setStage(stage === 'fix' ? 'show' : 'ask'), stage === 'fix' ? 700 : ms)
    return () => clearTimeout(timer)
  }, [stage, ms])
  const answer = flash ? `${flash.left} – ${flash.right}` : ''
  const show = () => { setFlash(makeFlash(rng.current, trial % 2 === 1)); setStage('fix') }
  const pick = (o: string) => {
    const isRight = o === answer
    setPicked(o)
    setRight(right + (isRight ? 1 : 0))
    setMs(Math.round(Math.min(900, Math.max(MIN_MS, ms * (isRight ? 0.88 : 1.2)))))
    setStage('told')
  }
  const next = () => {
    if (trial < TRIALS - 1) { setTrial(trial + 1); return setStage('wait') }
    onDone({ score: right / TRIALS, detail: { ms }, summary: `${TRIALS} flaşta ${right} doğru; gösterim süresi ${ms} milisaniyeye geldi.` })
  }
  return (
    <>
      <p className="text-muted tabular-nums">Flaş {trial + 1} / {TRIALS} · {ms} ms</p>
      <div className="my-6 grid h-40 grid-cols-[1fr_auto_1fr] items-center gap-3 rounded-3xl bg-surface px-3 text-center text-2xl font-bold">
        <span>{stage === 'show' && flash?.left}</span><span className="text-focus-text">+</span><span>{stage === 'show' && flash?.right}</span>
      </div>
      <div className="grid flex-1 content-start gap-2">
        {(stage === 'ask' || stage === 'told') && flash?.options.map((o) => <button key={o} type="button" className="choice text-center!" disabled={stage === 'told'} data-state={stage === 'told' ? (o === answer ? 'right' : o === picked ? 'wrong' : undefined) : undefined} onClick={() => pick(o)}>{o}</button>)}
        {stage === 'wait' && <p>Artı işaretine bak. İki yanda bir an beliren çifti yakala.</p>}
      </div>
      <div className="action-bar">
        {stage === 'told' ? <button type="button" className="btn btn-main" onClick={next}>Devam</button> : <button type="button" className="btn btn-main" disabled={stage !== 'wait'} onClick={show}>Göster</button>}
      </div>
    </>
  )
}

const JUMPS = 40
const LETTERS = ['B', 'D', 'P', 'R'] as const
/** Gözü iki nokta arasında sıçratırken hedef harfi sayma */
export function Saccade({ seed, onDone }: ExerciseProps) {
  const [sequence] = useState(() => {
    const rng = seeded(seed)
    return Array.from({ length: JUMPS }, () => pickOne(LETTERS, rng))
  })
  const [index, setIndex] = useState(0)
  const isOver = index >= JUMPS
  useEffect(() => {
    if (isOver) return
    // 900 ms'den 450 ms'ye doğru hızlanır.
    const timer = setTimeout(() => setIndex(index + 1), 900 - (450 * index) / JUMPS)
    return () => clearTimeout(timer)
  }, [index, isOver])
  const count = sequence.filter((l) => l === 'R').length
  const offset = Math.floor(seeded(`${seed}-o`)() * 4)
  const options = Array.from({ length: 4 }, (_, i) => count - offset + i).map((n) => (n < 0 ? count + 4 - n : n))
  if (isOver) return (
    <div className="grid flex-1 content-center gap-3">
      <h2 className="text-3xl">Kaç tane R gördün?</h2>
      {options.map((n) => <button key={n} type="button" className="choice" onClick={() => onDone({ score: Math.max(0, 1 - Math.abs(n - count) / 4), detail: {}, summary: n === count ? `Doğru, ${count} tane R vardı.` : `${count} tane R vardı, sen ${n} dedin.` })}>{n}</button>)}
    </div>
  )
  return (
    <>
      <p className="text-muted">Başın sabit, yalnız gözlerin hareket etsin. R harflerini say.</p>
      <div className="my-auto flex h-72 items-center justify-between">
        {[0, 1].map((side) => <span key={side} className={`grid size-16 place-items-center rounded-full text-3xl font-bold ${index % 2 === side ? 'bg-focus text-on-tone' : ''}`}>{index % 2 === side && sequence[index]}</span>)}
      </div>
      <p className="pb-6 text-center text-muted tabular-nums">{index + 1} / {JUMPS}</p>
    </>
  )
}
