import { LEGACY_PRON_IDS } from '../content'
import { LEGACY_KEY, readLegacy } from '../domain/legacy'
import { type Rating, rate } from '../domain/leitner'
import { buildPlan, type Kind } from '../domain/plan'
import type { Plan, Result, Settings } from '../domain/schemas'
import { type AppDb, db, readSettings } from './db'

const MAX_RECORDINGS = 20
/** Ekran açık unutulursa süre şişmesin. */
const MAX_SECONDS = 20 * 60

export async function saveSettings(patch: Partial<Settings>, database: AppDb = db): Promise<void> {
  await database.transaction('rw', database.settings, async () => {
    await database.settings.put({ ...(await readSettings(database)), ...patch, key: 'main' })
  })
}
const makePlan = async (day: string, settings: Settings, database: AppDb): Promise<Plan> => {
  const hasBaseline = (await database.results.where('kind').equals('timed').count()) > 0
  return { day, kinds: buildPlan(day, settings.minutes, settings.focus, hasBaseline), done: [] }
}
/** Günün programı bir kez kurulur; gün içinde değişmez. */
export async function ensurePlan(day: string, database: AppDb = db): Promise<void> {
  await database.transaction('rw', [database.plans, database.results, database.settings], async () => {
    if (await database.plans.get(day)) return
    await database.plans.add(await makePlan(day, await readSettings(database), database))
  })
}
/** Süre ya da odak değişince bugünün programı yenilenir, bitmiş adımlar korunur. */
export async function changeProgram(day: string, patch: Pick<Partial<Settings>, 'minutes' | 'focus'>, database: AppDb = db): Promise<void> {
  await database.transaction('rw', [database.plans, database.results, database.settings], async () => {
    await saveSettings(patch, database)
    const old = await database.plans.get(day)
    const done = old?.done ?? []
    const next = await makePlan(day, await readSettings(database), database)
    await database.plans.put({ day, kinds: [...done, ...next.kinds.filter((k) => !done.includes(k))], done })
  })
}
export async function saveResult(result: Omit<Result, 'id'>, database: AppDb = db): Promise<void> {
  await database.transaction('rw', [database.plans, database.results], async () => {
    await database.results.add({ ...result, seconds: Math.min(MAX_SECONDS, Math.round(result.seconds)) })
    const plan = await database.plans.get(result.day)
    const isOpen = plan?.kinds.includes(result.kind) && !plan.done.includes(result.kind)
    if (plan && isOpen) await database.plans.put({ ...plan, done: [...plan.done, result.kind] })
  })
}
export async function rateItem(id: string, rating: Rating, day: string, database: AppDb = db): Promise<void> {
  await database.transaction('rw', database.cards, async () => {
    await database.cards.put(rate(await database.cards.get(id), id, rating, day))
  })
}
export async function saveRecording(title: string, blob: Blob, day: string, database: AppDb = db): Promise<void> {
  const bytes = await blob.arrayBuffer()
  await database.transaction('rw', database.recordings, async () => {
    await database.recordings.add({ day, at: new Date().toISOString(), title, type: blob.type, bytes })
    // İlk kayıt karşılaştırma için kalır, sonrakilerden en eskiler silinir.
    const keys = await database.recordings.orderBy('at').primaryKeys()
    const extra = keys.length - MAX_RECORDINGS
    if (extra > 0) await database.recordings.bulkDelete(keys.slice(1, 1 + extra))
  })
}
/** Eski sürümün ilerlemesini bir kez taşır. Eski kayıt silinmez. */
export async function importLegacy(raw: string | null, day: string, database: AppDb = db): Promise<void> {
  const settings = await readSettings(database)
  if (settings.legacyImported) return
  const legacy = raw ? readLegacy(raw, day, LEGACY_PRON_IDS) : null
  await database.transaction('rw', [database.results, database.cards, database.settings], async () => {
    if (legacy) {
      await database.results.bulkAdd(legacy.results)
      for (const card of legacy.cards) if (!(await database.cards.get(card.id))) await database.cards.add(card)
    }
    await saveSettings({ legacyImported: true, ...(legacy ? { theme: legacy.theme } : {}), firstUseAt: settings.firstUseAt || new Date().toISOString() }, database)
  })
}
export const readLegacyStorage = (): string | null => {
  try {
    return localStorage.getItem(LEGACY_KEY)
  } catch {
    return null
  }
}
export const lastOf = (results: readonly Result[], kind: Kind): Result | undefined => results.filter((r) => r.kind === kind).at(-1)
