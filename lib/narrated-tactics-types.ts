export type NarratedActorRole = 'boss' | 'mt' | 'ot' | 'melee' | 'healer' | 'ranged' | 'add'

export type NarratedTone = 'danger' | 'blue' | 'emerald' | 'gold' | 'purple'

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
  | 'yeti'
  | 'spider'
  | 'crystal-golem'
  | 'water-well'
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
  stunned?: boolean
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
  startU?: number
  endU?: number
  strokeWidth?: number
  fillOpacity?: number
}

export interface NarratedArrow {
  fromX: number
  fromY: number
  toX: number
  toY: number
  tone: 'gold' | 'blue' | 'emerald' | 'danger' | 'white'
  dashed?: boolean
  strokeWidth?: number
  label?: string
  startU: number
  endU: number
}

export interface NarratedCamera {
  x: number
  y: number
  zoom: number
}

export interface NarratedHealthBar {
  title: string
  startPct: number
  endPct: number
  thresholdPct?: number
  thresholdLabel?: string
  tone: NarratedTone
  startU: number
  endU: number
}

export interface NarratedSummaryItem {
  text: string
  revealU: number
  tone?: NarratedTone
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
  camera?: NarratedCamera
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
  castBars?: NarratedCastBar[]
  dispelBeams?: NarratedBeam[]
  arrows?: NarratedArrow[]
  popups?: NarratedPopup[]
  healthBars?: NarratedHealthBar[]
  summaryItems?: NarratedSummaryItem[]
  stepBannerTitle?: string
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
  tokenScale?: number
  initialStepIndex?: number
  baseActors: NarratedActorState[]
  steps: NarratedStep[]
}
