import { useEffect, useState } from 'react'
import { ProgressBar, Speak } from '../../components/ui'
import { TWISTERS } from '../../content'
import { pickItems, type Rating } from '../../domain/leitner'
import { soundOfDay } from '../../domain/plan'
import { seeded } from '../../domain/random'
import { countSyllables } from '../../domain/turkish'
import { speak, stopSpeaking } from '../../services/sound'
import type { ExerciseProps } from './types'
import { VoiceGuideToggle } from './VoiceGuide'

const COUNT = 10
/** Günün sesinden gelenler; kalanı karışık gelir. */
const FROM_TODAY = 5
/** Sesli kipte tekrar payı: hece başına süre ve başlama payı */
const repeatMs = (text: string) => 2500 + countSyllables(text) * 320

/** Süre ve puan yok: oku, "Okudum" de, sıradaki gelsin. Sesli kipte telefon okur, bekler ve kendisi ilerler. */
export function Twisters({ day, seed, settings, cards, rateItem, onDone }: ExerciseProps) {
  const [items] = useState(() => {
    const rng = seeded(seed)
    const group = soundOfDay(day)
    const today = pickItems(TWISTERS.filter((t) => t.group === group), cards, day, FROM_TODAY, rng)
    return [...today, ...pickItems(TWISTERS.filter((t) => !today.includes(t)), cards, day, COUNT - today.length, rng)]
  })
  const [index, setIndex] = useState(0)
  const [hard, setHard] = useState(0)
  const [isMyTurn, setMyTurn] = useState(false)
  const item = items[index]
  const isGuided = settings.voiceGuide
  const next = (rating: Rating | null) => {
    if (!item) return
    if (rating) rateItem(item.id, rating)
    const total = hard + (rating === 'hard' ? 1 : 0)
    setHard(total)
    setMyTurn(false)
    window.scrollTo(0, 0)
    if (index < items.length - 1) return setIndex(index + 1)
    onDone({ score: null, detail: { count: items.length }, summary: `${items.length} tekerleme okudun.${total > 0 ? ` Zorlandığın ${total} tanesi yarın yine gelecek.` : ''}` })
  }
  // biome-ignore lint/correctness/useExhaustiveDependencies: yalnız tekerleme ya da kip değişince yeniden okunur
  useEffect(() => {
    if (!isGuided || !item) return
    let timer: ReturnType<typeof setTimeout> | undefined
    let isActive = true
    speak(item.text, 0.85, () => {
      if (!isActive) return
      setMyTurn(true)
      timer = setTimeout(() => next(null), repeatMs(item.text))
    })
    return () => { isActive = false; clearTimeout(timer); stopSpeaking() }
  }, [index, isGuided])
  if (!item) return null
  return (
    <>
      <div className="mb-3 flex items-center gap-3"><div className="flex-1"><ProgressBar value={index / items.length} label="Tekerlemeler" /></div><span className="text-muted tabular-nums">{index + 1} / {items.length}</span></div>
      <div className="grid flex-1 content-center gap-5 py-4">
        <p className="twister">{item.text}</p>
        {isGuided ? <p role="status" className="text-2xl font-bold text-voice-text">{isMyTurn ? 'Sıra sende' : 'Dinle'}</p> : <p className="text-muted">{item.tip}</p>}
      </div>
      <div className="action-bar">
        <div className="flex flex-wrap gap-2">
          <VoiceGuideToggle settings={settings} label="Telefon okusun" />
          {!isGuided && <Speak text={item.text} rate={0.85} />}
        </div>
        <button type="button" className="btn btn-main min-h-20 text-2xl" onClick={() => next('ok')}>Okudum</button>
        <button type="button" className="btn btn-line" onClick={() => next('hard')}>Zorlandım, yarın yine gelsin</button>
      </div>
    </>
  )
}
