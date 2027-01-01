import { useState } from 'react'
import { ProgressBar } from '../../components/ui'
import { STORIES } from '../../content'
import type { Question, Story } from '../../content/types'
import { pickOne, seeded, shuffle } from '../../domain/random'
import type { Result } from '../../domain/schemas'

/** En uzun süredir okunmayan metin; aynı metni ezbere okumak ölçümü bozar. */
export function pickStory(results: readonly Result[], seed: string): Story {
  const lastRead = new Map<string, number>()
  results.forEach((r, i) => { if (typeof r.detail.story === 'string') lastRead.set(r.detail.story, i) })
  const sorted = shuffle(STORIES, seeded(seed)).sort((a, b) => (lastRead.get(a.id) ?? -1) - (lastRead.get(b.id) ?? -1))
  return sorted[0]!
}
/** Ölçüm gerektirmeyen alıştırmalar okunmuş metinleri kullanır; yeniler ölçüme kalır. */
export function pickFamiliarStory(results: readonly Result[], seed: string): Story {
  const read = new Set(results.map((r) => r.detail.story))
  const known = STORIES.filter((s) => read.has(s.id))
  return pickOne(known.length >= 3 ? known : STORIES, seeded(seed))
}
export const percent = (v: number) => `%${Math.round(v * 100)}`

/** Metin kapalıyken sorulur. Yanıt hemen gösterilir. */
export function Questions({ items, seed, onDone }: { items: readonly Question[]; seed: string; onDone: (score: number) => void }) {
  const [index, setIndex] = useState(0)
  const [right, setRight] = useState(0)
  const [picked, setPicked] = useState<string | null>(null)
  const question = items[index]!
  const answer = question.options[question.answer]
  const options = shuffle(question.options, seeded(`${seed}-${index}`))
  const next = () => {
    const total = right + (picked === answer ? 1 : 0)
    if (index === items.length - 1) return onDone(total / items.length)
    setRight(total)
    setPicked(null)
    setIndex(index + 1)
  }
  return (
    <>
      <ProgressBar value={index / items.length} label="Sorular" tone="read" />
      <div className="grid flex-1 content-center gap-3 py-4">
        <h2 className="mb-2 text-2xl">{question.text}</h2>
        {options.map((o) => <button key={o} type="button" className="choice" disabled={picked !== null} onClick={() => setPicked(o)} data-state={picked === null ? undefined : o === answer ? 'right' : o === picked ? 'wrong' : undefined}>{o}</button>)}
        <p role="status" className="min-h-6">{picked !== null && (picked === answer ? 'Doğru.' : `Metne göre doğrusu: ${answer}.`)}</p>
      </div>
      <div className="action-bar"><button type="button" className="btn btn-main" disabled={picked === null} onClick={next}>Devam</button></div>
    </>
  )
}
