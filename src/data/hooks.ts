import { useLiveQuery } from 'dexie-react-hooks'
import { useEffect, useState } from 'react'
import { dayKey } from '../domain/day'
import type { Card } from '../domain/leitner'
import type { Plan, Result, Settings } from '../domain/schemas'
import { db, readSettings } from './db'
import { ensurePlan } from './repo'

export const useSettings = (): Settings | undefined => useLiveQuery(() => readSettings())
export const useResults = (): Result[] | undefined => useLiveQuery(() => db.results.orderBy('id').toArray())
export const useCards = (): ReadonlyMap<string, Card> | undefined =>
  useLiveQuery(async () => new Map((await db.cards.toArray()).map((c) => [c.id, c])))
export const useRecordings = () => useLiveQuery(() => db.recordings.orderBy('at').reverse().toArray())

/** Uygulama gece açık kalırsa ya da arka plandan dönerse yeni güne geçer. */
export function useDay(): string {
  const [day, setDay] = useState(() => dayKey(new Date()))
  useEffect(() => {
    const update = () => setDay(dayKey(new Date()))
    const timer = setInterval(update, 30_000)
    document.addEventListener('visibilitychange', update)
    return () => { clearInterval(timer); document.removeEventListener('visibilitychange', update) }
  }, [])
  return day
}
export function usePlan(day: string): Plan | undefined {
  const [failure, setFailure] = useState<unknown>(null)
  useEffect(() => { ensurePlan(day).catch(setFailure) }, [day])
  if (failure) throw failure
  return useLiveQuery(() => db.plans.get(day), [day])
}
/** Çalışan sayaç; saniye cinsinden */
export function useElapsed(isRunning: boolean, resetKey: unknown = 0): number {
  const [elapsed, setElapsed] = useState(0)
  // biome-ignore lint/correctness/useExhaustiveDependencies: resetKey sayacı baştan başlatır
  useEffect(() => {
    setElapsed(0)
    if (!isRunning) return
    const start = performance.now()
    const timer = setInterval(() => setElapsed((performance.now() - start) / 1000), 100)
    return () => clearInterval(timer)
  }, [isRunning, resetKey])
  return elapsed
}
