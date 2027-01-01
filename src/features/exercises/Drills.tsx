import { useState } from 'react'
import { Speak } from '../../components/ui'
import { LINKING, PRONUNCIATION, STRESS } from '../../content'
import type { LinkItem, PronItem, StressItem } from '../../content/types'
import { pickItems } from '../../domain/leitner'
import { seeded, shuffle } from '../../domain/random'
import { linkPoints, sameSet, words } from '../../domain/turkish'
import type { ExerciseProps } from './types'
import { useQueue } from './useQueue'

const COUNT = { pron: 8, stress: 8, linking: 5 } as const

/** Üç alıştırmanın ortak akışı: kuyruk, puan ve tekrar kartı */
function useDrill<T extends { id: string }>(pool: readonly T[], count: number, props: ExerciseProps, noun: string) {
  const [items] = useState(() => pickItems(pool, props.cards, props.day, count, seeded(props.seed)))
  const queue = useQueue(items)
  const next = (isRight: boolean) => {
    if (!queue.current) return
    if (!queue.isRetry) props.rateItem(queue.current.id, isRight ? 'ok' : 'again')
    const { isFinished, score } = queue.advance(isRight)
    if (isFinished) props.onDone({ score, detail: { count: items.length }, summary: `${items.length} ${noun} içinde ${Math.round(score * items.length)} tanesi ilk denemede doğru.` })
  }
  return { ...queue, next }
}
const Left = ({ left }: { left: number }) => <p className="text-muted">Kalan {left}</p>

function Feedback({ isRight, children, speakText, onNext }: { isRight: boolean; children: React.ReactNode; speakText: string; onNext: () => void }) {
  return (
    <div className="action-bar">
      <div role="status" className="grid gap-1"><strong className={isRight ? 'text-read-text' : 'text-warn'}>{isRight ? 'Doğru' : 'Bu sefer olmadı, biraz sonra yine gelecek'}</strong>{children}<p className="text-muted">Şimdi üç kez sesli söyle.</p></div>
      <div className="grid grid-cols-2 gap-2"><Speak text={speakText} rate={0.8} /><button type="button" className="btn btn-main only:col-span-2" onClick={onNext}>Söyledim</button></div>
    </div>
  )
}

function PronCard({ item, seed, onNext }: { item: PronItem; seed: string; onNext: (ok: boolean) => void }) {
  const [options] = useState(() => shuffle([item.right, item.wrong], seeded(seed + item.id)))
  const [picked, setPicked] = useState<string | null>(null)
  const state = (o: string) => (picked === null ? undefined : o === item.right ? 'right' : o === picked ? 'wrong' : undefined)
  return (
    <>
      <div className="grid flex-1 content-center gap-4">
        <h2 className="text-2xl">Hangisi doğru?</h2>
        {options.map((o) => <button key={o} type="button" className="choice say" data-state={state(o)} disabled={picked !== null} onClick={() => setPicked(o)}>{o}</button>)}
      </div>
      {picked !== null && <Feedback isRight={picked === item.right} speakText={item.right} onNext={() => onNext(picked === item.right)}><p>{item.note}</p></Feedback>}
    </>
  )
}
export function Pronunciation(props: ExerciseProps) {
  const drill = useDrill(PRONUNCIATION, COUNT.pron, props, 'sözcük')
  return drill.current ? <><Left left={drill.left} /><PronCard key={drill.turn} item={drill.current} seed={props.seed} onNext={drill.next} /></> : null
}

function StressCard({ item, onNext }: { item: StressItem; onNext: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<number | null>(null)
  const state = (i: number) => (picked === null ? undefined : i === item.at ? 'right' : i === picked ? 'wrong' : undefined)
  return (
    <>
      <div className="grid flex-1 content-center gap-4">
        <h2 className="text-2xl">Hangi hece daha güçlü?</h2>
        {item.meaning && <p className="text-lg text-muted">Anlamı: {item.meaning}</p>}
        <div className="flex gap-2">
          {item.parts.map((p, i) => <button key={`${p}-${i}`} type="button" className="choice say flex-1 px-1! text-center!" data-state={state(i)} disabled={picked !== null} onClick={() => setPicked(i)}>{p}</button>)}
        </div>
      </div>
      {picked !== null && <Feedback isRight={picked === item.at} speakText={item.parts.join('')} onNext={() => onNext(picked === item.at)}><p>{item.parts.map((p, i) => (i === item.at ? p.toLocaleUpperCase('tr') : p)).join('·')}. {item.rule}</p></Feedback>}
    </>
  )
}
export function Stress(props: ExerciseProps) {
  const drill = useDrill(STRESS, COUNT.stress, props, 'sözcük')
  return drill.current ? <><Left left={drill.left} /><StressCard key={drill.turn} item={drill.current} onNext={drill.next} /></> : null
}

function LinkCard({ item, onNext }: { item: LinkItem; onNext: (ok: boolean) => void }) {
  const [picked, setPicked] = useState<readonly number[]>([])
  const [isChecked, setChecked] = useState(false)
  const list = words(item.text)
  const answer = linkPoints(item.text)
  const isRight = sameSet(picked, answer)
  const toggle = (i: number) => setPicked(picked.includes(i) ? picked.filter((x) => x !== i) : [...picked, i])
  const mark = (i: number) => (isChecked ? answer.includes(i) : picked.includes(i))
  return (
    <>
      <div className="grid flex-1 content-center gap-5">
        <h2 className="text-2xl">Hangi sözcükler birbirine bağlanır?</h2>
        <p className="text-muted">Bağlanacak iki sözcüğün arasına dokun.</p>
        <p className="say flex flex-wrap items-center gap-y-2">
          {list.map((w, i) => (
            <span key={`${w}-${i}`} className="inline-flex items-center">{w}
              {i < list.length - 1 && (
                <button type="button" aria-label={`${w} ile ${list[i + 1]} arası`} aria-pressed={picked.includes(i)} disabled={isChecked} onClick={() => toggle(i)}
                  className={`mx-0.5 grid h-11 w-11 place-items-center rounded-xl disabled:opacity-100 ${mark(i) ? 'bg-voice text-on-tone' : isChecked && picked.includes(i) ? 'bg-warn-bg text-warn line-through' : 'bg-surface text-muted'}`}>{mark(i) ? <svg aria-hidden viewBox="0 0 24 24" className="size-7"><path d="M3 9c4 8 14 8 18 0" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" /></svg> : '·'}</button>
              )}
            </span>
          ))}
        </p>
      </div>
      {isChecked
        ? <Feedback isRight={isRight} speakText={item.text} onNext={() => onNext(isRight)}><p>Ünsüzle biten sözcük, ünlüyle başlayana bağlanır. Noktalama varsa bağlanmaz.</p></Feedback>
        : <div className="action-bar"><button type="button" className="btn btn-main" disabled={picked.length === 0} onClick={() => setChecked(true)}>Kontrol et</button></div>}
    </>
  )
}
export function Linking(props: ExerciseProps) {
  const drill = useDrill(LINKING, COUNT.linking, props, 'cümle')
  return drill.current ? <><Left left={drill.left} /><LinkCard key={drill.turn} item={drill.current} onNext={drill.next} /></> : null
}
