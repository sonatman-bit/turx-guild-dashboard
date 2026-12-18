export type NarratedActorRole = 'boss' | 'mt' | 'ot' | 'melee' | 'healer' | 'ranged' | 'add'

export type NarratedTone = 'danger' | 'blue' | 'emerald' | 'gold'

export type NarratedBossVariant =
  | 'keeper-stag'
  | 'ancient-treant'
  | 'bog-giant'
  | 'sea-serpent'
  | 'banshee'
  | 'demon-elf'
  | 'archer-elf'
  | 'hippogryph'
  | 'moon-priestess'
  | 'elder-druid'
  | 'dragon'
  | 'wild-king'
  | 'default'

export interface NarratedActorState {
  id: string
  role: NarratedActorRole
  bossVariant?: NarratedBossVariant
  label?: string
  /** Normalized 0..100 horizontal coordinate (mapped to x * 1.6 in 160x90 SVG space) */
  x: number
  /** Normalized 0..100 vertical coordinate (mapped to y * 0.9 in 160x90 SVG space) */
  y: number
  scale?: number
  visible?: boolean
  opacity?: number
  /** Angle in degrees (0 = East/Right, -90 = North/Up, 90 = South/Down, 180 = West/Left) */
  facingDeg?: number
  glowing?: 'blue' | 'emerald' | 'crimson' | 'gold' | null
  rooted?: boolean
}

export interface NarratedZone {
  id: string
  kind: 'cone' | 'circle' | 'ring'
  x: number
  y: number
  /** Normalized radius in 0..100 vertical units (or radius in 160x90 SVG space? Treated in 160x90 arena units where platform radius ≈ 35) */
  r?: number
  angleDeg?: number
  spreadDeg?: number
  length?: number
  tone: NarratedTone
  label?: string
  dashed?: boolean
  opacity?: number
}

export interface NarratedBeam {
  fromActorId: string
  toActorId: string
  tone: 'gold' | 'emerald' | 'blue'
  /** Normalized progress within step [0..1] */
  startU: number
  endU: number
  label?: string
}

export interface NarratedPopup {
  x: number
  y: number
  text: string
  tone: NarratedTone
  /** Normalized progress within step [0..1] */
  startU: number
  endU: number
}

export interface NarratedCastBar {
  spellName: string
  durationSec: number
  /** Normalized progress within step [0..1] */
  startU: number
  endU: number
  tone: NarratedTone
  isChannel?: boolean
}

export interface NarratedCaption {
  startSec: number
  endSec: number
  text: string
}

export interface NarratedKeyframe {
  /** Normalized progress within step [0..1] */
  u: number
  actors?: Record<string, Partial<NarratedActorState>>
  zones?: NarratedZone[]
}

export interface NarratedStep {
  id: string
  index: number
  title: string
  shortSubtitle: string
  startSec: number
  endSec: number
  fightTimeStartSec: number
  fightTimeEndSec: number
  bullets: string[]
  transcript: string
  captions: NarratedCaption[]
  castBar?: NarratedCastBar
  dispelBeams?: NarratedBeam[]
  popups?: NarratedPopup[]
  keyframes: NarratedKeyframe[]
}

export interface NarratedGuideConfig {
  bossId: string
  raidId: 'barrow' | 'hyjal' | 'onyxia'
  bossName: string
  biomeLabel: string
  arenaImage: string
  audioUrl: string
  totalDurationSec: number
  externalWowfUrl?: string
  baseActors: NarratedActorState[]
  steps: NarratedStep[]
}
