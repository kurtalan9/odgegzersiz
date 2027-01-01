/** Yerel takvim günü: 'YYYY-AA-GG' */
export const dayKey = (d: Date): string =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`

const toUtc = (key: string): number => Date.parse(`${key}T00:00:00Z`)
const MS_PER_DAY = 86_400_000

export const addDays = (key: string, count: number): string =>
  new Date(toUtc(key) + count * MS_PER_DAY).toISOString().slice(0, 10)
export const daysBetween = (from: string, to: string): number => Math.round((toUtc(to) - toUtc(from)) / MS_PER_DAY)
/** 0 pazartesi, 6 pazar */
export const weekday = (key: string): number => (new Date(toUtc(key)).getUTCDay() + 6) % 7

/** Bugün henüz çalışılmadıysa seri dünden sayılır; kırılmış gösterilmez. */
export function streak(days: ReadonlySet<string>, today: string): number {
  let cursor = days.has(today) ? today : addDays(today, -1)
  let count = 0
  while (days.has(cursor)) {
    count += 1
    cursor = addDays(cursor, -1)
  }
  return count
}
