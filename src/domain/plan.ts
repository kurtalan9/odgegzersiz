/** Günün programı: tarihten türer, aynı gün içinde değişmez, günler arasında döner. */
import { weekday } from './day'

export const KINDS = ['breath', 'warmup', 'syllables', 'twister', 'pron', 'stress', 'linking', 'prosody', 'speech', 'timed', 'pacer', 'rsvp', 'repeated', 'scan', 'schulte', 'span', 'saccade', 'eyes'] as const
export type Kind = (typeof KINDS)[number]
export type Focus = 'balanced' | 'diction' | 'reading'
export type Minutes = 10 | 15 | 25
export const SOUND_GROUPS = ['R/L', 'Ş/S/Z/Ç', 'P/B/M', 'F/V/H', 'K/G/T/D', 'Ünlüler', 'Karışık'] as const
export type SoundGroup = (typeof SOUND_GROUPS)[number]

export const MINUTES: Readonly<Record<Kind, number>> = {
  breath: 2, warmup: 2, syllables: 2, twister: 3, pron: 2, stress: 2, linking: 2, prosody: 3, speech: 3,
  timed: 3, pacer: 3, rsvp: 2, repeated: 4, scan: 2, schulte: 2, span: 2, saccade: 1, eyes: 4,
}
export const soundOfDay = (day: string): SoundGroup => SOUND_GROUPS[weekday(day)] ?? 'Karışık'

// Pazartesiden pazara. Ölçüm çarşamba ve cumartesi.
const READING: readonly Kind[] = ['pacer', 'repeated', 'timed', 'scan', 'pacer', 'timed', 'rsvp']
const READING_2: readonly Kind[] = ['scan', 'pacer', 'scan', 'repeated', 'rsvp', 'scan', 'pacer']
const DRILL: readonly Kind[] = ['pron', 'stress', 'linking', 'pron', 'stress', 'linking', 'pron']
const DRILL_2: readonly Kind[] = ['linking', 'pron', 'stress', 'linking', 'pron', 'stress', 'linking']
const VOICE: readonly Kind[] = ['prosody', 'speech', 'prosody', 'speech', 'prosody', 'speech', 'prosody']
const VOICE_2: readonly Kind[] = ['speech', 'prosody', 'speech', 'prosody', 'speech', 'prosody', 'speech']
const ATTENTION: readonly Kind[] = ['schulte', 'span', 'schulte', 'span', 'schulte', 'span', 'saccade']
/** 10 ve 15 dakikalık programda tek alıştırmalık yer: sözcük çalışması ile konuşma dönüşümlü */
const DRILL_OR_VOICE: readonly Kind[] = ['pron', 'prosody', 'stress', 'speech', 'linking', 'prosody', 'pron']

// Nefes, tekerleme ve göz turu her gün vardır; kalan adımlar döner.
const SLOTS: Readonly<Record<Focus, Readonly<Record<Minutes, readonly (readonly Kind[])[]>>>> = {
  balanced: {
    10: [['breath'], ['twister'], ['eyes'], READING],
    15: [['breath'], ['twister'], ['eyes'], DRILL_OR_VOICE, READING, ATTENTION],
    25: [['breath'], ['warmup'], ['syllables'], ['twister'], DRILL, VOICE, ['eyes'], READING, READING_2, ATTENTION],
  },
  diction: {
    10: [['breath'], ['twister'], DRILL_OR_VOICE, ['eyes']],
    15: [['breath'], ['syllables'], ['twister'], DRILL, VOICE, ['eyes']],
    25: [['breath'], ['warmup'], ['syllables'], ['twister'], DRILL, VOICE, DRILL_2, VOICE_2, ['eyes'], READING],
  },
  reading: {
    10: [['eyes'], READING, READING_2, ATTENTION],
    15: [['eyes'], READING, READING_2, ATTENTION, ['rsvp'], ['span']],
    25: [['breath'], ['eyes'], READING, ATTENTION, READING_2, ['rsvp'], ['twister'], DRILL, ['span'], ['schulte']],
  },
}

export function buildPlan(day: string, minutes: Minutes, focus: Focus, hasBaseline: boolean): Kind[] {
  const index = weekday(day)
  const kinds = SLOTS[focus][minutes].map((slot) => slot[index % slot.length] ?? 'twister')
  // İlk gün hız ölçülür; okuma hedefi buna göre kurulur.
  const firstReading = kinds.findIndex((k) => READING.includes(k))
  const withBaseline = hasBaseline || focus === 'diction' || firstReading < 0 || kinds.includes('timed')
    ? kinds : kinds.map((k, i) => (i === firstReading ? 'timed' : k))
  return [...new Set(withBaseline)]
}
export const planMinutes = (kinds: readonly Kind[]): number => kinds.reduce((sum, k) => sum + MINUTES[k], 0)
