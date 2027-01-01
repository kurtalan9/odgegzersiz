import { useEffect, useRef, useState } from 'react'
import { EYE_MOVES } from '../../content/practice'
import { useElapsed } from '../../data/hooks'
import { type EyePath, eyePoint } from '../../domain/eye-path'
import { speak, stopSpeaking, tick } from '../../services/sound'
import type { ExerciseProps } from './types'
import { VoiceGuideToggle } from './VoiceGuide'

const INTRO_SECONDS = 4
const DOT = 44

/** Nokta, güvenli alan içinde ekranın kenarından kenarına gider. */
function MovingDot({ path, seconds, turns }: { path: EyePath; seconds: number; turns: number }) {
  const field = useRef<HTMLDivElement>(null)
  const dot = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const start = performance.now()
    let frame = 0
    const draw = () => {
      const box = field.current
      if (box && dot.current) {
        const progress = Math.min(1, (performance.now() - start) / 1000 / seconds)
        const { x, y } = eyePoint(path, progress, turns)
        dot.current.style.transform = `translate(${x * (box.clientWidth - DOT)}px, ${y * (box.clientHeight - DOT)}px)`
      }
      frame = requestAnimationFrame(draw)
    }
    draw()
    return () => cancelAnimationFrame(frame)
  }, [path, seconds, turns])
  return <div ref={field} data-testid="eye-field" className="absolute inset-2"><div ref={dot} data-testid="eye-dot" className="grid place-items-center rounded-full bg-focus" style={{ width: DOT, height: DOT }}><span className="size-3 rounded-full bg-on-tone" /></div></div>
}
/** Uzak ve yakın odak: telefonu kol boyu tut, yazı değiştikçe bakışını değiştir. */
function NearFar({ elapsed }: { elapsed: number }) {
  const isNear = Math.floor(elapsed / 5) % 2 === 0
  return (
    <div className="absolute inset-0 grid place-items-center p-6 text-center">
      {isNear ? <div className="grid justify-items-center gap-6"><div className="size-16 rounded-full bg-focus" /><p className="text-4xl font-bold">Noktaya bak</p></div> : <p className="text-5xl font-bold">Uzağa bak<br /><span className="text-xl font-normal text-muted">Pencereden ya da odanın en uzağına</span></p>}
    </div>
  )
}

export function EyeTour({ settings, onDone }: ExerciseProps) {
  const [index, setIndex] = useState(0)
  const elapsed = useElapsed(true, index)
  const move = EYE_MOVES[index]!
  const isIntro = elapsed < INTRO_SECONDS
  const active = elapsed - INTRO_SECONDS
  const isOver = active >= move.seconds
  const next = () => {
    if (index < EYE_MOVES.length - 1) setIndex(index + 1)
    else onDone({ score: null, detail: {}, summary: 'Göz turu tamam. Şimdi birkaç saniye uzağa bak.' })
  }
  // biome-ignore lint/correctness/useExhaustiveDependencies: hareket bitince bir kez ilerler
  useEffect(() => {
    if (!isOver) return
    // Gözler kapalıyken bitişi duyurur.
    tick(true)
    next()
  }, [isOver])
  useEffect(() => {
    if (settings.voiceGuide) speak(`${move.title}. ${move.how}`, 1)
    return stopSpeaking
  }, [move, settings.voiceGuide])
  return (
    <>
      {isIntro ? (
        <div className="absolute inset-0 grid content-center justify-items-center gap-4 p-6 text-center">
          <p className="text-muted">{index + 1} / {EYE_MOVES.length}</p>
          <h2 className="text-5xl">{move.title}</h2>
          <p className="max-w-md text-xl">{move.how}</p>
          <VoiceGuideToggle settings={settings} label="Sesli anlat" />
        </div>
      ) : move.path ? <MovingDot key={move.id} path={move.path} seconds={move.seconds} turns={move.turns} />
        : move.id === 'uzak-yakin' ? <NearFar elapsed={active} />
          : <div className="absolute inset-0 grid place-items-center p-6 text-center"><p className="text-4xl font-bold text-muted">{move.how}</p></div>}
      <button type="button" className="btn btn-soft absolute top-0 right-2 z-10 min-h-11 opacity-80" onClick={next}>Geç</button>
    </>
  )
}
