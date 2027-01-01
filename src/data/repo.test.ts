import 'fake-indexeddb/auto'
import { beforeEach, expect, test } from 'vitest'
import { AppDb, exportAll, importAll, readSettings } from './db'
import { changeProgram, ensurePlan, importLegacy, rateItem, saveRecording, saveResult } from './repo'

const DAY = '2027-01-04'
let db: AppDb
let n = 0
beforeEach(() => { n += 1; db = new AppDb(`test-${n}`) })
const result = { day: DAY, at: '2027-01-04T10:00:00.000Z', kind: 'timed' as const, seconds: 99_999, score: 1, detail: { wpm: 200 } }

test('plan bir kez kurulur, biten adım işaretlenir, süre sınırlanır', async () => {
  await ensurePlan(DAY, db)
  const first = await db.plans.get(DAY)
  expect(first?.kinds).toContain('timed')
  await saveResult(result, db)
  await saveResult(result, db)
  await ensurePlan(DAY, db)
  expect(await db.plans.get(DAY)).toEqual({ ...first, done: ['timed'] })
  expect((await db.results.toArray())[0]?.seconds).toBe(1200)
})
test('program değişince biten adım korunur', async () => {
  await ensurePlan(DAY, db)
  await saveResult(result, db)
  await changeProgram(DAY, { minutes: 25, focus: 'diction' }, db)
  const plan = await db.plans.get(DAY)
  expect(plan?.done).toEqual(['timed'])
  expect(plan?.kinds).toContain('prosody')
  expect(await readSettings(db)).toMatchObject({ minutes: 25, focus: 'diction' })
})
test('yedek gidiş dönüş', async () => {
  await ensurePlan(DAY, db)
  await saveResult(result, db)
  await rateItem('tw-1', 'hard', DAY, db)
  const data = await exportAll(db)
  await rateItem('tw-2', 'ok', DAY, db)
  await importAll(data, db)
  expect(await exportAll(db)).toEqual(data)
})
test('eski ilerleme yalnızca bir kez taşınır', async () => {
  const raw = JSON.stringify({ dailyDone: { '2027-01-03': 2 }, twRate: { 1: 'hard' } })
  await importLegacy(raw, DAY, db)
  await importLegacy(raw, DAY, db)
  expect(await db.results.count()).toBe(1)
  expect(await db.cards.get('tw-1')).toMatchObject({ lastRating: 'hard' })
})
test('ses günlüğü sınırlanır, ilk kayıt kalır', async () => {
  for (let i = 0; i < 23; i++) await saveRecording(`k${i}`, new Blob(['x']), DAY, db)
  const titles = (await db.recordings.orderBy('id').toArray()).map((r) => r.title)
  expect(titles).toHaveLength(20)
  expect(titles[0]).toBe('k0')
  expect(titles.at(-1)).toBe('k22')
})
