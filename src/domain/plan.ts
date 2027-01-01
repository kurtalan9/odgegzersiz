/** Günün programı: tarihten türer, aynı gün içinde değişmez, günler arasında döner. */
import { weekday } from './day'

export const KINDS = ['breath', 'warmup', 'syllables', 'twister', 'pron', 'stress', 'linking', 'prosody', 'speech', 'timed', 'pacer', 'rsvp', 'repeated', 'scan', 'schulte', 'span', 'saccade'] as const
export type Kind = (typeof KINDS)[number]
export type Focus = 'balanced' | 'diction' | 'reading'
export type Minutes = 10 | 15 | 25
export const SOUND_GROUPS = ['R/L', 'Ş/S/Z/Ç', 'P/B/M', 'F/V/H', 'K/G/T/D', 'Ünlüler', 'Karışık'] as const
export type SoundGroup = (typeof SOUND_GROUPS)[number]

export const MINUTES: Readonly<Record<Kind, number>> = {
  breath: 2, warmup: 2, syllables: 2, twister: 3, pron: 2, stress: 2, linking: 2, prosody: 3, speech: 3,
  timed: 3, pacer: 3, rsvp: 2, repeated: 4, scan: 2, schulte: 2, span: 2, saccade: 1,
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
const WARM: readonly Kind[] = ['breath', 'warmup', 'breath', 'warmup', 'breath', 'warmup', 'breath']
const WARM_2: readonly Kind[] = ['warmup', 'breath', 'warmup', 'breath', 'warmup', 'breath', 'warmup']

const SLOTS: Readonly<Record<Focus, Readonly<Record<Minutes, readonly (readonly Kind[])[]>>>> = {
  balanced: {
    10: [WARM, ['twister'], DRILL, READING],
    15: [WARM, ['twister'], DRILL, VOICE, READING, ATTENTION],
    25: [WARM, WARM_2, ['syllables'], ['twister'], DRILL, VOICE, READING, READING_2, ATTENTION, DRILL_2],
  },
  diction: {
    10: [WARM, ['twister'], DRILL, VOICE],
    15: [WARM, ['syllables'], ['twister'], DRILL, VOICE, DRILL_2],
    25: [WARM, WARM_2, ['syllables'], ['twister'], DRILL, VOICE, DRILL_2, VOICE_2, READING],
  },
  reading: {
    10: [READING, ATTENTION, READING_2],
    15: [READING, READING_2, ATTENTION, ['rsvp'], ['span'], ['repeated']],
    25: [['saccade'], READING, ATTENTION, READING_2, ['rsvp'], ['twister'], DRILL, ['span'], ['schulte']],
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
