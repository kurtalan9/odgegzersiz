import Dexie, { type EntityTable } from 'dexie'
import type { BackupData } from '../domain/backup'
import type { Card } from '../domain/leitner'
import { DEFAULT_SETTINGS, type Plan, type Result, type Settings } from '../domain/schemas'

/** Ses kaydı özelliği kaldırıldı; önceden alınmış kayıtlar dinlenip silinebilsin diye tablo durur. */
export interface RecordingRow { id?: number; day: string; at: string; title: string; type: string; bytes: ArrayBuffer }
type SettingsRow = Settings & { key: 'main' }

export class AppDb extends Dexie {
  results!: EntityTable<Result & { id?: number }, 'id'>
  cards!: EntityTable<Card, 'id'>
  plans!: EntityTable<Plan, 'day'>
  recordings!: EntityTable<RecordingRow, 'id'>
  settings!: EntityTable<SettingsRow, 'key'>

  constructor(name = 'odgegzersiz') {
    super(name)
    this.version(1).stores({ results: '++id, day, kind', cards: 'id, due', plans: 'day', recordings: '++id, at', settings: 'key' })
    // Göz turu her günün parçası oldu: kurulmuş son programa eklenir.
    this.version(2).upgrade(async (tx) => {
      const plans = tx.table<Plan, string>('plans')
      const last = await plans.orderBy('day').last()
      if (last && !last.kinds.includes('eyes')) await plans.put({ ...last, kinds: [...last.kinds, 'eyes'] })
    })
  }
}
export const db = new AppDb()

export async function readSettings(database: AppDb = db): Promise<Settings> {
  const row = await database.settings.get('main')
  const { key: _key, ...saved } = row ?? { key: 'main' as const }
  return { ...DEFAULT_SETTINGS, ...saved }
}
export async function exportAll(database: AppDb = db): Promise<BackupData> {
  return database.transaction('r', database.tables, async () => ({
    results: await database.results.toArray(), cards: await database.cards.toArray(),
    plans: await database.plans.toArray(), settings: await readSettings(database),
  }))
}
/** Tek işlemde değiştirir; bir adım başarısız olursa eski veri aynen kalır. Ses kayıtlarına dokunmaz. */
export async function importAll(data: BackupData, database: AppDb = db): Promise<void> {
  await database.transaction('rw', database.tables, async () => {
    for (const table of [database.results, database.cards, database.plans]) await table.clear()
    await database.results.bulkAdd(data.results)
    await database.cards.bulkAdd(data.cards)
    await database.plans.bulkAdd(data.plans)
    await database.settings.put({ ...data.settings, key: 'main' })
  })
}
