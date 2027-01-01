import { useEffect, useRef, useState } from 'react'
import { FocusLayout, FullScreen, TONE_BG, TONE_TEXT } from '../../components/ui'
import { useCards, useResults, useSettings } from '../../data/hooks'
import { rateItem, saveResult } from '../../data/repo'
import { type Kind, MINUTES, soundOfDay } from '../../domain/plan'
import type { Result } from '../../domain/schemas'
import { stopSpeaking, unlockSound } from '../../services/sound'
import { useWakeLock } from '../../services/wake-lock'
import { EXERCISES } from '../exercises/registry'
import type { Outcome } from '../exercises/types'

interface RunnerProps { kind: Kind; day: string; exit: string; aside?: React.ReactNode; nextLabel: string; onNext: () => void; onSkip?: () => void; /** Giriş ve sonuç ekranı olmadan akar. */ isOnRoad?: boolean }

/** Giriş, alıştırma ve sonuç. Başla düğmesi aynı zamanda iOS'ta sesi açan dokunuştur. */
export function ExerciseRunner({ kind, day, exit, aside, nextLabel, onNext, onSkip, isOnRoad = false }: RunnerProps) {
  const settings = useSettings()
  const results = useResults()
  const cards = useCards()
  const [attempt, setAttempt] = useState(0)
  /** Alıştırma sırasında veri değişse de ekrandaki sorular değişmesin. */
  const [frozen, setFrozen] = useState<{ results: readonly Result[]; seed: string } | null>(null)
  const [outcome, setOutcome] = useState<Outcome | null>(null)
  const [error, setError] = useState('')
  const startedAt = useRef(0)
  const isFinished = useRef(false)
  const [unsaved, setUnsaved] = useState<Omit<Result, 'id'> | null>(null)
  const [isSaving, setSaving] = useState(false)
  useWakeLock()
  useEffect(() => stopSpeaking, [])
  const info = EXERCISES[kind]
  const isLoaded = settings && results && cards
  const report = (e: unknown) => { console.error(e); setError('Kaydedilemedi. Cihazda yer açıp yeniden dene.') }
  const save = async (result: Omit<Result, 'id'>) => {
    setSaving(true)
    setError('')
    try {
      await saveResult(result)
      setUnsaved(null)
      if (isOnRoad) onNext()
    } catch (e) {
      setUnsaved(result)
      report(e)
    } finally {
      setSaving(false)
    }
  }
  const start = () => {
    if (!results) return
    unlockSound()
    startedAt.current = performance.now()
    isFinished.current = false
    setUnsaved(null)
    setOutcome(null)
    setError('')
    setFrozen({ results, seed: `${day}-${kind}-${results.length}` })
    setAttempt(attempt + 1)
    window.scrollTo(0, 0)
  }
  const finish = (next: Outcome) => {
    if (isFinished.current) return
    isFinished.current = true
    stopSpeaking()
    window.scrollTo(0, 0)
    setOutcome(next)
    void save({ day, at: new Date().toISOString(), kind, seconds: (performance.now() - startedAt.current) / 1000, score: next.score, detail: next.detail })
  }
  // biome-ignore lint/correctness/useExhaustiveDependencies: veri yüklenince bir kez başlar
  useEffect(() => { if (isOnRoad && isLoaded && !frozen) start() }, [isOnRoad, isLoaded])
  const Exercise = info.component
  const exercise = frozen && isLoaded && !outcome && (
    <Exercise key={attempt} day={day} seed={frozen.seed} settings={settings} results={frozen.results} cards={cards} isOnRoad={isOnRoad} onDone={finish} rateItem={(id, rating) => void rateItem(id, rating, day).catch(report)} />
  )
  // Göz ve dikkat alıştırmaları bütün ekranı kullanır.
  if (exercise && info.tone === 'focus') return <FullScreen exit={exit} title={info.title}>{exercise}</FullScreen>
  return (
    <FocusLayout exit={exit} title={info.title} aside={aside}>
      {error && <p role="alert" className="mb-3 rounded-2xl bg-warn-bg p-4 text-warn">{error}</p>}
      {outcome ? (
        <>
          <div className="grid flex-1 content-center gap-4">
            <div aria-hidden className={`h-3 w-24 rounded-full ${TONE_BG[info.tone]}`} />
            <h2 className="text-5xl">Tamam.</h2>
            <p role="status" className="text-2xl">{outcome.summary}</p>
          </div>
          <div className="action-bar">{unsaved && <button type="button" className="btn btn-main" disabled={isSaving} onClick={() => void save(unsaved)}>Yeniden kaydet</button>}<button type="button" className={`btn ${unsaved ? 'btn-line' : 'btn-main'}`} disabled={isSaving} onClick={onNext}>{nextLabel}</button><button type="button" className="btn btn-line" disabled={!isLoaded} onClick={start}>Bir daha yap</button></div>
        </>
      ) : exercise || (
        <>
          <div className="grid flex-1 content-center gap-5">
            <p className={`font-bold ${TONE_TEXT[info.tone]}`}>{kind === 'twister' ? 'Kendi hızında' : `${MINUTES[kind]} dakika`}{kind === 'twister' || kind === 'syllables' ? ` · günün sesi ${soundOfDay(day)}` : ''}</p>
            <h2 className="text-5xl">{info.title}</h2>
            <p className="text-xl">{info.how}</p>
            <p className="border-l-4 border-line pl-4 text-muted">{info.why}</p>
          </div>
          <div className="action-bar">
            <button type="button" className="btn btn-main" disabled={!isLoaded} onClick={start}>Başla</button>
            {onSkip && <button type="button" className="btn btn-line" onClick={onSkip}>Bu adımı geç</button>}
          </div>
        </>
      )}
    </FocusLayout>
  )
}
