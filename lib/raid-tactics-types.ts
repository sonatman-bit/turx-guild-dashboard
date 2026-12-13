import type {
  BossAbility,
  LiveRosterPlayer,
  TacticalArrow,
  TacticalBossMarker,
  TacticalPlayerSlot,
  TacticalZone,
  TotemPriorityCard,
} from './barrow-deeps-guide'

export type RaidBossGuide = {
  id: string
  order: number
  published?: boolean
  name: string
  subtitle: string
  wing: string
  wingLabel: string
  shardDrop?: string
  locationLabel: string
  difficulty: 'Giriş' | 'Orta' | 'Zor' | 'Çok Zor' | 'Final'
  damageSchools: string[]
  recommendedPotions: string[]
  summary: string
  ptrNote?: string
  mapPin: { x: number; y: number }
  arenaImage: string
  arenaLegend: string
  abilities: BossAbility[]
  totemBreakdown?: {
    title: string
    ruleNote: string
    resurgenceNote: string
    totems: TotemPriorityCard[]
  }
  roleDirectives: {
    tank: string[]
    healer: string[]
    melee: string[]
    ranged: string[]
  }
  bossMarkers: TacticalBossMarker[]
  zones: TacticalZone[]
  arrows: TacticalArrow[]
  slots: TacticalPlayerSlot[]
}

export type RaidWingGroup = {
  id: string
  title: string
  badgeText: string
  accentTone?: 'neon' | 'amber' | 'gold' | 'emerald'
}

export type RaidUtilityCallout = {
  roleTag: string
  players: string[]
  note: string
}

export type RaidGuideOverview = {
  title: string
  subtitle: string
  roadmapImage: string
  roadmapTitle: string
  roadmapSubtitle: string
  facts: Array<{ label: string; value: string }>
  entrancesTitle: string
  entrances: Array<{ name: string; coords: string; note: string; mapPin?: { x: number; y: number } }>
  keyGate?: {
    title: string
    summary: string
    items: Array<{ boss: string; label: string }>
  }
  trashWarnings: string[]
  prepChecklist: Array<{ title: string; items: string[] }>
}

export type RaidGuideConfig = {
  raidId: 'hyjal' | 'onyxia'
  badges: Array<{ label: string; tone: 'gold' | 'rose' | 'emerald' | 'neon' }>
  tacticsTabLabel: string
  roadmapTabLabel: string
  defaultRosterLabel: string
  teamSizeLabel: string
  overview: RaidGuideOverview
  wings: RaidWingGroup[]
  bosses: RaidBossGuide[]
  buildUtilityCallouts: (bossId: string, players: LiveRosterPlayer[]) => RaidUtilityCallout[]
}
