import { useState } from 'react'
import { saveSettings } from '../../data/repo'
import { effectiveWpm, nextTarget } from '../../domain/reading'
import { PacerView, RsvpView } from './flow-views'
import { percent, pickStory, Questions } from './reading-parts'
import type { ExerciseProps } from './types'

/** Hedef hız yalnızca anlama iyi olduğunda artar. */
function FlowExercise({ view: View, seed, settings, results, onDone }: ExerciseProps & { view: typeof PacerView }) {
  const [story] = useState(() => pickStory(results, seed))
  const [speed, setSpeed] = useState<number | null>(null)
  if (speed === null) return <View text={story.text} speed={settings.targetWpm} onEnd={(s) => { window.scrollTo(0, 0); setSpeed(s) }} />
  const complete = (score: number) => {
    const target = nextTarget(speed, score)
    void saveSettings({ targetWpm: target })
    onDone({ score, detail: { story: story.id, speed, effective: effectiveWpm(speed, score) }, summary: `Dakikada ${speed} kelimede anlama ${percent(score)}. Sıradaki hedef ${target}.` })
  }
  return <Questions items={story.questions} seed={seed} onDone={complete} />
}
export const Pacer = (props: ExerciseProps) => <FlowExercise {...props} view={PacerView} />
export const Rsvp = (props: ExerciseProps) => <FlowExercise {...props} view={RsvpView} />
