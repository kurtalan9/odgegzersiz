import { describe, expect, test } from 'vitest'
import { SOUND_GROUPS } from '../domain/plan'
import { scanTargets, wordCount } from '../domain/reading'
import { countSyllables, linkPoints } from '../domain/turkish'
import { LEGACY_PRON_IDS, LINKING, PRONUNCIATION, PROSODY, STORIES, STRESS, TWISTERS } from '.'

test('kimlikler benzersiz', () => {
  const ids = [TWISTERS, STORIES, PRONUNCIATION, STRESS, LINKING, PROSODY].flatMap((list) => list.map((i) => i.id))
  expect(new Set(ids).size).toBe(ids.length)
})
test('her ses grubunda en az altı tekerleme var', () => {
  for (const g of SOUND_GROUPS) expect(TWISTERS.filter((t) => t.group === g).length, g).toBeGreaterThanOrEqual(6)
})
test('eski telaffuz sırası tamdır ve var olan maddelere gider', () => {
  expect(LEGACY_PRON_IDS).toHaveLength(40)
  const ids = new Set(PRONUNCIATION.map((p) => p.id))
  for (const id of LEGACY_PRON_IDS) if (id) expect(ids.has(id), id).toBe(true)
  for (const p of PRONUNCIATION) expect(p.right).not.toBe(p.wrong)
})
test('vurgu hecesi geçerli, her parça tek ünlü taşır', () => {
  for (const i of STRESS) {
    expect(i.parts[i.at], i.id).toBeDefined()
    for (const p of i.parts) expect(countSyllables(p), `${i.id} ${p}`).toBe(1)
  }
})
test('her ulama cümlesinde bağlanacak yer var', () => { for (const l of LINKING) expect(linkPoints(l.text).length, l.text).toBeGreaterThan(0) })
describe('metinler', () => {
  test.each(STORIES.map((s) => [s.id, s] as const))('%s: uzunluk, sorular, tarama hedefi', (_, s) => {
    expect(wordCount(s.text)).toBeGreaterThanOrEqual(110)
    expect(wordCount(s.text)).toBeLessThanOrEqual(260)
    expect(s.questions).toHaveLength(3)
    for (const q of s.questions) {
      expect(q.options[q.answer]).toBeDefined()
      expect(new Set(q.options).size).toBe(3)
    }
    expect(scanTargets(s.text).length).toBeGreaterThan(15)
  })
})
