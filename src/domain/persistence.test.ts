import { expect, test } from 'vitest'
import { needsBackup, parseBackup, serializeBackup } from './backup'
import { readLegacy } from './legacy'
import { DEFAULT_SETTINGS } from './schemas'

const now = new Date('2027-01-01T10:00:00.000Z')
const data = { results: [], cards: [], plans: [{ day: '2027-01-01', kinds: ['breath' as const], done: [] }], settings: DEFAULT_SETTINGS }
test('yedek gidiş dönüşte aynı kalır', () => expect(parseBackup(serializeBackup(data, now))).toMatchObject({ ok: true, data }))
test('bozuk, yabancı ve geçersiz yedek reddedilir', () => {
  expect(parseBackup('{').ok).toBe(false)
  expect(parseBackup('{"app":"deutschpro"}').ok).toBe(false)
  expect(parseBackup(JSON.stringify({ ...JSON.parse(serializeBackup(data, now)), data: { ...data, settings: { ...DEFAULT_SETTINGS, minutes: 7 } } })).ok).toBe(false)
})
test('yedek hatırlatması iki haftadan sonra çıkar', () => {
  expect(needsBackup('', '', now)).toBe(false)
  expect(needsBackup('', '2026-12-25T10:00:00.000Z', now)).toBe(false)
  expect(needsBackup('', '2026-12-10T10:00:00.000Z', now)).toBe(true)
})
test('eski sürümün günleri ve kartları taşınır', () => {
  const raw = JSON.stringify({ theme: 'light', dailyDone: { '2026-12-31': 3, bozuk: 1 }, dailyMin: { '2026-12-31': 4.5 }, twRate: { 1: 'ok', 2: 'retry', 99: 'ok' }, pronRate: { 0: 'hard', 1: 'ok' } })
  const result = readLegacy(raw, '2027-01-01', ['pr-yalniz', null])
  expect(result?.theme).toBe('light')
  expect(result?.results).toMatchObject([{ day: '2026-12-31', seconds: 270 }])
  expect(result?.cards.map((c) => c.id)).toEqual(['tw-1', 'tw-2', 'pr-yalniz'])
})
test('okunamayan eski veri yok sayılır', () => expect(readLegacy('x', '2027-01-01', [])).toBeNull())
test('sonradan eklenen ayarı taşımayan eski yedek de yüklenir', () => {
  const { voiceGuide: _added, ...oldSettings } = DEFAULT_SETTINGS
  const old = JSON.stringify({ ...JSON.parse(serializeBackup(data, now)), data: { ...data, settings: oldSettings } })
  expect(parseBackup(old)).toMatchObject({ ok: true, data: { settings: { voiceGuide: false } } })
})
