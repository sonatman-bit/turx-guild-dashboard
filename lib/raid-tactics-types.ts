import type {
  LiveRosterPlayer,
  TacticalArrow,
  TacticalBossMarker,
  TacticalPlayerSlot,
  TacticalZone,
  TotemPriorityCard,
} from './barrow-deeps-guide'

export type RaidBossAbility = {
  name: string
  school: string
  severity: 'critical' | 'high' | 'medium'
  description: string
  counter: string
  castInfo?: string
  damageNote?: string
  telegraph?: string
  dispellable?: 'magic' | 'poison' | 'disease' | 'curse' | 'none'
  wowheadUrl?: string
}

export type RaidFightLoopStep = {
  step: number
  title: string
  detail: string
  badge?: string
}

export type RaidBossFaqItem = {
  question: string
  answer: string
}

export type RaidBossLootItem = {
  name: string
  slot: string
  stats: string
  ilvl?: number
  rarity?: 'epic' | 'rare'
  wowheadUrl?: string
}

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
  updatedDate?: string
  wowheadNpcUrl?: string
  quickMeta?: Array<{ label: string; value: string }>
  wipeCondition?: string
  abilitiesIntro?: string
  fightLoop?: {
    title: string
    subtitle?: string
    steps: RaidFightLoopStep[]
    footerNote?: string
  }
  mapPin: { x: number; y: number }
  arenaImage: string
  arenaLegend: string
  abilities: RaidBossAbility[]
  faq?: RaidBossFaqItem[]
  notableLoot?: {
    summary: string
    items: RaidBossLootItem[]
  }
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
