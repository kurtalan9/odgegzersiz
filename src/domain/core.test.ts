import { describe, expect, test } from 'vitest'
import { reminderIcs } from './calendar'
import { addDays, dayKey, daysBetween, streak, weekday } from './day'
import { type Card, pickItems, rate } from './leitner'
import { buildPlan, planMinutes, soundOfDay } from './plan'
import { seeded, shuffle } from './random'
import { analyze } from './recording'
import { best, minutesByDay, readingPoints } from './stats'
import type { Result } from './schemas'
import { countSyllables, linkPoints } from './turkish'

describe('gün', () => {
  test('ay ve yıl sınırını aşar', () => {
    expect(addDays('2026-12-31', 1)).toBe('2027-01-01')
    expect(daysBetween('2026-12-25', '2027-01-01')).toBe(7)
    expect(weekday('2027-01-01')).toBe(4)
    expect(dayKey(new Date(2027, 0, 5, 23, 59))).toBe('2027-01-05')
  })
  test('bugün çalışılmadıysa seri dünden sayılır, boşlukta biter', () => {
    const days = new Set(['2026-12-28', '2026-12-30', '2026-12-31'])
    expect(streak(days, '2027-01-01')).toBe(2)
    expect(streak(days, '2027-01-02')).toBe(0)
  })
})
describe('leitner', () => {
  const day = '2027-01-01'
  test('doğruda aralık uzar, zorda kısalır, tekrarda başa döner', () => {
    const a = rate(undefined, 'x', 'ok', day)
    expect(a).toMatchObject({ box: 1, due: '2027-01-03' })
    const b = rate(a, 'x', 'ok', '2027-01-03')
    expect(b).toMatchObject({ box: 2, due: '2027-01-07' })
    expect(rate(b, 'x', 'hard', '2027-01-07').box).toBe(1)
    expect(rate(b, 'x', 'again', '2027-01-07')).toMatchObject({ box: 0, due: '2027-01-08' })
  })
  test('aynı gün tekrarlanan doğru aralığı büyütmez', () => {
    const a = rate(undefined, 'x', 'ok', day)
    expect(rate(a, 'x', 'ok', day)).toBe(a)
  })
  test('önce vadesi gelen, sonra yeni madde seçilir', () => {
    const card = (id: string, due: string): Card => ({ id, due, box: 1, last: '2026-12-01', lastRating: 'ok' })
    const cards = new Map([['a', card('a', '2027-02-01')], ['b', card('b', day)]])
    const ids = pickItems(['a', 'b', 'c'].map((id) => ({ id })), cards, day, 3, seeded('s')).map((i) => i.id)
    expect(ids).toEqual(['b', 'c', 'a'])
  })
})
describe('plan', () => {
  const week = Array.from({ length: 7 }, (_, i) => addDays('2027-01-04', i))
  test('aynı gün aynı, günler arasında farklı', () => {
    expect(buildPlan('2027-01-04', 15, 'balanced', true)).toEqual(buildPlan('2027-01-04', 15, 'balanced', true))
    expect(new Set(week.map((d) => buildPlan(d, 15, 'balanced', true).join())).size).toBeGreaterThanOrEqual(5)
    expect(new Set(week.map(soundOfDay)).size).toBe(7)
  })
  test('süre seçime yakın, adımlar tekrarsız', () => {
    for (const focus of ['balanced', 'diction', 'reading'] as const) for (const minutes of [10, 15, 25] as const) for (const day of week) {
      const plan = buildPlan(day, minutes, focus, true)
      expect(new Set(plan).size).toBe(plan.length)
      expect(Math.abs(planMinutes(plan) - minutes), `${focus} ${minutes} ${day} ${plan}`).toBeLessThanOrEqual(minutes * 0.45)
    }
  })
  test('haftada iki ölçüm var ve ilk gün ölçümle başlar', () => {
    expect(week.filter((d) => buildPlan(d, 15, 'balanced', true).includes('timed'))).toHaveLength(2)
    expect(buildPlan('2027-01-04', 15, 'balanced', false)).toContain('timed')
  })
})
test('ulama: ünsüz + ünlü, noktalamada kesilir', () => {
  expect(linkPoints('Akşam oldu, eve erken dönelim.')).toEqual([0])
  expect(linkPoints('Bir an önce başlamak iyidir.')).toEqual([0, 1, 3])
  expect(linkPoints('Söz uçar, yazı kalır.')).toEqual([0])
})
test('hece sayısı ünlü sayısıdır', () => expect(countSyllables('Kâğıt İstanbul')).toBe(5))
test('karıştırma öğe kaybetmez', () => expect(shuffle([1, 2, 3, 4], seeded('a')).sort()).toEqual([1, 2, 3, 4]))

describe('ses çözümlemesi', () => {
  const rate_ = 8000
  const tone = (s: number, level = 0.3) => Array.from({ length: s * rate_ }, (_, i) => Math.sin(i / 3) * level)
  test('konuşma ve duraklamayı ayırır', () => {
    const report = analyze(Float32Array.from([...tone(0.5, 0), ...tone(1), ...tone(0.5, 0), ...tone(1), ...tone(0.5, 0)]), rate_, 10)
    expect(report.seconds).toBeCloseTo(2.5, 1)
    expect(report.pauses).toBe(1)
    expect(report.longestPause).toBeCloseTo(0.5, 1)
    expect(report.syllablesPerSecond).toBeCloseTo(5, 0)
  })
  test('sessiz kayıt işaretlenir', () => expect(analyze(new Float32Array(8000), rate_, 5).isQuiet).toBe(true))
})
describe('istatistik', () => {
  const row = (over: Partial<Result>): Result => ({ day: '2027-01-01', at: '2027-01-01T10:00:00.000Z', kind: 'timed', seconds: 60, score: 1, detail: { wpm: 200, effective: 200 }, ...over })
  test('en iyi değer ve günlük dakika', () => {
    const rows = [row({}), row({ detail: { wpm: 240, effective: 160 }, score: 0.67 }), row({ kind: 'breath', detail: {} })]
    expect(best(rows, 'timed', 'effective', 'higher')).toBe(200)
    expect(best(rows, 'schulte', 'time', 'lower')).toBeNull()
    expect(readingPoints(rows)).toHaveLength(2)
    expect(minutesByDay(rows, '2027-01-01', 2)).toEqual([{ day: '2026-12-31', minutes: 0 }, { day: '2027-01-01', minutes: 3 }])
  })
})
test('takvim dosyası her gün tekrarlanır ve CRLF kullanır', () => {
  const ics = reminderIcs('2027-01-02', 8, 5, 15, new Date('2027-01-01T00:00:00Z'))
  expect(ics).toContain('DTSTART:20270102T080500\r\n')
  expect(ics).toContain('RRULE:FREQ=DAILY')
  expect(ics).toContain('DTSTAMP:20270101T000000Z')
})
