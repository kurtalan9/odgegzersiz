import type { Card, Rating } from '../../domain/leitner'
import type { Result, Settings } from '../../domain/schemas'

export interface Outcome { score: number | null; detail: Record<string, number | string>; /** Sonuç ekranındaki tek cümle */ summary: string }
export interface ExerciseProps {
  day: string
  /** Aynı gün içinde her denemede değişir. */
  seed: string
  settings: Settings
  results: readonly Result[]
  cards: ReadonlyMap<string, Card>
  rateItem: (id: string, rating: Rating) => void
  /** Yolda kipi: ölçüm ve ek adım yok, en az dokunuş */
  isOnRoad: boolean
  onDone: (outcome: Outcome) => void
}
