import { CLASSIC_1 } from './stories/classic-1'
import { CLASSIC_2 } from './stories/classic-2'
import { NEW_1 } from './stories/new-1'
import { NEW_2 } from './stories/new-2'
import { CLASSIC_TWISTERS } from './twisters-classic'
import { MORE_TWISTERS } from './twisters-more'
import type { Story, Twister } from './types'

export const TWISTERS: readonly Twister[] = [...CLASSIC_TWISTERS, ...MORE_TWISTERS]
export const STORIES: readonly Story[] = [...CLASSIC_1, ...CLASSIC_2, ...NEW_1, ...NEW_2]
export { LINKING } from './linking'
export { LEGACY_PRON_IDS, PRONUNCIATION } from './pronunciation'
export { PROSODY } from './prosody'
export { STRESS } from './stress'
