/** Eski tek dosyalık sürümün (localStorage: odg_egzersizleri_v1) ilerlemesini taşır. */
import { z } from 'zod'
import { addDays } from './day'
import type { Card, Rating } from './leitner'
import type { Result } from './schemas'

export const LEGACY_KEY = 'odg_egzersizleri_v1'
const isDay = (key: string) => /^\d{4}-\d{2}-\d{2}$/.test(key)
const rates = z.record(z.string(), z.string()).catch({})
const legacySchema = z.object({
  theme: z.enum(['dark', 'light']).catch('dark'),
  dailyDone: z.record(z.string(), z.number()).catch({}), dailyMin: z.record(z.string(), z.number()).catch({}),
  twRate: rates, pronRate: rates,
})
export interface LegacyImport { theme: 'dark' | 'light'; results: Result[]; cards: Card[] }

const RATING: Readonly<Record<string, Rating>> = { ok: 'ok', hard: 'hard', retry: 'again' }

/** pronIds: eski sıraya göre yeni kimlikler; kaldırılan madde için null */
export function readLegacy(raw: string, today: string, pronIds: readonly (string | null)[]): LegacyImport | null {
  let json: unknown
  try {
    json = JSON.parse(raw)
  } catch {
    return null
  }
  const parsed = legacySchema.safeParse(json)
  if (!parsed.success) return null
  const { dailyDone, dailyMin, twRate, pronRate, theme } = parsed.data
  const results = Object.entries(dailyDone).filter(([day, n]) => isDay(day) && n > 0 && day <= today).map(([day]): Result => ({
    day, at: `${day}T12:00:00.000Z`, kind: 'twister', seconds: Math.max(0, Math.round((dailyMin[day] ?? 0) * 60)), score: null, detail: { legacy: 1 },
  }))
  const toCard = (id: string | null | undefined, value: string): Card[] => {
    const rating = RATING[value]
    if (!id || !rating) return []
    return [{ id, box: rating === 'ok' ? 1 : 0, due: rating === 'ok' ? addDays(today, 2) : today, last: addDays(today, -1), lastRating: rating }]
  }
  const cards = [
    ...Object.entries(twRate).flatMap(([id, v]) => toCard(/^\d+$/.test(id) && Number(id) >= 1 && Number(id) <= 30 ? `tw-${id}` : null, v)),
    ...Object.entries(pronRate).flatMap(([i, v]) => toCard(pronIds[Number(i)], v)),
  ]
  return { theme, results, cards }
}
