import { useRef, useState } from 'react'
import { useElapsed } from '../../data/hooks'
import { normalize, scanTargets, wordCount, wpm } from '../../domain/reading'
import { seeded, shuffle } from '../../domain/random'
import { words } from '../../domain/turkish'
import { pickFamiliarStory } from './reading-parts'
import type { ExerciseProps } from './types'

const ROUNDS = 3
const EXCERPT_WORDS = 85
/** Sesli okumada bundan hızlısı yanlış dokunmadır. */
const MAX_ALOUD = 350

function excerpt(text: string): string {
  const sentences = text.match(/[^.!?]+[.!?]+['"”’]*\s*/g) ?? [text]
  return sentences.reduce((out, s) => (wordCount(out) >= EXCERPT_WORDS ? out : out + s), '').trim()
}
/** Aynı parçayı üç kez sesli okumak akıcılığı artırır. */
export function Repeated({ seed, results, onDone }: ExerciseProps) {
  const [story] = useState(() => pickFamiliarStory(results, seed))
  const [speeds, setSpeeds] = useState<readonly number[]>([])
  const [isReading, setReading] = useState(false)
  const [hasSlip, setSlip] = useState(false)
  const start = useRef(0)
  const text = excerpt(story.text)
  const toggle = () => {
    if (!isReading) { start.current = performance.now(); setSlip(false); return setReading(true) }
    setReading(false)
    const value = wpm(wordCount(text), (performance.now() - start.current) / 1000)
    if (value > MAX_ALOUD) return setSlip(true)
    setSpeeds([...speeds, value])
  }
  const first = speeds[0] ?? 0
  const last = speeds.at(-1) ?? 0
  const isOver = speeds.length >= ROUNDS
  return (
    <>
      <p className="text-muted">{isOver ? 'Üç tur tamam.' : `${speeds.length + 1}. tur: ${['rahat ve doğru oku', 'takıldığın yerleri akıt', 'anlatır gibi, vurgulu oku'][speeds.length]}.`}</p>
      <p className="reading my-4">{text}</p>
      {speeds.length > 0 && <ol className="grid grid-cols-3 gap-2">{speeds.map((s, i) => <li key={`${i}-${s}`} className="rounded-2xl bg-surface p-3"><span className="text-2xl font-bold tabular-nums">{s}</span><br /><span className="text-sm text-muted">{i + 1}. tur, K/DK</span></li>)}</ol>}
      {hasSlip && <p role="alert" className="text-warn">Süre sesli okuma için çok kısaydı; bu turu yinele.</p>}
      <div className="action-bar">
        {isOver
          ? <button type="button" className="btn btn-main" onClick={() => onDone({ score: null, detail: { text: story.id, first, last }, summary: `Sesli okuma ${first} kelimeden ${last} kelimeye geldi.` })}>Bitir</button>
          : <button type="button" className="btn btn-main" onClick={toggle}>{isReading ? 'Turu bitir' : 'Turu başlat'}</button>}
      </div>
    </>
  )
}

const TARGETS = 5
/** Göz gezdirme: metni okumadan belirli bir bilgiyi bulma */
export function Scan({ seed, results, onDone }: ExerciseProps) {
  const [story] = useState(() => pickFamiliarStory(results, seed))
  const [targets] = useState(() => shuffle(scanTargets(story.text), seeded(seed)).slice(0, TARGETS))
  const [found, setFound] = useState(0)
  const [misses, setMisses] = useState(0)
  const elapsed = useElapsed(found < targets.length)
  const target = targets[found]
  const tap = (word: string) => {
    if (normalize(word) !== target) return setMisses(misses + 1)
    if (found < targets.length - 1) return setFound(found + 1)
    const average = Number((elapsed / targets.length).toFixed(1))
    onDone({ score: targets.length / (targets.length + misses), detail: { text: story.id, average }, summary: `Sözcük başına ortalama ${average} saniye, ${misses} yanlış dokunma.` })
  }
  return (
    <>
      <div className="sticky top-[calc(3.5rem+env(safe-area-inset-top))] z-10 -mx-4 flex items-baseline justify-between gap-3 bg-bg px-4 pb-3">
        <p role="status">Bul: <strong className="text-2xl text-read-text">{target}</strong></p>
        <p className="text-muted tabular-nums">{found + 1} / {targets.length} · {elapsed.toFixed(0)} sn</p>
      </div>
      <p className="reading pb-10">
        {words(story.text).map((w, i) => <TapWord key={`${i}-${w}`} word={w} onTap={tap} />)}
      </p>
    </>
  )
}
const TapWord = ({ word, onTap }: { word: string; onTap: (w: string) => void }) =>
  <><button type="button" className="inline rounded active:bg-read active:text-on-tone" onClick={() => onTap(word)}>{word}</button>{' '}</>
