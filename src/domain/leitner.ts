/** Leitner kutuları: doğru yapılan madde giderek seyrek, zorlanılan madde ertesi gün döner. */
import { addDays } from './day'
import { type Rng, shuffle } from './random'

export type Rating = 'ok' | 'hard' | 'again'
export interface Card { id: string; box: number; due: string; last: string; lastRating: Rating }

const INTERVALS = [1, 2, 4, 8, 16, 32] as const
export const MAX_BOX = INTERVALS.length - 1

function nextBox(box: number | undefined, rating: Rating): number {
  if (rating === 'again') return 0
  if (rating === 'hard') return Math.max(0, (box ?? 0) - 1)
  return box === undefined ? 1 : Math.min(MAX_BOX, box + 1)
}

export function rate(card: Card | undefined, id: string, rating: Rating, today: string): Card {
  // Aynı gün ikinci kez doğru yapmak aralığı şişirmesin.
  if (card && card.last === today && rating === 'ok' && card.lastRating === 'ok') return card
  const box = nextBox(card?.box, rating)
  return { id, box, due: addDays(today, INTERVALS[box] ?? 1), last: today, lastRating: rating }
}
export const isDue = (card: Card, today: string): boolean => card.due <= today

/** Önce vadesi gelenler, sonra hiç görülmeyenler, yetmezse en erken vadeliler. */
export function pickItems<T extends { id: string }>(pool: readonly T[], cards: ReadonlyMap<string, Card>, today: string, count: number, rng: Rng): T[] {
  const mixed = shuffle(pool, rng)
  const due = mixed.filter((i) => { const c = cards.get(i.id); return c !== undefined && isDue(c, today) })
  const fresh = mixed.filter((i) => !cards.has(i.id))
  const rest = mixed.filter((i) => { const c = cards.get(i.id); return c !== undefined && !isDue(c, today) })
    .sort((a, b) => (cards.get(a.id)?.due ?? '').localeCompare(cards.get(b.id)?.due ?? ''))
  return [...due, ...fresh, ...rest].slice(0, count)
}
