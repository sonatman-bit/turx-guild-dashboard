import { randomBytes } from 'node:crypto'
import { gunzipSync, gzipSync } from 'node:zlib'
import { BlobNotFoundError, get, put } from '@vercel/blob'
import { Resend } from 'resend'
import type { AccountLinks, StreamNotice } from '@/lib/account-links'
import {
  DEFAULT_ARMORY_RANK_MAPPINGS,
  normalizeArmoryRankMappings,
  type ArmoryRankMapping,
} from '@/lib/armory-ranks'
import { normalizeAvailability } from '@/lib/availability'
import {
  formatCharacterNamePart,
  formatTurkishPersonName,
  normalizeCharacterNameFields,
} from '@/lib/name-format'
import type { GuildProgressTrackerState } from '@/lib/progress-tracker'
import {
  defaultRaidSystemStore,
  normalizeRaidSystemStore,
  type RaidSystemStore,
} from '@/lib/raid-loot-system'
import {
  createDefaultRaidReadinessState,
  normalizeRaidReadinessState,
  type StoredRaidReadinessState,
} from '@/lib/raid-readiness'
import {
  mergeBankHistory,
  normalizeStoredBankSnapshot,
  type StoredBankLogEntry,
  type StoredBankSnapshot,
} from '@/lib/bank-sync'
import {
  normalizeStoredAttuneSnapshot,
  type StoredAttuneSnapshot,
} from '@/lib/attune-sync'
import { hasVerifiedTurxMain, type OnboardingCharacter } from '@/lib/profile-gate'
import { normalizeSiteCopy } from '@/lib/site-copy'
import {
  GM_EMAIL,
  isGuildMasterEmail,
  isGuildMasterRole,
  normalizeGuildRank,
  type GuildRank,
  type SiteUserRank,
} from '@/lib/turx-identity'

export type StoredAccount = {
  username: string
  email: string
  role: GuildRank
  salt: string
  passwordHash: string
  profile?: Record<string, unknown> | null
  characters?: unknown[]
  onboardingComplete?: boolean
  staffInterests?: string[]
  links?: AccountLinks
  /** ISO timestamp when this account was registered on the site. */
  createdAt?: string
  /** Set when GM or Officer explicitly assigns a site rank from Admin panel. */
  siteRankManual?: boolean
  /** ISO timestamp when this account was auto-promoted from OnGoing -> Turx upon WoW Armory verification. */
  armoryPromotedAt?: string
}

export type StoredApplication = {
  id: string
  accountName: string
  charName: string
  charSurname: string
  discord: string
  race: string
  characterClass: string
  spec: string
  logs: string
  experience: string
  previousGuilds: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  date: string
}

export type StoredPollVote = {
  username: string
  optionId: string
  at: string
}

export type StoredPoll = {
  id: string
  votes: StoredPollVote[]
}

export type StoredRecruitNeed = {
  wowClass: string
  spec: string
  need: string
}

export type StoredRaidSignup = {
  id: string
  raidId: string
  username: string
  characterId: string
  characterName: string
  wowClass: string
  spec: string
  role: 'TANK' | 'HEALER' | 'MELEE' | 'RANGED'
  status: 'Confirmed' | 'Pending' | 'Declined'
  rosterStatus: 'signup' | 'roster' | 'bench'
  createdAt: string
  confirmedAt?: string
}

export type StoredRaidState = {
  raidId: string
  publishedAt?: string
  publishedBy?: string
  signups: StoredRaidSignup[]
}

export type StoredBankRequest = {
  id: string
  username: string
  item: string
  qty: number
  raid?: string
  note?: string
  status: 'PENDING' | 'APPROVED' | 'REJECTED'
  createdAt: string
  updatedAt?: string
  reviewedBy?: string
}

export type StoredBankTransaction = {
  id: string
  who: string
  what: string
  time: string
}

export type GuildMessageCategory = 'DUYURU' | 'BILDIRIM' | 'RAID' | 'ONEMLI' | 'GUNCELLEME' | 'GENEL'
export type GuildMessageTargetType = 'ALL' | 'RANK' | 'USER'

export type GuildMessageAttachment = {
  name: string
  url: string
  type: 'image' | 'file'
}

export type StoredGuildMessage = {
  id: string
  title: string
  content: string
  category: GuildMessageCategory
  icon?: string
  senderUsername: string
  senderRole: string
  targetType: GuildMessageTargetType
  targetRank?: string
  targetUsername?: string
  imageUrl?: string
  attachments?: GuildMessageAttachment[]
  createdAt: string
  readBy: Record<string, string> // username.toLowerCase() -> readAt ISO timestamp
}

export type AnonymousRecipientScope = 'GM_AND_OFFICERS' | 'GM_ONLY'

export type StoredAnonymousMessage = {
  id: string
  to: string
  recipientScope: AnonymousRecipientScope
  topic: string
  message: string
  createdAt: string
  readBy: Record<string, string> // staff username.toLowerCase() -> readAt ISO timestamp
}

export type StoredArmoryFlaggedUser = {
  username: string
  email: string
  role: string
  mainCharName: string
  armoryUrl: string | null
  status: 'wrong_guild' | 'no_guild' | 'not_found' | 'no_character'
  guildName: string | null
  level: number | null
  message: string
  firstFlaggedAt: string
  lastCheckedAt: string
  consecutiveMisses: number
}

export type StoredArmoryAuditState = {
  lastCheckedAt: string
  source: 'cron' | 'manual'
  totalScanned: number
  verifiedTurxCount: number
  armoryUnavailableCount: number
  flaggedUsers: StoredArmoryFlaggedUser[]
}

export type MainChangeRequestType = 'SPEC_CHANGE' | 'MAIN_CHAR_CHANGE'
export type MainChangeRequestStatus = 'PENDING' | 'APPROVED' | 'REJECTED'

export type StoredMainChangeSnapshot = {
  characterId?: string
  firstName: string
  lastName: string
  wowClass: string
  race?: string
  spec: string
  offSpec?: string
  role: 'TANK' | 'HEALER' | 'MELEE' | 'RANGED'
  armoryLevel?: number | null
  armoryGuild?: string | null
}

export type StoredMainChangeRequest = {
  id: string
  username: string
  type: MainChangeRequestType
  currentMain: StoredMainChangeSnapshot
  requestedMain: StoredMainChangeSnapshot
  targetCharacterId?: string
  reason?: string
  status: MainChangeRequestStatus
  createdAt: string
  reviewedBy?: string
  reviewedAt?: string
  reviewNote?: string
  updatedOpenRaids?: boolean
}

export type StoredTacticalPoint = {
  x: number
  y: number
}

export type StoredTacticalPositionsMap = Record<string, Record<string, StoredTacticalPoint>>

export type StoredTacticalMarker = {
  id: string
  icon: string
  x: number
  y: number
  note: string
}

export type StoredTacticalMarkersMap = Record<string, StoredTacticalMarker[]>

export type StoredBossAbilityOverride = {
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

export type StoredBossTotemItemOverride = {
  priority: number
  element: 'Water' | 'Fire' | 'Air' | 'Earth'
  marker: string
  name: string
  badge: string
  effect: string
  howToKill: string
}

export type StoredBossTotemBreakdownOverride = {
  title: string
  ruleNote: string
  resurgenceNote: string
  totems: StoredBossTotemItemOverride[]
}

export type StoredBossQuickMetaItem = {
  label: string
  value: string
}

export type StoredBossTacticOverride = {
  summary?: string
  ptrNote?: string
  wipeCondition?: string
  quickMeta?: StoredBossQuickMetaItem[]
  recommendedPotions?: string[]
  totemBreakdown?: StoredBossTotemBreakdownOverride
  abilities?: StoredBossAbilityOverride[]
  roleDirectives?: {
    tank?: string[]
    healer?: string[]
    melee?: string[]
    ranged?: string[]
  }
  updatedAt?: string
  updatedBy?: string
}

export type StoredBossTacticsMap = Record<string, StoredBossTacticOverride>

const VALID_TOTEM_ELEMENTS = new Set(['Water', 'Fire', 'Air', 'Earth'])

const VALID_DISPEL_TYPES = new Set(['magic', 'poison', 'disease', 'curse', 'none'])

function normalizeOptionalString(raw: unknown, maxLen: number): string | undefined {
  if (typeof raw !== 'string') return undefined
  const trimmed = raw.trim().slice(0, maxLen)
  return trimmed || undefined
}

function normalizeStringList(raw: unknown, maxItems: number, maxLen: number): string[] | undefined {
  if (!Array.isArray(raw)) return undefined
  const out: string[] = []
  for (const item of raw.slice(0, maxItems)) {
    if (typeof item !== 'string') continue
    const trimmed = item.trim().slice(0, maxLen)
    if (trimmed) out.push(trimmed)
  }
  return out
}

export function normalizeBossTacticOverride(raw: unknown): StoredBossTacticOverride | null {
  if (!raw || typeof raw !== 'object') return null
  const o = raw as Record<string, unknown>
  const out: StoredBossTacticOverride = {}

  if (typeof o.summary === 'string') {
    const s = o.summary.trim().slice(0, 1200)
    if (s) out.summary = s
  }
  if (typeof o.ptrNote === 'string') {
    out.ptrNote = o.ptrNote.trim().slice(0, 800)
  }
  if (typeof o.wipeCondition === 'string') {
    out.wipeCondition = o.wipeCondition.trim().slice(0, 500)
  }
  if (Array.isArray(o.quickMeta)) {
    const cleanMeta: StoredBossQuickMetaItem[] = []
    for (const item of o.quickMeta.slice(0, 6)) {
      if (!item || typeof item !== 'object') continue
      const m = item as Record<string, unknown>
      const label = typeof m.label === 'string' ? m.label.trim().slice(0, 48) : ''
      const value = typeof m.value === 'string' ? m.value.trim().slice(0, 280) : ''
      if (label || value) {
        cleanMeta.push({ label: label || 'Bilgi', value })
      }
    }
    out.quickMeta = cleanMeta
  }
  if (Array.isArray(o.recommendedPotions)) {
    const pots = normalizeStringList(o.recommendedPotions, 16, 100)
    if (pots) out.recommendedPotions = pots
  }

  if (o.totemBreakdown && typeof o.totemBreakdown === 'object') {
    const tb = o.totemBreakdown as Record<string, unknown>
    const totemsRaw = Array.isArray(tb.totems) ? tb.totems : []
    const cleanTotems: StoredBossTotemItemOverride[] = []
    for (const item of totemsRaw.slice(0, 8)) {
      if (!item || typeof item !== 'object') continue
      const t = item as Record<string, unknown>
      const name = typeof t.name === 'string' ? t.name.trim().slice(0, 120) : ''
      if (!name) continue
      const el =
        typeof t.element === 'string' && VALID_TOTEM_ELEMENTS.has(t.element)
          ? (t.element as 'Water' | 'Fire' | 'Air' | 'Earth')
          : 'Fire'
      const prioNum = Number(t.priority)
      cleanTotems.push({
        priority: Number.isFinite(prioNum) && prioNum >= 1 && prioNum <= 8 ? Math.round(prioNum) : cleanTotems.length + 1,
        element: el,
        marker: typeof t.marker === 'string' && t.marker.trim() ? t.marker.trim().slice(0, 8) : '💀',
        name,
        badge: typeof t.badge === 'string' ? t.badge.trim().slice(0, 60) : '',
        effect: typeof t.effect === 'string' ? t.effect.trim().slice(0, 500) : '',
        howToKill: typeof t.howToKill === 'string' ? t.howToKill.trim().slice(0, 400) : '',
      })
    }
    const title = typeof tb.title === 'string' ? tb.title.trim().slice(0, 140) : ''
    const ruleNote = typeof tb.ruleNote === 'string' ? tb.ruleNote.trim().slice(0, 600) : ''
    const resurgenceNote = typeof tb.resurgenceNote === 'string' ? tb.resurgenceNote.trim().slice(0, 600) : ''
    if (title || ruleNote || resurgenceNote || cleanTotems.length > 0) {
      out.totemBreakdown = { title, ruleNote, resurgenceNote, totems: cleanTotems }
    }
  }

  if (Array.isArray(o.abilities)) {
    const cleanAbilities: StoredBossAbilityOverride[] = []
    for (const item of o.abilities.slice(0, 20)) {
      if (!item || typeof item !== 'object') continue
      const ab = item as Record<string, unknown>
      const name = typeof ab.name === 'string' ? ab.name.trim().slice(0, 140) : ''
      if (!name) continue
      cleanAbilities.push({
        name,
        school: typeof ab.school === 'string' && ab.school.trim() ? ab.school.trim().slice(0, 60) : 'Genel',
        severity:
          ab.severity === 'critical' ? 'critical' : ab.severity === 'medium' ? 'medium' : 'high',
        description: typeof ab.description === 'string' ? ab.description.trim().slice(0, 700) : '',
        counter: typeof ab.counter === 'string' ? ab.counter.trim().slice(0, 700) : '',
        castInfo: normalizeOptionalString(ab.castInfo, 120),
        damageNote: normalizeOptionalString(ab.damageNote, 120),
        telegraph: normalizeOptionalString(ab.telegraph, 200),
        dispellable:
          typeof ab.dispellable === 'string' && VALID_DISPEL_TYPES.has(ab.dispellable)
            ? (ab.dispellable as StoredBossAbilityOverride['dispellable'])
            : undefined,
        wowheadUrl: normalizeOptionalString(ab.wowheadUrl, 240),
      })
    }
    out.abilities = cleanAbilities
  }

  if (o.roleDirectives && typeof o.roleDirectives === 'object') {
    const rd = o.roleDirectives as Record<string, unknown>
    const cleanRd: NonNullable<StoredBossTacticOverride['roleDirectives']> = {}
    for (const key of ['tank', 'healer', 'melee', 'ranged'] as const) {
      if (Array.isArray(rd[key])) {
        const list = normalizeStringList(rd[key], 16, 400)
        if (list) cleanRd[key] = list
      }
    }
    if (Object.keys(cleanRd).length > 0) {
      out.roleDirectives = cleanRd
    }
  }

  if (typeof o.updatedAt === 'string' && o.updatedAt.trim()) out.updatedAt = o.updatedAt.trim().slice(0, 48)
  if (typeof o.updatedBy === 'string' && o.updatedBy.trim()) out.updatedBy = o.updatedBy.trim().slice(0, 64)

  const hasContent =
    out.summary !== undefined ||
    out.ptrNote !== undefined ||
    out.wipeCondition !== undefined ||
    out.quickMeta !== undefined ||
    out.recommendedPotions !== undefined ||
    out.totemBreakdown !== undefined ||
    out.abilities !== undefined ||
    out.roleDirectives !== undefined

  return hasContent ? out : null
}

function normalizeTacticalBossOverrides(raw: unknown): StoredBossTacticsMap {
  if (!raw || typeof raw !== 'object') return {}
  const out: StoredBossTacticsMap = {}
  for (const [bossId, entryRaw] of Object.entries(raw as Record<string, unknown>)) {
    const cleanId = bossId.trim().slice(0, 64)
    if (!cleanId) continue
    const clean = normalizeBossTacticOverride(entryRaw)
    if (clean) out[cleanId] = clean
  }
  return out
}

function normalizeTacticalMarkers(raw: unknown): StoredTacticalMarkersMap {
  if (!raw || typeof raw !== 'object') return {}
  const out: StoredTacticalMarkersMap = {}
  for (const [layoutKey, listRaw] of Object.entries(raw as Record<string, unknown>)) {
    const cleanKey = layoutKey.trim().slice(0, 120)
    if (!cleanKey || !Array.isArray(listRaw)) continue
    const cleanList: StoredTacticalMarker[] = []
    for (const item of listRaw.slice(0, 24)) {
      if (!item || typeof item !== 'object') continue
      const m = item as Record<string, unknown>
      const id = typeof m.id === 'string' && m.id.trim() ? m.id.trim().slice(0, 48) : ''
      const icon = typeof m.icon === 'string' && m.icon.trim() ? m.icon.trim().slice(0, 24) : ''
      const x = Number(m.x)
      const y = Number(m.y)
      if (!id || !icon || !Number.isFinite(x) || !Number.isFinite(y)) continue
      cleanList.push({
        id,
        icon,
        x: Math.max(4, Math.min(96, Math.round(x * 10) / 10)),
        y: Math.max(6, Math.min(94, Math.round(y * 10) / 10)),
        note: typeof m.note === 'string' ? m.note.trim().slice(0, 140) : '',
      })
    }
    if (cleanList.length > 0) {
      out[cleanKey] = cleanList
    }
  }
  return out
}

function normalizeTacticalPositions(raw: unknown): StoredTacticalPositionsMap {
  if (!raw || typeof raw !== 'object') return {}
  const out: StoredTacticalPositionsMap = {}
  for (const [layoutKey, slotsRaw] of Object.entries(raw as Record<string, unknown>)) {
    const cleanKey = layoutKey.trim().slice(0, 120)
    if (!cleanKey || !slotsRaw || typeof slotsRaw !== 'object') continue
    const cleanSlots: Record<string, StoredTacticalPoint> = {}
    for (const [slotId, pt] of Object.entries(slotsRaw as Record<string, unknown>)) {
      const cleanSlot = slotId.trim().slice(0, 32)
      if (!cleanSlot || !pt || typeof pt !== 'object') continue
      const x = Number((pt as { x?: unknown }).x)
      const y = Number((pt as { y?: unknown }).y)
      if (!Number.isFinite(x) || !Number.isFinite(y)) continue
      cleanSlots[cleanSlot] = {
        x: Math.max(4, Math.min(96, Math.round(x * 10) / 10)),
        y: Math.max(6, Math.min(94, Math.round(y * 10) / 10)),
      }
    }
    if (Object.keys(cleanSlots).length > 0) {
      out[cleanKey] = cleanSlots
    }
  }
  return out
}

export type GuildStore = {
  users: StoredAccount[]
  deletedUsers?: Record<string, string>
  applications: StoredApplication[]
  deletedApplicationIds?: Record<string, string>
  polls: StoredPoll[]
  recruitmentNeeds: StoredRecruitNeed[]
  streamNotices: StreamNotice[]
  raidStates?: Record<string, StoredRaidState>
  bankRequests?: StoredBankRequest[]
  bankLedger?: StoredBankTransaction[]
  bankSnapshot?: StoredBankSnapshot | null
  bankHistory?: StoredBankLogEntry[]
  bankSyncToken?: string
  attuneSnapshot?: StoredAttuneSnapshot | null
  attuneSyncToken?: string
  tacticalPositions?: StoredTacticalPositionsMap
  tacticalMarkers?: StoredTacticalMarkersMap
  tacticalBossOverrides?: StoredBossTacticsMap
  messages?: StoredGuildMessage[]
  anonymousMessages?: StoredAnonymousMessage[]
  deletedAnonymousMessageIds?: Record<string, string>
  raidSystem?: RaidSystemStore
  raidReadiness?: StoredRaidReadinessState | null
  armoryAudit?: StoredArmoryAuditState | null
  armoryRankMappings?: ArmoryRankMapping[]
  progressTracker?: GuildProgressTrackerState | null
  siteCopy?: Record<string, string>
  mainChangeRequests?: StoredMainChangeRequest[]
}

const PATH = 'turx-guild-store.json'
const REDIS_KEY = 'turx-guild-store'
const REDIS_REV_KEY = `${REDIS_KEY}:rev`
const GZIP_PREFIX = 'gz:'

// Cache reads in memory for 5 minutes across warm Vercel Fluid Compute invocations,
// validate against a ~20-byte revision key before re-downloading the full payload,
// and immediately update cache on every write (mutateGuildStore).
const READ_CACHE_TTL_MS = 5 * 60_000

type StoreCacheEntry = {
  store: GuildStore
  fetchedAt: number
  etag?: string
  rev?: string | null
}

const globalForStore = globalThis as unknown as {
  __turxStoreCache?: StoreCacheEntry
  __turxStoreInFlight?: Promise<GuildStore> | null
  __turxLastDailyBackupDate?: string
  __turxSnapshotsChecked?: boolean
}

export function emptyStore(): GuildStore {
  return {
    users: [],
    deletedUsers: {},
    applications: [],
    deletedApplicationIds: {},
    polls: [],
    recruitmentNeeds: [],
    streamNotices: [],
    raidStates: {},
    bankRequests: [],
    bankLedger: [],
    bankSnapshot: null,
    bankHistory: [],
    bankSyncToken: '',
    attuneSnapshot: null,
    attuneSyncToken: '',
    tacticalPositions: {},
    tacticalMarkers: {},
    tacticalBossOverrides: {},
    messages: [],
    anonymousMessages: [],
    deletedAnonymousMessageIds: {},
    raidSystem: defaultRaidSystemStore(),
    raidReadiness: createDefaultRaidReadinessState(),
    armoryAudit: null,
    armoryRankMappings: DEFAULT_ARMORY_RANK_MAPPINGS.map((m) => ({ ...m })),
    progressTracker: null,
    siteCopy: {},
    mainChangeRequests: [],
  }
}

function normalizeApplicationDiscord(discord: unknown): string {
  return String(discord || '')
    .trim()
    .replace(/^@+/, '')
    .toLowerCase()
}

function normalizeApplicationStatus(status: unknown): StoredApplication['status'] {
  if (status === 'APPROVED' || status === 'REJECTED' || status === 'PENDING') {
    return status
  }
  return 'PENDING'
}

function isMeaningfulLogsValue(logs: unknown): boolean {
  if (typeof logs !== 'string') return false
  const trimmed = logs.trim()
  return Boolean(trimmed && trimmed.toLowerCase() !== 'belirtilmemiş' && trimmed.toLowerCase() !== 'belirtilmedi')
}

function applicationFingerprint(
  a: Pick<StoredApplication, 'charName' | 'charSurname' | 'discord' | 'characterClass' | 'spec'>,
): string {
  const fullName = `${formatCharacterNamePart(a.charName)} ${formatCharacterNamePart(a.charSurname)}`
    .trim()
    .toLowerCase()
  const discord = normalizeApplicationDiscord(a.discord)
  if (!fullName || !discord) return ''
  const cls = String(a.characterClass || '').trim().toLowerCase()
  const spec = String(a.spec || '').trim().toLowerCase()
  return `${fullName}|${discord}|${cls}|${spec}`
}

function areApplicationsDuplicates(a: StoredApplication, b: StoredApplication): boolean {
  if (a.id && b.id && a.id === b.id) return true
  const fpA = applicationFingerprint(a)
  const fpB = applicationFingerprint(b)
  if (!fpA || fpA !== fpB) return false

  const dateA = String(a.date || '').trim()
  const dateB = String(b.date || '').trim()
  if (dateA && dateB && dateA === dateB) return true

  const numA = Number(a.id)
  const numB = Number(b.id)
  if (
    Number.isFinite(numA) &&
    Number.isFinite(numB) &&
    numA > 1_000_000_000_000 &&
    numB > 1_000_000_000_000 &&
    Math.abs(numA - numB) <= 10 * 60_000
  ) {
    return true
  }

  const expA = String(a.experience || '').trim().toLowerCase()
  const expB = String(b.experience || '').trim().toLowerCase()
  if (expA && expB && expA === expB && (a.status === 'PENDING' || b.status === 'PENDING')) {
    return true
  }

  return false
}

function mergeDuplicateApplications(
  primary: StoredApplication,
  duplicate: StoredApplication,
): StoredApplication {
  const preferDuplicateDecision = primary.status === 'PENDING' && duplicate.status !== 'PENDING'
  const winner = preferDuplicateDecision ? duplicate : primary
  const fallback = preferDuplicateDecision ? primary : duplicate

  const pickNonEmpty = (a: unknown, b: unknown): string => {
    const strA = typeof a === 'string' ? a.trim() : ''
    if (strA) return strA
    return typeof b === 'string' ? b.trim() : ''
  }

  const mergedLogs = isMeaningfulLogsValue(winner.logs)
    ? winner.logs.trim()
    : isMeaningfulLogsValue(fallback.logs)
      ? fallback.logs.trim()
      : pickNonEmpty(winner.logs, fallback.logs) || 'Belirtilmemiş'

  return {
    id: winner.id || fallback.id,
    accountName: pickNonEmpty(winner.accountName, fallback.accountName),
    charName: formatCharacterNamePart(pickNonEmpty(winner.charName, fallback.charName)),
    charSurname: formatCharacterNamePart(pickNonEmpty(winner.charSurname, fallback.charSurname)),
    discord: pickNonEmpty(winner.discord, fallback.discord),
    race: pickNonEmpty(winner.race, fallback.race),
    characterClass: pickNonEmpty(winner.characterClass, fallback.characterClass) || 'Warrior',
    spec: pickNonEmpty(winner.spec, fallback.spec),
    logs: mergedLogs,
    experience: pickNonEmpty(winner.experience, fallback.experience),
    previousGuilds: pickNonEmpty(winner.previousGuilds, fallback.previousGuilds),
    status: winner.status,
    date: pickNonEmpty(winner.date, fallback.date),
  }
}

export function deduplicateApplications(
  rawApps: StoredApplication[],
  deletedIds?: Record<string, string>,
): StoredApplication[] {
  const deleted = deletedIds || {}
  const result: StoredApplication[] = []

  for (let idx = 0; idx < rawApps.length; idx++) {
    const raw = rawApps[idx]
    if (!raw || typeof raw !== 'object') continue

    const charName = formatCharacterNamePart(raw.charName)
    const charSurname = formatCharacterNamePart(raw.charSurname)
    const discord = typeof raw.discord === 'string' ? raw.discord.trim() : String(raw.discord ?? '').trim()
    const characterClass =
      typeof raw.characterClass === 'string' && raw.characterClass.trim() ? raw.characterClass.trim() : 'Warrior'
    const spec = typeof raw.spec === 'string' ? raw.spec.trim() : ''
    const fp = applicationFingerprint({ charName, charSurname, discord, characterClass, spec })
    const rawId = raw.id !== undefined && raw.id !== null ? String(raw.id).trim() : ''
    const id = rawId || `app_${idx}_${(fp || 'entry').replace(/[^a-z0-9]+/g, '_')}`

    if (deleted[id]) continue

    const normalized: StoredApplication = {
      id,
      accountName: typeof raw.accountName === 'string' ? raw.accountName.trim() : '',
      charName,
      charSurname,
      discord,
      race: typeof raw.race === 'string' ? raw.race.trim() : '',
      characterClass,
      spec,
      logs: typeof raw.logs === 'string' && raw.logs.trim() ? raw.logs.trim() : 'Belirtilmemiş',
      experience: typeof raw.experience === 'string' ? raw.experience.trim() : '',
      previousGuilds: typeof raw.previousGuilds === 'string' ? raw.previousGuilds.trim() : '',
      status: normalizeApplicationStatus(raw.status),
      date: typeof raw.date === 'string' ? raw.date.trim() : '',
    }

    const dupIndex = result.findIndex((existing) => areApplicationsDuplicates(existing, normalized))
    if (dupIndex >= 0) {
      result[dupIndex] = mergeDuplicateApplications(result[dupIndex], normalized)
    } else {
      result.push(normalized)
    }
  }

  return result
}

export function findMatchingDuplicateApplication(
  applications: StoredApplication[],
  incoming: StoredApplication,
): StoredApplication | undefined {
  const incomingFp = applicationFingerprint(incoming)
  return applications.find((existing) => {
    if (areApplicationsDuplicates(existing, incoming)) return true
    if (incomingFp && existing.status === 'PENDING' && applicationFingerprint(existing) === incomingFp) {
      return true
    }
    return false
  })
}

function normalizeStore(data: Partial<GuildStore> | null | undefined): GuildStore {
  if (!data || typeof data !== 'object') return emptyStore()
  const deletedUsers: Record<string, string> =
    data.deletedUsers && typeof data.deletedUsers === 'object' ? { ...data.deletedUsers } : {}
  const rawUsers = Array.isArray(data.users) ? data.users : []
  const users = rawUsers.map((user) => {
    const profile = { ...(user.profile || {}) } as Record<string, unknown>
    profile.availability = normalizeAvailability(profile.availability)
    if (typeof profile.fullName === 'string' && profile.fullName.trim()) {
      profile.fullName = formatTurkishPersonName(profile.fullName)
    }
    const characters = Array.isArray(user.characters)
      ? user.characters.map((ch) =>
          ch && typeof ch === 'object'
            ? normalizeCharacterNameFields(ch as Record<string, unknown>)
            : ch,
        )
      : user.characters
    const normalizedAccount = {
      ...user,
      profile,
      characters,
    }
    return {
      ...normalizedAccount,
      role: resolveUserRole(normalizedAccount),
    }
  })
  const armoryAudit =
    data.armoryAudit && typeof data.armoryAudit === 'object'
      ? {
          lastCheckedAt: String(data.armoryAudit.lastCheckedAt || ''),
          source: (data.armoryAudit.source === 'cron' ? 'cron' : 'manual') as 'cron' | 'manual',
          totalScanned: Number(data.armoryAudit.totalScanned) || 0,
          verifiedTurxCount: Number(data.armoryAudit.verifiedTurxCount) || 0,
          armoryUnavailableCount: Number(data.armoryAudit.armoryUnavailableCount) || 0,
          flaggedUsers: Array.isArray(data.armoryAudit.flaggedUsers)
            ? data.armoryAudit.flaggedUsers.map((f) => ({
                ...f,
                mainCharName:
                  f.mainCharName && f.mainCharName !== '—'
                    ? formatCharacterNamePart(f.mainCharName)
                    : f.mainCharName,
              }))
            : [],
        }
      : null
  const normalizedRaidSystem = normalizeRaidSystemStore(data.raidSystem)
  for (const ev of normalizedRaidSystem.events) {
    for (const s of ev.signups) {
      if (s.characterName) s.characterName = formatCharacterNamePart(s.characterName)
    }
  }
  const normalizedRaidReadiness = normalizeRaidReadinessState(data.raidReadiness)
  for (const snap of Object.values(normalizedRaidReadiness.snapshots)) {
    if (snap?.characterName) snap.characterName = formatCharacterNamePart(snap.characterName)
  }
  const normalizedRaidStates: Record<string, StoredRaidState> = {}
  if (typeof data.raidStates === 'object' && data.raidStates !== null) {
    for (const [k, st] of Object.entries(data.raidStates)) {
      normalizedRaidStates[k] = {
        ...st,
        signups: Array.isArray(st.signups)
          ? st.signups.map((s) => ({
              ...s,
              characterName: s.characterName ? formatCharacterNamePart(s.characterName) : s.characterName,
            }))
          : [],
      }
    }
  }
  const deletedApplicationIds: Record<string, string> =
    data.deletedApplicationIds && typeof data.deletedApplicationIds === 'object'
      ? { ...data.deletedApplicationIds }
      : {}
  return {
    users,
    deletedUsers,
    applications: deduplicateApplications(
      Array.isArray(data.applications) ? data.applications : [],
      deletedApplicationIds,
    ),
    deletedApplicationIds,
    polls: Array.isArray(data.polls) ? data.polls : [],
    recruitmentNeeds: Array.isArray(data.recruitmentNeeds) ? data.recruitmentNeeds : [],
    streamNotices: Array.isArray(data.streamNotices) ? data.streamNotices : [],
    raidStates: normalizedRaidStates,
    bankRequests: Array.isArray(data.bankRequests) ? data.bankRequests : [],
    bankLedger: Array.isArray(data.bankLedger) ? data.bankLedger : [],
    bankSnapshot: normalizeStoredBankSnapshot(data.bankSnapshot),
    bankHistory: Array.isArray(data.bankHistory) ? data.bankHistory.slice(0, 500) : [],
    bankSyncToken: typeof data.bankSyncToken === 'string' ? data.bankSyncToken.trim() : '',
    attuneSnapshot: normalizeStoredAttuneSnapshot(data.attuneSnapshot),
    attuneSyncToken: typeof data.attuneSyncToken === 'string' ? data.attuneSyncToken.trim() : '',
    tacticalPositions: normalizeTacticalPositions(data.tacticalPositions),
    tacticalMarkers: normalizeTacticalMarkers(data.tacticalMarkers),
    tacticalBossOverrides: normalizeTacticalBossOverrides(data.tacticalBossOverrides),
    messages: Array.isArray(data.messages) ? data.messages : [],
    anonymousMessages: Array.isArray(data.anonymousMessages)
      ? data.anonymousMessages
          .filter((m) => m && typeof m === 'object' && typeof m.id === 'string' && typeof m.message === 'string')
          .map((m) => ({
            id: m.id,
            to: typeof m.to === 'string' && m.to.trim() ? m.to : 'Guild Master + Görevliler',
            recipientScope: (m.recipientScope === 'GM_ONLY' || m.to === 'Sadece Guild Master'
              ? 'GM_ONLY'
              : 'GM_AND_OFFICERS') as AnonymousRecipientScope,
            topic: typeof m.topic === 'string' && m.topic.trim() ? m.topic : 'Diğer',
            message: m.message,
            createdAt: typeof m.createdAt === 'string' && m.createdAt ? m.createdAt : new Date().toISOString(),
            readBy: m.readBy && typeof m.readBy === 'object' ? { ...m.readBy } : {},
          }))
      : [],
    deletedAnonymousMessageIds:
      data.deletedAnonymousMessageIds && typeof data.deletedAnonymousMessageIds === 'object'
        ? { ...data.deletedAnonymousMessageIds }
        : {},
    raidSystem: normalizedRaidSystem,
    raidReadiness: normalizedRaidReadiness,
    armoryAudit,
    armoryRankMappings: normalizeArmoryRankMappings(data.armoryRankMappings),
    progressTracker: data.progressTracker ?? null,
    siteCopy: normalizeSiteCopy(data.siteCopy),
    mainChangeRequests: Array.isArray(data.mainChangeRequests)
      ? data.mainChangeRequests.map((req) => ({
          ...req,
          currentMain: req.currentMain
            ? {
                ...req.currentMain,
                firstName: formatCharacterNamePart(req.currentMain.firstName),
                lastName: formatCharacterNamePart(req.currentMain.lastName),
              }
            : req.currentMain,
          requestedMain: req.requestedMain
            ? {
                ...req.requestedMain,
                firstName: formatCharacterNamePart(req.requestedMain.firstName),
                lastName: formatCharacterNamePart(req.requestedMain.lastName),
              }
            : req.requestedMain,
        }))
      : [],
  }
}

function cloneStore(store: GuildStore): GuildStore {
  return structuredClone(store)
}

export function resolveUserRole(account: {
  email: string
  role?: GuildRank
  characters?: unknown[]
  onboardingComplete?: boolean
  siteRankManual?: boolean
  armoryPromotedAt?: string
}): SiteUserRank {
  if (isGuildMasterEmail(account.email)) return 'Guild Master'
  const r = (account.role as string | undefined)?.trim()
  const lower = (r || '').toLowerCase()
  if (r === 'Guild Master' || lower === 'gm') return 'Guild Master'
  if (r === 'Görevli' || lower === 'officer' || lower === 'görevli') return 'Görevli'
  if (lower === 'ongoing') return 'OnGoing'

  const hasCharsArray = Array.isArray(account.characters)
  const verifiedTurx = hasCharsArray && hasVerifiedTurxMain(account.characters as OnboardingCharacter[])

  if (r === 'Turx') {
    if (
      hasCharsArray &&
      !account.siteRankManual &&
      !account.armoryPromotedAt &&
      account.onboardingComplete !== true &&
      !verifiedTurx
    ) {
      return 'OnGoing'
    }
    return 'Turx'
  }

  // Legacy values (Raider, Alt, Sosyal, Member, Raid Leader, undefined):
  // verified TURX accounts normalize to 'Turx', unverified accounts normalize to 'OnGoing'.
  if (hasCharsArray) {
    return verifiedTurx || account.onboardingComplete === true ? 'Turx' : 'OnGoing'
  }
  return r ? normalizeGuildRank(r) : 'OnGoing'
}

export function roleForEmail(email: string, currentRole?: GuildRank): SiteUserRank {
  if (isGuildMasterEmail(email)) return 'Guild Master'
  if (currentRole && currentRole !== 'Guild Master' && currentRole !== 'GM') {
    return resolveUserRole({ email, role: currentRole })
  }
  return 'OnGoing'
}

/**
 * Automatically promotes an OnGoing user to 'Turx' once their Main character is verified
 * as a TURX guild member on WoW Forever Armory.
 * Never touches GM or Görevli accounts, and never auto-demotes existing Turx users.
 */
export function promoteAccountIfArmoryVerified(
  account: StoredAccount,
  nowIso: string = new Date().toISOString(),
): boolean {
  if (isGuildMasterEmail(account.email)) return false
  const chars = Array.isArray(account.characters) ? (account.characters as OnboardingCharacter[]) : []
  if (!hasVerifiedTurxMain(chars)) return false
  const currentRole = resolveUserRole(account)
  if (currentRole !== 'OnGoing') return false
  if (account.siteRankManual) return false
  account.role = 'Turx'
  account.armoryPromotedAt = nowIso
  return true
}

export function publicAccount(account: StoredAccount) {
  return {
    username: account.username,
    email: account.email,
    role: resolveUserRole(account),
  }
}

function getRedisCredentials(): { url: string; token: string } | null {
  const url = (
    process.env.UPSTASH_REDIS_REST_URL ||
    process.env.KV_REST_API_URL ||
    process.env.STORAGE_KV_REST_API_URL ||
    process.env.STORAGE_REST_API_URL ||
    ''
  )
    .trim()
    .replace(/\/+$/, '')
  const token = (
    process.env.UPSTASH_REDIS_REST_TOKEN ||
    process.env.KV_REST_API_TOKEN ||
    process.env.STORAGE_KV_REST_API_TOKEN ||
    process.env.STORAGE_REST_API_TOKEN ||
    ''
  ).trim()
  if (url && token) return { url, token }
  return null
}

function hasBlobToken() {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN?.trim())
}

export function blobConfigured() {
  return Boolean(getRedisCredentials() || hasBlobToken())
}

function encodeStoreForRedis(store: GuildStore): string {
  const json = JSON.stringify(store)
  try {
    const compressed = `${GZIP_PREFIX}${gzipSync(Buffer.from(json, 'utf8'), { level: 6 }).toString('base64')}`
    return compressed.length < json.length ? compressed : json
  } catch {
    return json
  }
}

function decodeStoreFromRedis(raw: string | Partial<GuildStore>): Partial<GuildStore> {
  if (typeof raw !== 'string') return raw
  if (raw.startsWith(GZIP_PREFIX)) {
    const json = gunzipSync(Buffer.from(raw.slice(GZIP_PREFIX.length), 'base64')).toString('utf8')
    return JSON.parse(json) as Partial<GuildStore>
  }
  return JSON.parse(raw) as Partial<GuildStore>
}

async function redisErrorSnippet(res: Response): Promise<string> {
  try {
    const text = (await res.text()).trim().replace(/\s+/g, ' ')
    return text ? `: ${text.slice(0, 180)}` : ''
  } catch {
    return ''
  }
}

async function redisGetRev(creds: { url: string; token: string }): Promise<string | null> {
  const res = await fetch(`${creds.url}/get/${encodeURIComponent(REDIS_REV_KEY)}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${creds.token}` },
    cache: 'no-store',
  })
  if (!res.ok) {
    throw new Error(`Redis GET rev failed with status ${res.status}${await redisErrorSnippet(res)}`)
  }
  const payload = (await res.json()) as { result?: string | null }
  return typeof payload.result === 'string' && payload.result.trim() ? payload.result.trim() : null
}

async function redisSetRev(creds: { url: string; token: string }, rev: string, onlyIfMissing = false): Promise<boolean> {
  const qs = onlyIfMissing ? '?NX=true' : ''
  const res = await fetch(`${creds.url}/set/${encodeURIComponent(REDIS_REV_KEY)}${qs}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'text/plain; charset=utf-8',
    },
    body: rev,
    cache: 'no-store',
  })
  if (!res.ok) return false
  const payload = (await res.json().catch(() => ({}))) as { result?: string | null }
  return payload.result === 'OK'
}

async function redisGetKey(creds: { url: string; token: string }, key: string): Promise<GuildStore | null> {
  const res = await fetch(`${creds.url}/get/${encodeURIComponent(key)}`, {
    method: 'GET',
    headers: { Authorization: `Bearer ${creds.token}` },
    cache: 'no-store',
  })
  if (!res.ok) {
    throw new Error(`Redis GET failed with status ${res.status}${await redisErrorSnippet(res)}`)
  }
  const payload = (await res.json()) as { result?: string | Partial<GuildStore> | null }
  if (!payload.result) return null
  const parsed = decodeStoreFromRedis(payload.result)
  return normalizeStore(parsed)
}

async function redisGetStore(creds: { url: string; token: string }): Promise<GuildStore | null> {
  return redisGetKey(creds, REDIS_KEY)
}

async function redisSetStore(creds: { url: string; token: string }, store: GuildStore): Promise<string | null> {
  const encoded = encodeStoreForRedis(store)
  const res = await fetch(`${creds.url}/set/${encodeURIComponent(REDIS_KEY)}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${creds.token}`,
      'Content-Type': 'text/plain; charset=utf-8',
    },
    body: encoded,
    cache: 'no-store',
  })
  if (!res.ok) {
    throw new Error(`Redis SET failed with status ${res.status}${await redisErrorSnippet(res)}`)
  }
  const nextRev = `${Date.now()}-${randomBytes(4).toString('hex')}`
  const revSaved = await redisSetRev(creds, nextRev).catch(() => false)
  return revSaved ? nextRev : null
}

const REDIS_LOCK_KEY = `${REDIS_KEY}:write-lock`

async function acquireRedisLock(creds: { url: string; token: string }): Promise<string | null> {
  const token = `${Date.now()}-${randomBytes(6).toString('hex')}`
  const deadline = Date.now() + 3500
  while (Date.now() < deadline) {
    try {
      const res = await fetch(
        `${creds.url}/set/${encodeURIComponent(REDIS_LOCK_KEY)}/${encodeURIComponent(token)}?NX=true&PX=8000`,
        {
          method: 'POST',
          headers: { Authorization: `Bearer ${creds.token}` },
          cache: 'no-store',
        },
      )
      if (res.ok) {
        const payload = (await res.json().catch(() => ({}))) as { result?: string | null }
        if (payload.result === 'OK') return token
      } else {
        // If lock endpoint fails, don't block writes indefinitely
        return null
      }
    } catch {
      return null
    }
    await new Promise((r) => setTimeout(r, 80 + Math.floor(Math.random() * 60)))
  }
  return null
}

async function releaseRedisLock(creds: { url: string; token: string }, token: string | null): Promise<void> {
  if (!token) return
  try {
    const checkRes = await fetch(`${creds.url}/get/${encodeURIComponent(REDIS_LOCK_KEY)}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${creds.token}` },
      cache: 'no-store',
    })
    if (checkRes.ok) {
      const payload = (await checkRes.json().catch(() => ({}))) as { result?: string | null }
      if (payload.result === token) {
        await fetch(`${creds.url}/del/${encodeURIComponent(REDIS_LOCK_KEY)}`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${creds.token}` },
          cache: 'no-store',
        })
      }
    }
  } catch {
    // Lock will auto-expire via PX=8000
  }
}

async function readBlobStore(forceRefresh = false): Promise<{ store: GuildStore; etag?: string }> {
  const cached = globalForStore.__turxStoreCache
  const result = await get(PATH, {
    access: 'private',
    useCache: !forceRefresh,
    ...(!forceRefresh && cached?.etag ? { ifNoneMatch: cached.etag } : {}),
  })
  if (!result) {
    return { store: emptyStore() }
  }
  if (result.statusCode === 304 && cached) {
    return { store: cached.store, etag: result.blob.etag || cached.etag }
  }
  if (result.statusCode !== 200 || !result.stream) {
    return { store: cached?.store ?? emptyStore(), etag: cached?.etag }
  }
  const data = (await new Response(result.stream).json()) as Partial<GuildStore>
  return {
    store: normalizeStore(data),
    etag: result.blob.etag,
  }
}

export function mergeGuildStores(current: GuildStore, incoming: Partial<GuildStore>): GuildStore {
  const base = normalizeStore(incoming)
  const target = normalizeStore(current)

  // Merge deleted-user tombstones so intentionally removed users are never resurrected from older snapshots
  const deletedUsers: Record<string, string> = {
    ...(base.deletedUsers || {}),
    ...(target.deletedUsers || {}),
  }

  // Merge users (prefer fuller profile/characters from either side, keep current role if promoted)
  const userMap = new Map<string, StoredAccount>()
  for (const u of base.users) {
    if (!u?.username) continue
    const key = u.username.toLowerCase()
    if (deletedUsers[key] && !target.users.some((tu) => tu?.username?.toLowerCase() === key)) {
      continue
    }
    userMap.set(key, cloneStore({ ...emptyStore(), users: [u] }).users[0])
  }
  for (const u of target.users) {
    if (!u?.username) continue
    const key = u.username.toLowerCase()
    const prev = userMap.get(key)
    if (!prev) {
      userMap.set(key, u)
    } else {
      const mergedCreatedAt = (() => {
        const t1 = prev.createdAt ? Date.parse(prev.createdAt) : Number.NaN
        const t2 = u.createdAt ? Date.parse(u.createdAt) : Number.NaN
        const v1 = Number.isFinite(t1)
        const v2 = Number.isFinite(t2)
        if (v1 && v2) return t1 <= t2 ? prev.createdAt : u.createdAt
        return v1 ? prev.createdAt : v2 ? u.createdAt : undefined
      })()
      userMap.set(key, {
        ...prev,
        ...u,
        ...(mergedCreatedAt ? { createdAt: mergedCreatedAt } : {}),
        role: prev.role && prev.role !== 'Turx' ? prev.role : u.role || prev.role,
        profile: u.profile && Object.keys(u.profile).length > 0 ? u.profile : prev.profile,
        characters: Array.isArray(u.characters) && u.characters.length > 0 ? u.characters : prev.characters,
        staffInterests:
          Array.isArray(u.staffInterests) && u.staffInterests.length > 0 ? u.staffInterests : prev.staffInterests,
        links: { ...(prev.links || {}), ...(u.links || {}) },
      })
    }
  }

  // Merge applications by id (respect deleted tombstones, deduplicate, keep newest first)
  const deletedApplicationIds: Record<string, string> = {
    ...(base.deletedApplicationIds || {}),
    ...(target.deletedApplicationIds || {}),
  }
  const appMap = new Map<string, StoredApplication>()
  for (const a of [...base.applications, ...target.applications]) {
    if (!a?.id || deletedApplicationIds[a.id]) continue
    appMap.set(a.id, a)
  }
  const mergedApplications = deduplicateApplications(
    [...appMap.values()].sort((a, b) => (Number(b.id) || 0) - (Number(a.id) || 0)),
    deletedApplicationIds,
  )

  // Merge polls by id
  const pollMap = new Map<string, StoredPoll>()
  for (const p of [...base.polls, ...target.polls]) {
    if (!p?.id) continue
    const existingPoll = pollMap.get(p.id)
    if (!existingPoll) {
      pollMap.set(p.id, p)
    } else {
      const voteMap = new Map<string, StoredPollVote>()
      for (const v of [...(existingPoll.votes || []), ...(p.votes || [])]) {
        if (v?.username) voteMap.set(v.username.toLowerCase(), v)
      }
      pollMap.set(p.id, { id: p.id, votes: [...voteMap.values()] })
    }
  }

  // Merge raid states
  const raidStates: Record<string, StoredRaidState> = { ...(base.raidStates || {}) }
  for (const [raidId, state] of Object.entries(target.raidStates || {})) {
    const prev = raidStates[raidId]
    if (!prev) {
      raidStates[raidId] = state
    } else {
      const signupMap = new Map<string, StoredRaidSignup>()
      for (const s of [...(prev.signups || []), ...(state.signups || [])]) {
        if (s?.id) signupMap.set(s.id, s)
      }
      raidStates[raidId] = {
        ...prev,
        ...state,
        signups: [...signupMap.values()],
      }
    }
  }

  // Merge bank requests & ledger
  const bankReqMap = new Map<string, StoredBankRequest>()
  for (const r of [...(base.bankRequests || []), ...(target.bankRequests || [])]) {
    if (r?.id) bankReqMap.set(r.id, r)
  }
  const bankLedgerMap = new Map<string, StoredBankTransaction>()
  for (const t of [...(base.bankLedger || []), ...(target.bankLedger || [])]) {
    if (t?.id) bankLedgerMap.set(t.id, t)
  }

  // Merge broadcast messages
  const msgMap = new Map<string, StoredGuildMessage>()
  for (const m of (base.messages || [])) {
    if (m?.id) msgMap.set(m.id, { ...m, readBy: { ...(m.readBy || {}) } })
  }
  for (const m of (target.messages || [])) {
    if (!m?.id) continue
    const prev = msgMap.get(m.id)
    if (!prev) {
      msgMap.set(m.id, { ...m, readBy: { ...(m.readBy || {}) } })
    } else {
      msgMap.set(m.id, {
        ...prev,
        ...m,
        readBy: { ...(prev.readBy || {}), ...(m.readBy || {}) },
      })
    }
  }

  const mergedMessages = Array.from(msgMap.values()).sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  // Merge anonymous messages (respect deleted tombstones)
  const deletedAnonymousMessageIds: Record<string, string> = {
    ...(base.deletedAnonymousMessageIds || {}),
    ...(target.deletedAnonymousMessageIds || {}),
  }
  const anonMap = new Map<string, StoredAnonymousMessage>()
  for (const m of base.anonymousMessages || []) {
    if (!m?.id || deletedAnonymousMessageIds[m.id]) continue
    anonMap.set(m.id, { ...m, readBy: { ...(m.readBy || {}) } })
  }
  for (const m of target.anonymousMessages || []) {
    if (!m?.id || deletedAnonymousMessageIds[m.id]) continue
    const prev = anonMap.get(m.id)
    if (!prev) {
      anonMap.set(m.id, { ...m, readBy: { ...(m.readBy || {}) } })
    } else {
      anonMap.set(m.id, {
        ...prev,
        ...m,
        readBy: { ...(prev.readBy || {}), ...(m.readBy || {}) },
      })
    }
  }
  const mergedAnonymousMessages = Array.from(anonMap.values()).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt),
  )

  const mainChangeReqMap = new Map<string, StoredMainChangeRequest>()
  for (const r of [...(base.mainChangeRequests || []), ...(target.mainChangeRequests || [])]) {
    if (r?.id) mainChangeReqMap.set(r.id, r)
  }
  const mergedMainChangeRequests = [...mainChangeReqMap.values()].sort((a, b) =>
    (b.createdAt || '').localeCompare(a.createdAt || ''),
  )

  return {
    users: [...userMap.values()],
    deletedUsers,
    applications: mergedApplications,
    deletedApplicationIds,
    polls: [...pollMap.values()],
    recruitmentNeeds:
      target.recruitmentNeeds.length > 0 ? target.recruitmentNeeds : base.recruitmentNeeds,
    streamNotices: target.streamNotices.length > 0 ? target.streamNotices : base.streamNotices,
    raidStates,
    bankRequests: [...bankReqMap.values()],
    bankLedger: [...bankLedgerMap.values()],
    bankSnapshot:
      target.bankSnapshot && base.bankSnapshot
        ? target.bankSnapshot.scannedAt >= base.bankSnapshot.scannedAt
          ? target.bankSnapshot
          : base.bankSnapshot
        : target.bankSnapshot || base.bankSnapshot || null,
    bankHistory: mergeBankHistory(base.bankHistory, target.bankHistory, 500),
    bankSyncToken: target.bankSyncToken || base.bankSyncToken || '',
    attuneSnapshot:
      target.attuneSnapshot && base.attuneSnapshot
        ? target.attuneSnapshot.syncedAt >= base.attuneSnapshot.syncedAt
          ? target.attuneSnapshot
          : base.attuneSnapshot
        : target.attuneSnapshot || base.attuneSnapshot || null,
    attuneSyncToken: target.attuneSyncToken || base.attuneSyncToken || '',
    tacticalPositions: {
      ...normalizeTacticalPositions(base.tacticalPositions),
      ...normalizeTacticalPositions(target.tacticalPositions),
    },
    tacticalMarkers: {
      ...normalizeTacticalMarkers(base.tacticalMarkers),
      ...normalizeTacticalMarkers(target.tacticalMarkers),
    },
    tacticalBossOverrides: {
      ...normalizeTacticalBossOverrides(base.tacticalBossOverrides),
      ...normalizeTacticalBossOverrides(target.tacticalBossOverrides),
    },
    messages: mergedMessages,
    anonymousMessages: mergedAnonymousMessages,
    deletedAnonymousMessageIds,
    raidSystem: target.raidSystem ? normalizeRaidSystemStore(target.raidSystem) : normalizeRaidSystemStore(base.raidSystem),
    armoryAudit:
      target.armoryAudit && base.armoryAudit
        ? target.armoryAudit.lastCheckedAt >= base.armoryAudit.lastCheckedAt
          ? target.armoryAudit
          : base.armoryAudit
        : target.armoryAudit || base.armoryAudit || null,
    armoryRankMappings:
      Array.isArray(target.armoryRankMappings) && target.armoryRankMappings.length > 0
        ? target.armoryRankMappings
        : base.armoryRankMappings,
    progressTracker: target.progressTracker ?? base.progressTracker ?? null,
    siteCopy:
      target.siteCopy && Object.keys(target.siteCopy).length > 0
        ? normalizeSiteCopy(target.siteCopy)
        : normalizeSiteCopy(base.siteCopy),
    mainChangeRequests: mergedMainChangeRequests,
  }
}

async function recoverFromRecentSnapshots(
  redis: { url: string; token: string },
  current: GuildStore,
): Promise<GuildStore> {
  if (globalForStore.__turxSnapshotsChecked) return current
  globalForStore.__turxSnapshotsChecked = true

  let merged = current
  let changed = false
  const now = Date.now()
  for (let daysAgo = 0; daysAgo <= 3; daysAgo++) {
    const dateStr = new Date(now - daysAgo * 86_400_000).toISOString().slice(0, 10)
    const snapshotKey = `${REDIS_KEY}:backup:${dateStr}`
    try {
      const snap = await redisGetKey(redis, snapshotKey)
      if (!snap) continue
      const prevApps = merged.applications.length
      const prevUsers = merged.users.length
      const candidate = mergeGuildStores(merged, snap)
      if (candidate.applications.length > prevApps || candidate.users.length > prevUsers) {
        merged = candidate
        changed = true
      }
    } catch {
      // ignore missing/unreachable snapshot
    }
  }
  if (changed) {
    try {
      await redisSetStore(redis, merged)
    } catch {
      // ignore write error during recovery
    }
    return merged
  }
  return current
}

async function fetchStoreFromBackend(forceRefresh = false): Promise<GuildStore> {
  const redis = getRedisCredentials()
  if (redis) {
    let [fromRedis, currentRev] = await Promise.all([
      redisGetStore(redis),
      redisGetRev(redis).catch(() => null),
    ])
    const needsBlobHydration =
      !fromRedis ||
      (fromRedis.users.length <= 2 &&
        fromRedis.applications.length === 0 &&
        fromRedis.polls.length === 0)

    if (fromRedis && !needsBlobHydration) {
      if (!currentRev) {
        const seedRev = `${Date.now()}-${randomBytes(4).toString('hex')}`
        const seeded = await redisSetRev(redis, seedRev, true).catch(() => false)
        currentRev = seeded ? seedRev : await redisGetRev(redis).catch(() => null)
      }
      globalForStore.__turxStoreCache = {
        store: fromRedis,
        fetchedAt: Date.now(),
        rev: currentRev,
      }
      return fromRedis
    }

    // Only check daily snapshots when the main key looks missing/empty (never on healthy cold starts)
    if (!fromRedis || (fromRedis.users.length === 0 && fromRedis.applications.length === 0)) {
      const recovered = await recoverFromRecentSnapshots(redis, fromRedis ?? emptyStore())
      if (recovered.users.length > 0 || recovered.applications.length > 0) {
        const nextRev = await redisGetRev(redis).catch(() => null)
        globalForStore.__turxStoreCache = {
          store: recovered,
          fetchedAt: Date.now(),
          rev: nextRev,
        }
        return recovered
      }
    }

    // Auto-migrate or merge existing data from Vercel Blob to Redis when Blob becomes available
    if (hasBlobToken()) {
      try {
        const migrated = await readBlobStore(forceRefresh)
        if (migrated.store.users.length > 0 || migrated.store.applications.length > 0 || migrated.store.polls.length > 0) {
          const merged = fromRedis ? mergeGuildStores(fromRedis, migrated.store) : migrated.store
          const nextRev = await redisSetStore(redis, merged)
          globalForStore.__turxStoreCache = {
            store: merged,
            fetchedAt: Date.now(),
            etag: migrated.etag,
            rev: nextRev,
          }
          return merged
        }
      } catch {
        // Blob might still be locked; fall back to whatever is in Redis
      }
    }

    const fallback = fromRedis ?? emptyStore()
    globalForStore.__turxStoreCache = {
      store: fallback,
      fetchedAt: Date.now(),
      rev: currentRev,
    }
    return fallback
  }

  if (!hasBlobToken()) return emptyStore()

  try {
    const { store, etag } = await readBlobStore(forceRefresh)
    globalForStore.__turxStoreCache = {
      store,
      fetchedAt: Date.now(),
      etag,
    }
    return store
  } catch (err) {
    if (err instanceof BlobNotFoundError) {
      const fresh = emptyStore()
      globalForStore.__turxStoreCache = {
        store: fresh,
        fetchedAt: Date.now(),
      }
      return fresh
    }
    // If Vercel Blob quota is temporarily exhausted or rate-limited, serve from warm memory cache if available
    if (globalForStore.__turxStoreCache) {
      console.warn('Blob read failed, serving from in-memory cache:', err)
      return globalForStore.__turxStoreCache.store
    }
    console.warn('Blob read failed with cold cache, returning empty store fallback:', err)
    return emptyStore()
  }
}

async function readStore(forceRefresh = false, clone = false): Promise<GuildStore> {
  if (!blobConfigured()) return emptyStore()

  const cached = globalForStore.__turxStoreCache
  if (!forceRefresh && cached && Date.now() - cached.fetchedAt < READ_CACHE_TTL_MS) {
    return clone ? cloneStore(cached.store) : cached.store
  }

  // Fast ~20-byte revision check: avoids re-downloading the full guild store when nothing changed
  const redis = getRedisCredentials()
  if (redis && cached && cached.rev) {
    try {
      const remoteRev = await redisGetRev(redis)
      if (remoteRev && remoteRev === cached.rev) {
        cached.fetchedAt = Date.now()
        return clone ? cloneStore(cached.store) : cached.store
      }
    } catch (err) {
      if (!forceRefresh) {
        console.warn('Redis rev check failed, serving stale warm cache:', err)
        return clone ? cloneStore(cached.store) : cached.store
      }
      throw err
    }
  }

  if (!forceRefresh && globalForStore.__turxStoreInFlight) {
    const shared = await globalForStore.__turxStoreInFlight
    return clone ? cloneStore(shared) : shared
  }

  const promise = fetchStoreFromBackend(forceRefresh).finally(() => {
    globalForStore.__turxStoreInFlight = null
  })
  globalForStore.__turxStoreInFlight = promise
  const store = await promise
  return clone ? cloneStore(store) : store
}

async function sendDailyBackupEmail(dateStr: string, jsonText: string, store: GuildStore) {
  const apiKey = process.env.RESEND_API_KEY?.trim()
  if (!apiKey) return
  const fromRaw = (process.env.RESEND_FROM || 'TURX Forever <noreply@turxforever.com>')
    .trim()
    .replace(/^['"]|['"]$/g, '')
  const resend = new Resend(apiKey)
  await resend.emails.send({
    from: fromRaw || 'TURX Forever <noreply@turxforever.com>',
    to: GM_EMAIL,
    subject: `[TURX Yedek] Günlük Veritabanı Yedeği (${dateStr})`,
    html: `<div style="background:#08121e;color:#d7e2ee;font-family:Arial,sans-serif;padding:24px">
      <div style="max-width:480px;margin:0 auto;border:1px solid #d4af3740;border-radius:16px;padding:24px;background:#0b1b2d">
        <h2 style="margin:0 0 12px;color:#d4af37">TURX Otomatik Günlük Veritabanı Yedeği</h2>
        <p style="margin:0 0 12px;line-height:1.5">Sitenizde bugün yapılan değişiklikler sonrası güncel veritabanı yedeğiniz otomatik olarak oluşturulmuş ve bu e-postaya eklenmiştir.</p>
        <ul style="margin:0 0 16px;padding-left:20px;line-height:1.6">
          <li><strong>Tarih:</strong> ${dateStr}</li>
          <li><strong>Kayıtlı Üye:</strong> ${store.users.length}</li>
          <li><strong>Başvuru:</strong> ${store.applications.length}</li>
          <li><strong>Anket:</strong> ${store.polls.length}</li>
        </ul>
        <p style="margin:0;font-size:12px;color:#8aa0b5">Bu dosya tamamen kendi e-posta kutunuzda güvendedir; hiçbir bulut sağlayıcının kotasına veya kilidine bağlı değildir.</p>
      </div>
    </div>`,
    attachments: [
      {
        filename: `turx-guild-store-backup-${dateStr}.json`,
        content: Buffer.from(jsonText, 'utf8'),
      },
    ],
  })
}

async function saveDailySnapshotIfNeeded(
  redis: { url: string; token: string },
  store: GuildStore,
) {
  const today = new Date().toISOString().slice(0, 10)
  // Fast in-memory gate so we never re-write Redis backup snapshots on every single mutation
  if (globalForStore.__turxLastDailyBackupDate === today) return
  globalForStore.__turxLastDailyBackupDate = today

  const snapshotKey = `${REDIS_KEY}:backup:${today}`
  const emailGateKey = `${REDIS_KEY}:backup-emailed:${today}`
  try {
    // 1. Save at most ONE compressed Redis backup per day (7-day retention = 604800s)
    const snapCheck = await fetch(`${redis.url}/exists/${encodeURIComponent(snapshotKey)}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${redis.token}` },
      cache: 'no-store',
    })
    const snapExists =
      snapCheck.ok && (((await snapCheck.json().catch(() => ({}))) as { result?: number }).result === 1)

    if (!snapExists) {
      await fetch(`${redis.url}/set/${encodeURIComponent(snapshotKey)}?EX=604800`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${redis.token}`,
          'Content-Type': 'text/plain; charset=utf-8',
        },
        body: encodeStoreForRedis(store),
        cache: 'no-store',
      })
    }

    // 2. Check in Redis if today's backup email was already sent so we only email once per day
    const checkRes = await fetch(`${redis.url}/exists/${encodeURIComponent(emailGateKey)}`, {
      method: 'GET',
      headers: { Authorization: `Bearer ${redis.token}` },
      cache: 'no-store',
    })
    if (checkRes.ok) {
      const checkPayload = (await checkRes.json().catch(() => ({}))) as { result?: number }
      if (checkPayload.result === 1) {
        return
      }
    }

    await fetch(`${redis.url}/set/${encodeURIComponent(emailGateKey)}?EX=172800`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${redis.token}` },
      body: '1',
      cache: 'no-store',
    })

    // 3. Automatically email the .json backup attachment directly to Guild Master (sonatman@hotmail.com)
    const jsonText = JSON.stringify(store, null, 2)
    await sendDailyBackupEmail(today, jsonText, store)
  } catch (err) {
    console.warn('Daily snapshot/email backup failed:', err)
  }
}

async function writeStore(store: GuildStore) {
  const normalized = normalizeStore(store)
  const redis = getRedisCredentials()

  if (redis) {
    const nextRev = await redisSetStore(redis, normalized)
    globalForStore.__turxStoreCache = {
      store: normalized,
      fetchedAt: Date.now(),
      rev: nextRev,
    }
    void saveDailySnapshotIfNeeded(redis, normalized)
    return
  }

  const putResult = await put(PATH, JSON.stringify(normalized), {
    access: 'private',
    addRandomSuffix: false,
    allowOverwrite: true,
    cacheControlMaxAge: 0,
    contentType: 'application/json',
  })

  globalForStore.__turxStoreCache = {
    store: normalized,
    fetchedAt: Date.now(),
    etag: putResult.etag,
  }
}

export async function loadGuildStore(forceRefresh = false) {
  return readStore(forceRefresh, false)
}

export async function mutateGuildStore<T>(mutator: (store: GuildStore) => T | Promise<T>) {
  const redis = getRedisCredentials()
  const lockToken = redis ? await acquireRedisLock(redis) : null
  try {
    // Always force a fresh backend read & deep clone before mutating so a warm instance never corrupts cache or overwrites newer writes
    const warmCache = globalForStore.__turxStoreCache?.store
    const fresh = await readStore(true, true)
    const store =
      warmCache && fresh.users.length === 0 && warmCache.users.length > 0
        ? mergeGuildStores(fresh, warmCache)
        : fresh
    const result = await mutator(store)
    await writeStore(store)
    return result
  } finally {
    if (redis && lockToken) {
      await releaseRedisLock(redis, lockToken)
    }
  }
}

function isHex(value: string, length: number) {
  return value.length === length && /^[a-f0-9]+$/i.test(value)
}

export function findStoredUser(store: GuildStore, usernameOrEmail: string) {
  const key = usernameOrEmail.trim().toLowerCase()
  return store.users.find(
    (item) => item.username.toLowerCase() === key || item.email.toLowerCase() === key,
  )
}

export type ImportableAccount = {
  username?: string
  email?: string
  salt?: string
  passwordHash?: string
  profile?: Record<string, unknown> | null
  characters?: unknown[]
  staffInterests?: string[]
  createdAt?: string
}

export function upsertMissingAccount(store: GuildStore, incoming: ImportableAccount) {
  const username = (incoming.username || '').trim()
  const email = (incoming.email || '').trim().toLowerCase()
  const salt = (incoming.salt || '').trim()
  const passwordHash = (incoming.passwordHash || '').trim()
  if (!username || !email || !isHex(salt, 32) || !isHex(passwordHash, 64)) return 'invalid'

  const incomingProfile = incoming.profile && typeof incoming.profile === 'object' ? incoming.profile : null
  const incomingChars = Array.isArray(incoming.characters) ? incoming.characters : []

  const buildLinks = (existingLinks?: AccountLinks, prof?: Record<string, unknown> | null): AccountLinks | undefined => {
    const links: AccountLinks = { ...(existingLinks || {}) }
    if (prof) {
      const bnetTag = typeof prof.bnetId === 'string' ? prof.bnetId.trim() : ''
      if (bnetTag && !links.bnet) {
        links.bnet = { id: bnetTag, battletag: bnetTag }
      }
      const discordUser = typeof prof.discordTag === 'string' ? prof.discordTag.trim().replace(/^@/, '') : ''
      if (discordUser && !links.discord) {
        links.discord = { id: discordUser, username: discordUser, globalName: discordUser }
      }
    }
    return Object.keys(links).length > 0 ? links : existingLinks
  }

  const existing = store.users.find(
    (item) => item.username.toLowerCase() === username.toLowerCase() || item.email.toLowerCase() === email,
  )
  if (!existing && store.deletedUsers?.[username.toLowerCase()]) {
    return 'exists'
  }
  if (existing) {
    let updated = false
    if (!existing.createdAt && typeof incoming.createdAt === 'string' && incoming.createdAt.trim()) {
      existing.createdAt = incoming.createdAt.trim()
      updated = true
    }
    if (!existing.profile && incomingProfile) {
      existing.profile = incomingProfile
      updated = true
    }
    if ((!existing.characters || existing.characters.length === 0) && incomingChars.length > 0) {
      existing.characters = incomingChars
      updated = true
    }
    const mergedLinks = buildLinks(existing.links, (existing.profile || incomingProfile) as Record<string, unknown> | null)
    if (mergedLinks && !existing.links) {
      existing.links = mergedLinks
      updated = true
    }
    return updated ? 'added' : 'exists'
  }

  store.users.push({
    username,
    email,
    role: roleForEmail(email),
    salt,
    passwordHash,
    profile: incomingProfile,
    characters: incomingChars,
    staffInterests: Array.isArray(incoming.staffInterests) ? incoming.staffInterests : [],
    links: buildLinks(undefined, incomingProfile),
    createdAt:
      typeof incoming.createdAt === 'string' && incoming.createdAt.trim()
        ? incoming.createdAt.trim()
        : new Date().toISOString(),
  })
  return 'added'
}

const MIN_VALID_ACCOUNT_TS = Date.UTC(2024, 0, 1)

function parseAccountTimestamp(raw: unknown): number | null {
  if (typeof raw !== 'string') return null
  const trimmed = raw.trim()
  if (!trimmed) return null
  const maxValid = Date.now() + 86_400_000

  // 13-digit epoch ms (e.g., application id = Date.now().toString())
  if (/^\d{13}$/.test(trimmed)) {
    const ms = Number(trimmed)
    if (Number.isFinite(ms) && ms >= MIN_VALID_ACCOUNT_TS && ms <= maxValid) return ms
  }

  // DD.MM.YYYY or DD.MM.YYYY HH:mm (Turkish formatted dates)
  const trMatch = trimmed.match(/^(\d{1,2})\.(\d{1,2})\.(\d{4})(?:\s+(\d{1,2}):(\d{2}))?$/)
  if (trMatch) {
    const day = Number(trMatch[1])
    const month = Number(trMatch[2])
    const year = Number(trMatch[3])
    const hour = trMatch[4] ? Number(trMatch[4]) : 0
    const minute = trMatch[5] ? Number(trMatch[5]) : 0
    const ms = Date.UTC(year, month - 1, day, hour, minute)
    if (Number.isFinite(ms) && ms >= MIN_VALID_ACCOUNT_TS && ms <= maxValid) return ms
  }

  const parsed = Date.parse(trimmed)
  if (Number.isFinite(parsed) && parsed >= MIN_VALID_ACCOUNT_TS && parsed <= maxValid) {
    return parsed
  }
  return null
}

/**
 * Resolves the registration date of an account.
 * Uses exact `account.createdAt` when stored; for legacy accounts created before
 * `createdAt` existed, falls back to the earliest recorded timestamp belonging
 * to that user in the guild store (flagged with `estimated: true`).
 */
export function resolveAccountCreatedAt(
  store: GuildStore,
  account: StoredAccount,
): { createdAt: string | null; estimated: boolean } {
  const exact = parseAccountTimestamp(account.createdAt)
  if (exact !== null) {
    return { createdAt: new Date(exact).toISOString(), estimated: false }
  }

  const userKey = account.username.trim().toLowerCase()
  let earliest: number | null = null
  const consider = (raw: unknown) => {
    const ts = parseAccountTimestamp(raw)
    if (ts !== null && (earliest === null || ts < earliest)) {
      earliest = ts
    }
  }

  consider(account.armoryPromotedAt)

  if (Array.isArray(account.characters)) {
    for (const ch of account.characters) {
      if (ch && typeof ch === 'object') {
        consider((ch as { armoryCheckedAt?: unknown }).armoryCheckedAt)
      }
    }
  }

  for (const app of store.applications || []) {
    if (app.accountName?.trim().toLowerCase() === userKey) {
      consider(app.date)
      consider(app.id)
    }
  }

  for (const poll of store.polls || []) {
    for (const vote of poll.votes || []) {
      if (vote.username?.trim().toLowerCase() === userKey) {
        consider(vote.at)
      }
    }
  }

  for (const state of Object.values(store.raidStates || {})) {
    for (const signup of state.signups || []) {
      if (signup.username?.trim().toLowerCase() === userKey) {
        consider(signup.createdAt)
        consider(signup.confirmedAt)
      }
    }
  }

  for (const ev of store.raidSystem?.events || []) {
    for (const signup of ev.signups || []) {
      if (signup.username?.trim().toLowerCase() === userKey) {
        consider(signup.signedAt)
      }
    }
  }

  for (const adj of store.raidSystem?.adjustments || []) {
    if (adj.username?.trim().toLowerCase() === userKey) {
      consider(adj.createdAt)
    }
  }

  for (const ack of store.raidSystem?.roadmapAcks || []) {
    if (ack.username?.trim().toLowerCase() === userKey) {
      consider(ack.acknowledgedAt)
    }
  }

  for (const req of store.bankRequests || []) {
    if (req.username?.trim().toLowerCase() === userKey) {
      consider(req.createdAt)
    }
  }

  for (const req of store.mainChangeRequests || []) {
    if (req.username?.trim().toLowerCase() === userKey) {
      consider(req.createdAt)
    }
  }

  for (const msg of store.messages || []) {
    if (msg.senderUsername?.trim().toLowerCase() === userKey) {
      consider(msg.createdAt)
    }
    if (msg.readBy && typeof msg.readBy === 'object') {
      consider(msg.readBy[userKey])
    }
  }

  if (earliest !== null) {
    return { createdAt: new Date(earliest).toISOString(), estimated: true }
  }
  return { createdAt: null, estimated: false }
}

export function resolveUserCharacterName(user: Pick<StoredAccount, 'username' | 'characters' | 'profile'>): string {
  const chars = Array.isArray(user.characters)
    ? (user.characters as Array<{ firstName?: string; lastName?: string; isMain?: boolean }>)
    : []
  const main = chars.find((c) => c?.isMain) || chars[0]
  if (main) {
    const full = `${main.firstName || ''} ${main.lastName || ''}`.trim()
    if (full) return full
  }
  const prof = user.profile as { fullName?: string } | null | undefined
  if (prof?.fullName && typeof prof.fullName === 'string' && prof.fullName.trim()) {
    return prof.fullName.trim()
  }
  return user.username
}

export function personalizeMessageText(text: string, characterName: string): string {
  const safeName = (characterName || '').trim()
  if (!safeName) return text
  return text.replace(/\{\{\s*karakter\s*\}\}|\{\s*karakter\s*\}/gi, safeName)
}

export function getUserVisibleMessages(
  store: GuildStore,
  username: string,
  userRole?: string,
): {
  messages: Array<StoredGuildMessage & { isRead: boolean; readAt: string | null }>
  unreadCount: number
} {
  const normUser = username.trim().toLowerCase()
  const rawRole = (userRole || 'Turx').trim()

  const allMessages = store.messages || []
  const visible = allMessages.filter((msg) => {
    // 1. ALL -> visible to everyone
    if (msg.targetType === 'ALL') return true
    // 2. USER -> visible to specific username or sender
    if (msg.targetType === 'USER') {
      return (
        msg.targetUsername?.trim().toLowerCase() === normUser ||
        msg.senderUsername.trim().toLowerCase() === normUser
      )
    }
    // 3. RANK -> visible if user's role matches targetRank or if sender is viewing
    if (msg.targetType === 'RANK') {
      if (msg.senderUsername.trim().toLowerCase() === normUser) return true
      if (!msg.targetRank) return true
      const normalizedTarget = normalizeGuildRank(msg.targetRank)
      const normalizedUser = normalizeGuildRank(rawRole)
      // Officers and Guild Masters can see everything
      if (normalizedUser === 'Guild Master' || normalizedUser === 'Görevli') return true
      return normalizedTarget === normalizedUser
    }
    return true
  })

  // Sort descending by date
  visible.sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  let unreadCount = 0
  const enriched = visible.map((msg) => {
    const readAt = msg.readBy?.[normUser] || null
    const isRead = Boolean(readAt)
    if (!isRead) unreadCount++
    return {
      ...msg,
      isRead,
      readAt,
    }
  })

  return {
    messages: enriched,
    unreadCount,
  }
}

export function markMessageAsRead(
  store: GuildStore,
  messageId: string,
  username: string,
): { success: boolean; readAt: string } {
  const normUser = username.trim().toLowerCase()
  if (!store.messages) store.messages = []
  const msg = store.messages.find((m) => m.id === messageId)
  if (!msg) return { success: false, readAt: '' }
  if (!msg.readBy) msg.readBy = {}
  const now = new Date().toISOString()
  if (!msg.readBy[normUser]) {
    msg.readBy[normUser] = now
  }
  return { success: true, readAt: msg.readBy[normUser] }
}

export function deleteMessageById(store: GuildStore, messageId: string): boolean {
  if (!store.messages) return false
  const initialLen = store.messages.length
  store.messages = store.messages.filter((m) => m.id !== messageId)
  return store.messages.length < initialLen
}

export function canViewAnonymousMessage(
  msg: Pick<StoredAnonymousMessage, 'recipientScope' | 'to'>,
  role: string | null | undefined,
  email?: string | null,
): boolean {
  if (isGuildMasterRole(role, email)) return true
  return msg.recipientScope !== 'GM_ONLY' && msg.to !== 'Sadece Guild Master'
}

export function addAnonymousMessage(
  store: GuildStore,
  input: {
    to: string
    recipientScope: AnonymousRecipientScope
    topic: string
    message: string
  },
): StoredAnonymousMessage {
  if (!store.anonymousMessages) store.anonymousMessages = []
  const created: StoredAnonymousMessage = {
    id: `anon_${Date.now()}_${randomBytes(4).toString('hex')}`,
    to: input.to,
    recipientScope: input.recipientScope,
    topic: input.topic,
    message: input.message,
    createdAt: new Date().toISOString(),
    readBy: {},
  }
  store.anonymousMessages.unshift(created)
  return created
}

export function getVisibleAnonymousMessages(
  store: GuildStore,
  username: string,
  role: string | null | undefined,
  email?: string | null,
): {
  messages: Array<
    StoredAnonymousMessage & {
      isRead: boolean
      readAt: string | null
      readByList: Array<{ username: string; readAt: string }>
    }
  >
  unreadCount: number
  totalCount: number
} {
  const normUser = username.trim().toLowerCase()
  const visible = (store.anonymousMessages || [])
    .filter((msg) => canViewAnonymousMessage(msg, role, email))
    .slice()
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt))

  let unreadCount = 0
  const enriched = visible.map((msg) => {
    const readMap = msg.readBy || {}
    const readAt = readMap[normUser] || null
    const isRead = Boolean(readAt)
    if (!isRead) unreadCount += 1
    const readByList = Object.entries(readMap)
      .filter(([, at]) => Boolean(at))
      .map(([readerKey, at]) => {
        const account = store.users.find((u) => u.username.toLowerCase() === readerKey)
        return { username: account?.username || readerKey, readAt: at }
      })
      .sort((a, b) => b.readAt.localeCompare(a.readAt))
    return {
      ...msg,
      isRead,
      readAt,
      readByList,
    }
  })

  return {
    messages: enriched,
    unreadCount,
    totalCount: enriched.length,
  }
}

export function markAnonymousMessageRead(
  store: GuildStore,
  messageId: string,
  username: string,
  read: boolean,
): { success: boolean; readAt: string | null } {
  const normUser = username.trim().toLowerCase()
  if (!store.anonymousMessages) store.anonymousMessages = []
  const msg = store.anonymousMessages.find((m) => m.id === messageId)
  if (!msg) return { success: false, readAt: null }
  if (!msg.readBy) msg.readBy = {}
  if (read) {
    const now = new Date().toISOString()
    if (!msg.readBy[normUser]) {
      msg.readBy[normUser] = now
    }
    return { success: true, readAt: msg.readBy[normUser] }
  }
  msg.readBy[normUser] = ''
  return { success: true, readAt: null }
}

export function deleteAnonymousMessageById(store: GuildStore, messageId: string): boolean {
  if (!store.anonymousMessages) return false
  const initialLen = store.anonymousMessages.length
  store.anonymousMessages = store.anonymousMessages.filter((m) => m.id !== messageId)
  if (store.anonymousMessages.length < initialLen) {
    if (!store.deletedAnonymousMessageIds) store.deletedAnonymousMessageIds = {}
    store.deletedAnonymousMessageIds[messageId] = new Date().toISOString()
    return true
  }
  return false
}


