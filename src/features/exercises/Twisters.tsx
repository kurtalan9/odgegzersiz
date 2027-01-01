import { useState } from 'react'
import { Speak } from '../../components/ui'
import { TWISTERS } from '../../content'
import type { Twister } from '../../content/types'
import { useElapsed } from '../../data/hooks'
import { pickItems, type Rating } from '../../domain/leitner'
import { soundOfDay } from '../../domain/plan'
import { seeded } from '../../domain/random'
import { countSyllables } from '../../domain/turkish'
import { RecorderPanel } from './RecorderPanel'
import type { ExerciseProps } from './types'

const COUNT = 3
/** İnsan için gerçekçi olmayan tempo; yanlış dokunma sayılır. */
const MAX_RATE = 12
const PASSES = [
  { name: 'Ağır ve abartılı', how: 'Her heceyi ağzını iyice açarak söyle. Hız yok, netlik var.' },
  { name: 'Konuşma hızında', how: 'Aynı netliği koru, sözcükleri birbirine bağla.' },
  { name: 'Hızlı', how: 'Başlat, söyle, bitir. Bir hece bile yutulduysa hız sayılmaz.' },
] as const

const isRating = (v: string): v is Rating => v === 'ok' || v === 'hard' || v === 'again'
function Trainer({ item, day, position, onRate }: { item: Twister; day: string; position: string; onRate: (r: Rating, rate: number | null) => void }) {
  const [pass, setPass] = useState(0)
  const [isTiming, setTiming] = useState(false)
  const [rate, setRate] = useState<number | null>(null)
  const [isBusy, setBusy] = useState(false)
  const elapsed = useElapsed(isTiming)
  const step = PASSES[pass]
  const finish = () => {
    setTiming(false)
    const value = countSyllables(item.text) / elapsed
    setRate(Number.isFinite(value) && value <= MAX_RATE ? Number(value.toFixed(1)) : null)
    setPass(3)
  }
  return (
    <>
      <p className="text-muted">{position} · {item.group}</p>
      <div className="grid flex-1 content-center gap-5 py-4">
        <p className="say">{item.text}</p>
        {step
          ? <div><h2 className="text-xl text-voice-text">{pass + 1}. {step.name}</h2><p>{step.how}</p></div>
          : <div><h2 className="text-xl">Nasıl oldu?</h2><p>{rate === null ? 'Kendini dürüstçe değerlendir.' : `Saniyede ${rate} hece.`} Zorlandığın tekerleme yarın yeniden gelir.</p></div>}
        <p className="text-sm text-muted">{item.tip}</p>
        {pass !== 2 && <div><Speak text={item.text} rate={pass === 0 ? 0.7 : 0.95} /></div>}
        <div hidden={pass === 2}><RecorderPanel title={item.text.slice(0, 40)} day={day} syllables={countSyllables(item.text)} onBusy={setBusy} /></div>
      </div>
      <div className="action-bar">
        {pass < 2 && <button type="button" className="btn btn-main" disabled={isBusy} onClick={() => setPass(pass + 1)}>Söyledim</button>}
        {pass === 2 && <button type="button" className="btn btn-main" onClick={() => (isTiming ? finish() : setTiming(true))}>{isTiming ? `Bitti · ${elapsed.toFixed(1)}` : 'Başlat'}</button>}
        {pass === 3 && (
          <div className="grid grid-cols-3 gap-2">
            {[['again', 'Takıldım'], ['hard', 'Zorlandım'], ['ok', 'Net oldu']].map(([r, label]) => <button key={r} type="button" className={`btn px-2 ${r === 'ok' ? 'btn-main' : 'btn-soft'}`} disabled={isBusy} onClick={() => r && isRating(r) && onRate(r, rate)}>{label}</button>)}
          </div>
        )}
      </div>
    </>
  )
}

export function Twisters({ day, seed, cards, rateItem, onDone }: ExerciseProps) {
  const [items] = useState(() => {
    const rng = seeded(seed)
    const group = soundOfDay(day)
    const today = pickItems(TWISTERS.filter((t) => t.group === group), cards, day, COUNT - 1, rng)
    // Son sıra, hangi sesten olursa olsun zorlanılan bir tekerlemeye ayrılır.
    return [...today, ...pickItems(TWISTERS.filter((t) => !today.includes(t)), cards, day, 1, rng)]
  })
  const [index, setIndex] = useState(0)
  const [log, setLog] = useState<readonly { rating: Rating; rate: number | null }[]>([])
  const item = items[index]
  if (!item) return null
  const onRate = (rating: Rating, rate: number | null) => {
    rateItem(item.id, rating)
    const next = [...log, { rating, rate }]
    setLog(next)
    if (index < items.length - 1) return setIndex(index + 1)
    const good = next.filter((x) => x.rating === 'ok')
    const rates = good.flatMap((x) => (x.rate === null ? [] : [x.rate]))
    onDone({ score: good.length / next.length, detail: rates.length > 0 ? { rate: Math.max(...rates) } : {}, summary: `${next.length} tekerlemenin ${good.length} tanesi net.` })
  }
  return <Trainer key={item.id} item={item} day={day} position={`${index + 1} / ${items.length}`} onRate={onRate} />
}
