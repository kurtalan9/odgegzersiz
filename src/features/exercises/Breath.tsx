import { useEffect, useState } from 'react'
import { BREATHS, type BreathPattern } from '../../content/practice'
import { useElapsed } from '../../data/hooks'
import { best } from '../../domain/stats'
import { speak, stopSpeaking } from '../../services/sound'
import type { ExerciseProps } from './types'
import { VoiceGuideToggle } from './VoiceGuide'

const cycleSeconds = (p: BreathPattern) => p.phases.reduce((sum, x) => sum + x.seconds, 0)

function phaseAt(pattern: BreathPattern, elapsed: number) {
  let inCycle = elapsed % cycleSeconds(pattern)
  for (const phase of pattern.phases) {
    if (inCycle < phase.seconds) return { phase, left: Math.ceil(phase.seconds - inCycle) }
    inCycle -= phase.seconds
  }
  return { phase: pattern.phases[0]!, left: 0 }
}

function Cycle({ pattern, isGuided, isOnRoad, onEnd }: { pattern: BreathPattern; isGuided: boolean; isOnRoad: boolean; onEnd: () => void }) {
  const elapsed = useElapsed(true)
  const total = cycleSeconds(pattern) * pattern.cycles
  const isOver = elapsed >= total
  const { phase, left } = phaseAt(pattern, elapsed)
  useEffect(() => { if (isGuided) speak(isOver ? 'Tamam' : phase.say, 1) }, [isGuided, isOver, phase])
  useEffect(() => stopSpeaking, [])
  // biome-ignore lint/correctness/useExhaustiveDependencies: yolda dokunmadan tekerlemeye geçer
  useEffect(() => { if (isOver && isOnRoad) onEnd() }, [isOver])
  const cycle = Math.min(pattern.cycles, Math.floor(elapsed / cycleSeconds(pattern)) + 1)
  return (
    <>
      <div className="grid flex-1 place-items-center py-8">
        <div className="grid size-72 place-items-center">
          <div className="col-start-1 row-start-1 size-72 rounded-full bg-voice" style={{ transform: `scale(${isOver ? 0.45 : phase.scale})`, transition: `transform ${phase.seconds}s ease-in-out` }} />
          <p className="relative z-10 col-start-1 row-start-1 grid justify-items-center gap-1 rounded-3xl bg-bg px-5 py-3 text-center">
            <span className="text-2xl font-bold">{isOver ? 'Tamam' : phase.label}</span>
            <span className="text-5xl font-bold tabular-nums">{isOver ? '' : left}</span>
          </p>
        </div>
      </div>
      <p className="text-center text-muted">Tur {cycle} / {pattern.cycles}</p>
      <div className="action-bar"><button type="button" className={`btn ${isOver ? 'btn-main' : 'btn-soft'}`} onClick={onEnd}>{isOver ? 'Devam' : 'Turları burada bitir'}</button></div>
    </>
  )
}

/** Tek nefeste eşit "sss": nefes kontrolünün ölçüsü */
function LongBreath({ record, onDone }: { record: number | null; onDone: (seconds: number) => void }) {
  const [isRunning, setRunning] = useState(false)
  const [last, setLast] = useState<number | null>(null)
  const elapsed = useElapsed(isRunning)
  const toggle = () => {
    if (isRunning) setLast(elapsed)
    setRunning(!isRunning)
  }
  return (
    <>
      <div className="grid flex-1 content-center justify-items-center gap-3 text-center">
        <h2 className="text-3xl">Tek nefeste “sss”</h2>
        <p className="max-w-sm text-muted">Derin al, başlat ve sesi hep aynı güçte ver. Ses titreyince durdur; zorlama.</p>
        <p className="text-7xl font-bold tabular-nums">{(isRunning ? elapsed : last ?? 0).toFixed(1)}</p>
        <p className="text-muted">{record === null ? 'saniye' : `saniye · en iyin ${record.toFixed(1)}`}</p>
      </div>
      <div className="action-bar">
        <button type="button" className={`btn ${last === null || isRunning ? 'btn-main' : 'btn-soft'}`} onClick={toggle}>{isRunning ? 'Durdur' : last === null ? 'Başlat' : 'Bir daha dene'}</button>
        {!isRunning && <button type="button" className={`btn ${last === null ? 'btn-line' : 'btn-main'}`} onClick={() => onDone(last ?? 0)}>{last === null ? 'Ölçmeden bitir' : 'Bitir'}</button>}
      </div>
    </>
  )
}

export function Breath({ results, settings, isOnRoad, onDone }: ExerciseProps) {
  const [pattern, setPattern] = useState<BreathPattern | null>(null)
  const [isMeasuring, setMeasuring] = useState(false)
  const record = best(results, 'breath', 'sss', 'higher')
  if (isMeasuring) return <LongBreath record={record} onDone={(s) => onDone({ score: null, detail: { ...(s > 0 ? { sss: Number(s.toFixed(1)) } : {}), pattern: pattern?.id ?? '' }, summary: s > 0 ? `Tek nefeste ${s.toFixed(1)} saniye.` : 'Nefes turları tamam.' })} />
  if (pattern) return <Cycle pattern={pattern} isGuided={settings.voiceGuide} isOnRoad={isOnRoad} onEnd={() => (isOnRoad ? onDone({ score: null, detail: { pattern: pattern.id }, summary: 'Nefes turları tamam.' }) : setMeasuring(true))} />
  return (
    <div className="grid gap-3">
      <h2 className="text-2xl">Hangi nefes?</h2>
      <VoiceGuideToggle settings={settings} label="Sesli yönlendirme" />
      {/* 4-7-8 baş döndürebilir; yolda sunulmaz. */}
      {BREATHS.filter((p) => !isOnRoad || p.id !== 'sakin').map((p) => (
        <button key={p.id} type="button" className="choice grid gap-1" onClick={() => setPattern(p)}>
          <strong>{p.name}</strong>
          <span className="text-base text-muted">{p.purpose}</span>
          <span className="text-base tabular-nums">{p.phases.map((x) => `${x.label} ${x.seconds}`).join(' · ')}</span>
        </button>
      ))}
    </div>
  )
}
