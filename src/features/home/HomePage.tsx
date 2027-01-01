import { Check, Eye, Flame, Footprints } from 'lucide-react'
import { Link } from 'react-router'
import { Loading, Page, PageHeader, TONE_BG, TONE_TEXT } from '../../components/ui'
import { useCards, useDay, usePlan, useResults, useSettings } from '../../data/hooks'
import { needsBackup } from '../../domain/backup'
import { addDays, streak, weekday } from '../../domain/day'
import { isDue } from '../../domain/leitner'
import { MINUTES, planMinutes, soundOfDay } from '../../domain/plan'
import type { Plan } from '../../domain/schemas'
import { activeDays, readingPoints } from '../../domain/stats'
import { isIos, isStandalone } from '../../services/device'
import { EXERCISES } from '../exercises/registry'
import { InstallGuide } from '../profile/InstallGuide'

const DAY_NAMES = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'] as const
const SHORT_NAMES = ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'] as const

/** Günün programı bir ses dalgası gibi: çubuğun boyu adımın süresi, dolu çubuk biten adım. */
function DayWave({ plan }: { plan: Plan }) {
  return (
    <ol className="grid grid-flow-col auto-cols-fr items-center gap-1.5" aria-label="Bugünün adımları">
      {plan.kinds.map((k) => {
        const isDone = plan.done.includes(k)
        const { tone, title } = EXERCISES[k]
        return (
          <li key={k} className="grid h-28 items-center">
            <span className="sr-only">{title}, {isDone ? 'bitti' : 'bekliyor'}</span>
            <span aria-hidden className={`mx-auto w-full max-w-8 rounded-full ${isDone ? TONE_BG[tone] : 'border-2 border-line'}`} style={{ height: `${25 + MINUTES[k] * 18}%` }} />
          </li>
        )
      })}
    </ol>
  )
}
function Week({ day, days }: { day: string; days: ReadonlySet<string> }) {
  const monday = addDays(day, -weekday(day))
  return (
    <ol className="grid grid-cols-7 gap-1 text-center" aria-label="Bu hafta">
      {DAY_NAMES.map((name, i) => {
        const key = addDays(monday, i)
        const isDone = days.has(key)
        return (
          <li key={name} className="grid justify-items-center gap-1 text-sm text-muted">
            <span aria-hidden>{SHORT_NAMES[i]}</span>
            <span className={`grid size-9 place-items-center rounded-full ${isDone ? 'bg-text text-bg' : key === day ? 'border-2 border-text' : 'bg-raised'}`}>{isDone && <Check aria-hidden size={18} />}</span>
            <span className="sr-only">{name}: {isDone ? 'çalışıldı' : key > day ? 'henüz gelmedi' : 'çalışılmadı'}</span>
          </li>
        )
      })}
    </ol>
  )
}

export function HomePage() {
  const day = useDay()
  const plan = usePlan(day)
  const settings = useSettings()
  const results = useResults()
  const cards = useCards()
  if (!plan || !settings || !results || !cards) return <Loading />
  const days = activeDays(results)
  const left = plan.kinds.filter((k) => !plan.done.includes(k))
  const due = [...cards.values()].filter((c) => isDue(c, day)).length
  const last = readingPoints(results).at(-1)
  return (
    <>
      <PageHeader title="ODG Egzersiz" aside={<span className="flex items-center gap-1 font-bold tabular-nums"><Flame aria-hidden size={20} className="text-voice-text" />{streak(days, day)} gün</span>} />
      <Page>
        {isIos() && !isStandalone() && !settings.installGuideSeen && <InstallGuide />}
        {results.length > 0 && needsBackup(settings.lastBackupAt, settings.firstUseAt, new Date()) && <p className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-warn-bg p-4">İki haftadır yedek almadın.<Link to="/profil" className="btn btn-line">Yedek al</Link></p>}
        <section className="grid gap-5">
          <div>
            <p className="text-muted">{DAY_NAMES[weekday(day)]}, günün sesi</p>
            <h2 className="text-7xl tracking-tighter">{soundOfDay(day).replaceAll('/', ' ')}</h2>
          </div>
          <DayWave plan={plan} />
          {left.length > 0
            ? <Link to="/bugun" className="btn btn-main min-h-14 text-lg">{plan.done.length > 0 ? 'Kaldığın yerden sürdür' : 'Bugünü başlat'} · {planMinutes(left)} dk</Link>
            : <p className="rounded-2xl bg-surface p-4 text-lg">Bugünün programı tamam. İstersen aşağıdan bir adımı yinele.</p>}
        </section>
        <nav aria-label="Hızlı başlat" className="grid grid-cols-2 gap-3">
          <Link to="/yol" className="grid gap-1 rounded-3xl bg-voice p-4 text-on-tone"><Footprints aria-hidden /><strong className="text-2xl">Yolda</strong><span>Nefes ve tekerleme</span></Link>
          <Link to="/calis/eyes" state={{ from: '/' }} className="grid gap-1 rounded-3xl bg-focus p-4 text-on-tone"><Eye aria-hidden /><strong className="text-2xl">Göz turu</strong><span>Tam ekran, {MINUTES.eyes} dk</span></Link>
        </nav>
        <Week day={day} days={days} />
        <div className="grid gap-9 wide:grid-cols-2">
          <section>
            <h2 className="mb-2 text-2xl">Bugünün adımları</h2>
            <ol>{plan.kinds.map((k) => (
              <li key={k}><Link to={`/calis/${k}`} state={{ from: '/' }} className="flex min-h-14 items-center gap-3 border-b border-line">
                <span className={`font-semibold ${plan.done.includes(k) ? 'text-muted line-through' : TONE_TEXT[EXERCISES[k].tone]}`}>{EXERCISES[k].title}</span>
                <span className="ml-auto text-sm text-muted">{plan.done.includes(k) ? 'bitti' : `${MINUTES[k]} dk`}</span>
              </Link></li>
            ))}</ol>
          </section>
          <section className="grid content-start gap-4">
            <Link to="/okuma" className="panel grid gap-1"><span className="text-muted">Etkin okuma hızın</span><span className="text-4xl font-bold tabular-nums">{last ? last.effective : 'Ölçülmedi'}</span><span className="text-sm text-muted">{last ? `dakikada ${last.wpm} kelime, anlama %${Math.round(last.comprehension * 100)}` : 'İlk ölçümlü okumadan sonra görünür.'}</span></Link>
            {due > 0 && <Link to="/tekrar" className="panel flex items-center justify-between gap-3"><span>Tekrarı gelen madde</span><span className="text-4xl font-bold tabular-nums">{due}</span></Link>}
          </section>
        </div>
      </Page>
    </>
  )
}
