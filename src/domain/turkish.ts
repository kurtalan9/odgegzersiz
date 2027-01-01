const VOWELS = new Set([...'aeıioöuüâîûAEIİOÖUÜÂÎÛ'])
const isLetter = (c: string | undefined): boolean => c !== undefined && /\p{L}/u.test(c)
export const isVowel = (c: string | undefined): boolean => c !== undefined && VOWELS.has(c)

/** Türkçede hece sayısı ünlü sayısına eşittir. */
export const countSyllables = (text: string): number => [...text].filter((c) => isVowel(c)).length
export const words = (text: string): string[] => text.trim().split(/\s+/).filter(Boolean)

/**
 * Ulama yerleri: ünsüzle biten sözcükten sonra ünlüyle başlayan sözcük gelirse ve araya
 * noktalama girmezse bağlanır. i, i. sözcük ile i+1. sözcük arasını gösterir.
 */
export function linkPoints(sentence: string): number[] {
  const list = words(sentence)
  return list.flatMap((word, i) => {
    const next = list[i + 1]
    const last = [...word].at(-1)
    const isLinked = next !== undefined && isLetter(last) && !isVowel(last) && isVowel([...next][0])
    return isLinked ? [i] : []
  })
}
export const sameSet = (a: readonly number[], b: readonly number[]): boolean =>
  a.length === b.length && a.every((x) => b.includes(x))
