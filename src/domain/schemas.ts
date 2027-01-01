import { z } from 'zod'
import { KINDS } from './plan'

const day = z.iso.date()
export const resultSchema = z.object({
  id: z.number().int().optional(), day, at: z.iso.datetime(), kind: z.enum(KINDS),
  seconds: z.number().min(0), score: z.number().min(0).max(1).nullable(),
  /** Alıştırmaya özgü ölçümler: wpm, effective, size, syllablesPerSecond ... */
  detail: z.record(z.string(), z.union([z.number(), z.string()])),
})
export const cardSchema = z.object({ id: z.string().min(1), box: z.number().int().min(0).max(5), due: day, last: day, lastRating: z.enum(['ok', 'hard', 'again']) })
export const planSchema = z.object({ day, kinds: z.array(z.enum(KINDS)), done: z.array(z.enum(KINDS)) })

export const settingsSchema = z.object({
  theme: z.enum(['dark', 'light']), minutes: z.union([z.literal(10), z.literal(15), z.literal(25)]),
  focus: z.enum(['balanced', 'diction', 'reading']), textSize: z.enum(['normal', 'large']),
  targetWpm: z.number().min(100).max(700), firstUseAt: z.union([z.literal(''), z.iso.datetime()]),
  lastBackupAt: z.union([z.literal(''), z.iso.datetime()]), installGuideSeen: z.boolean(), legacyImported: z.boolean(),
  /** Sonradan eklendi; eski yedeklerde bulunmaz. */
  voiceGuide: z.boolean().default(false),
})
export type Result = z.output<typeof resultSchema>
export type Plan = z.output<typeof planSchema>
export type Settings = z.output<typeof settingsSchema>
export const DEFAULT_SETTINGS: Settings = {
  theme: 'dark', minutes: 15, focus: 'balanced', textSize: 'normal', targetWpm: 200,
  firstUseAt: '', lastBackupAt: '', installGuideSeen: false, legacyImported: false, voiceGuide: false,
}
