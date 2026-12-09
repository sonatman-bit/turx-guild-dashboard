import type { WowClass } from '@/lib/guild-data'
import { CLASS_SPECS } from '@/lib/wow-specs'

export type ReadinessRoleGroup = 'PHYSICAL_DPS' | 'CASTER_DPS' | 'HEALER' | 'TANK'
export type ReadinessStatus = 'READY' | 'WARNING' | 'NOT_READY' | 'UNSCANNED'
export type CapStatus = 'ok' | 'missing' | 'overcap' | 'na'
export type GearQualityType = 'POOR' | 'COMMON' | 'UNCOMMON' | 'RARE' | 'EPIC' | 'LEGENDARY'

export type CombatSlotKey =
  | 'head'
  | 'neck'
  | 'shoulder'
  | 'back'
  | 'chest'
  | 'wrist'
  | 'hand'
  | 'waist'
  | 'leg'
  | 'foot'
  | 'leftFinger'
  | 'rightFinger'
  | 'leftTrinket'
  | 'rightTrinket'
  | 'weapon'
  | 'offhand'
  | 'ranged'

export type EnchantableSlotKey =
  | 'head'
  | 'shoulder'
  | 'back'
  | 'chest'
  | 'wrist'
  | 'hand'
  | 'leg'
  | 'foot'
  | 'weapon'
  | 'offhand'

export const COMBAT_SLOT_LABELS: Record<CombatSlotKey, string> = {
  head: 'Kafa',
  neck: 'Boyun',
  shoulder: 'Omuz',
  back: 'Pelerin',
  chest: 'Göğüs',
  wrist: 'Bileklik',
  hand: 'Eldiven',
  waist: 'Kemer',
  leg: 'Pantolon',
  foot: 'Bot',
  leftFinger: 'Yüzük 1',
  rightFinger: 'Yüzük 2',
  leftTrinket: 'Trinket 1',
  rightTrinket: 'Trinket 2',
  weapon: 'Ana Silah',
  offhand: 'İkincil El',
  ranged: 'Menzilli / Relic',
}

export const ENCHANTABLE_SLOTS: Array<{ key: EnchantableSlotKey; label: string }> = [
  { key: 'weapon', label: 'Ana Silah' },
  { key: 'chest', label: 'Göğüs' },
  { key: 'hand', label: 'Eldiven' },
  { key: 'back', label: 'Pelerin' },
  { key: 'wrist', label: 'Bileklik' },
  { key: 'foot', label: 'Bot' },
  { key: 'shoulder', label: 'Omuz' },
  { key: 'head', label: 'Kafa' },
  { key: 'leg', label: 'Pantolon' },
  { key: 'offhand', label: 'İkincil El (Silah/Kalkan)' },
]

export const ROLE_GROUP_LABELS: Record<ReadinessRoleGroup, string> = {
  PHYSICAL_DPS: 'Fiziksel DPS',
  CASTER_DPS: 'Caster DPS',
  HEALER: 'Healer',
  TANK: 'Tank',
}

/** WoW: Forever Level 60 combat rating conversions */
export const FOREVER_RATING_CONVERSIONS = {
  hitRatingPerPercent: 10,
  critRatingPerPercent: 14,
  hasteRatingPerPercent: 10,
  expertiseRatingPerPercent: 10,
  /** In WoW: Forever Armory, DEFENSE_SKILL_RATING is directly +Defense skill points (+140 needed for 440 cap) */
  defenseRatingPerSkill: 1,
} as const

export type SpellSchoolKey = 'fire' | 'frost' | 'shadow' | 'arcane' | 'nature' | 'holy'

export type SpecStatWeights = {
  key: string // e.g. "Warrior:Fury"
  wowClass: WowClass
  spec: string
  roleGroup: ReadinessRoleGroup
  schools?: SpellSchoolKey[]
  note: string
  // Primary attributes
  str: number
  agi: number
  int: number
  stam: number
  spirit: number
  // Power & Regen
  ap: number
  sp: number
  heal: number
  mp5: number
  // Secondary ratings (per 1 rating point)
  hitPre: number
  hitPost: number
  crit: number
  haste: number
  expPre: number
  expPost: number
  // Tank / Mitigation
  defPre: number
  defPost: number
  armor: number
  blockValue: number
  avoid: number
  // Target caps for this spec (percentage for Hit/Exp, bonus defense skill for Tank)
  hitCapPct: number
  expCapPct: number
  defCapSkill: number
  // Per-spec readiness EP thresholds (individually editable by Officers)
  readyMinEp: number
  warnMinEp: number
}

export type RoleEpThresholds = {
  readyMinEp: number
  warnMinEp: number
}

export type ReadinessAuditEntry = {
  at: string
  by: string
  summary: string
}

export type ScoringWeights = {
  gearMaxPoints: number    // default 650
  capMaxPoints: number     // default 200
  enchantMaxPoints: number // default 150
  readyMinScore: number    // default 850
  warnMinScore: number     // default 650
}

export type ReadinessScoreBreakdown = {
  gearScore: number
  gearMax: number
  capScore: number
  capMax: number
  capDetail: string
  enchantScore: number
  enchantMax: number
  totalScore: number
  totalMax: number
}

export type ReadinessPhaseId = 'phase1' | 'phase2' | 'phase3' | 'phase4' | 'custom'

export type ReadinessPhasePreset = {
  id: Exclude<ReadinessPhaseId, 'custom'>
  label: string
  shortLabel: string
  description: string
  /** Multiplier applied over Phase 1 Full BiS EP ceilings */
  epMultiplierFromPhase1: number
  requiredEnchantSlots: EnchantableSlotKey[]
  readyMinScore: number
  warnMinScore: number
}

export const READINESS_PHASE_PRESETS: ReadinessPhasePreset[] = [
  {
    id: 'phase1',
    label: 'Faz 1',
    shortLabel: 'Faz 1 (Güncel)',
    description: 'WoW: Forever Faz 1 Full BiS tavanı · 9 kalıcı enchant slotu',
    epMultiplierFromPhase1: 1.0,
    requiredEnchantSlots: ['weapon', 'chest', 'hand', 'back', 'wrist', 'foot', 'head', 'leg', 'offhand'],
    readyMinScore: 700,
    warnMinScore: 500,
  },
  {
    id: 'phase2',
    label: 'Faz 2',
    shortLabel: 'Faz 2 (+%20)',
    description: 'Sonraki faz tavanı (+%20 EP · 10 enchant slotu, Omuz dahil)',
    epMultiplierFromPhase1: 1.2,
    requiredEnchantSlots: ['weapon', 'chest', 'hand', 'back', 'wrist', 'foot', 'head', 'leg', 'shoulder', 'offhand'],
    readyMinScore: 700,
    warnMinScore: 500,
  },
  {
    id: 'phase3',
    label: 'Faz 3',
    shortLabel: 'Faz 3 (+%40)',
    description: 'İleri faz tavanı (+%40 EP · 10 enchant slotu)',
    epMultiplierFromPhase1: 1.4,
    requiredEnchantSlots: ['weapon', 'chest', 'hand', 'back', 'wrist', 'foot', 'head', 'leg', 'shoulder', 'offhand'],
    readyMinScore: 700,
    warnMinScore: 500,
  },
  {
    id: 'phase4',
    label: 'Faz 4',
    shortLabel: 'Faz 4 (+%65)',
    description: 'Son faz tavanı (+%65 EP · 10 enchant slotu)',
    epMultiplierFromPhase1: 1.65,
    requiredEnchantSlots: ['weapon', 'chest', 'hand', 'back', 'wrist', 'foot', 'head', 'leg', 'shoulder', 'offhand'],
    readyMinScore: 700,
    warnMinScore: 500,
  },
]

export type StoredTalentRank = {
  tree: string
  name: string
  rank: number
  description?: string
}

export type TalentBonusKind = 'hit_all' | 'hit_spell' | 'hit_physical' | 'expertise'

export type TalentBonusRule = {
  id: string
  wowClass: WowClass
  talentName: string
  treeName?: string
  kind: TalentBonusKind
  perRankPct: number
  maxRank: number
  /** Optional list of spec names where this talent counts (empty/omitted = all specs of this class matching the kind) */
  specs?: string[]
  enabled: boolean
  note: string
}

export type TalentBonusSource = {
  name: string
  rank: number
  stat: 'hit' | 'exp'
  percent: number
}

export type ReadinessRules = {
  phaseId: ReadinessPhaseId
  phaseLabel: string
  minLevel: number
  spellHitCapPct: number
  requiredEnchantSlots: EnchantableSlotKey[]
  maxMissingEnchantsForReady: number
  maxMissingEnchantsForWarn: number
  hitMissingTolerancePct: number
  expMissingTolerancePct: number
  overcapWarnTolerancePct: number
  warnOnUncommonSlots: boolean
  scoring: ScoringWeights
  roleThresholds: Record<ReadinessRoleGroup, RoleEpThresholds>
}

export type ReadinessConfig = {
  version: number
  weights: Record<string, SpecStatWeights>
  talentBonuses: TalentBonusRule[]
  rules: ReadinessRules
  updatedAt?: string
  updatedBy?: string
  auditLog: ReadinessAuditEntry[]
}

export type GearItemStats = {
  str?: number
  agi?: number
  int?: number
  stam?: number
  spirit?: number
  ap?: number
  rangedAp?: number
  sp?: number
  heal?: number
  mp5?: number
  hitRating?: number
  critRating?: number
  hasteRating?: number
  expRating?: number
  defRating?: number
  avoidRating?: number
  blockValue?: number
  armor?: number
  schoolSp?: Partial<Record<SpellSchoolKey, number>>
}

export type ParsedArmoryGearItem = {
  slot: CombatSlotKey
  id: number
  name: string
  quality: GearQualityType
  iconUrl: string | null
  reqLevel: number | null
  itemLevel: number | null
  inventoryType: string | null // e.g. TWOHWEAPON, SHIELD, HOLDABLE, RANGED, WAND, RELIC
  armor: number
  weaponDps: number | null
  hasSpecialEffect?: boolean
  permanentEnchants: string[]
  temporaryEnchants: string[]
  stats: GearItemStats
}

export type ParsedCharacterStatSummary = {
  health: number | null
  mana: number | null
  strength: number | null
  agility: number | null
  intellect: number | null
  stamina: number | null
  spirit: number | null
  attackPower: number | null
  spellPower: number | null
  armor: number | null
  critPercent: number | null
  critRating: number | null
  hastePercent: number | null
  hasteRating: number | null
  dodgePercent: number | null
  parryPercent: number | null
  blockPercent: number | null
  manaRegen: number | null
}

export type StoredReadinessSnapshot = {
  slug: string
  characterName: string
  wowClass: WowClass
  level: number | null
  avatarUrl: string | null
  armoryUrl: string
  armoryActiveSpec: string | null
  armoryOffSpec: string | null
  armoryLastUpdated: number | null
  scannedAt: string
  found: boolean
  inTurxGuild: boolean
  gear: Partial<Record<CombatSlotKey, ParsedArmoryGearItem>>
  activeSetBonuses: Array<{ setName: string; text: string; stats: GearItemStats }>
  talents?: StoredTalentRank[]
  statSummary: ParsedCharacterStatSummary
}

export type StoredRaidReadinessState = {
  config: ReadinessConfig
  snapshots: Record<string, StoredReadinessSnapshot> // username.toLowerCase() -> snapshot
  lastFullScanAt: string | null
  lastFullScanBy: string | null
  lastFullScanSource: 'manual' | 'cron' | null
}

export type ReadinessFlagCode =
  | 'HIT_MISSING'
  | 'HIT_OVERCAP'
  | 'EXP_MISSING'
  | 'EXP_OVERCAP'
  | 'DEF_MISSING'
  | 'ENCHANT_MISSING'
  | 'EMPTY_SLOT'
  | 'LOW_QUALITY'
  | 'LOW_LEVEL'
  | 'LOW_EP'
  | 'SPEC_MISMATCH'

export type ReadinessFlag = {
  code: ReadinessFlagCode
  label: string
  severity: 'error' | 'warn' | 'info'
}

export type EvaluatedSlotDetail = {
  slot: CombatSlotKey
  slotLabel: string
  item: ParsedArmoryGearItem | null
  epContribution: number
  enchantRequired: boolean
  hasPermanentEnchant: boolean
  enchantText: string | null
  isEmptyViolation: boolean
  isLowQuality: boolean
}

export type EvaluatedReadinessRow = {
  username: string
  characterName: string
  slug: string
  armoryUrl: string
  avatarUrl: string | null
  wowClass: WowClass
  spec: string
  offSpec: string | null
  roleGroup: ReadinessRoleGroup
  level: number | null
  armoryActiveSpec: string | null
  specMismatch: boolean
  scannedAt: string | null
  armoryLastUpdated: number | null
  status: ReadinessStatus
  /** Universal 0-1000 Raid Readiness Score (Gear EP + Caps/Role + Enchants) */
  normalizedEp: number
  normalizedWarnTarget: number
  scoreBreakdown: ReadinessScoreBreakdown
  /** Raw weighted EP before normalization */
  epScore: number
  epReadyTarget: number
  epWarnTarget: number
  epPercentOfTarget: number
  avgItemLevel: number | null
  avgReqLevel: number | null
  qualityCounts: {
    legendary: number
    epic: number
    rare: number
    uncommon: number
    common: number
  }
  emptySlotCount: number
  totals: {
    str: number
    agi: number
    int: number
    stam: number
    spirit: number
    ap: number
    sp: number
    heal: number
    mp5: number
    hitRating: number
    critRating: number
    hasteRating: number
    expRating: number
    defRating: number
    avoidRating: number
    armor: number
    blockValue: number
  }
  hit: {
    rating: number
    gearPercent: number
    talentPercent: number
    percent: number
    capPercent: number
    diffPercent: number
    estimatedDpsLossPct: number
    talentSources: TalentBonusSource[]
    status: CapStatus
  }
  expertise: {
    rating: number
    gearPercent: number
    talentPercent: number
    percent: number
    capPercent: number
    diffPercent: number
    talentSources: TalentBonusSource[]
    status: CapStatus
  }
  defense: {
    rating: number
    bonusSkill: number
    capSkill: number
    status: CapStatus
  }
  enchants: {
    requiredCount: number
    presentCount: number
    missingCount: number
    missingSlots: Array<{ slot: EnchantableSlotKey; label: string; itemName: string }>
  }
  flags: ReadinessFlag[]
  quickTip: string | null
  slots: EvaluatedSlotDetail[]
  statSummary: ParsedCharacterStatSummary | null
}

export type CompactReadinessBadgeData = {
  username: string
  slug: string
  spec: string
  roleGroup: ReadinessRoleGroup
  normalizedEp: number
  scoreBreakdown: ReadinessScoreBreakdown
  epScore: number
  epReadyTarget: number
  status: ReadinessStatus
  level: number | null
  armoryActiveSpec: string | null
  avgItemLevel: number | null
  avgReqLevel: number | null
  epicCount: number
  rareCount: number
  uncommonCount: number
  hitPercent: number
  hitGearPercent?: number
  hitTalentPercent?: number
  hitDpsLossPct?: number
  hitCapPercent: number
  hitStatus: CapStatus
  expPercent: number
  expTalentPercent?: number
  expCapPercent: number
  expStatus: CapStatus
  missingEnchantCount: number
  missingEnchantLabels: string[]
  flags: ReadinessFlag[]
  quickTip: string | null
  scannedAt: string | null
}

export function specWeightKey(wowClass: WowClass, spec: string): string {
  return `${wowClass}:${spec.trim()}`
}

function makeWeight(
  partial: Partial<SpecStatWeights> & Pick<SpecStatWeights, 'wowClass' | 'spec' | 'roleGroup' | 'note'>,
): SpecStatWeights {
  // Phase 1 Full BiS EP ceilings (calibrated against live WoW: Forever Lv60 Armory gear, incl. Weapon DPS & Trinket/Relic effects)
  const defaultThresholdsByRole: Record<ReadinessRoleGroup, RoleEpThresholds> = {
    PHYSICAL_DPS: { readyMinEp: 1600, warnMinEp: 1120 },
    CASTER_DPS: { readyMinEp: 550, warnMinEp: 385 },
    HEALER: { readyMinEp: 950, warnMinEp: 665 },
    TANK: { readyMinEp: 1900, warnMinEp: 1330 },
  }
  const roleDef = defaultThresholdsByRole[partial.roleGroup]
  return {
    key: specWeightKey(partial.wowClass, partial.spec),
    wowClass: partial.wowClass,
    spec: partial.spec,
    roleGroup: partial.roleGroup,
    schools: partial.schools,
    note: partial.note,
    str: partial.str ?? 0,
    agi: partial.agi ?? 0,
    int: partial.int ?? 0,
    stam: partial.stam ?? 0,
    spirit: partial.spirit ?? 0,
    ap: partial.ap ?? 0,
    sp: partial.sp ?? 0,
    heal: partial.heal ?? 0,
    mp5: partial.mp5 ?? 0,
    hitPre: partial.hitPre ?? 0,
    hitPost: partial.hitPost ?? 0,
    crit: partial.crit ?? 0,
    haste: partial.haste ?? 0,
    expPre: partial.expPre ?? 0,
    expPost: partial.expPost ?? 0,
    defPre: partial.defPre ?? 0,
    defPost: partial.defPost ?? 0,
    armor: partial.armor ?? 0,
    blockValue: partial.blockValue ?? 0,
    avoid: partial.avoid ?? 0,
    hitCapPct: partial.hitCapPct ?? 0,
    expCapPct: partial.expCapPct ?? 0,
    defCapSkill: partial.defCapSkill ?? 0,
    readyMinEp: partial.readyMinEp ?? roleDef.readyMinEp,
    warnMinEp: partial.warnMinEp ?? roleDef.warnMinEp,
  }
}

export function createDefaultSpecWeights(): Record<string, SpecStatWeights> {
  const list: SpecStatWeights[] = [
    // === 1. FİZİKSEL DPS (11 Spec) — Baz: 1 AP = 1.00 ===
    makeWeight({
      wowClass: 'Warrior',
      spec: 'Arms',
      roleGroup: 'PHYSICAL_DPS',
      str: 2.15,
      agi: 1.4,
      ap: 1.0,
      hitPre: 2.5,
      hitPost: 0.2,
      crit: 1.85,
      expPre: 2.1,
      expPost: 0.15,
      haste: 1.15,
      hitCapPct: 8,
      expCapPct: 6.5,
      note: 'Silah hasarı + %8 Hit & %6.5 Exp sonrası Str/Crit',
    }),
    makeWeight({
      wowClass: 'Warrior',
      spec: 'Fury',
      roleGroup: 'PHYSICAL_DPS',
      str: 2.2,
      agi: 1.55,
      ap: 1.0,
      hitPre: 2.8,
      hitPost: 1.15,
      crit: 1.95,
      expPre: 2.45,
      expPost: 0.15,
      haste: 1.55,
      hitCapPct: 8,
      expCapPct: 6.5,
      note: '%8 sonrası Hit beyaz vuruşlarda değerini korur (~1.15)',
    }),
    makeWeight({
      wowClass: 'Paladin',
      spec: 'Retribution',
      roleGroup: 'PHYSICAL_DPS',
      schools: ['holy'],
      str: 2.25,
      agi: 1.2,
      int: 0.45,
      ap: 1.0,
      sp: 0.65,
      hitPre: 2.5,
      hitPost: 0.2,
      crit: 1.75,
      expPre: 2.15,
      expPost: 0.15,
      haste: 1.25,
      hitCapPct: 8,
      expCapPct: 6.5,
      readyMinEp: 1350,
      warnMinEp: 945,
      note: 'Holy Strike & Seal sinerjisi (Str + SP · Hibrit plaka ölçeği)',
    }),
    makeWeight({
      wowClass: 'Hunter',
      spec: 'Beast Mastery',
      roleGroup: 'PHYSICAL_DPS',
      str: 0.05,
      agi: 2.45,
      int: 0.9,
      ap: 1.0,
      hitPre: 2.5,
      hitPost: 0.0,
      crit: 1.7,
      expPre: 0.0,
      expPost: 0.0,
      haste: 1.6,
      hitCapPct: 8,
      expCapPct: 0,
      note: 'Ranged saldırılarda Exp gerekmez; Agi/AP pet ölçekler',
    }),
    makeWeight({
      wowClass: 'Hunter',
      spec: 'Marksmanship',
      roleGroup: 'PHYSICAL_DPS',
      str: 0.05,
      agi: 2.55,
      int: 1.05,
      ap: 1.0,
      hitPre: 2.55,
      hitPost: 0.0,
      crit: 1.9,
      expPre: 0.0,
      expPost: 0.0,
      haste: 1.4,
      hitCapPct: 8,
      expCapPct: 0,
      note: 'Careful Aim ile Int → AP kazanımı',
    }),
    makeWeight({
      wowClass: 'Hunter',
      spec: 'Survival',
      roleGroup: 'PHYSICAL_DPS',
      str: 0.75,
      agi: 2.7,
      int: 0.85,
      ap: 1.0,
      hitPre: 2.5,
      hitPost: 0.1,
      crit: 1.95,
      expPre: 1.6,
      expPost: 0.0,
      haste: 1.3,
      hitCapPct: 8,
      expCapPct: 6.5,
      note: 'Melee/hibrit rotasyonda Agi ve Exp öne çıkar',
    }),
    makeWeight({
      wowClass: 'Rogue',
      spec: 'Assassination',
      roleGroup: 'PHYSICAL_DPS',
      str: 1.05,
      agi: 2.05,
      ap: 1.0,
      hitPre: 2.75,
      hitPost: 0.95,
      crit: 1.8,
      expPre: 2.4,
      expPost: 0.15,
      haste: 1.65,
      hitCapPct: 8,
      expCapPct: 6.5,
      note: 'Poison + Seal Fate → Hit, Crit ve Haste',
    }),
    makeWeight({
      wowClass: 'Rogue',
      spec: 'Combat',
      roleGroup: 'PHYSICAL_DPS',
      str: 1.1,
      agi: 2.0,
      ap: 1.0,
      hitPre: 2.8,
      hitPost: 1.1,
      crit: 1.55,
      expPre: 2.5,
      expPost: 0.15,
      haste: 1.7,
      hitCapPct: 8,
      expCapPct: 6.5,
      note: 'Sürekli beyaz vuruş → Hit, Exp ve Haste',
    }),
    makeWeight({
      wowClass: 'Rogue',
      spec: 'Subtlety',
      roleGroup: 'PHYSICAL_DPS',
      str: 1.05,
      agi: 2.25,
      ap: 1.0,
      hitPre: 2.6,
      hitPost: 0.8,
      crit: 1.7,
      expPre: 2.35,
      expPost: 0.15,
      haste: 1.45,
      hitCapPct: 8,
      expCapPct: 6.5,
      note: 'Yüksek %Agi çarpanı ile Agi zirvede',
    }),
    makeWeight({
      wowClass: 'Shaman',
      spec: 'Enhancement',
      roleGroup: 'PHYSICAL_DPS',
      schools: ['nature', 'fire', 'frost'],
      str: 2.05,
      agi: 1.75,
      int: 1.15,
      ap: 1.0,
      sp: 0.75,
      hitPre: 2.65,
      hitPost: 0.9,
      crit: 1.75,
      expPre: 2.35,
      expPost: 0.15,
      haste: 1.6,
      hitCapPct: 8,
      expCapPct: 6.5,
      readyMinEp: 1350,
      warnMinEp: 945,
      note: 'Mental Dexterity (Int) + Maelstrom sinerjisi (Hibrit mail ölçeği)',
    }),
    makeWeight({
      wowClass: 'Druid',
      spec: 'Feral DPS',
      roleGroup: 'PHYSICAL_DPS',
      str: 2.35,
      agi: 2.25,
      ap: 1.0,
      hitPre: 2.45,
      hitPost: 0.1,
      crit: 1.8,
      expPre: 2.3,
      expPost: 0.1,
      haste: 1.25,
      hitCapPct: 8,
      expCapPct: 6.5,
      readyMinEp: 1350,
      warnMinEp: 945,
      note: 'Heart of the Wild Str ve Agi değerini büyütür (Feral ölçeği)',
    }),

    // === 2. CASTER DPS (9 Spec) — Baz: 1 SP = 1.00 (Gerçek Boss Spell Hit Cap = %17; talentlar ayrıca okunur!) ===
    makeWeight({
      wowClass: 'Mage',
      spec: 'Arcane',
      roleGroup: 'CASTER_DPS',
      schools: ['arcane'],
      sp: 1.0,
      hitPre: 1.35,
      hitPost: 0.0,
      crit: 0.7,
      haste: 1.05,
      int: 0.5,
      spirit: 0.25,
      hitCapPct: 17,
      note: 'Mana havuzu (Int) ve Haste kritik · Precision/Arcane Focus otomatik eklenir',
    }),
    makeWeight({
      wowClass: 'Mage',
      spec: 'Fire',
      roleGroup: 'CASTER_DPS',
      schools: ['fire'],
      sp: 1.0,
      hitPre: 1.35,
      hitPost: 0.0,
      crit: 0.9,
      haste: 0.85,
      int: 0.35,
      spirit: 0.15,
      hitCapPct: 17,
      note: 'Ignite nedeniyle Crit en yüksek ikincil stat · Precision otomatik eklenir',
    }),
    makeWeight({
      wowClass: 'Mage',
      spec: 'Frost',
      roleGroup: 'CASTER_DPS',
      schools: ['frost'],
      sp: 1.0,
      hitPre: 1.3,
      hitPost: 0.0,
      crit: 0.75,
      haste: 0.9,
      int: 0.35,
      spirit: 0.15,
      hitCapPct: 17,
      note: 'Precision (+%6) otomatik eklenir · dengeli SP → Hit → Haste',
    }),
    makeWeight({
      wowClass: 'Warlock',
      spec: 'Affliction',
      roleGroup: 'CASTER_DPS',
      schools: ['shadow'],
      sp: 1.0,
      hitPre: 1.35,
      hitPost: 0.0,
      crit: 0.55,
      haste: 0.95,
      int: 0.25,
      spirit: 0.05,
      stam: 0.2,
      hitCapPct: 17,
      note: 'Suppression (+%5) talentı Armory üzerinden otomatik eklenir',
    }),
    makeWeight({
      wowClass: 'Warlock',
      spec: 'Demonology',
      roleGroup: 'CASTER_DPS',
      schools: ['shadow', 'fire'],
      sp: 1.0,
      hitPre: 1.3,
      hitPost: 0.0,
      crit: 0.65,
      haste: 0.85,
      int: 0.3,
      spirit: 0.05,
      stam: 0.35,
      hitCapPct: 17,
      note: 'Pet ölçeklemesi için Stam/Int katkısı yüksek · Suppression otomatik eklenir',
    }),
    makeWeight({
      wowClass: 'Warlock',
      spec: 'Destruction',
      roleGroup: 'CASTER_DPS',
      schools: ['fire', 'shadow'],
      sp: 1.0,
      hitPre: 1.4,
      hitPost: 0.0,
      crit: 0.88,
      haste: 0.95,
      int: 0.3,
      spirit: 0.05,
      stam: 0.15,
      hitCapPct: 17,
      note: 'Ruin ile Crit ve Haste çok güçlü · Suppression otomatik eklenir',
    }),
    makeWeight({
      wowClass: 'Priest',
      spec: 'Shadow',
      roleGroup: 'CASTER_DPS',
      schools: ['shadow'],
      sp: 1.0,
      hitPre: 1.35,
      hitPost: 0.0,
      crit: 0.58,
      haste: 0.9,
      int: 0.3,
      spirit: 0.25,
      hitCapPct: 17,
      note: 'Shadow Focus talentı Armory üzerinden otomatik eklenir',
    }),
    makeWeight({
      wowClass: 'Shaman',
      spec: 'Elemental',
      roleGroup: 'CASTER_DPS',
      schools: ['nature', 'fire'],
      sp: 1.0,
      hitPre: 1.4,
      hitPost: 0.0,
      crit: 0.88,
      haste: 0.95,
      int: 0.35,
      spirit: 0.1,
      hitCapPct: 17,
      note: 'Elemental Precision / Nature\'s Guidance otomatik eklenir',
    }),
    makeWeight({
      wowClass: 'Druid',
      spec: 'Balance',
      roleGroup: 'CASTER_DPS',
      schools: ['arcane', 'nature'],
      sp: 1.0,
      hitPre: 1.35,
      hitPost: 0.0,
      crit: 0.85,
      haste: 0.9,
      int: 0.38,
      spirit: 0.2,
      hitCapPct: 17,
      note: 'Nature\'s Reach (+%4) talentı Armory üzerinden otomatik eklenir',
    }),

    // === 3. HEALER (5 Spec) — Baz: 1 Heal/SP = 1.00 ===
    makeWeight({
      wowClass: 'Paladin',
      spec: 'Holy',
      roleGroup: 'HEALER',
      heal: 1.0,
      sp: 0.95,
      int: 0.85,
      mp5: 1.6,
      spirit: 0.2,
      crit: 0.85,
      haste: 0.7,
      note: 'Illumination ile Crit = mana geri dönüşü',
    }),
    makeWeight({
      wowClass: 'Priest',
      spec: 'Holy',
      roleGroup: 'HEALER',
      heal: 1.0,
      sp: 0.95,
      int: 0.65,
      mp5: 1.5,
      spirit: 0.75,
      crit: 0.45,
      haste: 0.7,
      note: 'Spiritual Guidance + Meditation → Spirit çok değerli',
    }),
    makeWeight({
      wowClass: 'Priest',
      spec: 'Discipline',
      roleGroup: 'HEALER',
      heal: 1.0,
      sp: 0.95,
      int: 0.8,
      mp5: 1.45,
      spirit: 0.55,
      crit: 0.55,
      haste: 0.75,
      note: 'Kalkan/utility ve cast akıcılığı (Int + Haste)',
    }),
    makeWeight({
      wowClass: 'Shaman',
      spec: 'Restoration',
      roleGroup: 'HEALER',
      heal: 1.0,
      sp: 0.95,
      int: 0.7,
      mp5: 1.85,
      spirit: 0.2,
      crit: 0.5,
      haste: 0.85,
      note: 'Chain Heal için MP5 ve Haste öne çıkar',
    }),
    makeWeight({
      wowClass: 'Druid',
      spec: 'Restoration',
      roleGroup: 'HEALER',
      heal: 1.0,
      sp: 0.95,
      int: 0.65,
      mp5: 1.55,
      spirit: 0.75,
      crit: 0.4,
      haste: 0.75,
      note: 'HoT odaklı; Spirit & MP5 dengesi',
    }),

    // === 4. TANK (3 Spec) — Baz: 1 Stamina = 1.00 ===
    makeWeight({
      wowClass: 'Warrior',
      spec: 'Protection',
      roleGroup: 'TANK',
      stam: 1.0,
      defPre: 1.35,
      defPost: 0.45,
      armor: 0.12,
      avoid: 0.9,
      agi: 0.8,
      str: 0.65,
      ap: 0.3,
      hitPre: 1.1,
      hitPost: 0.1,
      expPre: 1.2,
      expPost: 0.25,
      blockValue: 0.55,
      hitCapPct: 8,
      expCapPct: 6.5,
      defCapSkill: 140,
      readyMinEp: 1950,
      warnMinEp: 1365,
      note: '440 Def (+140) cap + Plate/Kalkan Armor, Stam ve Threat',
    }),
    makeWeight({
      wowClass: 'Paladin',
      spec: 'Protection',
      roleGroup: 'TANK',
      schools: ['holy'],
      stam: 1.0,
      defPre: 1.35,
      defPost: 0.45,
      armor: 0.12,
      avoid: 0.9,
      agi: 0.5,
      str: 0.4,
      sp: 0.95,
      int: 0.55,
      hitPre: 0.9,
      hitPost: 0.1,
      expPre: 0.95,
      expPost: 0.2,
      blockValue: 0.6,
      hitCapPct: 8,
      expCapPct: 6.5,
      defCapSkill: 140,
      readyMinEp: 1850,
      warnMinEp: 1295,
      note: '440 Def (+140) cap + Consecration/Seal threat için SP kritik',
    }),
    makeWeight({
      wowClass: 'Druid',
      spec: 'Feral Tank',
      roleGroup: 'TANK',
      stam: 1.0,
      defPre: 1.25,
      defPost: 0.35,
      armor: 0.18,
      avoid: 0.85,
      agi: 1.25,
      str: 0.7,
      ap: 0.35,
      hitPre: 1.1,
      hitPost: 0.1,
      expPre: 1.25,
      expPost: 0.25,
      hitCapPct: 8,
      expCapPct: 6.5,
      defCapSkill: 140,
      readyMinEp: 1450,
      warnMinEp: 1015,
      note: '440 Def (+140) + Thick Hide Armor & Agi (Deri/kalkansız ölçek)',
    }),
  ]

  const record: Record<string, SpecStatWeights> = {}
  for (const w of list) {
    record[w.key] = w
  }
  return record
}

export function createDefaultTalentBonuses(): TalentBonusRule[] {
  return [
    {
      id: "Druid:Nature's Reach",
      wowClass: 'Druid',
      talentName: "Nature's Reach",
      treeName: 'Balance',
      kind: 'hit_all',
      perRankPct: 2,
      maxRank: 2,
      enabled: true,
      note: 'WoW: Forever Balance Tier 2 — tüm saldırı/büyülere +%4 Hit (Balance & Feral)',
    },
    {
      id: 'Warlock:Suppression',
      wowClass: 'Warlock',
      talentName: 'Suppression',
      treeName: 'Affliction',
      kind: 'hit_spell',
      perRankPct: 1,
      maxRank: 5,
      enabled: true,
      note: 'WoW: Forever Affliction — rank başı +%1 (maks. +%5) Hit',
    },
    {
      id: 'Mage:Precision',
      wowClass: 'Mage',
      talentName: 'Precision',
      treeName: 'Frost',
      kind: 'hit_spell',
      perRankPct: 2,
      maxRank: 3,
      enabled: true,
      note: 'WoW: Forever Frost — tüm büyülere rank başı +%2 (maks. +%6) Hit',
    },
    {
      id: 'Mage:Arcane Focus',
      wowClass: 'Mage',
      talentName: 'Arcane Focus',
      treeName: 'Arcane',
      kind: 'hit_spell',
      perRankPct: 2,
      maxRank: 5,
      specs: ['Arcane'],
      enabled: true,
      note: 'Yalnızca Arcane spec için Arcane Spell Hit',
    },
    {
      id: 'Mage:Elemental Precision',
      wowClass: 'Mage',
      talentName: 'Elemental Precision',
      treeName: 'Frost',
      kind: 'hit_spell',
      perRankPct: 2,
      maxRank: 3,
      specs: ['Fire', 'Frost'],
      enabled: true,
      note: 'Fire & Frost büyüleri için Spell Hit',
    },
    {
      id: 'Priest:Shadow Focus',
      wowClass: 'Priest',
      talentName: 'Shadow Focus',
      treeName: 'Shadow',
      kind: 'hit_spell',
      perRankPct: 2,
      maxRank: 5,
      specs: ['Shadow'],
      enabled: true,
      note: 'Yalnızca Shadow spec için Spell Hit',
    },
    {
      id: 'Shaman:Elemental Precision',
      wowClass: 'Shaman',
      talentName: 'Elemental Precision',
      treeName: 'Elemental Combat',
      kind: 'hit_spell',
      perRankPct: 2,
      maxRank: 3,
      specs: ['Elemental'],
      enabled: true,
      note: 'Elemental Shaman büyüleri için Spell Hit',
    },
    {
      id: "Shaman:Nature's Guidance",
      wowClass: 'Shaman',
      talentName: "Nature's Guidance",
      treeName: 'Restoration',
      kind: 'hit_all',
      perRankPct: 1,
      maxRank: 3,
      enabled: true,
      note: 'Melee ve Spell için genel Hit',
    },
    {
      id: 'Paladin:Precision',
      wowClass: 'Paladin',
      talentName: 'Precision',
      treeName: 'Protection',
      kind: 'hit_all',
      perRankPct: 1,
      maxRank: 3,
      enabled: true,
      note: 'WoW: Forever Protection — rank başı +%1 (maks. +%3) Hit',
    },
    {
      id: 'Rogue:Precision',
      wowClass: 'Rogue',
      talentName: 'Precision',
      treeName: 'Combat',
      kind: 'hit_all',
      perRankPct: 1,
      maxRank: 3,
      enabled: true,
      note: 'WoW: Forever Combat — rank başı +%1 (maks. +%3) Hit',
    },
    {
      id: 'Rogue:Weapon Expertise',
      wowClass: 'Rogue',
      talentName: 'Weapon Expertise',
      treeName: 'Combat',
      kind: 'expertise',
      perRankPct: 1,
      maxRank: 2,
      enabled: true,
      note: 'WoW: Forever Combat — Dodge/Parry azaltma (+%2 Expertise)',
    },
    {
      id: 'Warrior:Precision',
      wowClass: 'Warrior',
      talentName: 'Precision',
      treeName: 'Fury',
      kind: 'hit_all',
      perRankPct: 1,
      maxRank: 3,
      enabled: true,
      note: 'Warrior genel Hit talenti',
    },
    {
      id: 'Hunter:Surefooted',
      wowClass: 'Hunter',
      talentName: 'Surefooted',
      treeName: 'Survival',
      kind: 'hit_all',
      perRankPct: 1,
      maxRank: 3,
      enabled: true,
      note: 'Hunter Survival Hit talenti',
    },
  ]
}

export function createDefaultReadinessRules(): ReadinessRules {
  return {
    phaseId: 'phase1',
    phaseLabel: 'Faz 1',
    minLevel: 60,
    spellHitCapPct: 17,
    requiredEnchantSlots: ['weapon', 'chest', 'hand', 'back', 'wrist', 'foot', 'head', 'leg', 'offhand'],
    maxMissingEnchantsForReady: 0,
    maxMissingEnchantsForWarn: 3,
    hitMissingTolerancePct: 1.0,
    expMissingTolerancePct: 1.5,
    overcapWarnTolerancePct: 1.5,
    warnOnUncommonSlots: false,
    scoring: {
      gearMaxPoints: 650,
      capMaxPoints: 200,
      enchantMaxPoints: 150,
      readyMinScore: 700,
      warnMinScore: 500,
    },
    roleThresholds: {
      PHYSICAL_DPS: { readyMinEp: 1600, warnMinEp: 1120 },
      CASTER_DPS: { readyMinEp: 550, warnMinEp: 385 },
      HEALER: { readyMinEp: 950, warnMinEp: 665 },
      TANK: { readyMinEp: 1900, warnMinEp: 1330 },
    },
  }
}

export function createDefaultReadinessConfig(): ReadinessConfig {
  return {
    version: 6,
    weights: createDefaultSpecWeights(),
    talentBonuses: createDefaultTalentBonuses(),
    rules: createDefaultReadinessRules(),
    auditLog: [],
  }
}

/** Applies a built-in Raid Phase preset (scaling all spec BiS EP ceilings from Phase 1 baselines) */
export function applyPhasePresetToConfig(
  config: ReadinessConfig,
  presetId: Exclude<ReadinessPhaseId, 'custom'>,
): ReadinessConfig {
  const preset = READINESS_PHASE_PRESETS.find((p) => p.id === presetId) || READINESS_PHASE_PRESETS[0]
  const phase1Weights = createDefaultSpecWeights()
  const phase1Rules = createDefaultReadinessRules()
  const round25 = (n: number) => Math.max(100, Math.round(n / 25) * 25)

  const nextWeights: Record<string, SpecStatWeights> = {}
  for (const [k, w] of Object.entries(config.weights)) {
    const base = phase1Weights[k]?.readyMinEp ?? w.readyMinEp
    const scaled = round25(base * preset.epMultiplierFromPhase1)
    nextWeights[k] = {
      ...w,
      readyMinEp: scaled,
      warnMinEp: Math.round(scaled * 0.7),
    }
  }

  const nextRoleThresholds: Record<ReadinessRoleGroup, RoleEpThresholds> = {
    PHYSICAL_DPS: {
      readyMinEp: round25(phase1Rules.roleThresholds.PHYSICAL_DPS.readyMinEp * preset.epMultiplierFromPhase1),
      warnMinEp: Math.round(
        round25(phase1Rules.roleThresholds.PHYSICAL_DPS.readyMinEp * preset.epMultiplierFromPhase1) * 0.7,
      ),
    },
    CASTER_DPS: {
      readyMinEp: round25(phase1Rules.roleThresholds.CASTER_DPS.readyMinEp * preset.epMultiplierFromPhase1),
      warnMinEp: Math.round(
        round25(phase1Rules.roleThresholds.CASTER_DPS.readyMinEp * preset.epMultiplierFromPhase1) * 0.7,
      ),
    },
    HEALER: {
      readyMinEp: round25(phase1Rules.roleThresholds.HEALER.readyMinEp * preset.epMultiplierFromPhase1),
      warnMinEp: Math.round(
        round25(phase1Rules.roleThresholds.HEALER.readyMinEp * preset.epMultiplierFromPhase1) * 0.7,
      ),
    },
    TANK: {
      readyMinEp: round25(phase1Rules.roleThresholds.TANK.readyMinEp * preset.epMultiplierFromPhase1),
      warnMinEp: Math.round(
        round25(phase1Rules.roleThresholds.TANK.readyMinEp * preset.epMultiplierFromPhase1) * 0.7,
      ),
    },
  }

  return {
    ...config,
    weights: nextWeights,
    rules: {
      ...config.rules,
      phaseId: preset.id,
      phaseLabel: preset.label,
      requiredEnchantSlots: [...preset.requiredEnchantSlots],
      roleThresholds: nextRoleThresholds,
      scoring: {
        ...config.rules.scoring,
        readyMinScore: preset.readyMinScore,
        warnMinScore: preset.warnMinScore,
      },
    },
  }
}

/** Scales every spec's Phase BiS EP ceiling by a percentage (e.g. +10 or -10) */
export function scaleAllSpecCeilings(config: ReadinessConfig, percentDelta: number): ReadinessConfig {
  const factor = Math.max(0.5, 1 + percentDelta / 100)
  const round25 = (n: number) => Math.max(100, Math.round(n / 25) * 25)
  const nextWeights: Record<string, SpecStatWeights> = {}
  for (const [k, w] of Object.entries(config.weights)) {
    const scaled = round25(w.readyMinEp * factor)
    nextWeights[k] = { ...w, readyMinEp: scaled, warnMinEp: Math.round(scaled * 0.7) }
  }
  const nextRoleThresholds = { ...config.rules.roleThresholds }
  for (const rg of ['PHYSICAL_DPS', 'CASTER_DPS', 'HEALER', 'TANK'] as ReadinessRoleGroup[]) {
    const scaled = round25(nextRoleThresholds[rg].readyMinEp * factor)
    nextRoleThresholds[rg] = { readyMinEp: scaled, warnMinEp: Math.round(scaled * 0.7) }
  }
  return {
    ...config,
    weights: nextWeights,
    rules: {
      ...config.rules,
      phaseId: 'custom',
      roleThresholds: nextRoleThresholds,
    },
  }
}

export function createDefaultRaidReadinessState(): StoredRaidReadinessState {
  return {
    config: createDefaultReadinessConfig(),
    snapshots: {},
    lastFullScanAt: null,
    lastFullScanBy: null,
    lastFullScanSource: null,
  }
}

function clampNum(val: unknown, fallback: number, min = 0, max = 5000): number {
  const n = typeof val === 'number' ? val : Number(val)
  if (!Number.isFinite(n)) return fallback
  return Math.max(min, Math.min(max, Math.round(n * 1000) / 1000))
}

export function normalizeReadinessConfig(raw?: Partial<ReadinessConfig> | null): ReadinessConfig {
  const defaults = createDefaultReadinessConfig()
  if (!raw || typeof raw !== 'object') return defaults

  const incomingVersion = typeof raw.version === 'number' ? raw.version : 1
  const weights: Record<string, SpecStatWeights> = {}
  const incomingWeights = raw.weights && typeof raw.weights === 'object' ? raw.weights : {}
  for (const [key, def] of Object.entries(defaults.weights)) {
    const inc = incomingWeights[key]
    if (!inc || typeof inc !== 'object') {
      weights[key] = { ...def }
      continue
    }
    const isV1FeralTank = incomingVersion < 2 && key === 'Druid:Feral Tank' && (inc.defCapSkill ?? 0) === 0
    const isPreV5Migration = incomingVersion < 5
    const isPreV6CasterHit = incomingVersion < 6 && def.roleGroup === 'CASTER_DPS'
    const readyMinEp = isPreV5Migration
      ? def.readyMinEp
      : Math.round(clampNum(inc.readyMinEp, def.readyMinEp, 50, 15000))
    const warnMinEp = isPreV5Migration
      ? def.warnMinEp
      : Math.round(clampNum(inc.warnMinEp, def.warnMinEp, 0, Math.max(0, readyMinEp)))
    weights[key] = {
      ...def,
      str: clampNum(inc.str, def.str, 0, 20),
      agi: clampNum(inc.agi, def.agi, 0, 20),
      int: clampNum(inc.int, def.int, 0, 20),
      stam: clampNum(inc.stam, def.stam, 0, 20),
      spirit: clampNum(inc.spirit, def.spirit, 0, 20),
      ap: clampNum(inc.ap, def.ap, 0, 20),
      sp: clampNum(inc.sp, def.sp, 0, 20),
      heal: clampNum(inc.heal, def.heal, 0, 20),
      mp5: clampNum(inc.mp5, def.mp5, 0, 20),
      hitPre: clampNum(inc.hitPre, def.hitPre, 0, 20),
      hitPost: clampNum(inc.hitPost, def.hitPost, 0, 20),
      crit: clampNum(inc.crit, def.crit, 0, 20),
      haste: clampNum(inc.haste, def.haste, 0, 20),
      expPre: clampNum(inc.expPre, def.expPre, 0, 20),
      expPost: clampNum(inc.expPost, def.expPost, 0, 20),
      defPre: isV1FeralTank ? def.defPre : clampNum(inc.defPre, def.defPre, 0, 20),
      defPost: isV1FeralTank ? def.defPost : clampNum(inc.defPost, def.defPost, 0, 20),
      armor: clampNum(inc.armor, def.armor, 0, 10),
      blockValue: clampNum(inc.blockValue, def.blockValue, 0, 20),
      avoid: clampNum(inc.avoid, def.avoid, 0, 20),
      hitCapPct: isPreV6CasterHit ? def.hitCapPct : clampNum(inc.hitCapPct, def.hitCapPct, 0, 25),
      expCapPct: clampNum(inc.expCapPct, def.expCapPct, 0, 20),
      defCapSkill: isV1FeralTank ? def.defCapSkill : clampNum(inc.defCapSkill, def.defCapSkill, 0, 200),
      readyMinEp,
      warnMinEp,
      note: typeof inc.note === 'string' && inc.note.trim() ? inc.note.trim().slice(0, 160) : def.note,
    }
  }

  const validSlotSet = new Set<string>(ENCHANTABLE_SLOTS.map((s) => s.key))
  const isPreV5 = incomingVersion < 5
  const incRules = raw.rules && typeof raw.rules === 'object' ? raw.rules : ({} as Partial<ReadinessRules>)
  const requiredEnchantSlots =
    isPreV5 || !Array.isArray(incRules.requiredEnchantSlots)
      ? defaults.rules.requiredEnchantSlots
      : (incRules.requiredEnchantSlots.filter((s) => validSlotSet.has(String(s))) as EnchantableSlotKey[])

  const roleThresholds = { ...defaults.rules.roleThresholds }
  if (!isPreV5 && incRules.roleThresholds && typeof incRules.roleThresholds === 'object') {
    for (const rg of ['PHYSICAL_DPS', 'CASTER_DPS', 'HEALER', 'TANK'] as ReadinessRoleGroup[]) {
      const incT = incRules.roleThresholds[rg]
      if (incT && typeof incT === 'object') {
        const readyMinEp = Math.round(clampNum(incT.readyMinEp, roleThresholds[rg].readyMinEp, 50, 15000))
        const warnMinEp = Math.round(
          clampNum(incT.warnMinEp, roleThresholds[rg].warnMinEp, 0, Math.max(0, readyMinEp)),
        )
        roleThresholds[rg] = { readyMinEp, warnMinEp }
      }
    }
  }

  const incScoring =
    incRules.scoring && typeof incRules.scoring === 'object' ? incRules.scoring : ({} as Partial<ScoringWeights>)
  const gearMaxPoints = Math.round(clampNum(incScoring.gearMaxPoints, defaults.rules.scoring.gearMaxPoints, 100, 900))
  const capMaxPoints = Math.round(clampNum(incScoring.capMaxPoints, defaults.rules.scoring.capMaxPoints, 0, 500))
  const enchantMaxPoints = Math.round(
    clampNum(incScoring.enchantMaxPoints, defaults.rules.scoring.enchantMaxPoints, 0, 500),
  )
  const totalMax = Math.max(100, gearMaxPoints + capMaxPoints + enchantMaxPoints)
  const readyMinScore = isPreV5
    ? defaults.rules.scoring.readyMinScore
    : Math.round(clampNum(incScoring.readyMinScore, defaults.rules.scoring.readyMinScore, 100, totalMax))
  const warnMinScore = isPreV5
    ? defaults.rules.scoring.warnMinScore
    : Math.round(clampNum(incScoring.warnMinScore, defaults.rules.scoring.warnMinScore, 0, readyMinScore))

  const validPhaseIds = new Set<ReadinessPhaseId>(['phase1', 'phase2', 'phase3', 'phase4', 'custom'])
  const phaseId: ReadinessPhaseId =
    !isPreV5 && typeof incRules.phaseId === 'string' && validPhaseIds.has(incRules.phaseId as ReadinessPhaseId)
      ? (incRules.phaseId as ReadinessPhaseId)
      : defaults.rules.phaseId
  const phaseLabel =
    !isPreV5 && typeof incRules.phaseLabel === 'string' && incRules.phaseLabel.trim()
      ? incRules.phaseLabel.trim().slice(0, 60)
      : defaults.rules.phaseLabel

  const rules: ReadinessRules = {
    phaseId,
    phaseLabel,
    minLevel: Math.round(clampNum(incRules.minLevel, defaults.rules.minLevel, 1, 60)),
    spellHitCapPct: clampNum(incRules.spellHitCapPct, defaults.rules.spellHitCapPct, 10, 25),
    requiredEnchantSlots,
    maxMissingEnchantsForReady: Math.round(
      clampNum(incRules.maxMissingEnchantsForReady, defaults.rules.maxMissingEnchantsForReady, 0, 10),
    ),
    maxMissingEnchantsForWarn: Math.round(
      clampNum(incRules.maxMissingEnchantsForWarn, defaults.rules.maxMissingEnchantsForWarn, 0, 10),
    ),
    hitMissingTolerancePct: clampNum(incRules.hitMissingTolerancePct, defaults.rules.hitMissingTolerancePct, 0, 10),
    expMissingTolerancePct: clampNum(incRules.expMissingTolerancePct, defaults.rules.expMissingTolerancePct, 0, 10),
    overcapWarnTolerancePct: clampNum(
      incRules.overcapWarnTolerancePct,
      defaults.rules.overcapWarnTolerancePct,
      0.5,
      10,
    ),
    warnOnUncommonSlots:
      isPreV5
        ? false
        : typeof incRules.warnOnUncommonSlots === 'boolean'
          ? incRules.warnOnUncommonSlots
          : defaults.rules.warnOnUncommonSlots,
    scoring: {
      gearMaxPoints,
      capMaxPoints,
      enchantMaxPoints,
      readyMinScore,
      warnMinScore,
    },
    roleThresholds,
  }

  // Merge Officer-edited talent bonus rules with defaults (preserving any edits on v6+)
  const incTalents = Array.isArray(raw.talentBonuses) ? raw.talentBonuses : []
  const incTalentMap = new Map<string, Partial<TalentBonusRule>>()
  for (const t of incTalents) {
    if (t && typeof t === 'object' && typeof t.id === 'string') incTalentMap.set(t.id, t)
  }
  const talentBonuses: TalentBonusRule[] = defaults.talentBonuses.map((def) => {
    const inc = incTalentMap.get(def.id)
    if (!inc || incomingVersion < 6) return { ...def }
    return {
      ...def,
      perRankPct: clampNum(inc.perRankPct, def.perRankPct, 0, 10),
      maxRank: Math.round(clampNum(inc.maxRank, def.maxRank, 1, 10)),
      enabled: typeof inc.enabled === 'boolean' ? inc.enabled : def.enabled,
      note: typeof inc.note === 'string' && inc.note.trim() ? inc.note.trim().slice(0, 160) : def.note,
    }
  })

  const auditLog: ReadinessAuditEntry[] = Array.isArray(raw.auditLog)
    ? raw.auditLog
        .filter((e) => e && typeof e === 'object' && typeof e.by === 'string' && typeof e.at === 'string')
        .slice(0, 30)
        .map((e) => ({
          at: e.at,
          by: e.by,
          summary: typeof e.summary === 'string' ? e.summary.slice(0, 200) : 'Matris güncellendi',
        }))
    : []

  return {
    version: 6,
    weights,
    talentBonuses,
    rules,
    updatedAt: typeof raw.updatedAt === 'string' ? raw.updatedAt : undefined,
    updatedBy: typeof raw.updatedBy === 'string' ? raw.updatedBy : undefined,
    auditLog,
  }
}

export function normalizeRaidReadinessState(
  raw?: Partial<StoredRaidReadinessState> | null,
): StoredRaidReadinessState {
  if (!raw || typeof raw !== 'object') return createDefaultRaidReadinessState()
  return {
    config: normalizeReadinessConfig(raw.config),
    snapshots: raw.snapshots && typeof raw.snapshots === 'object' ? { ...raw.snapshots } : {},
    lastFullScanAt: typeof raw.lastFullScanAt === 'string' ? raw.lastFullScanAt : null,
    lastFullScanBy: typeof raw.lastFullScanBy === 'string' ? raw.lastFullScanBy : null,
    lastFullScanSource:
      raw.lastFullScanSource === 'cron' || raw.lastFullScanSource === 'manual'
        ? raw.lastFullScanSource
        : null,
  }
}

export function resolveSpecWeights(
  config: ReadinessConfig,
  wowClass: WowClass,
  spec: string,
): SpecStatWeights {
  const exactKey = specWeightKey(wowClass, spec)
  if (config.weights[exactKey]) return config.weights[exactKey]

  const clean = spec.trim().toLowerCase()
  const classEntries = Object.values(config.weights).filter((w) => w.wowClass === wowClass)
  const fuzzy = classEntries.find(
    (w) => w.spec.toLowerCase() === clean || w.spec.toLowerCase().includes(clean) || clean.includes(w.spec.toLowerCase()),
  )
  if (fuzzy) return fuzzy

  // Map Feral aliases
  if (wowClass === 'Druid' && clean.includes('feral')) {
    const target = clean.includes('tank') || clean.includes('bear') ? 'Feral Tank' : 'Feral DPS'
    if (config.weights[specWeightKey('Druid', target)]) {
      return config.weights[specWeightKey('Druid', target)]
    }
  }

  const firstSpec = CLASS_SPECS[wowClass]?.[0]?.label
  if (firstSpec && config.weights[specWeightKey(wowClass, firstSpec)]) {
    return config.weights[specWeightKey(wowClass, firstSpec)]
  }
  return classEntries[0] || Object.values(config.weights)[0]
}

function isTwoHandWeapon(item?: ParsedArmoryGearItem | null): boolean {
  if (!item?.inventoryType) return false
  const t = item.inventoryType.toUpperCase()
  return t === 'TWOHWEAPON' || t === 'TWO_HAND' || t === '2HWEAPON'
}

function isEnchantableOffhand(item?: ParsedArmoryGearItem | null): boolean {
  if (!item) return false
  const t = (item.inventoryType || '').toUpperCase()
  // Shields and Offhand Weapons can be enchanted; caster "Held in Off-hand" (HOLDABLE) cannot be enchanted in Classic/Forever
  return t === 'SHIELD' || t === 'WEAPON' || t === 'WEAPONOFFHAND' || t === 'ONEHAND'
}

function hasRangedSlotExpected(wowClass: WowClass): boolean {
  // All classes in Classic/Forever have a ranged/wand/relic slot (Hunter bow, War/Rog bow/thrown, Caster wand, Pal/Sha/Druid relic)
  return Boolean(wowClass)
}

function effectiveSpellPowerForSpec(stats: GearItemStats, weights: SpecStatWeights): number {
  let sp = stats.sp || 0
  if (stats.schoolSp && weights.schools && weights.schools.length > 0) {
    let bestSchool = 0
    for (const sc of weights.schools) {
      const val = stats.schoolSp[sc] || 0
      if (val > bestSchool) bestSchool = val
    }
    sp += bestSchool
  }
  return sp
}

function effectiveApForSpec(stats: GearItemStats, weights: SpecStatWeights): number {
  const baseAp = stats.ap || 0
  const rangedAp = stats.rangedAp || 0
  if (weights.wowClass === 'Hunter') {
    return baseAp + rangedAp
  }
  return baseAp
}

function calculateItemBaseEp(
  stats: GearItemStats,
  weights: SpecStatWeights,
): number {
  const sp = effectiveSpellPowerForSpec(stats, weights)
  const ap = effectiveApForSpec(stats, weights)
  const heal = stats.heal || 0

  // Avoid double counting generic SP + Heal on healers if both are present separately:
  // In Forever, pure Spell Power items have `sp`, pure Healing items have `heal`.
  const ep =
    (stats.str || 0) * weights.str +
    (stats.agi || 0) * weights.agi +
    (stats.int || 0) * weights.int +
    (stats.stam || 0) * weights.stam +
    (stats.spirit || 0) * weights.spirit +
    ap * weights.ap +
    sp * weights.sp +
    heal * weights.heal +
    (stats.mp5 || 0) * weights.mp5 +
    (stats.critRating || 0) * weights.crit +
    (stats.hasteRating || 0) * weights.haste +
    (stats.armor || 0) * weights.armor +
    (stats.avoidRating || 0) * weights.avoid +
    (stats.blockValue || 0) * weights.blockValue

  return ep
}

function talentKindAppliesToRole(kind: TalentBonusKind, roleGroup: ReadinessRoleGroup): boolean {
  if (kind === 'hit_all') return roleGroup === 'PHYSICAL_DPS' || roleGroup === 'CASTER_DPS' || roleGroup === 'TANK'
  if (kind === 'hit_spell') return roleGroup === 'CASTER_DPS'
  if (kind === 'hit_physical') return roleGroup === 'PHYSICAL_DPS' || roleGroup === 'TANK'
  if (kind === 'expertise') return roleGroup === 'PHYSICAL_DPS' || roleGroup === 'TANK'
  return false
}

/**
 * Computes hidden talent-derived Hit & Expertise percentages from Armory spent talents.
 * Uses Officer-configurable `config.talentBonuses` rules first, then falls back to safe tooltip parsing
 * for unlisted WoW: Forever passive talents — with zero double-counting against pure gear Hit/Exp.
 */
function computeTalentBonusesForCharacter(
  talents: StoredTalentRank[] | undefined,
  wowClass: WowClass,
  spec: string,
  roleGroup: ReadinessRoleGroup,
  rules: TalentBonusRule[],
): { hitPercent: number; expPercent: number; hitSources: TalentBonusSource[]; expSources: TalentBonusSource[] } {
  if (!Array.isArray(talents) || talents.length === 0 || roleGroup === 'HEALER') {
    return { hitPercent: 0, expPercent: 0, hitSources: [], expSources: [] }
  }

  const specClean = spec.trim().toLowerCase()
  const classRules = (rules || []).filter((r) => r.wowClass === wowClass)
  const matchedTalentNames = new Set<string>()
  let hitPercent = 0
  let expPercent = 0
  const hitSources: TalentBonusSource[] = []
  const expSources: TalentBonusSource[] = []

  for (const t of talents) {
    const rank = typeof t?.rank === 'number' ? t.rank : 0
    const nameClean = (t?.name || '').trim().toLowerCase()
    if (rank <= 0 || !nameClean) continue

    const rule = classRules.find((r) => r.talentName.trim().toLowerCase() === nameClean)
    if (rule) {
      matchedTalentNames.add(nameClean)
      if (!rule.enabled) continue
      if (!talentKindAppliesToRole(rule.kind, roleGroup)) continue
      if (rule.specs && rule.specs.length > 0) {
        const specOk = rule.specs.some((sp) => specClean.includes(sp.trim().toLowerCase()))
        if (!specOk) continue
      }
      const effRank = Math.min(rank, rule.maxRank)
      const pct = Math.round(effRank * rule.perRankPct * 10) / 10
      if (pct <= 0) continue
      if (rule.kind === 'expertise') {
        expPercent = Math.round((expPercent + pct) * 10) / 10
        expSources.push({ name: t.name, rank: effRank, stat: 'exp', percent: pct })
      } else {
        hitPercent = Math.round((hitPercent + pct) * 10) / 10
        hitSources.push({ name: t.name, rank: effRank, stat: 'hit', percent: pct })
      }
      continue
    }

    // Fallback: parse unlisted passive Hit / Expertise tooltip lines safely (skipping already-matched rules)
    const desc = (t.description || '').trim()
    if (!desc || matchedTalentNames.has(nameClean)) continue

    const spellHitMatch = desc.match(/(?:improves|increases)\s+your\s+chance\s+to\s+hit\s+with\s+(?:all\s+)?spells\s+by\s+(\d+(?:\.\d+)?)%/i)
    if (spellHitMatch) {
      if (roleGroup === 'CASTER_DPS') {
        const pct = Number(spellHitMatch[1])
        if (Number.isFinite(pct) && pct > 0 && pct <= 15) {
          hitPercent = Math.round((hitPercent + pct) * 10) / 10
          hitSources.push({ name: t.name, rank, stat: 'hit', percent: pct })
        }
      }
      continue
    }

    const genHitMatch = desc.match(/(?:improves|increases)\s+your\s+chance\s+to\s+hit\s+by\s+(\d+(?:\.\d+)?)%/i)
    if (genHitMatch) {
      const pct = Number(genHitMatch[1])
      if (Number.isFinite(pct) && pct > 0 && pct <= 15) {
        hitPercent = Math.round((hitPercent + pct) * 10) / 10
        hitSources.push({ name: t.name, rank, stat: 'hit', percent: pct })
      }
      continue
    }

    const expMatch = desc.match(/reduces\s+the\s+chance\s+for\s+your\s+attacks\s+to\s+be\s+dodged\s+or\s+parried\s+by\s+(\d+(?:\.\d+)?)%/i)
    if (expMatch && (roleGroup === 'PHYSICAL_DPS' || roleGroup === 'TANK')) {
      const pct = Number(expMatch[1])
      if (Number.isFinite(pct) && pct > 0 && pct <= 10) {
        expPercent = Math.round((expPercent + pct) * 10) / 10
        expSources.push({ name: t.name, rank, stat: 'exp', percent: pct })
      }
    }
  }

  return { hitPercent, expPercent, hitSources, expSources }
}

export function evaluateCharacterReadiness(input: {
  username: string
  characterName: string
  slug: string
  armoryUrl: string
  wowClass: WowClass
  spec: string
  offSpec?: string | null
  level?: number | null
  snapshot: StoredReadinessSnapshot | null
  config: ReadinessConfig
}): EvaluatedReadinessRow {
  const { username, characterName, slug, armoryUrl, wowClass, spec, offSpec, snapshot, config } = input
  const weights = resolveSpecWeights(config, wowClass, spec)
  const rules = config.rules
  const roleFallback = rules.roleThresholds[weights.roleGroup]
  const thresholds: RoleEpThresholds = {
    readyMinEp: weights.readyMinEp > 0 ? weights.readyMinEp : roleFallback.readyMinEp,
    warnMinEp: weights.warnMinEp >= 0 ? weights.warnMinEp : roleFallback.warnMinEp,
  }

  if (!snapshot || !snapshot.found) {
    const sc = rules.scoring
    const totalMax = sc.gearMaxPoints + sc.capMaxPoints + sc.enchantMaxPoints
    return {
      username,
      characterName,
      slug,
      armoryUrl,
      avatarUrl: snapshot?.avatarUrl || null,
      wowClass,
      spec,
      offSpec: offSpec || null,
      roleGroup: weights.roleGroup,
      level: input.level ?? snapshot?.level ?? null,
      armoryActiveSpec: snapshot?.armoryActiveSpec || null,
      specMismatch: false,
      scannedAt: snapshot?.scannedAt || null,
      armoryLastUpdated: snapshot?.armoryLastUpdated || null,
      status: 'UNSCANNED',
      normalizedEp: 0,
      normalizedWarnTarget: sc.warnMinScore,
      scoreBreakdown: {
        gearScore: 0,
        gearMax: sc.gearMaxPoints,
        capScore: 0,
        capMax: sc.capMaxPoints,
        capDetail: 'Taranmadı',
        enchantScore: 0,
        enchantMax: sc.enchantMaxPoints,
        totalScore: 0,
        totalMax,
      },
      epScore: 0,
      epReadyTarget: thresholds.readyMinEp,
      epWarnTarget: thresholds.warnMinEp,
      epPercentOfTarget: 0,
      avgItemLevel: null,
      avgReqLevel: null,
      qualityCounts: { legendary: 0, epic: 0, rare: 0, uncommon: 0, common: 0 },
      emptySlotCount: 0,
      totals: {
        str: 0, agi: 0, int: 0, stam: 0, spirit: 0,
        ap: 0, sp: 0, heal: 0, mp5: 0,
        hitRating: 0, critRating: 0, hasteRating: 0, expRating: 0, defRating: 0, avoidRating: 0,
        armor: 0, blockValue: 0,
      },
      hit: {
        rating: 0,
        gearPercent: 0,
        talentPercent: 0,
        percent: 0,
        capPercent: weights.hitCapPct,
        diffPercent: -weights.hitCapPct,
        estimatedDpsLossPct: 0,
        talentSources: [],
        status: weights.hitCapPct > 0 ? 'missing' : 'na',
      },
      expertise: {
        rating: 0,
        gearPercent: 0,
        talentPercent: 0,
        percent: 0,
        capPercent: weights.expCapPct,
        diffPercent: -weights.expCapPct,
        talentSources: [],
        status: weights.expCapPct > 0 ? 'missing' : 'na',
      },
      defense: {
        rating: 0,
        bonusSkill: 0,
        capSkill: weights.defCapSkill,
        status: weights.defCapSkill > 0 ? 'missing' : 'na',
      },
      enchants: { requiredCount: 0, presentCount: 0, missingCount: 0, missingSlots: [] },
      flags: [],
      quickTip: 'Henüz Armory ekipman taraması yapılmadı.',
      slots: [],
      statSummary: null,
    }
  }

  const level = snapshot.level ?? input.level ?? null
  const mainWeapon = snapshot.gear.weapon || null
  const usingTwoHand = isTwoHandWeapon(mainWeapon)
  const reqEnchantSet = new Set<EnchantableSlotKey>(rules.requiredEnchantSlots)

  const totals = {
    str: 0,
    agi: 0,
    int: 0,
    stam: 0,
    spirit: 0,
    ap: 0,
    sp: 0,
    heal: 0,
    mp5: 0,
    hitRating: 0,
    critRating: 0,
    hasteRating: 0,
    expRating: 0,
    defRating: 0,
    avoidRating: 0,
    armor: 0,
    blockValue: 0,
  }

  const qualityCounts = { legendary: 0, epic: 0, rare: 0, uncommon: 0, common: 0 }
  const itemLevels: number[] = []
  const reqLevels: number[] = []
  const missingEnchantSlots: Array<{ slot: EnchantableSlotKey; label: string; itemName: string }> = []
  let requiredEnchantCount = 0
  let presentEnchantCount = 0
  let emptySlotCount = 0
  let nonCapEp = 0

  const allCombatSlots = Object.keys(COMBAT_SLOT_LABELS) as CombatSlotKey[]
  const slots: EvaluatedSlotDetail[] = []

  for (const slot of allCombatSlots) {
    const item = snapshot.gear[slot] || null

    if (slot === 'offhand' && usingTwoHand && !item) {
      // 2H weapon legitimately occupies offhand — skip as not empty
      continue
    }

    if (!item) {
      if (slot === 'ranged' && !hasRangedSlotExpected(wowClass)) continue
      emptySlotCount += 1
      slots.push({
        slot,
        slotLabel: COMBAT_SLOT_LABELS[slot],
        item: null,
        epContribution: 0,
        enchantRequired: false,
        hasPermanentEnchant: false,
        enchantText: null,
        isEmptyViolation: true,
        isLowQuality: false,
      })
      continue
    }

    // Quality counters
    if (item.quality === 'LEGENDARY') qualityCounts.legendary += 1
    else if (item.quality === 'EPIC') qualityCounts.epic += 1
    else if (item.quality === 'RARE') qualityCounts.rare += 1
    else if (item.quality === 'UNCOMMON') qualityCounts.uncommon += 1
    else qualityCounts.common += 1

    if (typeof item.itemLevel === 'number' && item.itemLevel > 0) itemLevels.push(item.itemLevel)
    if (typeof item.reqLevel === 'number' && item.reqLevel > 0) reqLevels.push(item.reqLevel)

    const st = item.stats || {}
    const sp = effectiveSpellPowerForSpec(st, weights)
    const ap = effectiveApForSpec(st, weights)
    const itemArmor = (item.armor || 0) + (st.armor || 0)

    totals.str += st.str || 0
    totals.agi += st.agi || 0
    totals.int += st.int || 0
    totals.stam += st.stam || 0
    totals.spirit += st.spirit || 0
    totals.ap += ap
    totals.sp += sp
    totals.heal += st.heal || 0
    totals.mp5 += st.mp5 || 0
    totals.hitRating += st.hitRating || 0
    totals.critRating += st.critRating || 0
    totals.hasteRating += st.hasteRating || 0
    totals.expRating += st.expRating || 0
    totals.defRating += st.defRating || 0
    totals.avoidRating += st.avoidRating || 0
    totals.armor += itemArmor
    totals.blockValue += st.blockValue || 0

    const itemBaseEp = calculateItemBaseEp({ ...st, armor: itemArmor }, weights)

    // Physical Weapon DPS contribution (ensures proc/high-DPS weapons like Blackblade of Shahram are valued properly)
    let weaponDpsEp = 0
    if (weights.roleGroup === 'PHYSICAL_DPS' && typeof item.weaponDps === 'number' && item.weaponDps > 0) {
      if (weights.wowClass === 'Hunter') {
        if (slot === 'ranged') weaponDpsEp = Math.round(item.weaponDps * 6.0)
      } else if (slot === 'weapon') {
        weaponDpsEp = Math.round(item.weaponDps * 6.0)
      } else if (slot === 'offhand') {
        weaponDpsEp = Math.round(item.weaponDps * 2.0)
      }
    }

    // Smart iLvL + Quality floor ONLY for Trinkets, Class Relics (Libram/Totem/Idol), and proc-effect Weapons
    // (Armor/Ring/Neck/Cloak remain pure stat-based so wrong-stat high-iLvL gear can never inflate EP!)
    const isTrinketSlot = slot === 'leftTrinket' || slot === 'rightTrinket'
    const isClassRelicSlot =
      slot === 'ranged' &&
      (wowClass === 'Paladin' ||
        wowClass === 'Shaman' ||
        wowClass === 'Druid' ||
        (item.inventoryType || '').toUpperCase() === 'RELIC')
    const isEffectWeapon = slot === 'weapon' && Boolean(item.hasSpecialEffect)

    const preCapSlotStatsEp =
      itemBaseEp +
      weaponDpsEp +
      (st.hitRating || 0) * weights.hitPre +
      (st.expRating || 0) * weights.expPre +
      (st.defRating || 0) * weights.defPre

    let effectFloorBonusEp = 0
    if (isTrinketSlot || isClassRelicSlot || isEffectWeapon) {
      const lvl = item.itemLevel ?? item.reqLevel ?? 55
      const lvlFactor = Math.max(0.55, Math.min(1.15, lvl / 60))
      const qShare: Record<GearQualityType, number> = {
        LEGENDARY: 0.06,
        EPIC: 0.05,
        RARE: 0.038,
        UNCOMMON: 0.026,
        COMMON: 0.012,
        POOR: 0.006,
      }
      const floorEp = Math.round(thresholds.readyMinEp * qShare[item.quality] * lvlFactor)
      if (preCapSlotStatsEp < floorEp) {
        effectFloorBonusEp = floorEp - preCapSlotStatsEp
      }
    }

    nonCapEp += itemBaseEp + weaponDpsEp + effectFloorBonusEp

    // Rough per-item display EP (uses pre-cap rating weights for intuitive per-slot inspection)
    const itemDisplayEp = Math.round(preCapSlotStatsEp + effectFloorBonusEp)

    // Enchant check
    let enchantRequired = false
    if (reqEnchantSet.has(slot as EnchantableSlotKey)) {
      if (slot === 'offhand') {
        enchantRequired = isEnchantableOffhand(item)
      } else {
        enchantRequired = true
      }
    }
    const hasPermanentEnchant = Array.isArray(item.permanentEnchants) && item.permanentEnchants.length > 0
    if (enchantRequired) {
      requiredEnchantCount += 1
      if (hasPermanentEnchant) {
        presentEnchantCount += 1
      } else {
        missingEnchantSlots.push({
          slot: slot as EnchantableSlotKey,
          label: COMBAT_SLOT_LABELS[slot],
          itemName: item.name,
        })
      }
    }

    slots.push({
      slot,
      slotLabel: COMBAT_SLOT_LABELS[slot],
      item,
      epContribution: itemDisplayEp,
      enchantRequired,
      hasPermanentEnchant,
      enchantText: item.permanentEnchants?.[0] || null,
      isEmptyViolation: false,
      isLowQuality: item.quality === 'UNCOMMON' || item.quality === 'COMMON' || item.quality === 'POOR',
    })
  }

  // Add active set bonus stats
  for (const bonus of snapshot.activeSetBonuses || []) {
    const st = bonus.stats || {}
    const sp = effectiveSpellPowerForSpec(st, weights)
    const ap = effectiveApForSpec(st, weights)
    totals.str += st.str || 0
    totals.agi += st.agi || 0
    totals.int += st.int || 0
    totals.stam += st.stam || 0
    totals.spirit += st.spirit || 0
    totals.ap += ap
    totals.sp += sp
    totals.heal += st.heal || 0
    totals.mp5 += st.mp5 || 0
    totals.hitRating += st.hitRating || 0
    totals.critRating += st.critRating || 0
    totals.hasteRating += st.hasteRating || 0
    totals.expRating += st.expRating || 0
    totals.defRating += st.defRating || 0
    totals.avoidRating += st.avoidRating || 0
    totals.armor += st.armor || 0
    totals.blockValue += st.blockValue || 0
    nonCapEp += calculateItemBaseEp(st, weights)
  }

  // Hidden talent-derived Hit & Expertise (parsed from Armory active talent trees, zero double-count vs pure gear)
  const talentBonuses = computeTalentBonusesForCharacter(
    snapshot.talents,
    wowClass,
    spec,
    weights.roleGroup,
    config.talentBonuses || [],
  )

  const effectiveHitCapPct =
    weights.roleGroup === 'CASTER_DPS' && weights.hitCapPct > 0
      ? weights.hitCapPct
      : weights.hitCapPct

  // Piecewise Pre-Cap + Post-Cap EP calculation (accounts for talent Hit/Exp so overcap triggers right at the true cap!)
  const remainingGearHitCapPct = Math.max(0, effectiveHitCapPct - talentBonuses.hitPercent)
  const hitCapRating = remainingGearHitCapPct * FOREVER_RATING_CONVERSIONS.hitRatingPerPercent
  const hitUnder = effectiveHitCapPct > 0 ? Math.min(totals.hitRating, hitCapRating) : 0
  const hitOver = effectiveHitCapPct > 0 ? Math.max(0, totals.hitRating - hitCapRating) : totals.hitRating
  const hitEp = hitUnder * weights.hitPre + hitOver * weights.hitPost

  const remainingGearExpCapPct = Math.max(0, weights.expCapPct - talentBonuses.expPercent)
  const expCapRating = remainingGearExpCapPct * FOREVER_RATING_CONVERSIONS.expertiseRatingPerPercent
  const expUnder = weights.expCapPct > 0 ? Math.min(totals.expRating, expCapRating) : 0
  const expOver = weights.expCapPct > 0 ? Math.max(0, totals.expRating - expCapRating) : totals.expRating
  const expEp = expUnder * weights.expPre + expOver * weights.expPost

  const defCapRating = weights.defCapSkill * FOREVER_RATING_CONVERSIONS.defenseRatingPerSkill
  const defUnder = defCapRating > 0 ? Math.min(totals.defRating, defCapRating) : 0
  const defOver = defCapRating > 0 ? Math.max(0, totals.defRating - defCapRating) : totals.defRating
  const defEp = defUnder * weights.defPre + defOver * weights.defPost

  const epScore = Math.max(0, Math.round(nonCapEp + hitEp + expEp + defEp))

  // Cap evaluations (Gear + Talent = Effective Hit/Exp)
  const gearHitPercent = Math.round((totals.hitRating / FOREVER_RATING_CONVERSIONS.hitRatingPerPercent) * 10) / 10
  const hitPercent = Math.round((gearHitPercent + talentBonuses.hitPercent) * 10) / 10
  const hitDiff = Math.round((hitPercent - effectiveHitCapPct) * 10) / 10
  let hitStatus: CapStatus = 'na'
  if (effectiveHitCapPct > 0) {
    if (hitPercent < effectiveHitCapPct - rules.hitMissingTolerancePct) hitStatus = 'missing'
    else if (hitPercent > effectiveHitCapPct + rules.overcapWarnTolerancePct) hitStatus = 'overcap'
    else hitStatus = 'ok'
  }
  const missingHitPct = effectiveHitCapPct > 0 ? Math.max(0, effectiveHitCapPct - hitPercent) : 0
  const estimatedDpsLossPct =
    missingHitPct > 0 && (weights.roleGroup === 'PHYSICAL_DPS' || weights.roleGroup === 'CASTER_DPS')
      ? Math.round((missingHitPct / Math.max(50, 100 - missingHitPct)) * 1000) / 10
      : 0

  const gearExpPercent =
    Math.round((totals.expRating / FOREVER_RATING_CONVERSIONS.expertiseRatingPerPercent) * 10) / 10
  const expPercent = Math.round((gearExpPercent + talentBonuses.expPercent) * 10) / 10
  const expDiff = Math.round((expPercent - weights.expCapPct) * 10) / 10
  let expStatus: CapStatus = 'na'
  if (weights.expCapPct > 0) {
    if (expPercent < weights.expCapPct - rules.expMissingTolerancePct) expStatus = 'missing'
    else if (expPercent > weights.expCapPct + rules.overcapWarnTolerancePct) expStatus = 'overcap'
    else expStatus = 'ok'
  }

  const defBonusSkill = Math.round(totals.defRating / FOREVER_RATING_CONVERSIONS.defenseRatingPerSkill)
  let defStatus: CapStatus = 'na'
  if (weights.defCapSkill > 0) {
    if (defBonusSkill < weights.defCapSkill - 10) defStatus = 'missing'
    else if (defBonusSkill > weights.defCapSkill + 25) defStatus = 'overcap'
    else defStatus = 'ok'
  }

  // Spec mismatch check against Armory active spec
  const armorySpecClean = (snapshot.armoryActiveSpec || '').trim().toLowerCase()
  const targetSpecClean = spec.trim().toLowerCase()
  const specMismatch = Boolean(
    armorySpecClean &&
      targetSpecClean &&
      armorySpecClean !== targetSpecClean &&
      !(armorySpecClean.includes('feral') && targetSpecClean.includes('feral')),
  )

  // ===========================================================================
  // 3-PILLAR UNIFIED 0-1000 RAID READINESS SCORE (650 Gear EP + 200 Cap/Role + 150 Enchants)
  // ===========================================================================
  const sc = rules.scoring
  const gearMax = sc.gearMaxPoints
  const capMax = sc.capMaxPoints
  const enchantMax = sc.enchantMaxPoints
  const totalMax = Math.max(100, gearMax + capMax + enchantMax)

  // Pillar 1: Gear & Stat Power (0..650) — green items with great stats earn full credit, zero color penalty!
  const gearRatio = thresholds.readyMinEp > 0 ? Math.min(1, epScore / thresholds.readyMinEp) : 1
  const gearScore = Math.round(gearRatio * gearMax)

  // Pillar 2: Role-Fair Caps & Sustain (0..200)
  // Note: Expertise still scores full Ham EP in Pillar 1 whenever present, without penalizing Melee/Tanks in Pillar 2 when Phase 1 gear lacks Expertise.
  let capScore = 0
  let capDetail = ''
  if (weights.roleGroup === 'TANK') {
    const defMax = weights.defCapSkill > 0 ? Math.round(capMax * 0.6) : 0
    const hitMax = capMax - defMax
    const defPart =
      defMax > 0 && weights.defCapSkill > 0
        ? Math.round(Math.min(1, defBonusSkill / weights.defCapSkill) * defMax)
        : 0
    const hitPart =
      hitMax > 0 && weights.hitCapPct > 0
        ? Math.round(Math.min(1, hitPercent / weights.hitCapPct) * hitMax)
        : hitMax
    capScore = Math.min(capMax, defPart + hitPart)
    const parts: string[] = []
    if (defMax > 0) parts.push(`Def ${defPart}/${defMax}`)
    if (hitMax > 0) parts.push(`Hit ${hitPart}/${hitMax}`)
    capDetail = parts.join(' · ')
  } else if (weights.roleGroup === 'PHYSICAL_DPS') {
    capScore =
      weights.hitCapPct > 0 ? Math.round(Math.min(1, hitPercent / weights.hitCapPct) * capMax) : capMax
    capDetail = `Hit ${capScore}/${capMax}`
  } else if (weights.roleGroup === 'CASTER_DPS') {
    const hitMax = Math.round(capMax * 0.6)
    const secMax = capMax - hitMax
    const hitPart =
      weights.hitCapPct > 0 ? Math.round(Math.min(1, hitPercent / weights.hitCapPct) * hitMax) : hitMax
    const casterSecEp =
      totals.int * weights.int +
      totals.critRating * weights.crit +
      totals.hasteRating * weights.haste +
      totals.spirit * weights.spirit +
      totals.mp5 * weights.mp5
    const casterSecTarget = Math.max(60, Math.round(thresholds.readyMinEp * 0.16))
    const secPart = Math.round(Math.min(1, casterSecEp / casterSecTarget) * secMax)
    capScore = Math.min(capMax, hitPart + secPart)
    capDetail = `Hit ${hitPart}/${hitMax} · İkincil ${secPart}/${secMax}`
  } else {
    // HEALER: Mana Sustain & Secondary Balance (MP5 + Spirit + Int + Crit + Haste)
    const sustainEp =
      totals.mp5 * weights.mp5 +
      totals.spirit * weights.spirit +
      totals.int * weights.int +
      totals.critRating * weights.crit +
      totals.hasteRating * weights.haste
    const sustainTarget = Math.max(100, Math.round(thresholds.readyMinEp * 0.26))
    capScore = Math.round(Math.min(1, sustainEp / sustainTarget) * capMax)
    capDetail = `Mana & İkincil ${capScore}/${capMax}`
  }

  // Pillar 3: Permanent Enchants (0..150)
  const enchantScore =
    requiredEnchantCount > 0
      ? Math.round((presentEnchantCount / requiredEnchantCount) * enchantMax)
      : enchantMax

  const totalScore = Math.min(totalMax, gearScore + capScore + enchantScore)
  const scoreBreakdown: ReadinessScoreBreakdown = {
    gearScore,
    gearMax,
    capScore,
    capMax,
    capDetail,
    enchantScore,
    enchantMax,
    totalScore,
    totalMax,
  }

  // Flags (clear actionable indicators; green items never penalize status)
  const flags: ReadinessFlag[] = []

  if (level !== null && level < rules.minLevel) {
    flags.push({ code: 'LOW_LEVEL', label: `Lv${level} (<${rules.minLevel})`, severity: 'error' })
  }

  if (emptySlotCount > 0) {
    flags.push({
      code: 'EMPTY_SLOT',
      label: `${emptySlotCount} Boş Slot`,
      severity: emptySlotCount >= 2 ? 'error' : 'warn',
    })
  }

  if (hitStatus === 'missing') {
    const gap = Math.abs(hitDiff)
    flags.push({
      code: 'HIT_MISSING',
      label: `Hit -%${gap.toFixed(1)}`,
      severity: gap >= 3 ? 'error' : 'warn',
    })
  } else if (hitStatus === 'overcap') {
    flags.push({ code: 'HIT_OVERCAP', label: `Hit +%${hitDiff.toFixed(1)} Overcap`, severity: 'info' })
  }

  if (expStatus === 'missing' && totals.expRating > 0) {
    const gap = Math.abs(expDiff)
    flags.push({
      code: 'EXP_MISSING',
      label: `Exp -%${gap.toFixed(1)}`,
      severity: 'warn',
    })
  } else if (expStatus === 'overcap') {
    flags.push({ code: 'EXP_OVERCAP', label: `Exp +%${expDiff.toFixed(1)} Overcap`, severity: 'info' })
  }

  if (defStatus === 'missing') {
    flags.push({
      code: 'DEF_MISSING',
      label: `Def ${defBonusSkill}/${weights.defCapSkill}`,
      severity: 'warn',
    })
  }

  const missingEnchantCount = missingEnchantSlots.length
  if (missingEnchantCount > 0) {
    flags.push({
      code: 'ENCHANT_MISSING',
      label: `${missingEnchantCount} Enchant Eksik`,
      severity: missingEnchantCount > rules.maxMissingEnchantsForWarn ? 'error' : 'warn',
    })
  }

  if (gearScore < Math.round(gearMax * 0.45)) {
    flags.push({ code: 'LOW_EP', label: `Ekipman (${gearScore}/${gearMax})`, severity: 'error' })
  } else if (gearScore < Math.round(gearMax * 0.62)) {
    flags.push({ code: 'LOW_EP', label: `Ekipman (${gearScore}/${gearMax})`, severity: 'warn' })
  }

  const lowQCount = qualityCounts.uncommon + qualityCounts.common
  if (rules.warnOnUncommonSlots && lowQCount > 0) {
    flags.push({
      code: 'LOW_QUALITY',
      label: `${lowQCount} Yeşil/Düşük`,
      severity: 'info',
    })
  }

  if (specMismatch) {
    flags.push({
      code: 'SPEC_MISMATCH',
      label: `Armory: ${snapshot.armoryActiveSpec}`,
      severity: 'error',
    })
  }

  // Unified status directly derived from the 0-1000 score + Level 60 gate (ZERO score/light mismatch!)
  const status: ReadinessStatus =
    level !== null && level < rules.minLevel
      ? 'NOT_READY'
      : totalScore >= sc.readyMinScore
        ? 'READY'
        : totalScore >= sc.warnMinScore
          ? 'WARNING'
          : 'NOT_READY'

  // Actionable quick tip showing the biggest point gain available
  let quickTip: string | null = null
  const enchantGain = enchantMax - enchantScore
  const capGain = capMax - capScore
  const gearGain = gearMax - gearScore

  if (level !== null && level < rules.minLevel) {
    quickTip = `Karakter şu an Lv${level} — Raid öncesi Lv${rules.minLevel} gerekli.`
  } else if (emptySlotCount > 0) {
    const emptyNames = slots.filter((s) => s.isEmptyViolation).map((s) => s.slotLabel)
    quickTip = `Boş slotları doldur: ${emptyNames.join(', ')}.`
  } else if (status === 'READY' && enchantGain === 0 && capGain <= 15) {
    quickTip = `Raid standartlarını karşılıyor! (${totalScore} / ${totalMax} puan)`
  } else if (enchantGain >= capGain && enchantGain > 0) {
    quickTip = `Eksik enchant'ları (${missingEnchantSlots
      .slice(0, 3)
      .map((e) => e.label)
      .join(', ')}) basarak +${enchantGain} puan kazanabilirsin.`
  } else if (capGain > 0 && (hitStatus === 'missing' || expStatus === 'missing' || defStatus === 'missing')) {
    if (hitStatus === 'missing') {
      quickTip = `Hit cap için +%${Math.abs(hitDiff).toFixed(1)} ekleyerek Cap puanını yükselt (+${capGain} puan potansiyeli).`
    } else if (defStatus === 'missing') {
      quickTip = `440 Defense cap için +${weights.defCapSkill - defBonusSkill} Defense ekleyebilirsin (+${capGain} puan potansiyeli).`
    } else {
      quickTip = `Expertise cap için +%${Math.abs(expDiff).toFixed(1)} ekleyebilirsin (+${capGain} puan potansiyeli).`
    }
  } else if (gearGain > 0) {
    quickTip = `Ekipman statlarını yükselterek +${gearGain} puan daha kazanabilirsin.`
  } else {
    quickTip = 'Raid standartlarını karşılıyor!'
  }

  const avgItemLevel =
    itemLevels.length > 0
      ? Math.round((itemLevels.reduce((a, b) => a + b, 0) / itemLevels.length) * 10) / 10
      : null
  const avgReqLevel =
    reqLevels.length > 0
      ? Math.round((reqLevels.reduce((a, b) => a + b, 0) / reqLevels.length) * 10) / 10
      : null

  return {
    username,
    characterName,
    slug,
    armoryUrl,
    avatarUrl: snapshot.avatarUrl,
    wowClass,
    spec,
    offSpec: offSpec || snapshot.armoryOffSpec || null,
    roleGroup: weights.roleGroup,
    level,
    armoryActiveSpec: snapshot.armoryActiveSpec,
    specMismatch,
    scannedAt: snapshot.scannedAt,
    armoryLastUpdated: snapshot.armoryLastUpdated,
    status,
    normalizedEp: totalScore,
    normalizedWarnTarget: sc.warnMinScore,
    scoreBreakdown,
    epScore,
    epReadyTarget: thresholds.readyMinEp,
    epWarnTarget: thresholds.warnMinEp,
    epPercentOfTarget: Math.round((totalScore / totalMax) * 100),
    avgItemLevel,
    avgReqLevel,
    qualityCounts,
    emptySlotCount,
    totals,
    hit: {
      rating: totals.hitRating,
      gearPercent: gearHitPercent,
      talentPercent: talentBonuses.hitPercent,
      percent: hitPercent,
      capPercent: effectiveHitCapPct,
      diffPercent: hitDiff,
      estimatedDpsLossPct,
      talentSources: talentBonuses.hitSources,
      status: hitStatus,
    },
    expertise: {
      rating: totals.expRating,
      gearPercent: gearExpPercent,
      talentPercent: talentBonuses.expPercent,
      percent: expPercent,
      capPercent: weights.expCapPct,
      diffPercent: expDiff,
      talentSources: talentBonuses.expSources,
      status: expStatus,
    },
    defense: {
      rating: totals.defRating,
      bonusSkill: defBonusSkill,
      capSkill: weights.defCapSkill,
      status: defStatus,
    },
    enchants: {
      requiredCount: requiredEnchantCount,
      presentCount: presentEnchantCount,
      missingCount: missingEnchantCount,
      missingSlots: missingEnchantSlots,
    },
    flags,
    quickTip,
    slots,
    statSummary: snapshot.statSummary,
  }
}

export function toCompactReadinessBadge(row: EvaluatedReadinessRow): CompactReadinessBadgeData {
  return {
    username: row.username,
    slug: row.slug,
    spec: row.spec,
    roleGroup: row.roleGroup,
    normalizedEp: row.normalizedEp,
    scoreBreakdown: row.scoreBreakdown,
    epScore: row.epScore,
    epReadyTarget: row.epReadyTarget,
    status: row.status,
    level: row.level,
    armoryActiveSpec: row.armoryActiveSpec,
    avgItemLevel: row.avgItemLevel,
    avgReqLevel: row.avgReqLevel,
    epicCount: row.qualityCounts.epic + row.qualityCounts.legendary,
    rareCount: row.qualityCounts.rare,
    uncommonCount: row.qualityCounts.uncommon + row.qualityCounts.common,
    hitPercent: row.hit.percent,
    hitGearPercent: row.hit.gearPercent,
    hitTalentPercent: row.hit.talentPercent,
    hitDpsLossPct: row.hit.estimatedDpsLossPct,
    hitCapPercent: row.hit.capPercent,
    hitStatus: row.hit.status,
    expPercent: row.expertise.percent,
    expTalentPercent: row.expertise.talentPercent,
    expCapPercent: row.expertise.capPercent,
    expStatus: row.expertise.status,
    missingEnchantCount: row.enchants.missingCount,
    missingEnchantLabels: row.enchants.missingSlots.map((m) => m.label),
    flags: row.flags,
    quickTip: row.quickTip,
    scannedAt: row.scannedAt,
  }
}
