import { describe, expect, test } from 'vitest'
import { chunk, effectiveWpm, firstTarget, focusIndex, frameMs, nextTarget, scanTargets, wpm } from './reading'

test('hız ve etkin hız', () => {
  expect(wpm(200, 60)).toBe(200)
  expect(wpm(200, 0)).toBe(0)
  expect(effectiveWpm(300, 2 / 3)).toBe(200)
})
describe('hedef', () => {
  test('yalnız anlama iyiyken artar', () => {
    expect(nextTarget(200, 1)).toBe(210)
    expect(nextTarget(200, 0.67)).toBe(200)
    expect(nextTarget(200, 0.33)).toBe(190)
  })
  test('sınırlar korunur', () => {
    expect(nextTarget(700, 1)).toBe(700)
    expect(firstTarget(40, 0)).toBe(100)
  })
})
test('gruplar noktalamayı aşmaz ve sözcük kaybetmez', () => {
  const text = 'Sabah oldu. Güneş yavaşça doğdu, kuşlar öttü.'
  expect(chunk(text, 3)).toEqual(['Sabah oldu.', 'Güneş yavaşça doğdu,', 'kuşlar öttü.'])
  expect(chunk(text, 2).join(' ')).toBe(text)
})
test('cümle sonu ve uzun sözcük daha çok kalır', () => {
  expect(frameMs('ev', 300)).toBe(200)
  expect(frameMs('ev.', 300)).toBeGreaterThan(frameMs('ev,', 300))
  expect(frameMs('karşılaştırmalı', 300)).toBeGreaterThan(200)
})
test('odak harfi sözcüğün içinde kalır', () => {
  for (const w of ['o', 'ev.', 'kitap', 'uluslararasılaştırma']) expect(focusIndex(w)).toBeLessThan(w.length)
})
test('tarama hedefi metinde bir kez geçer', () => expect(scanTargets('Pencere açık, pencere büyük; bahçede çiçekler var.')).toEqual(['bahçede', 'çiçekler']))
