import { Fragment, useEffect, useState } from 'react'
import { PROSODY } from '../../content'
import { SPEECH_FRAMES, TOPICS } from '../../content/practice'
import { useElapsed } from '../../data/hooks'
import { lastOf } from '../../data/repo'
import { pickItems } from '../../domain/leitner'
import { pickOne, seeded } from '../../domain/random'
import type { VoiceReport } from '../../domain/recording'
import { countSyllables } from '../../domain/turkish'
import { RecorderPanel } from './RecorderPanel'
import type { ExerciseProps } from './types'

/** İşaretli metni gösterir: duraklar, vurgular ve ton okları */
function MarkedText({ text }: { text: string }) {
  return text.split(/(\|\||\||\*[^*]+\*|[↗↘])/g).map((part, i) => {
    const key = `${i}-${part}`
    if (part === '||') return <span key={key} className="text-voice-text" title="uzun durak"> ‖<br /></span>
    if (part === '|') return <span key={key} className="text-voice-text" title="kısa durak">|</span>
    if (part === '↗' || part === '↘') return <span key={key} className="text-focus-text">{part}</span>
    if (part.startsWith('*')) return <strong key={key} className="underline decoration-voice decoration-4 underline-offset-4">{part.slice(1, -1)}</strong>
    return <Fragment key={key}>{part}</Fragment>
  })
}
function Checklist({ items, isBusy, onDone }: { items: readonly string[]; isBusy: boolean; onDone: (score: number) => void }) {
  const [checked, setChecked] = useState<ReadonlySet<string>>(new Set())
  const toggle = (item: string) => setChecked(checked.has(item) ? new Set([...checked].filter((x) => x !== item)) : new Set([...checked, item]))
  return (
    <>
      <fieldset className="grid gap-1">
        <legend className="mb-1 text-lg font-bold">Kendini denetle</legend>
        {items.map((item) => (
          <label key={item} className="flex min-h-11 items-center gap-3"><input type="checkbox" className="size-6 shrink-0 accent-(--voice)" checked={checked.has(item)} onChange={() => toggle(item)} />{item}</label>
        ))}
      </fieldset>
      <div className="action-bar"><button type="button" className="btn btn-main" disabled={isBusy} onClick={() => onDone(checked.size / items.length)}>Bitir</button></div>
    </>
  )
}
const reportDetail = (r: VoiceReport | null): Record<string, number> =>
  r ? { pauses: r.pauses, seconds: Number(r.seconds.toFixed(1)), ...(r.syllablesPerSecond > 0 && r.syllablesPerSecond <= 12 ? { rate: Number(r.syllablesPerSecond.toFixed(1)) } : {}) } : {}

export function Prosody({ day, seed, cards, rateItem, onDone }: ExerciseProps) {
  const [item] = useState(() => pickItems(PROSODY, cards, day, 1, seeded(seed))[0]!)
  const [report, setReport] = useState<VoiceReport | null>(null)
  const [isBusy, setBusy] = useState(false)
  const finish = (score: number) => {
    rateItem(item.id, score === 1 ? 'ok' : 'hard')
    onDone({ score, detail: { text: item.id, ...reportDetail(report) }, summary: `${item.title}: ${Math.round(score * 3)} / 3 ölçüt tamam.` })
  }
  return (
    <div className="flex flex-1 flex-col gap-5">
      <div><h2 className="text-3xl">{item.title}</h2><p className="text-muted">{item.style}</p></div>
      <p className="reading text-[1.375rem]! leading-loose!"><MarkedText text={item.text} /></p>
      <p className="text-sm text-muted">| kısa durak · ‖ uzun durak · altı çizili: vurgu · ↗ yükselt · ↘ alçalt</p>
      <p>{item.tip} Önce sessizce bir kez izle, sonra iki kez sesli oku.</p>
      <RecorderPanel title={item.title} day={day} syllables={countSyllables(item.text)} onReport={setReport} onBusy={setBusy} />
      <Checklist isBusy={isBusy} items={['Duraklarda gerçekten sustum', 'Altı çizili sözcükleri öne çıkardım', 'Cümle sonlarını yutmadım']} onDone={finish} />
    </div>
  )
}

const PREP_SECONDS = 30
const TALK_SECONDS = 60
export function Speech({ day, seed, results, onDone }: ExerciseProps) {
  const [topic] = useState(() => {
    const previous = lastOf(results, 'speech')?.detail.topic
    return pickOne(TOPICS.filter((t) => t.text !== previous), seeded(seed))
  })
  const [stage, setStage] = useState<'prep' | 'talk' | 'review'>('prep')
  const [report, setReport] = useState<VoiceReport | null>(null)
  const [isBusy, setBusy] = useState(false)
  const limit = stage === 'prep' ? PREP_SECONDS : TALK_SECONDS
  const elapsed = useElapsed(stage !== 'review', stage)
  const left = Math.max(0, Math.ceil(limit - elapsed))
  useEffect(() => { if (stage === 'prep' && left === 0) setStage('talk') }, [stage, left])
  const frame = SPEECH_FRAMES[topic.frame]!
  return (
    <div className="flex flex-1 flex-col gap-5">
      <h2 className="text-4xl">{topic.text}</h2>
      {stage !== 'review' && <p className="flex items-baseline gap-3"><span className="text-6xl font-bold tabular-nums">{left}</span><span>{stage === 'prep' ? 'Hazırlan: her adım için tek sözcük düşün.' : left > 0 ? 'Konuş. “Iıı” geldiğinde sus ve nefes al.' : 'Süre doldu; cümleni tamamla.'}</span></p>}
      <ol className="grid gap-2">{frame.steps.map((s, i) => <li key={s} className="flex gap-3 rounded-2xl bg-surface p-3"><strong className="text-voice-text">{i + 1}</strong>{s}</li>)}</ol>
      {/* Kayıt, konuşma bitince de dinlenebilsin diye aşamalar arasında yerinde kalır. */}
      {stage !== 'prep' && <RecorderPanel title={topic.text} day={day} syllables={0} onReport={setReport} onBusy={setBusy} />}
      {stage === 'prep' && <div className="action-bar"><button type="button" className="btn btn-main" onClick={() => setStage('talk')}>Hazırım, konuşacağım</button></div>}
      {stage === 'talk' && <div className="action-bar"><button type="button" className="btn btn-main" onClick={() => setStage('review')}>Konuşmam bitti</button></div>}
      {stage === 'review' && <Checklist isBusy={isBusy} items={['Dört adımın hepsine değindim', 'Dolgu sesleri yerine sustum', 'Son cümlem belliydi']} onDone={(score) => onDone({ score, detail: { topic: topic.text, ...reportDetail(report) }, summary: `Hazırlıksız konuşma: ${Math.round(score * 3)} / 3 ölçüt tamam.` })} />}
    </div>
  )
}
