import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate, useParams } from 'react-router'
import { FocusLayout, Loading, TONE_TEXT } from '../../components/ui'
import { useDay, usePlan, useResults } from '../../data/hooks'
import { streak } from '../../domain/day'
import { KINDS, type Kind } from '../../domain/plan'
import { activeDays } from '../../domain/stats'
import { EXERCISES } from '../exercises/registry'
import { ExerciseRunner } from './ExerciseRunner'

const isKind = (v: string | undefined): v is Kind => KINDS.some((k) => k === v)

export function ExercisePage() {
  const { kind } = useParams()
  const navigate = useNavigate()
  const { state } = useLocation()
  // Gece yarısı geçilirse başlanan alıştırma, başladığı güne yazılır.
  const [day] = useState(useDay())
  if (!isKind(kind)) return <Navigate to="/" replace />
  const from = typeof state?.from === 'string' ? state.from : '/'
  return <ExerciseRunner key={kind} kind={kind} day={day} exit={from} nextLabel="Bitir" onNext={() => navigate(from)} />
}

function DaySummary({ day, done, skipped, title }: { day: string; title?: string; done: readonly Kind[]; skipped: readonly Kind[] }) {
  const results = useResults()
  if (!results) return <Loading />
  const today = results.filter((r) => r.day === day)
  const minutes = Math.round(today.reduce((sum, r) => sum + r.seconds, 0) / 60)
  const isComplete = skipped.length === 0
  return (
    <FocusLayout exit="/" title="Bugün">
      <div className="grid flex-1 content-center gap-5">
        <h2 className="text-6xl">{title ?? (isComplete ? 'Bugünlük bitti.' : 'Bu kadarı da sayılır.')}</h2>
        <p className="text-xl">Bugün {minutes} dakika çalıştın. Serin {streak(activeDays(results), day)} gün.</p>
        <ul className="grid gap-1">{done.map((k) => <li key={k} className={TONE_TEXT[EXERCISES[k].tone]}>{EXERCISES[k].title}</li>)}</ul>
        {!isComplete && <p className="text-muted">Geçtiğin adımlar: {skipped.map((k) => EXERCISES[k].title).join(', ')}. Ana sayfadan dönebilirsin.</p>}
      </div>
      <div className="action-bar"><Link to="/" className="btn btn-main">Ana sayfa</Link></div>
    </FocusLayout>
  )
}

/** Günün programını sırayla yürütür. Yarıda bırakılırsa kalınan adımdan sürer. */
export function DailyPage() {
  const [day] = useState(useDay())
  const plan = usePlan(day)
  const [skipped, setSkipped] = useState<readonly Kind[]>([])
  /** Canlı plan güncellenmeden dokunulursa biten adım yeniden açılmasın. */
  const [finished, setFinished] = useState<readonly Kind[]>([])
  const [current, setCurrent] = useState<Kind | null>(null)
  if (!plan) return <Loading />
  const remaining = plan.kinds.filter((k) => !plan.done.includes(k) && !skipped.includes(k) && !finished.includes(k))
  // Sonuç ekranı açıkken plan güncellenir; kullanıcı ilerleyene kadar adım değişmez.
  const active = current ?? remaining[0]
  if (!active) return <DaySummary day={day} done={plan.done} skipped={skipped.filter((k) => !plan.done.includes(k))} />
  if (current === null) setCurrent(active)
  const after = remaining.filter((k) => k !== active)[0]
  return (
    <ExerciseRunner key={active} kind={active} day={day} exit="/" nextLabel={after ? `Sıradaki: ${EXERCISES[after].title}` : 'Günü bitir'}
      aside={<span className="text-sm text-muted tabular-nums">{plan.kinds.indexOf(active) + 1} / {plan.kinds.length}</span>}
      onNext={() => { setFinished([...finished, active]); setCurrent(null) }} onSkip={() => { setSkipped([...skipped, active]); setCurrent(null) }} />
  )
}

const ROAD_STEPS: readonly Kind[] = ['breath', 'twister']
/** Yolda: nefes ve tekerleme arka arkaya. Bugünün programındaki aynı adımlar da tamamlanmış sayılır. */
export function RoadPage() {
  const [day] = useState(useDay())
  const [index, setIndex] = useState(0)
  const kind = ROAD_STEPS[index]
  if (!kind) return <DaySummary day={day} done={ROAD_STEPS} skipped={[]} title="Yol çalışması bitti." />
  return <ExerciseRunner key={kind} kind={kind} day={day} exit="/" nextLabel="Devam" onNext={() => setIndex(index + 1)} isOnRoad />
}
