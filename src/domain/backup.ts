import { z } from 'zod'
import { cardSchema, planSchema, resultSchema, settingsSchema } from './schemas'

export const BACKUP_VERSION = 1
const REMINDER_DAYS = 14
const dataSchema = z.object({ results: z.array(resultSchema), cards: z.array(cardSchema), plans: z.array(planSchema), settings: settingsSchema })
const backupSchema = z.object({ app: z.literal('odgegzersiz'), version: z.literal(BACKUP_VERSION), exportedAt: z.iso.datetime(), data: dataSchema })
export type BackupData = z.output<typeof dataSchema>
export type ParseResult = { ok: true; data: BackupData; exportedAt: string } | { ok: false; error: string }

export const serializeBackup = (data: BackupData, now: Date): string =>
  JSON.stringify({ app: 'odgegzersiz', version: BACKUP_VERSION, exportedAt: now.toISOString(), data })

export function parseBackup(text: string): ParseResult {
  let json: unknown
  try {
    json = JSON.parse(text)
  } catch {
    return { ok: false, error: 'Dosya okunamadı: geçerli bir JSON değil.' }
  }
  const parsed = backupSchema.safeParse(json)
  if (parsed.success) return { ok: true, data: parsed.data.data, exportedAt: parsed.data.exportedAt }
  const where = parsed.error.issues[0]?.path.join('.') || 'kök'
  if (where === 'app' || where === 'kök') return { ok: false, error: 'Bu dosya bir ODG Egzersiz yedeği değil.' }
  return { ok: false, error: `Yedek bozuk görünüyor (alan: ${where}). Verilerine dokunulmadı.` }
}
export function needsBackup(last: string, firstUse: string, now: Date): boolean {
  const reference = last || firstUse
  return reference !== '' && now.getTime() - Date.parse(reference) > REMINDER_DAYS * 86_400_000
}
