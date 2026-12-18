import type { NarratedGuideConfig } from '@/lib/narrated-tactics-types'
import { HYJAL_BANDALAR_NARRATED_GUIDE } from './hyjal-bandalar'

const NARRATED_GUIDES: Record<string, NarratedGuideConfig> = {
  [HYJAL_BANDALAR_NARRATED_GUIDE.bossId]: HYJAL_BANDALAR_NARRATED_GUIDE,
}

export function getNarratedGuide(bossId: string): NarratedGuideConfig | null {
  return NARRATED_GUIDES[bossId] || null
}
