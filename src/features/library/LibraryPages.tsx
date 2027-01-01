import { ChevronRight, Footprints, Repeat2 } from 'lucide-react'
import { Link, useLocation } from 'react-router'
import { Loading, Page, PageHeader, Stat, TONE_BG } from '../../components/ui'
import { useResults, useSettings } from '../../data/hooks'
import type { Kind } from '../../domain/plan'
import { best, readingPoints } from '../../domain/stats'
import { EXERCISES } from '../exercises/registry'
import { ReadingChart } from './ReadingChart'

function ExerciseList({ title, kinds }: { title: string; kinds: readonly Kind[] }) {
  const from = useLocation().pathname
  return (
    <section>
      <h2 className="mb-1 text-2xl">{title}</h2>
      <ul>{kinds.map((k) => {
        const { title: name, short, tone } = EXERCISES[k]
        return (
          <li key={k}><Link to={`/calis/${k}`} state={{ from }} className="flex min-h-18 items-center gap-4 border-b border-line py-2">
            <span aria-hidden className={`h-10 w-2 rounded-full ${TONE_BG[tone]}`} />
            <span className="grid flex-1"><strong className="text-lg">{name}</strong><span className="text-muted">{short}</span></span>
            <ChevronRight aria-hidden className="text-muted" />
          </Link></li>
        )
      })}</ul>
    </section>
  )
}
export function DictionPage() {
  const results = useResults()
  if (!results) return <Loading />
  const sss = best(results, 'breath', 'sss', 'higher')
  const read = results.filter((r) => r.kind === 'twister').reduce((sum, r) => sum + (typeof r.detail.count === 'number' ? r.detail.count : 0), 0)
  return (
    <>
      <PageHeader title="Diksiyon" />
      <Page>
        <dl className="grid grid-cols-2 gap-4"><Stat value={sss === null ? '–' : `${sss} sn`} name="en uzun tek nefes" /><Stat value={read} name="okunan tekerleme" /></dl>
        <div className="grid grid-cols-2 gap-2"><Link to="/yol" className="btn btn-main"><Footprints aria-hidden size={20} />Yolda</Link><Link to="/tekrar" className="btn btn-soft"><Repeat2 aria-hidden size={20} />Tekrarlar</Link></div>
        <div className="grid gap-9 wide:grid-cols-2">
          <ExerciseList title="Hazırlık" kinds={['breath', 'warmup', 'syllables']} />
          <ExerciseList title="Boğumlama" kinds={['twister', 'pron']} />
          <ExerciseList title="Ezgi" kinds={['stress', 'linking', 'prosody']} />
          <ExerciseList title="Konuşma" kinds={['speech']} />
        </div>
      </Page>
    </>
  )
}
export function EyePage() {
  return (
    <>
      <PageHeader title="Göz" />
      <Page>
        <section className="grid gap-4">
          <h2 className="text-5xl">Göz turu</h2>
          <p className="text-lg">Sekiz hareket, bütün ekranda. Sağa sola, yukarı aşağı, çapraz, daire, sekiz, köşeler, uzak ve yakın, dinlenme.</p>
          <Link to="/calis/eyes" state={{ from: '/goz' }} className="btn bg-focus min-h-14 text-lg text-on-tone">Göz turunu aç</Link>
          <p className="text-muted">Ekrana uzun baktığın günlerde 20 dakikada bir, 20 saniye uzağa bakmak ve göz kırpmak da gözünü rahatlatır. Ağrı, çift görme ya da bulanıklık varsa göz hekimine git.</p>
        </section>
        <ExerciseList title="Dikkat ve yan görüş" kinds={['schulte', 'span', 'saccade']} />
      </Page>
    </>
  )
}
export function ReadingPage() {
  const results = useResults()
  const settings = useSettings()
  if (!results || !settings) return <Loading />
  const points = readingPoints(results)
  return (
    <>
      <PageHeader title="Okuma" />
      <Page>
        <section className="grid gap-4">
          <dl className="grid grid-cols-2 gap-4"><Stat value={points.at(-1)?.effective ?? '–'} name="son etkin hız" /><Stat value={settings.targetWpm} name="ritimli okuma hedefi" /></dl>
          <ReadingChart points={points} />
          <p className="text-sm text-muted">Etkin hız, dakikadaki kelime sayısının anlama oranıyla çarpımıdır. Türkçede sözcükler uzun olduğu için İngilizce tablolarla kıyaslama; kendi önceki ölçümüne bak.</p>
        </section>
        <div className="grid gap-9 wide:grid-cols-2">
          <ExerciseList title="Oku" kinds={['timed', 'pacer', 'repeated']} />
          <ExerciseList title="Hız ve göz gezdirme" kinds={['scan', 'rsvp']} />
          <section className="grid content-start gap-3"><h2 className="text-2xl">Kendi metnin</h2><p className="text-muted">Bir haber ya da ders notu yapıştır, ritimle oku.</p><Link to="/metnim" className="btn btn-soft">Metin yapıştır</Link></section>
        </div>
      </Page>
    </>
  )
}
