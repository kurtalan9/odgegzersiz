import { addDays } from './day'
import type { Kind } from './plan'
import type { Result } from './schemas'

export interface ReadingPoint { at: string; day: string; wpm: number; effective: number; comprehension: number }
export const readingPoints = (results: readonly Result[]): ReadingPoint[] =>
  results.filter((r) => r.kind === 'timed' && typeof r.detail.wpm === 'number')
    .map((r) => ({ at: r.at, day: r.day, wpm: Number(r.detail.wpm), effective: Number(r.detail.effective ?? 0), comprehension: r.score ?? 0 }))
    .sort((a, b) => a.at.localeCompare(b.at))

export const activeDays = (results: readonly Result[]): Set<string> => new Set(results.map((r) => r.day))
export function minutesByDay(results: readonly Result[], today: string, count: number): { day: string; minutes: number }[] {
  const totals = new Map<string, number>()
  for (const r of results) totals.set(r.day, (totals.get(r.day) ?? 0) + r.seconds / 60)
  return Array.from({ length: count }, (_, i) => {
    const day = addDays(today, i - count + 1)
    return { day, minutes: totals.get(day) ?? 0 }
  })
}
/** Bir ölçümün en iyisi; lower: küçük olan iyi (süre) */
export function best(results: readonly Result[], kind: Kind, field: string, direction: 'higher' | 'lower', where: (r: Result) => boolean = () => true): number | null {
  const values = results.filter((r) => r.kind === kind && where(r)).map((r) => r.detail[field]).filter((v): v is number => typeof v === 'number')
  if (values.length === 0) return null
  return direction === 'higher' ? Math.max(...values) : Math.min(...values)
}
