import { useEffect, useRef, useState } from 'react'
import { saveSettings } from '../../data/repo'
import { effectiveWpm, firstTarget, IMPLAUSIBLE_WPM, wordCount, wpm } from '../../domain/reading'
import { readingPoints } from '../../domain/stats'
import { percent, pickStory, Questions } from './reading-parts'
import type { ExerciseProps } from './types'

const PROBLEMS = {
  fast: 'Bu süre metni okumak için çok kısaydı. Ölçüm sayılmadı, baştan dene.',
  away: 'Okurken uygulamadan çıktın, süre bozuldu. Ölçüm sayılmadı, baştan dene.',
} as const

/** Ölçümlü okuma: hız tek başına değil, anlama ile birlikte değerlendirilir. */
export function Timed({ seed, settings, results, onDone }: ExerciseProps) {
  const [story] = useState(() => pickStory(results, seed))
  const [stage, setStage] = useState<'ready' | 'read' | 'ask'>('ready')
  const [speed, setSpeed] = useState(0)
  const [problem, setProblem] = useState<keyof typeof PROBLEMS | null>(null)
  const start = useRef(0)
  useEffect(() => {
    if (stage !== 'read') return
    const cancel = () => { if (document.visibilityState === 'hidden') { setProblem('away'); setStage('ready') } }
    document.addEventListener('visibilitychange', cancel)
    return () => document.removeEventListener('visibilitychange', cancel)
  }, [stage])
  const begin = () => { start.current = performance.now(); setProblem(null); setStage('read'); window.scrollTo(0, 0) }
  const finish = () => {
    const value = wpm(wordCount(story.text), (performance.now() - start.current) / 1000)
    window.scrollTo(0, 0)
    if (value > IMPLAUSIBLE_WPM) { setProblem('fast'); return setStage('ready') }
    setSpeed(value)
    setStage('ask')
  }
  const complete = (score: number) => {
    const effective = effectiveWpm(speed, score)
    const isFirst = readingPoints(results).length === 0
    const target = isFirst || (score >= 0.8 && speed > settings.targetWpm) ? firstTarget(speed, score) : settings.targetWpm
    if (target !== settings.targetWpm) void saveSettings({ targetWpm: target })
    onDone({ score, detail: { story: story.id, wpm: speed, effective }, summary: `Dakikada ${speed} kelime, anlama ${percent(score)}. Etkin hız ${effective}. Ritimli okuma hedefin ${target}.` })
  }
  if (stage === 'ask') return <Questions items={story.questions} seed={seed} onDone={complete} />
  if (stage === 'ready') return (
    <>
      <div className="grid flex-1 content-center gap-4">
        <p className="text-read-text">{story.category} · {wordCount(story.text)} kelime</p>
        <h2 className="text-4xl">{story.title}</h2>
        <p>Anlayarak, kendi hızında oku. Bitince üç soru var; metne geri dönemezsin.</p>
        {problem && <p role="alert" className="rounded-2xl bg-warn-bg p-4 text-warn">{PROBLEMS[problem]}</p>}
      </div>
      <div className="action-bar"><button type="button" className="btn btn-main" onClick={begin}>Süreyi başlat</button></div>
    </>
  )
  return (
    <>
      <article><h2 className="mb-3 text-2xl">{story.title}</h2><p className="reading">{story.text}</p></article>
      <div className="action-bar"><button type="button" className="btn btn-main" onClick={finish}>Okudum</button></div>
    </>
  )
}
