import { isVowel, words } from './turkish'

export const MIN_WPM = 100
export const MAX_WPM = 700
/** Bu hızın üstü, metni gerçekten okumadan geçildiğini düşündürür. */
export const IMPLAUSIBLE_WPM = 900
const STEP = 10
const clamp = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v))

export const wordCount = (text: string): number => words(text).length
/** K/DK: dakikadaki kelime */
export const wpm = (count: number, seconds: number): number => (seconds <= 0 ? 0 : Math.round((count * 60) / seconds))
/** Anlama oranıyla çarpılmış hız; anlamadan hızlanmak puan kazandırmaz. */
export const effectiveWpm = (raw: number, comprehension: number): number => Math.round(raw * clamp(comprehension, 0, 1))

/** Anlama iyiyse hedef %5 artar, zayıfsa %5 düşer, aradaysa kalır. */
export function nextTarget(target: number, comprehension: number): number {
  const factor = comprehension >= 0.8 ? 1.05 : comprehension < 0.6 ? 0.95 : 1
  return clamp(Math.round((target * factor) / STEP) * STEP, MIN_WPM, MAX_WPM)
}
/** İlk ölçümden başlangıç hedefi: ölçülen hızın biraz üstü */
export const firstTarget = (raw: number, comprehension: number): number =>
  clamp(Math.round((raw * (comprehension >= 0.6 ? 1.05 : 0.9)) / STEP) * STEP, MIN_WPM, MAX_WPM)

/** Kelimeleri noktalamayı aşmadan gruplar. */
export function chunk(text: string, size: number): string[] {
  const groups: string[][] = [[]]
  for (const word of words(text)) {
    const last = groups.at(-1) ?? []
    const isClosed = last.length >= size || /[.,;:!?…]['"”’)]*$/.test(last.at(-1) ?? '')
    if (isClosed) groups.push([word])
    else groups[groups.length - 1] = [...last, word]
  }
  return groups.filter((g) => g.length > 0).map((g) => g.join(' '))
}

const SENTENCE_END = /[.!?…]['"”’)]*$/
const CLAUSE_END = /[,;:]['"”’)]*$/
/** Bir grubun ekranda kalma süresi; cümle sonunda ve uzun sözcüklerde daha uzun. */
export function frameMs(group: string, speed: number): number {
  const list = words(group)
  const base = (60_000 / speed) * list.length
  const long = list.filter((w) => w.length > 10).length * 0.25 * (60_000 / speed)
  const pause = SENTENCE_END.test(group) ? 0.8 : CLAUSE_END.test(group) ? 0.35 : 0
  return Math.round(base + long + pause * (60_000 / speed))
}

/** Odak harfi: sözcüğün ortasının biraz solu */
export function focusIndex(word: string): number {
  const letters = [...word.replace(/[^\p{L}\p{N}]+$/u, '')].length
  return letters <= 1 ? 0 : Math.min(4, Math.floor((letters + 2) / 4))
}
export const normalize = (word: string): string => word.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, '').toLocaleLowerCase('tr')

/** Tarama için aday: yeterince uzun ve metinde bir kez geçen sözcükler */
export function scanTargets(text: string): string[] {
  const all = words(text).map(normalize)
  return all.filter((w) => w.length >= 6 && [...w].some((c) => isVowel(c)) && all.indexOf(w) === all.lastIndexOf(w))
}
