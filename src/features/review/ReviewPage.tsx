import { Link } from 'react-router'
import { Loading, Page, PageHeader } from '../../components/ui'
import { LINKING, PROSODY, PRONUNCIATION, STRESS, TWISTERS } from '../../content'
import { useCards, useDay } from '../../data/hooks'
import { isDue } from '../../domain/leitner'
import type { Kind } from '../../domain/plan'

const POOLS: readonly { kind: Kind; title: string; names: ReadonlyMap<string, string> }[] = [
  { kind: 'twister', title: 'Tekerlemeler', names: new Map(TWISTERS.map((t) => [t.id, t.text])) },
  { kind: 'pron', title: 'Telaffuz', names: new Map(PRONUNCIATION.map((p) => [p.id, p.right])) },
  { kind: 'stress', title: 'Hece vurgusu', names: new Map(STRESS.map((s) => [s.id, s.parts.map((p, i) => (i === s.at ? p.toLocaleUpperCase('tr') : p)).join('·')])) },
  { kind: 'linking', title: 'Ulama', names: new Map(LINKING.map((l) => [l.id, l.text])) },
  { kind: 'prosody', title: 'Tonlama metinleri', names: new Map(PROSODY.map((p) => [p.id, p.title])) },
]
export function ReviewPage() {
  const cards = useCards()
  const day = useDay()
  if (!cards) return <Loading />
  const groups = POOLS.map((pool) => {
    const own = [...pool.names].flatMap(([id, name]) => { const card = cards.get(id); return card ? [{ name, card }] : [] })
    return { ...pool, seen: own.length, due: own.filter((x) => isDue(x.card, day)), hard: own.filter((x) => x.card.lastRating !== 'ok') }
  })
  return (
    <>
      <PageHeader title="Tekrar" back="/diksiyon" />
      <Page>
        <p className="text-lg">Okuduğun ya da doğru yaptığın madde 2, 4, 8, 16 ve 32 gün arayla döner. Zorlandığın madde ertesi gün gelir; günlük programda önce bunlar seçilir.</p>
        <div className="grid gap-9 wide:grid-cols-2">
          {groups.map((g) => (
            <section key={g.kind} className="grid content-start gap-3">
              <div className="flex items-center justify-between gap-3">
                <div><h2 className="text-2xl">{g.title}</h2><p className="text-muted tabular-nums">{g.seen} / {g.names.size} görüldü, {g.due.length} tekrarı geldi</p></div>
                <Link to={`/calis/${g.kind}`} state={{ from: '/tekrar' }} aria-label={`${g.title}: çalış`} className={`btn ${g.due.length > 0 ? 'btn-main' : 'btn-soft'}`}>Çalış</Link>
              </div>
              {g.hard.length > 0 && <details className="panel"><summary className="min-h-8 cursor-pointer font-semibold">Zorlandıkların ({g.hard.length})</summary><ul className="mt-2 grid gap-2">{g.hard.map((x) => <li key={x.card.id}>{x.name}</li>)}</ul></details>}
            </section>
          ))}
        </div>
      </Page>
    </>
  )
}
