import { timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'
import { resolveArmoryDisplayRank } from '@/lib/armory-ranks'
import { sessionFromRequest } from '@/lib/auth-email'
import { fetchMissingForeverItemsBatch } from '@/lib/forever-item-db'
import type { WowClass } from '@/lib/guild-data'
import {
  calculateSignupPoints,
  canonicalizeSpecLabel,
  cloneDefaultRosterTemplates,
  cloneStarterLootItems,
  defaultAllowBelow60ForRaid,
  defaultQuotaForRaid,
  defaultRaidSystemStore,
  deriveOutcomeFromFlags,
  eventAllowsBelow60,
  formatTierLabel,
  formatTrDateTime,
  getActiveLootRoundState,
  getItemPriorityTiers,
  getRoundTierAwards,
  hasCharacterReceivedItem,
  isGuildMeetingEvent,
  isNonLootEvent,
  isPhase1CatalogRaid,
  isSignupPublished,
  isSpecialGuildEvent,
  normalizePriorityTiers,
  normalizeRaidSystemStore,
  normalizeRosterSlotsForSize,
  PHASE1_RAID_UNLOCK_ISO,
  RAID_CATALOG,
  SPECIAL_EVENT_CATALOG,
  type AttendanceAdjustment,
  type AttendanceFlags,
  type AttendanceOutcome,
  type BoeLogEntry,
  type BopRecipeDrop,
  type ConfirmStatus,
  type LootItem,
  type LootPriorityTier,
  type LootSlotAward,
  type MemberAttendanceRow,
  type PointRules,
  type PrepChecklist,
  type ProfessionLead,
  type PublicModuleFlags,
  type RaidEvent,
  type RaidEventSignup,
  type RaiderTargetSlot,
  type RaidRoleType,
  type RaidSystemStore,
  type RosterTemplateSize,
  type RosterTemplateSlot,
  type WowItemTooltipData,
} from '@/lib/raid-loot-system'
import {
  evaluateCharacterReadiness,
  normalizeRaidReadinessState,
  toCompactReadinessBadge,
  type CompactReadinessBadgeData,
} from '@/lib/raid-readiness'
import { isGuildMasterEmail } from '@/lib/turx-identity'
import {
  blobConfigured,
  loadGuildStore,
  mutateGuildStore,
  resolveUserRole,
  type GuildStore,
} from '@/lib/turx-store'
import {
  foreverArmorySlug,
  loadArmoryReadinessProfile,
  loadArmorySnapshot,
  loadTurxGuildRosterRanks,
  type ArmoryGuildRosterMember,
} from '@/lib/wow-armory'
import { CLASS_SPECS, hasValidOffSpec, roleForWowSpec } from '@/lib/wow-specs'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

type RaidSystemRosterCacheEntry = {
  guildMembers: ReturnType<typeof extractGuildMainMembers>
  leaderboards: Map<string, ReturnType<typeof computeAttendanceLeaderboard>>
}

type RaidSystemStoreCacheEntry = {
  rs: RaidSystemStore
  byRoster: WeakMap<Map<string, ArmoryGuildRosterMember>, RaidSystemRosterCacheEntry>
}

const raidSystemStoreCache = new WeakMap<GuildStore, RaidSystemStoreCacheEntry>()

function getCachedRaidSystemEntry(store: GuildStore): RaidSystemStoreCacheEntry {
  let entry = raidSystemStoreCache.get(store)
  if (!entry) {
    entry = {
      rs: normalizeRaidSystemStore(store.raidSystem),
      byRoster: new WeakMap(),
    }
    raidSystemStoreCache.set(store, entry)
  }
  return entry
}

type StoredCharacter = {
  id?: string
  firstName?: string
  lastName?: string
  wowClass?: string
  spec?: string
  offSpec?: string
  role?: string
  level?: number
  armoryLevel?: number | null
  armoryRankId?: number | null
  isMain?: boolean
}

function resolveStoredLevel(main?: StoredCharacter): number {
  if (typeof main?.armoryLevel === 'number' && main.armoryLevel > 0) return main.armoryLevel
  if (typeof main?.level === 'number' && main.level > 0) return main.level
  return 0
}

function getCallerInfo(username: string | null | undefined, store: GuildStore) {
  if (!username) return { account: null, isGm: false, isOfficer: false, role: null }
  const account = store.users.find((u) => u.username.toLowerCase() === username.toLowerCase()) || null
  if (!account) return { account: null, isGm: false, isOfficer: false, role: null }
  const role = resolveUserRole(account)
  const isGm = isGuildMasterEmail(account.email) || role === 'Guild Master'
  const isOfficer = isGm || role === 'Görevli'
  return { account, isGm, isOfficer, role }
}

function normalizeRole(role?: string, spec?: string, wowClass?: string): RaidRoleType {
  return roleForWowSpec(wowClass, spec, role)
}

function extractGuildMainMembers(
  store: GuildStore,
  armoryRosterMap?: Map<string, ArmoryGuildRosterMember>,
) {
  return store.users.map((u) => {
    const chars = Array.isArray(u.characters) ? (u.characters as StoredCharacter[]) : []
    const main = chars.find((c) => c.isMain) || chars[0]
    const firstName = main?.firstName?.trim() || ''
    const lastName = main?.lastName?.trim() || ''
    const charName = main ? `${firstName} ${lastName}`.trim() || u.username : u.username
    const wowClass = (main?.wowClass || 'Warrior') as WowClass
    const spec = main?.spec || 'DPS'
    const role = normalizeRole(main?.role, spec, wowClass)
    const rawOffSpec = (main?.offSpec || '').trim()
    const offSpec =
      hasValidOffSpec(rawOffSpec) && rawOffSpec.toLowerCase() !== spec.trim().toLowerCase()
        ? rawOffSpec
        : null
    const offRole = offSpec ? roleForWowSpec(wowClass, offSpec) : null
    const armoryMatch =
      firstName && lastName && armoryRosterMap
        ? armoryRosterMap.get(foreverArmorySlug(firstName, lastName))
        : undefined
    const level =
      (typeof armoryMatch?.level === 'number' && armoryMatch.level > 0 ? armoryMatch.level : null) ??
      resolveStoredLevel(main)
    const siteRank = resolveUserRole(u)
    const rawArmoryRankId =
      typeof armoryMatch?.rankId === 'number'
        ? armoryMatch.rankId
        : typeof main?.armoryRankId === 'number'
          ? main.armoryRankId
          : null
    const resolvedRank = resolveArmoryDisplayRank(rawArmoryRankId, store.armoryRankMappings, siteRank)
    return {
      username: u.username,
      characterId: main?.id || `${u.username}-main`,
      characterName: charName,
      wowClass,
      spec,
      role,
      offSpec,
      offRole,
      level,
      guildRank: siteRank,
      armoryRankId: resolvedRank.armoryRankId,
      armoryRankLabel: resolvedRank.label,
      armoryRankColor: resolvedRank.color,
    }
  })
}

function computeAttendanceLeaderboard(
  store: GuildStore,
  phaseId: string,
  armoryRosterMap?: Map<string, ArmoryGuildRosterMember>,
): MemberAttendanceRow[] {
  const rs = normalizeRaidSystemStore(store.raidSystem)
  const rules = rs.settings.pointRules
  const guildMains = extractGuildMainMembers(store, armoryRosterMap)

  const map = new Map<string, MemberAttendanceRow>()
  for (const m of guildMains) {
    map.set(m.username.toLowerCase(), {
      username: m.username,
      characterName: m.characterName,
      wowClass: m.wowClass,
      spec: m.spec,
      role: m.role,
      level: m.level,
      guildRank: m.guildRank,
      armoryRankId: m.armoryRankId,
      armoryRankLabel: m.armoryRankLabel,
      armoryRankColor: m.armoryRankColor,
      totalPoints: 0,
      signupCount: 0,
      confirmCount: 0,
      raid10Count: 0,
      raid20Count: 0,
      raid40Count: 0,
      benchReadyCount: 0,
      lateCount: 0,
      missingPrepCount: 0,
      noShowCount: 0,
      excusedCount: 0,
      totalPenalties: 0,
      history: [],
      adjustments: [],
    })
  }

  const archivedEvents = rs.events
    .filter((e) => e.phaseId === phaseId && e.status === 'ARCHIVED')
    .sort((a, b) => b.scheduledAt.localeCompare(a.scheduledAt))

  for (const ev of archivedEvents) {
    if (ev.noPoints) continue
    for (const s of ev.signups) {
      if (s.isPug) continue
      if (s.attendanceOutcome === 'NONE') continue
      const key = s.username.toLowerCase()
      let row = map.get(key)
      if (!row) {
        row = {
          username: s.username,
          characterName: s.characterName,
          wowClass: s.wowClass,
          spec: s.spec,
          role: s.role,
          level: s.level || 60,
          guildRank: 'Turx',
          totalPoints: 0,
          signupCount: 0,
          confirmCount: 0,
          raid10Count: 0,
          raid20Count: 0,
          raid40Count: 0,
          benchReadyCount: 0,
          lateCount: 0,
          missingPrepCount: 0,
          noShowCount: 0,
          excusedCount: 0,
          totalPenalties: 0,
          history: [],
          adjustments: [],
        }
        map.set(key, row)
      }

      const breakdown = s.pointsBreakdown || calculateSignupPoints(s, ev.size, rules)
      row.totalPoints += breakdown.total
      if (breakdown.signup > 0) row.signupCount += 1
      if (breakdown.confirm > 0) row.confirmCount += 1
      if (breakdown.penalty < 0) row.totalPenalties += breakdown.penalty

      const f = s.attendanceFlags
      const attendedRaid = f
        ? Boolean(f.attended || f.late || f.missingPrep)
        : s.attendanceOutcome === 'ATTENDED' || s.attendanceOutcome === 'LATE' || s.attendanceOutcome === 'MISSING_PREP'
      if (attendedRaid) {
        if (ev.size === 10) row.raid10Count += 1
        else if (ev.size === 20) row.raid20Count += 1
        else row.raid40Count += 1
      }
      if (f ? Boolean(f.benchReady) : s.attendanceOutcome === 'BENCH_READY') row.benchReadyCount += 1
      if (f ? Boolean(f.late) : s.attendanceOutcome === 'LATE') row.lateCount += 1
      if (f ? Boolean(f.missingPrep) : s.attendanceOutcome === 'MISSING_PREP') row.missingPrepCount += 1
      if (f ? Boolean(f.noShow) : s.attendanceOutcome === 'NO_SHOW') row.noShowCount += 1
      if (f ? Boolean(f.excused) : s.attendanceOutcome === 'EXCUSED') row.excusedCount += 1

      row.history.push({
        eventId: ev.id,
        date: ev.scheduledAt,
        raidName: ev.raidName,
        size: ev.size,
        outcome: s.attendanceOutcome,
        breakdown,
        note: s.officerNote,
      })
    }
  }

  for (const adj of rs.adjustments.filter((a) => a.phaseId === phaseId)) {
    const key = adj.username.toLowerCase()
    const row = map.get(key)
    if (!row) continue
    row.totalPoints += adj.points
    if (adj.points < 0) row.totalPenalties += adj.points
    row.adjustments.push(adj)
  }

  return [...map.values()].sort((a, b) => {
    if (b.totalPoints !== a.totalPoints) return b.totalPoints - a.totalPoints
    return a.characterName.localeCompare(b.characterName, 'tr')
  })
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const metaOnly = searchParams.get('meta') === '1'
    const requestedPhase = searchParams.get('phaseId')
    const session = sessionFromRequest(request)

    if (!blobConfigured()) {
      const defaults = normalizeRaidSystemStore(null)
      return NextResponse.json(
        {
          publicModules: defaults.settings.publicModules,
          isGm: false,
          isOfficer: false,
          raidSystem: metaOnly ? undefined : defaults,
          attendanceLeaderboard: metaOnly ? undefined : [],
          guildMembers: metaOnly ? undefined : [],
        },
        { headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const store = await loadGuildStore()
    const caller = getCallerInfo(session?.username, store)

    if (metaOnly) {
      const publicOnly = searchParams.get('public') === '1'
      const defaultSettings = defaultRaidSystemStore().settings
      const rawSettings = store.raidSystem?.settings
      const publicModules = rawSettings?.publicModules ?? defaultSettings.publicModules
      const activePhaseId = rawSettings?.activePhaseId ?? defaultSettings.activePhaseId
      const cacheHeader =
        publicOnly || !session
          ? 'public, max-age=60, s-maxage=300, stale-while-revalidate=600'
          : 'no-store'
      return NextResponse.json(
        {
          publicModules,
          activePhaseId,
          isGm: publicOnly ? false : caller.isGm,
          isOfficer: publicOnly ? false : caller.isOfficer,
        },
        { headers: { 'Cache-Control': cacheHeader } },
      )
    }

    const rsEntry = getCachedRaidSystemEntry(store)
    const rs = rsEntry.rs

    // External (non-registered) visitors may view public Road Map settings & acknowledgement count
    if (!caller.account) {
      return NextResponse.json(
        {
          locked: false,
          publicModules: rs.settings.publicModules,
          isGm: false,
          isOfficer: false,
          activePhaseId: rs.settings.activePhaseId,
          raidSystem: {
            ...rs,
            events: [],
            lootItems: [],
            boeLogs: [],
            bopRecipes: [],
            adjustments: [],
            roadmapAcks: rs.roadmapAcks.map(() => ({
              username: '',
              characterName: '',
              acknowledgedAt: '',
            })),
          },
          attendanceLeaderboard: [],
          guildMembers: [],
        },
        { headers: { 'Cache-Control': 'public, max-age=60, s-maxage=300, stale-while-revalidate=600' } },
      )
    }

    const anyMemberModulePublic = Boolean(
      rs.settings.publicModules.raidSignup ||
        rs.settings.publicModules.raidReadiness ||
        rs.settings.publicModules.loot ||
        rs.settings.publicModules.attendance ||
        rs.settings.publicModules.bank,
    )
    if (!caller.isOfficer && !anyMemberModulePublic) {
      const ownLower = caller.account.username.toLowerCase()
      return NextResponse.json(
        {
          locked: false,
          publicModules: rs.settings.publicModules,
          isGm: false,
          isOfficer: false,
          activePhaseId: rs.settings.activePhaseId,
          raidSystem: {
            ...rs,
            events: [],
            lootItems: [],
            boeLogs: [],
            bopRecipes: [],
            adjustments: [],
            roadmapAcks: rs.roadmapAcks.map((ack) =>
              ack.username.toLowerCase() === ownLower
                ? ack
                : { username: '', characterName: '', acknowledgedAt: '' },
            ),
          },
          attendanceLeaderboard: [],
          guildMembers: [],
        },
        { headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const phaseId = requestedPhase || rs.settings.activePhaseId
    const armoryRosterMap = await loadTurxGuildRosterRanks().catch(() => new Map<string, ArmoryGuildRosterMember>())
    let rosterEntry = rsEntry.byRoster.get(armoryRosterMap)
    if (!rosterEntry) {
      rosterEntry = {
        guildMembers: extractGuildMainMembers(store, armoryRosterMap),
        leaderboards: new Map(),
      }
      rsEntry.byRoster.set(armoryRosterMap, rosterEntry)
    }
    let cachedLeaderboard = rosterEntry.leaderboards.get(phaseId)
    if (!cachedLeaderboard) {
      cachedLeaderboard = computeAttendanceLeaderboard(store, phaseId, armoryRosterMap)
      rosterEntry.leaderboards.set(phaseId, cachedLeaderboard)
    }
    let attendanceLeaderboard = cachedLeaderboard
    let guildMembers = rosterEntry.guildMembers

    // Ensure the logged-in member's own WoW Armory level is fresh if stored level is missing or < 60
    const callerChars = Array.isArray(caller.account.characters)
      ? (caller.account.characters as StoredCharacter[])
      : []
    const callerMain = callerChars.find((c) => c.isMain) || callerChars[0]
    const callerStoredLevel = resolveStoredLevel(callerMain)
    if (callerMain?.firstName?.trim() && callerMain?.lastName?.trim() && callerStoredLevel < 60) {
      try {
        const snap = await loadArmorySnapshot(
          callerMain.firstName.trim(),
          callerMain.lastName.trim(),
          (callerMain.wowClass || 'Warrior') as WowClass,
        )
        if (snap.found && typeof snap.level === 'number' && snap.level > 0) {
          const ownLower = caller.account.username.toLowerCase()
          const nextLevel = snap.level
          guildMembers = guildMembers.map((m) =>
            m.username.toLowerCase() === ownLower ? { ...m, level: nextLevel } : m,
          )
          attendanceLeaderboard = attendanceLeaderboard.map((r) =>
            r.username.toLowerCase() === ownLower ? { ...r, level: nextLevel } : r,
          )
        }
      } catch {
        // Non-fatal: keep stored level
      }
    }

    return NextResponse.json(
      {
        locked: false,
        publicModules: rs.settings.publicModules,
        isGm: caller.isGm,
        isOfficer: caller.isOfficer,
        raidSystem: rs,
        activePhaseId: phaseId,
        attendanceLeaderboard,
        guildMembers,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err) {
    console.error('raid-system GET', err)
    return NextResponse.json({ error: 'Raid sistemi verileri okunamadı.' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Veritabanı bağlantısı yapılandırılmamış.' }, { status: 503 })
    }

    const adminSecretHeader = (request.headers.get('x-admin-secret') || '').trim()
    const envAuthSecret = (process.env.AUTH_SECRET || '').trim()
    const isAdminSecretAuthorized = Boolean(
      adminSecretHeader &&
        envAuthSecret.length >= 16 &&
        Buffer.byteLength(adminSecretHeader) === Buffer.byteLength(envAuthSecret) &&
        timingSafeEqual(Buffer.from(adminSecretHeader), Buffer.from(envAuthSecret)),
    )

    const session = sessionFromRequest(request)
    if (!session && !isAdminSecretAuthorized) {
      return NextResponse.json({ error: 'Oturum açmanız gerekmektedir.' }, { status: 401 })
    }

    const body = (await request.json()) as Record<string, unknown>
    const action = typeof body.action === 'string' ? body.action : ''
    if (!action) {
      return NextResponse.json({ error: 'Aksiyon zorunludur.' }, { status: 400 })
    }

    if (isAdminSecretAuthorized && !session && action === 'update_settings') {
      await mutateGuildStore((draft) => {
        const rs = normalizeRaidSystemStore(draft.raidSystem)
        if (body.publicModules && typeof body.publicModules === 'object') {
          rs.settings.publicModules = {
            ...rs.settings.publicModules,
            ...(body.publicModules as Partial<PublicModuleFlags>),
          }
        }
        draft.raidSystem = rs
      })
      return NextResponse.json({ ok: true }, { headers: { 'Cache-Control': 'no-store' } })
    }

    if (!session) {
      return NextResponse.json({ error: 'Oturum açmanız gerekmektedir.' }, { status: 401 })
    }

    let publishedEventSummary: {
      raidName: string
      scheduledAt: string
      rosters: { name: string; members: string[] }[]
      bench: string[]
    } | null = null

    // Live WoW Armory Level 60 gate before signup / manual armory level refresh
    let verifiedArmoryLevel: number | null = null
    if (action === 'signup' || action === 'refresh_my_armory_level') {
      const preStore = await loadGuildStore(true)
      const preCaller = getCallerInfo(session.username, preStore)
      if (!preCaller.account) {
        return NextResponse.json({ error: 'Kullanıcı hesabı bulunamadı.' }, { status: 404 })
      }
      const chars = Array.isArray(preCaller.account.characters)
        ? (preCaller.account.characters as StoredCharacter[])
        : []
      const main = chars.find((c) => c.isMain) || chars[0]
      const storedLevel = resolveStoredLevel(main)
      const firstName = main?.firstName?.trim() || ''
      const lastName = main?.lastName?.trim() || ''
      const charDisplayName = `${firstName} ${lastName}`.trim() || session.username

      if (firstName && lastName) {
        try {
          const snap = await loadArmorySnapshot(
            firstName,
            lastName,
            (main?.wowClass || 'Warrior') as WowClass,
            { bypassCache: action === 'refresh_my_armory_level' || storedLevel < 60 },
          )
          if (snap.found && typeof snap.level === 'number' && snap.level > 0) {
            verifiedArmoryLevel = snap.level
          }
        } catch {
          // Fall back to stored Armory level if Armory temporarily unavailable
        }
      }

      const effectiveLevel = verifiedArmoryLevel ?? (storedLevel > 0 ? storedLevel : null)

      if (action === 'signup') {
        const preRs = normalizeRaidSystemStore(preStore.raidSystem)
        const targetEv = preRs.events.find((e) => e.id === String(body.eventId || ''))
        const bypassLevel60 = eventAllowsBelow60(targetEv)

        if (!bypassLevel60) {
          if (effectiveLevel === null) {
            return NextResponse.json(
              {
                error: `WoW Armory üzerinden "${charDisplayName}" karakterinin seviyesi doğrulanamadı. Raidlere imza atabilmek için Level 60 olduğunuzun WoW Armory'de görünmesi gerekir.`,
              },
              { status: 403 },
            )
          }
          if (effectiveLevel < 60) {
            return NextResponse.json(
              {
                error: `Raidlere yalnızca Level 60 karakterler imza atabilir. WoW Armory verisine göre "${charDisplayName}" şu an Level ${effectiveLevel}.`,
              },
              { status: 403 },
            )
          }
        }
        verifiedArmoryLevel = effectiveLevel
      }
    }

    type PreparedPugEntry = {
      slug: string
      characterName: string
      wowClass: WowClass
      spec: string
      role: RaidRoleType
      offSpec: string | null
      level: number
      guildName: string | null
      armoryUrl: string
      availableSpecs: string[]
      readinessBadge: CompactReadinessBadgeData
      offSpecReadinessBadge: CompactReadinessBadgeData | null
    }
    let preparedPug: PreparedPugEntry | null = null

    if (action === 'officer_add_pug') {
      const preStore = await loadGuildStore(true)
      const preCaller = getCallerInfo(session.username, preStore)
      if (!preCaller.account) {
        return NextResponse.json({ error: 'Kullanıcı hesabı bulunamadı.' }, { status: 404 })
      }
      if (!preCaller.isOfficer) {
        return NextResponse.json(
          { error: 'Bu işlem için GM veya Görevli (Officer) yetkisi gereklidir.' },
          { status: 403 },
        )
      }

      const eventId = String(body.eventId || '')
      let firstName = String(body.firstName || '').trim()
      let lastName = String(body.lastName || '').trim()
      if (firstName && !lastName && /\s+/.test(firstName)) {
        const parts = firstName.split(/\s+/).filter(Boolean)
        if (parts.length >= 2) {
          firstName = parts[0]
          lastName = parts.slice(1).join(' ')
        }
      }
      if (!firstName || !lastName) {
        return NextResponse.json(
          { error: 'PUG eklemek için karakterin İsim ve Soyisim bilgisi zorunludur.' },
          { status: 400 },
        )
      }

      const preRs = normalizeRaidSystemStore(preStore.raidSystem)
      const targetEv = preRs.events.find((e) => e.id === eventId)
      if (!targetEv) {
        return NextResponse.json({ error: 'Raid etkinliği bulunamadı.' }, { status: 404 })
      }
      if (targetEv.status === 'ARCHIVED') {
        return NextResponse.json({ error: 'Arşivlenmiş raid üzerinde işlem yapılamaz.' }, { status: 400 })
      }

      const snap = await loadArmoryReadinessProfile(firstName, lastName, 'Warrior')
      if (!snap.found) {
        return NextResponse.json(
          {
            error: `WoW Armory'de "${firstName} ${lastName}" karakteri bulunamadı. İsim ve soyismin doğru yazıldığından emin olun.`,
          },
          { status: 404 },
        )
      }

      const readiness = normalizeRaidReadinessState(preStore.raidReadiness)
      const itemIds: number[] = []
      for (const item of Object.values(snap.gear || {})) {
        if (item && typeof item.id === 'number' && item.id > 0) {
          itemIds.push(item.id)
        }
      }
      const fetchedItems = await fetchMissingForeverItemsBatch(
        itemIds,
        readiness.itemCache || {},
        { concurrency: 6, maxNewFetches: 25 },
      ).catch(() => ({}))
      const mergedItemCache = { ...(readiness.itemCache || {}), ...fetchedItems }

      const wowClass = snap.wowClass
      const classSpecs = CLASS_SPECS[wowClass] || []
      const specOverrideRaw = typeof body.specOverride === 'string' ? body.specOverride.trim() : ''
      const matchedOverride = specOverrideRaw
        ? classSpecs.find((sp) => sp.label.toLowerCase() === specOverrideRaw.toLowerCase())
        : undefined
      const chosenSpec =
        matchedOverride?.label || snap.armoryActiveSpec || classSpecs[0]?.label || 'DPS'
      const role = roleForWowSpec(wowClass, chosenSpec)
      const validOffSpec =
        snap.armoryOffSpec && snap.armoryOffSpec.toLowerCase() !== chosenSpec.toLowerCase()
          ? snap.armoryOffSpec
          : undefined

      const mainRow = evaluateCharacterReadiness({
        username: `pug:${snap.slug}`,
        characterName: snap.characterName,
        slug: snap.slug,
        armoryUrl: snap.armoryUrl,
        wowClass,
        spec: chosenSpec,
        offSpec: validOffSpec || null,
        level: snap.level,
        onyxiaAttuned: Boolean(snap.hasDrakefireAmulet),
        snapshot: snap,
        config: readiness.config,
        itemCache: mergedItemCache,
      })
      const mainBadge = toCompactReadinessBadge(mainRow)

      let offSpecBadge: CompactReadinessBadgeData | null = null
      if (validOffSpec) {
        const offRow = evaluateCharacterReadiness({
          username: `pug:${snap.slug}`,
          characterName: snap.characterName,
          slug: snap.slug,
          armoryUrl: snap.armoryUrl,
          wowClass,
          spec: validOffSpec,
          offSpec: chosenSpec,
          level: snap.level,
          onyxiaAttuned: Boolean(snap.hasDrakefireAmulet),
          snapshot: snap,
          config: readiness.config,
          itemCache: mergedItemCache,
        })
        offSpecBadge = toCompactReadinessBadge(offRow)
      }

      preparedPug = {
        slug: snap.slug,
        characterName: snap.characterName,
        wowClass,
        spec: chosenSpec,
        role,
        offSpec: validOffSpec || null,
        level: snap.level ?? 60,
        guildName: snap.guildName || null,
        armoryUrl: snap.armoryUrl,
        availableSpecs: classSpecs.map((s) => s.label),
        readinessBadge: mainBadge,
        offSpecReadinessBadge: offSpecBadge,
      }

      if (body.previewOnly === true) {
        return NextResponse.json(
          { ok: true, preview: preparedPug },
          { headers: { 'Cache-Control': 'no-store' } },
        )
      }
    }

    await mutateGuildStore((store) => {
      const caller = getCallerInfo(session.username, store)
      if (!caller.account) throw new Error('ACCOUNT_NOT_FOUND')

      const rs = normalizeRaidSystemStore(store.raidSystem)
      store.raidSystem = rs

      const requireOfficer = () => {
        if (!caller.isOfficer) throw new Error('OFFICER_REQUIRED')
      }
      const requireGm = () => {
        if (!caller.isGm) throw new Error('GM_REQUIRED')
      }

      const nowIso = new Date().toISOString()

      switch (action) {
        // ============ MEMBER ACTIONS ============
        case 'refresh_my_armory_level': {
          if (verifiedArmoryLevel !== null && Array.isArray(caller.account.characters)) {
            const chars = caller.account.characters as StoredCharacter[]
            const main = chars.find((c) => c.isMain) || chars[0]
            if (main) main.armoryLevel = verifiedArmoryLevel
          }
          break
        }

        case 'signup': {
          const eventId = String(body.eventId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')
          if (!caller.isOfficer && new Date(ev.signupDeadline).getTime() < Date.now()) {
            throw new Error('SIGNUP_CLOSED')
          }

          if (verifiedArmoryLevel !== null && Array.isArray(caller.account.characters)) {
            const chars = caller.account.characters as StoredCharacter[]
            const main = chars.find((c) => c.isMain) || chars[0]
            if (main) main.armoryLevel = verifiedArmoryLevel
          }

          const char = (body.character || {}) as {
            id?: string
            name?: string
            wowClass?: WowClass
            spec?: string
            role?: RaidRoleType
            level?: number
          }
          if (!char.name) throw new Error('CHAR_REQUIRED')

          const resolvedLevel = verifiedArmoryLevel ?? (typeof char.level === 'number' ? char.level : 60)

          const existingIdx = ev.signups.findIndex(
            (s) => s.username.toLowerCase() === session.username.toLowerCase(),
          )

          const acctChars = Array.isArray(caller.account.characters)
            ? (caller.account.characters as StoredCharacter[])
            : []
          const acctMain = acctChars.find((c) => c.isMain) || acctChars[0]
          const mainSpecLabel = (acctMain?.spec || char.spec || 'DPS').trim()
          const mainClass = (acctMain?.wowClass || char.wowClass || 'Warrior') as WowClass
          const mainRoleVal = normalizeRole(acctMain?.role || char.role, mainSpecLabel, mainClass)
          const rawOff = (acctMain?.offSpec || '').trim()
          const validOff =
            hasValidOffSpec(rawOff) && rawOff.toLowerCase() !== mainSpecLabel.toLowerCase()
              ? rawOff
              : undefined

          if (existingIdx >= 0) {
            const prev = ev.signups[existingIdx]
            ev.signups[existingIdx] = {
              ...prev,
              characterId: char.id || prev.characterId,
              characterName: char.name,
              wowClass: mainClass,
              spec: mainSpecLabel,
              role: mainRoleVal,
              isOffSpec: false,
              mainSpec: mainSpecLabel,
              mainRole: mainRoleVal,
              offSpec: validOff,
              level: resolvedLevel,
            }
          } else {
            const entry: RaidEventSignup = {
              id: `sgn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              username: session.username,
              characterId: char.id || `${session.username}-main`,
              characterName: char.name,
              wowClass: mainClass,
              spec: mainSpecLabel,
              role: mainRoleVal,
              isOffSpec: false,
              mainSpec: mainSpecLabel,
              mainRole: mainRoleVal,
              offSpec: validOff,
              level: resolvedLevel,
              signedAt: nowIso,
              assignment: 'POOL',
              confirmStatus: 'PENDING',
              attendanceOutcome: 'NONE',
            }
            ev.signups.push(entry)
          }
          break
        }

        case 'withdraw_signup': {
          const eventId = String(body.eventId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          const ownEntry = ev.signups.find(
            (s) => s.username.toLowerCase() === session.username.toLowerCase(),
          )
          if (ownEntry && isSignupPublished(ev, ownEntry.assignment) && !caller.isOfficer) {
            throw new Error('CANNOT_WITHDRAW_PUBLISHED')
          }
          ev.signups = ev.signups.filter(
            (s) => s.username.toLowerCase() !== session.username.toLowerCase(),
          )
          break
        }

        case 'confirm': {
          const eventId = String(body.eventId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')
          if (ev.noConfirm) throw new Error('CONFIRM_NOT_REQUIRED')
          const entry = ev.signups.find(
            (s) => s.username.toLowerCase() === session.username.toLowerCase(),
          )
          if (!entry) throw new Error('NOT_SIGNED_UP')
          if (!caller.isOfficer && new Date(ev.confirmDeadline).getTime() < Date.now()) {
            throw new Error('CONFIRM_CLOSED')
          }
          const prep = body.prepChecklist as PrepChecklist | undefined
          entry.confirmStatus = 'CONFIRMED'
          entry.confirmedAt = nowIso
          if (prep) entry.prepChecklist = prep
          break
        }

        case 'decline_excused': {
          const eventId = String(body.eventId || '')
          const reason = typeof body.reason === 'string' ? body.reason.trim().slice(0, 200) : ''
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')
          const entry = ev.signups.find(
            (s) => s.username.toLowerCase() === session.username.toLowerCase(),
          )
          if (!entry) throw new Error('NOT_SIGNED_UP')

          const beforeDeadline = new Date(ev.confirmDeadline).getTime() >= Date.now()
          entry.confirmStatus = 'DECLINED_EXCUSED'
          entry.declinedAt = nowIso
          entry.declineReason = reason || (beforeDeadline ? 'Mazeretli erken iptal' : 'Geç iptal')
          if (beforeDeadline) {
            entry.attendanceOutcome = 'EXCUSED'
          }
          break
        }

        case 'acknowledge_roadmap': {
          const mains = extractGuildMainMembers(store)
          const me = mains.find((m) => m.username.toLowerCase() === session.username.toLowerCase())
          const idx = rs.roadmapAcks.findIndex(
            (a) => a.username.toLowerCase() === session.username.toLowerCase(),
          )
          const ack = {
            username: session.username,
            characterName: me?.characterName || session.username,
            acknowledgedAt: nowIso,
          }
          if (idx >= 0) rs.roadmapAcks[idx] = ack
          else rs.roadmapAcks.push(ack)
          break
        }

        // ============ OFFICER + GM ACTIONS ============
        case 'create_event': {
          requireOfficer()
          const raidId = String(body.raidId || 'barrow')
          const catalog =
            RAID_CATALOG.find((r) => r.id === raidId) ||
            SPECIAL_EVENT_CATALOG.find((r) => r.id === raidId)
          if (raidId === 'custom-raid' && !(typeof body.raidName === 'string' && body.raidName.trim())) {
            throw new Error('RAID_NAME_REQUIRED')
          }
          const raidName = String(
            (typeof body.raidName === 'string' && body.raidName.trim()) || catalog?.name || raidId,
          ).slice(0, 90)
          const rawSize = body.size !== undefined ? Number(body.size) : catalog?.size ?? 10
          const size = (rawSize === 40 ? 40 : rawSize === 20 ? 20 : 10) as 10 | 20 | 40
          const allowBelow60 =
            typeof body.allowBelow60 === 'boolean'
              ? body.allowBelow60
              : defaultAllowBelow60ForRaid(raidId)
          const noPoints = Boolean(body.noPoints)
          const noConfirm = Boolean(body.noConfirm)
          const scheduledAt = String(body.scheduledAt || '')
          if (!scheduledAt) throw new Error('DATE_REQUIRED')

          const schedMs = new Date(scheduledAt).getTime()
          if (!Number.isFinite(schedMs)) throw new Error('DATE_REQUIRED')

          if (isPhase1CatalogRaid(raidId) && schedMs < new Date(PHASE1_RAID_UNLOCK_ISO).getTime()) {
            throw new Error('RAID_NOT_UNLOCKED_YET')
          }

          const signupDeadline = String(
            body.signupDeadline || new Date(schedMs - 3 * 86_400_000).toISOString(),
          )
          const confirmDeadline = String(
            body.confirmDeadline || new Date(schedMs - 1 * 86_400_000).toISOString(),
          )
          const signupMs = new Date(signupDeadline).getTime()
          const confirmMs = new Date(confirmDeadline).getTime()
          if (noConfirm) {
            if (!Number.isFinite(signupMs) || !(signupMs < schedMs)) {
              throw new Error('INVALID_DATE_ORDER')
            }
          } else {
            if (!Number.isFinite(signupMs) || !Number.isFinite(confirmMs)) {
              throw new Error('INVALID_DATE_ORDER')
            }
            if (!(signupMs < confirmMs && confirmMs < schedMs)) {
              throw new Error('INVALID_DATE_ORDER')
            }
          }
          const finalConfirmMs = noConfirm
            ? Math.min(
                schedMs - 1000,
                Math.max(signupMs + 1000, Number.isFinite(confirmMs) ? confirmMs : schedMs - 60_000),
              )
            : confirmMs

          const ev: RaidEvent = {
            id: `evt-${raidId}-${Date.now()}`,
            phaseId: String(body.phaseId || rs.settings.activePhaseId),
            raidId,
            raidName,
            size,
            allowBelow60,
            noPoints,
            noConfirm,
            scheduledAt: new Date(schedMs).toISOString(),
            signupDeadline: new Date(signupMs).toISOString(),
            confirmDeadline: new Date(finalConfirmMs).toISOString(),
            status: 'SIGNUP_OPEN',
            notes: typeof body.notes === 'string' ? body.notes.trim() : '',
            rosters: isGuildMeetingEvent(raidId)
              ? [{ id: 'roster-1', name: 'Tüm Guild — Toplantı Katılımcıları', color: '#d4af37' }]
              : [{ id: 'roster-1', name: 'Grup 1' }],
            signups: [],
            createdBy: session.username,
            createdAt: nowIso,
          }
          rs.events.unshift(ev)
          break
        }

        case 'update_event': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED' && !caller.isGm) throw new Error('GM_REQUIRED')

          if (typeof body.raidName === 'string') {
            const trimmedName = body.raidName.trim().slice(0, 90)
            if (!trimmedName) throw new Error('RAID_NAME_REQUIRED')
            ev.raidName = trimmedName
          }

          if (typeof body.notes === 'string') {
            ev.notes = body.notes.trim().slice(0, 600)
          }

          if (ev.status !== 'ARCHIVED') {
            const nextRaidId = typeof body.raidId === 'string' && body.raidId.trim() ? body.raidId.trim() : ev.raidId
            const catalog =
              RAID_CATALOG.find((r) => r.id === nextRaidId) ||
              SPECIAL_EVENT_CATALOG.find((r) => r.id === nextRaidId)

            const nextScheduledIso =
              typeof body.scheduledAt === 'string' && body.scheduledAt.trim()
                ? body.scheduledAt.trim()
                : ev.scheduledAt
            const nextSignupIso =
              typeof body.signupDeadline === 'string' && body.signupDeadline.trim()
                ? body.signupDeadline.trim()
                : ev.signupDeadline
            const nextConfirmIso =
              typeof body.confirmDeadline === 'string' && body.confirmDeadline.trim()
                ? body.confirmDeadline.trim()
                : ev.confirmDeadline

            const nextNoPoints =
              typeof body.noPoints === 'boolean' ? body.noPoints : Boolean(ev.noPoints)
            const nextNoConfirm =
              typeof body.noConfirm === 'boolean' ? body.noConfirm : Boolean(ev.noConfirm)

            const schedMs = new Date(nextScheduledIso).getTime()
            const signupMs = new Date(nextSignupIso).getTime()
            const confirmMs = new Date(nextConfirmIso).getTime()

            if (!Number.isFinite(schedMs)) throw new Error('DATE_REQUIRED')
            if (isPhase1CatalogRaid(nextRaidId) && schedMs < new Date(PHASE1_RAID_UNLOCK_ISO).getTime()) {
              throw new Error('RAID_NOT_UNLOCKED_YET')
            }
            if (nextNoConfirm) {
              if (!Number.isFinite(signupMs) || !(signupMs < schedMs)) {
                throw new Error('INVALID_DATE_ORDER')
              }
            } else {
              if (!Number.isFinite(signupMs) || !Number.isFinite(confirmMs)) {
                throw new Error('INVALID_DATE_ORDER')
              }
              if (!(signupMs < confirmMs && confirmMs < schedMs)) {
                throw new Error('INVALID_DATE_ORDER')
              }
            }
            const finalConfirmMs = nextNoConfirm
              ? Math.min(
                  schedMs - 1000,
                  Math.max(signupMs + 1000, Number.isFinite(confirmMs) ? confirmMs : schedMs - 60_000),
                )
              : confirmMs

            ev.raidId = nextRaidId
            if (typeof body.size === 'number' || typeof body.size === 'string') {
              const numSize = Number(body.size)
              ev.size = (numSize === 40 ? 40 : numSize === 20 ? 20 : 10) as 10 | 20 | 40
            } else if (catalog) {
              ev.size = catalog.size
            }
            if (typeof body.allowBelow60 === 'boolean') {
              ev.allowBelow60 = body.allowBelow60
            }
            ev.noPoints = nextNoPoints
            ev.noConfirm = nextNoConfirm
            ev.scheduledAt = new Date(schedMs).toISOString()
            ev.signupDeadline = new Date(signupMs).toISOString()
            ev.confirmDeadline = new Date(finalConfirmMs).toISOString()
          }
          break
        }

        case 'delete_event': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const target = rs.events.find((e) => e.id === eventId)
          if (!target) throw new Error('EVENT_NOT_FOUND')
          if (target.status === 'ARCHIVED' && !caller.isGm) throw new Error('GM_REQUIRED')
          rs.events = rs.events.filter((e) => e.id !== eventId)
          break
        }

        case 'add_roster': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          const nextNum = ev.rosters.length + 1
          const name = typeof body.name === 'string' && body.name.trim() ? body.name.trim().slice(0, 48) : `Grup ${nextNum}`
          const defaultColors = ['#d4af37', '#00f2fe', '#34d399', '#38bdf8', '#a78bfa', '#fb7185', '#fbbf24', '#fb923c']
          const rawColor = typeof body.color === 'string' ? body.color.trim() : ''
          const color = /^#[0-9a-fA-F]{6}$/.test(rawColor)
            ? rawColor
            : defaultColors[(nextNum - 1) % defaultColors.length]
          ev.rosters.push({
            id: `roster-${Date.now()}-${nextNum}`,
            name,
            leader: typeof body.leader === 'string' ? body.leader.trim() : undefined,
            color,
          })
          break
        }

        case 'update_roster': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const rosterId = String(body.rosterId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          const roster = ev.rosters.find((r) => r.id === rosterId)
          if (!roster) throw new Error('ROSTER_NOT_FOUND')
          if (typeof body.name === 'string' && body.name.trim()) {
            roster.name = body.name.trim().slice(0, 48)
          }
          if (typeof body.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(body.color.trim())) {
            roster.color = body.color.trim()
          }
          if (typeof body.leader === 'string') {
            roster.leader = body.leader.trim() || undefined
          }
          if (typeof body.description === 'string') {
            roster.description = body.description.trim().slice(0, 240) || undefined
          }
          break
        }

        case 'remove_roster': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const rosterId = String(body.rosterId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.rosters.length <= 1) throw new Error('LAST_ROSTER')
          ev.rosters = ev.rosters.filter((r) => r.id !== rosterId)
          for (const s of ev.signups) {
            if (s.assignment === rosterId) s.assignment = 'POOL'
          }
          break
        }

        case 'assign_member': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const signupId = String(body.signupId || '')
          const assignment = String(body.assignment || 'POOL')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          const entry = ev.signups.find((s) => s.id === signupId)
          if (!entry) throw new Error('SIGNUP_NOT_FOUND')
          entry.assignment = assignment
          if (typeof body.role === 'string') {
            entry.role = normalizeRole(body.role, entry.spec)
          }
          break
        }

        case 'officer_add_signup': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const targetUsername = String(body.username || '')
          const assignment = String(body.assignment || 'POOL')
          const useOffSpec = Boolean(body.useOffSpec)
          const desiredConfirmStatus: 'PENDING' | 'CONFIRMED' =
            body.confirmStatus === 'CONFIRMED' ? 'CONFIRMED' : 'PENDING'
          const notifyMember = body.notifyMember !== false

          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')
          const mains = extractGuildMainMembers(store)
          const member = mains.find((m) => m.username.toLowerCase() === targetUsername.toLowerCase())
          if (!member) throw new Error('MEMBER_NOT_FOUND')

          const wantOs = Boolean(useOffSpec && member.offSpec && member.offRole)
          const assignedSpec = wantOs ? member.offSpec! : member.spec
          const assignedRole = wantOs ? member.offRole! : member.role

          const existing = ev.signups.find(
            (s) => s.username.toLowerCase() === member.username.toLowerCase(),
          )
          if (existing) {
            existing.assignment = assignment
            if (wantOs) {
              existing.mainSpec = existing.mainSpec || member.spec
              existing.mainRole = existing.mainRole || member.role
              existing.offSpec = member.offSpec || undefined
              existing.spec = assignedSpec
              existing.role = assignedRole
              existing.isOffSpec = true
            }
          } else {
            ev.signups.push({
              id: `sgn-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
              username: member.username,
              characterId: member.characterId,
              characterName: member.characterName,
              wowClass: member.wowClass,
              spec: assignedSpec,
              role: assignedRole,
              isOffSpec: wantOs,
              mainSpec: member.spec,
              mainRole: member.role,
              offSpec: member.offSpec || undefined,
              level: member.level,
              signedAt: nowIso,
              assignment,
              confirmStatus: desiredConfirmStatus,
              confirmedAt: desiredConfirmStatus === 'CONFIRMED' ? nowIso : undefined,
              attendanceOutcome: 'NONE',
              officerNote: `Yetkili (${session.username}) tarafından eklendi`,
              forcedByOfficer: true,
              forcedBy: session.username,
              noSignupPoint: true,
            })

            if (notifyMember && member.username.toLowerCase() !== session.username.toLowerCase()) {
              const targetGroupLabel =
                assignment === 'POOL'
                  ? 'İmza Havuzu'
                  : assignment === 'BENCH'
                    ? 'Yedek (Bench)'
                    : ev.rosters.find((r) => r.id === assignment)?.name || 'Raid Kadrosu'
              const specLine = wantOs
                ? `⚠️ DİKKAT: Bu raide Off-Spec (${assignedSpec}) olarak dahil edildin (Ana Spec: ${member.spec}).`
                : `Rol / Spec: ${assignedSpec}`
              const actionLine =
                desiredConfirmStatus === 'CONFIRMED'
                  ? 'Katılımın yetkili tarafından doğrudan Onaylı (Konfirme) olarak işaretlendi.'
                  : 'Lütfen Raid Kayıt sekmesine girip katılımını Konfirme Et veya katılamayacaksan mazeret bildir.'

              if (!Array.isArray(store.messages)) store.messages = []
              store.messages.unshift({
                id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
                title: `⚔️ ${ev.raidName} — Kadroya Eklendin (${targetGroupLabel})`,
                content: `${session.username} (${caller.role || 'Yönetim'}) seni ${formatTrDateTime(ev.scheduledAt)} tarihli "${ev.raidName}" etkinliğine (${targetGroupLabel}) ekledi.\n\n${specLine}\n${actionLine}`,
                category: 'RAID',
                icon: '⚔️',
                senderUsername: session.username,
                senderRole: caller.role || 'Görevli',
                targetType: 'USER',
                targetUsername: member.username,
                createdAt: nowIso,
                readBy: {},
              })
            }
          }
          break
        }

        case 'officer_add_pug': {
          requireOfficer()
          if (!preparedPug) throw new Error('PUG_PREPARE_FAILED')
          const eventId = String(body.eventId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')

          const pugUsername = `pug:${preparedPug.slug}`
          const alreadyExists = ev.signups.some(
            (s) =>
              s.username.toLowerCase() === pugUsername.toLowerCase() ||
              s.characterName.trim().toLowerCase() === preparedPug!.characterName.trim().toLowerCase(),
          )
          if (alreadyExists) {
            throw new Error('PUG_ALREADY_ADDED')
          }

          ev.signups.push({
            id: `pug-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
            username: pugUsername,
            characterId: `pug-${preparedPug.slug}`,
            characterName: preparedPug.characterName,
            wowClass: preparedPug.wowClass,
            spec: preparedPug.spec,
            role: preparedPug.role,
            isOffSpec: false,
            mainSpec: preparedPug.spec,
            mainRole: preparedPug.role,
            offSpec: preparedPug.offSpec || undefined,
            level: preparedPug.level,
            signedAt: nowIso,
            assignment: 'BENCH',
            confirmStatus: 'CONFIRMED',
            attendanceOutcome: 'NONE',
            pointsBreakdown: { signup: 0, confirm: 0, raid: 0, penalty: 0, total: 0 },
            officerNote: `PUG (${session.username} tarafından tek seferlik eklendi)`,
            forcedByOfficer: true,
            forcedBy: session.username,
            noSignupPoint: true,
            isPug: true,
            pugArmoryUrl: preparedPug.armoryUrl,
            pugGuildName: preparedPug.guildName,
            pugReadinessBadge: preparedPug.readinessBadge,
            pugOffSpecReadinessBadge: preparedPug.offSpecReadinessBadge || undefined,
          })
          break
        }

        case 'officer_remove_signup': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const signupId = String(body.signupId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')
          const before = ev.signups.length
          ev.signups = ev.signups.filter((s) => s.id !== signupId)
          if (ev.signups.length === before) throw new Error('SIGNUP_NOT_FOUND')
          break
        }

        case 'toggle_signup_offspec': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const signupId = String(body.signupId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')
          const entry = ev.signups.find((s) => s.id === signupId)
          if (!entry) throw new Error('SIGNUP_NOT_FOUND')

          const memberAccount = store.users.find(
            (u) => u.username.toLowerCase() === entry.username.toLowerCase(),
          )
          const memberChars = Array.isArray(memberAccount?.characters)
            ? (memberAccount.characters as StoredCharacter[])
            : []
          const liveMain = memberChars.find((c) => c.isMain) || memberChars[0]

          const resolvedMainSpec = (entry.mainSpec || liveMain?.spec || entry.spec || 'DPS').trim()
          const resolvedMainRole =
            entry.mainRole || roleForWowSpec(entry.wowClass, resolvedMainSpec, liveMain?.role || entry.role)
          const liveOffSpec = hasValidOffSpec(liveMain?.offSpec) ? liveMain!.offSpec!.trim() : ''
          const storedOffSpec = hasValidOffSpec(entry.offSpec) ? entry.offSpec!.trim() : ''
          const resolvedOffSpec = liveOffSpec || storedOffSpec

          if (!entry.isOffSpec) {
            if (!resolvedOffSpec || resolvedOffSpec.toLowerCase() === resolvedMainSpec.toLowerCase()) {
              throw new Error('NO_OFFSPEC')
            }
            entry.mainSpec = resolvedMainSpec
            entry.mainRole = resolvedMainRole
            entry.offSpec = resolvedOffSpec
            entry.spec = resolvedOffSpec
            entry.role = roleForWowSpec(entry.wowClass, resolvedOffSpec)
            entry.isOffSpec = true
          } else {
            entry.spec = resolvedMainSpec
            entry.role = resolvedMainRole
            entry.isOffSpec = false
            if (resolvedOffSpec) entry.offSpec = resolvedOffSpec
          }
          break
        }

        case 'publish_rosters': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const rosterId = typeof body.rosterId === 'string' ? body.rosterId.trim() : ''
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')

          if (rosterId) {
            const targetRoster = ev.rosters.find((r) => r.id === rosterId)
            if (!targetRoster) throw new Error('ROSTER_NOT_FOUND')
            // Preserve previously published state if migrating from a legacy event-level publish
            if (ev.status === 'ROSTERS_PUBLISHED' && !ev.rosters.some((r) => Boolean(r.publishedAt))) {
              for (const r of ev.rosters) {
                r.publishedAt = ev.publishedAt || nowIso
                r.publishedBy = ev.publishedBy || session.username
              }
            }
            targetRoster.publishedAt = nowIso
            targetRoster.publishedBy = session.username
            ev.status = 'ROSTERS_PUBLISHED'
            ev.publishedAt = nowIso
            ev.publishedBy = session.username

            publishedEventSummary = {
              raidName: `${ev.raidName} · ${targetRoster.name}`,
              scheduledAt: ev.scheduledAt,
              rosters: [
                {
                  name: targetRoster.name,
                  members: ev.signups
                    .filter((s) => s.assignment === targetRoster.id)
                    .map((s) => (s.isOffSpec ? `${s.characterName} (OS: ${s.spec})` : s.characterName)),
                },
              ],
              bench: [],
            }
          } else {
            for (const r of ev.rosters) {
              r.publishedAt = nowIso
              r.publishedBy = session.username
            }
            ev.status = 'ROSTERS_PUBLISHED'
            ev.publishedAt = nowIso
            ev.publishedBy = session.username

            publishedEventSummary = {
              raidName: ev.raidName,
              scheduledAt: ev.scheduledAt,
              rosters: ev.rosters.map((r) => ({
                name: r.name,
                members: ev.signups
                  .filter((s) => s.assignment === r.id)
                  .map((s) => (s.isOffSpec ? `${s.characterName} (OS: ${s.spec})` : s.characterName)),
              })),
              bench: ev.signups.filter((s) => s.assignment === 'BENCH').map((s) => s.characterName),
            }
          }
          break
        }

        case 'set_attendance_outcome': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')
          if (ev.noPoints) throw new Error('EVENT_NO_POINTS')
          if (new Date(ev.scheduledAt).getTime() > Date.now()) {
            throw new Error('EVENT_NOT_STARTED_YET')
          }
          const updates = Array.isArray(body.updates)
            ? (body.updates as { signupId: string; outcome?: AttendanceOutcome; flags?: AttendanceFlags; note?: string }[])
            : [
                {
                  signupId: String(body.signupId || ''),
                  outcome: (body.outcome || undefined) as AttendanceOutcome | undefined,
                  flags: (body.flags && typeof body.flags === 'object' ? body.flags : undefined) as
                    | AttendanceFlags
                    | undefined,
                  note: typeof body.note === 'string' ? body.note : undefined,
                },
              ]

          for (const upd of updates) {
            const entry = ev.signups.find((s) => s.id === upd.signupId)
            if (!entry || entry.isPug) continue
            if (upd.flags) {
              entry.attendanceFlags = upd.flags
              entry.attendanceOutcome = deriveOutcomeFromFlags(upd.flags)
            } else {
              entry.attendanceFlags = undefined
              entry.attendanceOutcome = upd.outcome || 'NONE'
            }
            if (typeof upd.note === 'string') entry.officerNote = upd.note
            entry.pointsBreakdown = calculateSignupPoints(entry, ev.size, rs.settings.pointRules)
          }
          break
        }

        case 'mark_roster_scored': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const rosterId = String(body.rosterId || '')
          const scored = Boolean(body.scored)
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')
          if (scored && new Date(ev.scheduledAt).getTime() > Date.now()) {
            throw new Error('EVENT_NOT_STARTED_YET')
          }

          if (rosterId === 'BENCH') {
            const benchMembers = ev.signups.filter((s) => s.assignment === 'BENCH' && !s.isPug)
            if (scored) {
              if (benchMembers.length === 0) {
                throw new Error('EMPTY_GROUP')
              }
              for (const s of benchMembers) {
                if (s.attendanceOutcome === 'NONE' && s.confirmStatus === 'DECLINED_EXCUSED') {
                  s.attendanceFlags = { excused: true }
                  s.attendanceOutcome = 'EXCUSED'
                }
              }
              const hasUnscored = benchMembers.some((s) => s.attendanceOutcome === 'NONE')
              if (hasUnscored) {
                throw new Error('UNSCORED_MEMBERS_IN_GROUP')
              }
              for (const s of benchMembers) {
                s.pointsBreakdown = calculateSignupPoints(s, ev.size, rs.settings.pointRules)
              }
              ev.benchScoredBy = session.username
              ev.benchScoredAt = nowIso
            } else {
              ev.benchScoredBy = undefined
              ev.benchScoredAt = undefined
            }
            break
          }

          const roster = ev.rosters.find((r) => r.id === rosterId)
          if (!roster) throw new Error('ROSTER_NOT_FOUND')
          const rosterMembers = ev.signups.filter((s) => s.assignment === rosterId && !s.isPug)
          if (scored) {
            if (rosterMembers.length === 0) {
              throw new Error('EMPTY_GROUP')
            }
            for (const s of rosterMembers) {
              if (s.attendanceOutcome === 'NONE' && s.confirmStatus === 'DECLINED_EXCUSED') {
                s.attendanceFlags = { excused: true }
                s.attendanceOutcome = 'EXCUSED'
              }
            }
            const hasUnscored = rosterMembers.some((s) => s.attendanceOutcome === 'NONE')
            if (hasUnscored) {
              throw new Error('UNSCORED_MEMBERS_IN_GROUP')
            }
            for (const s of rosterMembers) {
              s.pointsBreakdown = calculateSignupPoints(s, ev.size, rs.settings.pointRules)
            }
            roster.scoredBy = session.username
            roster.scoredAt = nowIso
          } else {
            roster.scoredBy = undefined
            roster.scoredAt = undefined
          }
          break
        }

        case 'finalize_and_archive': {
          requireOfficer()
          const eventId = String(body.eventId || '')
          const openNextWeek = Boolean(body.openNextWeek)
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status === 'ARCHIVED') throw new Error('EVENT_ARCHIVED')
          if (new Date(ev.scheduledAt).getTime() > Date.now()) {
            throw new Error('EVENT_NOT_STARTED_YET')
          }

          if (ev.noPoints) {
            for (const s of ev.signups) {
              s.pointsBreakdown = { signup: 0, confirm: 0, raid: 0, penalty: 0, total: 0 }
            }
          } else {
            // Require every non-empty planned roster (and non-empty bench) to be approved first (PUG guests excluded)
            const nonEmptyRosters = ev.rosters.filter((r) =>
              ev.signups.some((s) => s.assignment === r.id && !s.isPug),
            )
            const unscoredRosters = nonEmptyRosters.filter((r) => !r.scoredBy)
            const hasBenchMembers = ev.signups.some((s) => s.assignment === 'BENCH' && !s.isPug)
            const benchUnscored = hasBenchMembers && !ev.benchScoredBy
            if (unscoredRosters.length > 0 || benchUnscored) {
              throw new Error('ROSTERS_NOT_SCORED')
            }

            // Calculate final breakdown only for scored/excused guild members; PUGs always stay NONE / 0p
            for (const s of ev.signups) {
              if (s.isPug) {
                s.attendanceOutcome = 'NONE'
                s.pointsBreakdown = { signup: 0, confirm: 0, raid: 0, penalty: 0, total: 0 }
                continue
              }
              if (s.attendanceOutcome === 'NONE' && s.confirmStatus === 'DECLINED_EXCUSED') {
                s.attendanceFlags = { excused: true }
                s.attendanceOutcome = 'EXCUSED'
              }
              s.pointsBreakdown = calculateSignupPoints(s, ev.size, rs.settings.pointRules)
            }
          }

          ev.status = 'ARCHIVED'
          ev.archivedAt = nowIso
          ev.archivedBy = session.username

          if (openNextWeek && !isSpecialGuildEvent(ev.raidId)) {
            const nextSched = new Date(new Date(ev.scheduledAt).getTime() + 7 * 86_400_000)
            const nextEvent: RaidEvent = {
              id: `evt-${ev.raidId}-${Date.now()}`,
              phaseId: rs.settings.activePhaseId,
              raidId: ev.raidId,
              raidName: ev.raidName,
              size: ev.size,
              allowBelow60: ev.allowBelow60,
              noPoints: ev.noPoints,
              noConfirm: ev.noConfirm,
              scheduledAt: nextSched.toISOString(),
              signupDeadline: new Date(nextSched.getTime() - 3 * 86_400_000).toISOString(),
              confirmDeadline: new Date(nextSched.getTime() - 1 * 86_400_000).toISOString(),
              status: 'SIGNUP_OPEN',
              notes: ev.notes,
              rosters: [{ id: 'roster-1', name: 'Grup 1' }],
              signups: [],
              createdBy: session.username,
              createdAt: nowIso,
            }
            rs.events.unshift(nextEvent)
          }
          break
        }

        case 'update_archived_scores': {
          requireGm()
          const eventId = String(body.eventId || '')
          const ev = rs.events.find((e) => e.id === eventId)
          if (!ev) throw new Error('EVENT_NOT_FOUND')
          if (ev.status !== 'ARCHIVED') throw new Error('EVENT_NOT_ARCHIVED')
          if (ev.noPoints) throw new Error('EVENT_NO_POINTS')

          const rawUpdates = Array.isArray(body.updates)
            ? (body.updates as {
                signupId?: string
                flags?: AttendanceFlags
                outcome?: AttendanceOutcome
                confirmStatus?: ConfirmStatus
                noSignupPoint?: boolean
                note?: string
              }[])
            : []

          const validConfirmStatuses: ConfirmStatus[] = [
            'PENDING',
            'CONFIRMED',
            'DECLINED_EXCUSED',
            'NO_CONFIRM',
          ]

          let changedCount = 0
          for (const upd of rawUpdates) {
            const entry = ev.signups.find((s) => s.id === String(upd.signupId || ''))
            if (!entry || entry.isPug) continue

            if (upd.flags && typeof upd.flags === 'object') {
              const cleanFlags: AttendanceFlags = {}
              if (upd.flags.attended) cleanFlags.attended = true
              if (upd.flags.benchReady) cleanFlags.benchReady = true
              if (upd.flags.late) cleanFlags.late = true
              if (upd.flags.missingPrep) cleanFlags.missingPrep = true
              if (upd.flags.excused) cleanFlags.excused = true
              if (upd.flags.noShow) cleanFlags.noShow = true
              entry.attendanceFlags = cleanFlags
              entry.attendanceOutcome = deriveOutcomeFromFlags(cleanFlags)
            } else if (typeof upd.outcome === 'string') {
              entry.attendanceFlags = undefined
              entry.attendanceOutcome = upd.outcome
            }

            if (
              typeof upd.confirmStatus === 'string' &&
              validConfirmStatuses.includes(upd.confirmStatus)
            ) {
              entry.confirmStatus = upd.confirmStatus
            }

            if (typeof upd.noSignupPoint === 'boolean') {
              entry.noSignupPoint = upd.noSignupPoint
            }

            if (typeof upd.note === 'string') {
              entry.officerNote = upd.note.trim().slice(0, 240)
            }

            entry.pointsBreakdown = calculateSignupPoints(entry, ev.size, rs.settings.pointRules)
            changedCount += 1
          }

          if (changedCount > 0) {
            ev.scoreEditedBy = session.username
            ev.scoreEditedAt = nowIso
          }
          break
        }

        // ============ LOOT MANAGEMENT (OFFICER + GM) ============
        case 'add_loot_item': {
          requireOfficer()
          const itemName = String(body.itemName || '').trim()
          const bossName = String(body.bossName || '').trim()
          const raidId = String(body.raidId || 'barrow')
          const rawOrder = Array.isArray(body.priorityOrder)
            ? (body.priorityOrder as string[]).map((s) => s.trim()).filter(Boolean)
            : []
          const priorityTiers: LootPriorityTier[] = normalizePriorityTiers(
            body.priorityTiers,
            rawOrder,
            defaultQuotaForRaid(raidId),
          )
          if (!itemName || !bossName || priorityTiers.length === 0) {
            throw new Error('LOOT_FIELDS_REQUIRED')
          }
          const priorityOrder = priorityTiers.map(formatTierLabel)

          const newItem: LootItem = {
            id: `loot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
            phaseId: String(body.phaseId || rs.settings.activePhaseId),
            raidId,
            bossName,
            itemName,
            itemSlot: String(body.itemSlot || 'Item').trim(),
            icon: typeof body.icon === 'string' && body.icon.trim() ? body.icon.trim() : undefined,
            tooltip: body.tooltip && typeof body.tooltip === 'object' ? (body.tooltip as WowItemTooltipData) : undefined,
            unique: true,
            discovered: body.discovered !== false,
            notes: typeof body.notes === 'string' ? body.notes.trim() : '',
            wowheadUrl: typeof body.wowheadUrl === 'string' ? body.wowheadUrl.trim() : '',
            priorityOrder,
            priorityTiers,
            rounds: [
              {
                roundNumber: 1,
                slots: priorityTiers.map(() => null),
                tierAwards: priorityTiers.map(() => []),
              },
            ],
          }
          rs.lootItems.unshift(newItem)
          break
        }

        case 'update_loot_item': {
          requireOfficer()
          const itemId = String(body.itemId || '')
          const item = rs.lootItems.find((l) => l.id === itemId)
          if (!item) throw new Error('LOOT_NOT_FOUND')
          if (typeof body.itemName === 'string' && body.itemName.trim()) item.itemName = body.itemName.trim()
          if (typeof body.bossName === 'string' && body.bossName.trim()) item.bossName = body.bossName.trim()
          if (typeof body.itemSlot === 'string') item.itemSlot = body.itemSlot.trim()
          if (typeof body.icon === 'string' && body.icon.trim()) item.icon = body.icon.trim()
          if (body.tooltip && typeof body.tooltip === 'object') item.tooltip = body.tooltip as WowItemTooltipData
          if (typeof body.notes === 'string') item.notes = body.notes.trim()
          if (typeof body.wowheadUrl === 'string') item.wowheadUrl = body.wowheadUrl.trim()
          item.unique = true
          if (typeof body.discovered === 'boolean') item.discovered = body.discovered

          const hasNewTiers = Array.isArray(body.priorityTiers) && body.priorityTiers.length > 0
          const hasNewOrder = Array.isArray(body.priorityOrder) && body.priorityOrder.length > 0
          if (hasNewTiers || hasNewOrder) {
            const rawOrder = hasNewOrder
              ? (body.priorityOrder as string[]).map((s) => s.trim()).filter(Boolean)
              : item.priorityOrder
            const nextTiers = normalizePriorityTiers(
              hasNewTiers ? body.priorityTiers : undefined,
              rawOrder,
              defaultQuotaForRaid(item.raidId),
            )
            if (nextTiers.length > 0) {
              const prevCount = getItemPriorityTiers(item).length
              const mapping = Array.isArray(body.tierOrderMapping)
                ? (body.tierOrderMapping as number[])
                : null
              item.priorityTiers = nextTiers
              item.priorityOrder = nextTiers.map(formatTierLabel)
              item.rounds = item.rounds.map((r) => {
                const prevAwards = getRoundTierAwards(r, prevCount)
                const nextAwards = nextTiers.map((_, idx) => {
                  const sourceIdx = mapping && typeof mapping[idx] === 'number' ? mapping[idx] : idx
                  return sourceIdx >= 0 ? prevAwards[sourceIdx] || [] : []
                })
                return {
                  ...r,
                  slots: nextAwards.map((list) => list[0] || null),
                  tierAwards: nextAwards,
                }
              })
            }
          }
          break
        }

        case 'update_roster_template': {
          requireOfficer()
          const sizeKey = String(body.size || '') as RosterTemplateSize
          if (sizeKey !== '10' && sizeKey !== '20' && sizeKey !== '40') {
            throw new Error('INVALID_SLOT')
          }
          const rawSlots = Array.isArray(body.slots) ? (body.slots as RosterTemplateSlot[]) : []
          const cleaned: RosterTemplateSlot[] = rawSlots.map((s, idx) => ({
            id: typeof s.id === 'string' && s.id.trim() ? s.id.trim() : `rt-${sizeKey}-s${idx + 1}`,
            role: normalizeRole(s.role, Array.isArray(s.options) ? s.options[0] : undefined),
            options: [
              ...new Set(
                (Array.isArray(s.options) ? s.options : [])
                  .map((o) => canonicalizeSpecLabel(String(o || '')))
                  .filter(Boolean),
              ),
            ],
            count: 1,
            note: typeof s.note === 'string' && s.note.trim() ? s.note.trim().slice(0, 80) : undefined,
          }))

          if (!rs.settings.rosterTemplates) {
            rs.settings.rosterTemplates = cloneDefaultRosterTemplates()
          }
          rs.settings.rosterTemplates[sizeKey] = normalizeRosterSlotsForSize(sizeKey, cleaned)
          break
        }

        case 'reset_simulation_loot': {
          requireOfficer()
          const phaseId = String(body.phaseId || rs.settings.activePhaseId)
          const simItems = cloneStarterLootItems().map((it) => ({ ...it, phaseId }))
          // Keep other phases' loot untouched, replace active phase with starter preview items
          rs.lootItems = [...simItems, ...rs.lootItems.filter((it) => it.phaseId !== phaseId)]
          break
        }

        case 'delete_loot_item': {
          requireOfficer()
          const itemId = String(body.itemId || '')
          rs.lootItems = rs.lootItems.filter((l) => l.id !== itemId)
          break
        }

        case 'award_loot_slot': {
          requireOfficer()
          const itemId = String(body.itemId || '')
          const slotIndex = Number(body.slotIndex)
          const item = rs.lootItems.find((l) => l.id === itemId)
          if (!item) throw new Error('LOOT_NOT_FOUND')
          const tiers = getItemPriorityTiers(item)
          if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex >= tiers.length) {
            throw new Error('INVALID_SLOT')
          }

          const awardInput = (body.award || {}) as {
            characterName?: string
            username?: string
            wowClass?: WowClass
            spec?: string
            raidEventId?: string
            note?: string
          }
          if (!awardInput.characterName) throw new Error('CHAR_REQUIRED')

          const awardCharName = awardInput.characterName.trim()
          const awardUsername = awardInput.username || awardCharName
          if (awardInput.raidEventId) {
            const linkedEv = rs.events.find((e) => e.id === awardInput.raidEventId)
            if (linkedEv) {
              if (isNonLootEvent(linkedEv.raidId)) {
                throw new Error('MEETING_CANNOT_AWARD_LOOT')
              }
              if (new Date(linkedEv.scheduledAt).getTime() > Date.now()) {
                throw new Error('EVENT_NOT_STARTED_YET')
              }
            }
          }
          if (hasCharacterReceivedItem(item, awardUsername, awardCharName)) {
            throw new Error('ALREADY_RECEIVED_ITEM')
          }

          const state = getActiveLootRoundState(item)
          let targetRoundIndex = typeof body.roundIndex === 'number' ? body.roundIndex : state.roundIndex
          if (state.allFilledInLatest && typeof body.roundIndex !== 'number') {
            item.rounds.push({
              roundNumber: state.roundNumber,
              slots: tiers.map(() => null),
              tierAwards: tiers.map(() => []),
            })
            targetRoundIndex = item.rounds.length - 1
          }
          if (!item.rounds[targetRoundIndex]) {
            item.rounds.push({
              roundNumber: item.rounds.length + 1,
              slots: tiers.map(() => null),
              tierAwards: tiers.map(() => []),
            })
            targetRoundIndex = item.rounds.length - 1
          }

          const round = item.rounds[targetRoundIndex]
          const tierAwards = getRoundTierAwards(round, tiers.length)
          const award: LootSlotAward = {
            characterName: awardInput.characterName.trim(),
            username: awardInput.username || awardInput.characterName.trim(),
            wowClass: awardInput.wowClass || 'Warrior',
            spec: awardInput.spec || formatTierLabel(tiers[slotIndex]),
            awardedAt: nowIso,
            awardedBy: session.username,
            raidEventId: awardInput.raidEventId,
            note: awardInput.note?.trim(),
          }
          tierAwards[slotIndex].push(award)
          round.tierAwards = tierAwards
          round.slots = tierAwards.map((list) => list[0] || null)
          break
        }

        case 'clear_loot_slot': {
          requireOfficer()
          const itemId = String(body.itemId || '')
          const roundIndex = Number(body.roundIndex)
          const slotIndex = Number(body.slotIndex)
          const awardIndex = typeof body.awardIndex === 'number' ? body.awardIndex : undefined
          const item = rs.lootItems.find((l) => l.id === itemId)
          if (!item || !item.rounds[roundIndex]) throw new Error('LOOT_NOT_FOUND')
          const tiers = getItemPriorityTiers(item)
          const round = item.rounds[roundIndex]
          const tierAwards = getRoundTierAwards(round, tiers.length)
          if (slotIndex >= 0 && slotIndex < tierAwards.length) {
            if (typeof awardIndex === 'number' && awardIndex >= 0 && awardIndex < tierAwards[slotIndex].length) {
              tierAwards[slotIndex].splice(awardIndex, 1)
            } else {
              tierAwards[slotIndex] = []
            }
          }
          round.tierAwards = tierAwards
          round.slots = tierAwards.map((list) => list[0] || null)
          break
        }

        // ============ BOE & BOP RECIPES ============
        case 'add_boe_log': {
          requireOfficer()
          const entry: BoeLogEntry = {
            id: `boe-${Date.now()}`,
            phaseId: String(body.phaseId || rs.settings.activePhaseId),
            raidId: String(body.raidId || 'barrow'),
            raidName: String(body.raidName || 'Barrow Deeps'),
            itemName: String(body.itemName || '').trim(),
            droppedAt: nowIso,
            recordedBy: session.username,
            status: 'BANKADA',
            goldValue: typeof body.goldValue === 'number' ? body.goldValue : undefined,
            note: typeof body.note === 'string' ? body.note.trim() : '',
          }
          if (!entry.itemName) throw new Error('ITEM_REQUIRED')
          rs.boeLogs.unshift(entry)
          break
        }

        case 'update_boe_status': {
          requireOfficer()
          const id = String(body.id || '')
          const entry = rs.boeLogs.find((b) => b.id === id)
          if (!entry) throw new Error('BOE_NOT_FOUND')
          if (body.status === 'BANKADA' || body.status === 'AH_LISTELENDI' || body.status === 'SATILDI') {
            entry.status = body.status
          }
          if (typeof body.goldValue === 'number') entry.goldValue = body.goldValue
          if (typeof body.note === 'string') entry.note = body.note.trim()
          break
        }

        case 'delete_boe_log': {
          requireOfficer()
          const id = String(body.id || '')
          rs.boeLogs = rs.boeLogs.filter((b) => b.id !== id)
          break
        }

        case 'add_recipe_drop': {
          requireOfficer()
          const drop: BopRecipeDrop = {
            id: `rcp-${Date.now()}`,
            phaseId: String(body.phaseId || rs.settings.activePhaseId),
            raidId: String(body.raidId || 'barrow'),
            raidName: String(body.raidName || 'Barrow Deeps'),
            recipeName: String(body.recipeName || '').trim(),
            profession: String(body.profession || 'Alchemy'),
            recipientName: String(body.recipientName || '').trim(),
            recipientClass: (body.recipientClass || 'Warrior') as WowClass,
            distributionType:
              body.distributionType === 'MIN_300_ROLL' ? 'MIN_300_ROLL' : 'MESLEK_SORUMLUSU',
            droppedAt: nowIso,
            recordedBy: session.username,
            note: typeof body.note === 'string' ? body.note.trim() : '',
          }
          if (!drop.recipeName || !drop.recipientName) throw new Error('RECIPE_FIELDS_REQUIRED')
          rs.bopRecipes.unshift(drop)
          break
        }

        case 'delete_recipe_drop': {
          requireOfficer()
          const id = String(body.id || '')
          rs.bopRecipes = rs.bopRecipes.filter((r) => r.id !== id)
          break
        }

        case 'add_attendance_adjustment': {
          requireOfficer()
          const adj: AttendanceAdjustment = {
            id: `adj-${Date.now()}`,
            phaseId: String(body.phaseId || rs.settings.activePhaseId),
            username: String(body.username || '').trim(),
            characterName: String(body.characterName || '').trim(),
            points: Number(body.points) || 0,
            reason: String(body.reason || '').trim(),
            createdAt: nowIso,
            createdBy: session.username,
          }
          if (!adj.username || !adj.reason) throw new Error('ADJ_FIELDS_REQUIRED')
          rs.adjustments.unshift(adj)
          break
        }

        case 'delete_attendance_adjustment': {
          requireOfficer()
          const id = String(body.id || '')
          rs.adjustments = rs.adjustments.filter((a) => a.id !== id)
          break
        }

        // ============ GM-ONLY ACTIONS ============
        case 'update_settings': {
          requireGm()
          if (body.publicModules && typeof body.publicModules === 'object') {
            rs.settings.publicModules = {
              ...rs.settings.publicModules,
              ...(body.publicModules as Partial<PublicModuleFlags>),
            }
          }
          if (body.pointRules && typeof body.pointRules === 'object') {
            rs.settings.pointRules = {
              ...rs.settings.pointRules,
              ...(body.pointRules as Partial<PointRules>),
            }
          }
          if (typeof body.roadmapVideoUrl === 'string') {
            rs.settings.roadmapVideoUrl = body.roadmapVideoUrl.trim()
          }
          if (typeof body.raiderCutoffDate === 'string' && body.raiderCutoffDate.trim()) {
            rs.settings.raiderCutoffDate = body.raiderCutoffDate.trim()
          }
          break
        }

        case 'update_profession_leads': {
          requireGm()
          if (Array.isArray(body.professionLeads)) {
            rs.settings.professionLeads = body.professionLeads as ProfessionLead[]
          }
          break
        }

        case 'update_raider_targets': {
          requireGm()
          if (Array.isArray(body.raiderTarget40)) {
            rs.settings.raiderTarget40 = body.raiderTarget40 as RaiderTargetSlot[]
          }
          break
        }

        case 'assign_raider_rank': {
          requireGm()
          const targetUsername = String(body.username || '')
          const grant = Boolean(body.grant)
          const target = store.users.find(
            (u) => u.username.toLowerCase() === targetUsername.toLowerCase(),
          )
          if (!target) throw new Error('MEMBER_NOT_FOUND')
          if (isGuildMasterEmail(target.email) || target.role === 'Guild Master' || target.role === 'Görevli') {
            throw new Error('CANNOT_CHANGE_STAFF_RANK')
          }
          target.role = grant ? 'Raider' : 'Turx'
          break
        }

        case 'create_phase': {
          requireGm()
          const name = String(body.name || '').trim()
          const title = String(body.title || '').trim()
          if (!name || !title) throw new Error('PHASE_FIELDS_REQUIRED')
          const id = `phase-${Date.now()}`
          const setActive = Boolean(body.setActive)
          if (setActive) {
            for (const p of rs.phases) p.active = false
            rs.settings.activePhaseId = id
          }
          rs.phases.push({
            id,
            name,
            title,
            startDate: String(body.startDate || nowIso.slice(0, 10)),
            endDate: String(body.endDate || ''),
            raidIds: Array.isArray(body.raidIds) ? (body.raidIds as string[]) : ['barrow', 'hyjal', 'onyxia'],
            active: setActive,
          })
          break
        }

        case 'set_active_phase': {
          requireGm()
          const phaseId = String(body.phaseId || '')
          const target = rs.phases.find((p) => p.id === phaseId)
          if (!target) throw new Error('PHASE_NOT_FOUND')
          for (const p of rs.phases) p.active = p.id === phaseId
          rs.settings.activePhaseId = phaseId
          break
        }

        default:
          throw new Error('UNKNOWN_ACTION')
      }
    })

    // Fire Discord webhook notification when rosters are published (best-effort)
    if (publishedEventSummary) {
      const summary = publishedEventSummary as {
        raidName: string
        scheduledAt: string
        rosters: { name: string; members: string[] }[]
        bench: string[]
      }
      // Dedicated raid webhook only — never post raid rosters to Guild Başvuru or stream channels
      const webhook = process.env.DISCORD_RAID_WEBHOOK_URL?.trim()
      if (webhook) {
        const fields = summary.rosters.map((r) => ({
          name: `⚔️ ${r.name} (${r.members.length})`,
          value: r.members.length > 0 ? r.members.join(', ') : 'Atama yok',
          inline: false,
        }))
        if (summary.bench.length > 0) {
          fields.push({
            name: `🪑 Yedek / Bench (${summary.bench.length})`,
            value: summary.bench.join(', '),
            inline: false,
          })
        }
        await fetch(webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            embeds: [
              {
                title: `📅 ${summary.raidName} — Roster Yayınlandı!`,
                description: `Lütfen **Raid Kayıt** ekranından konfirmasyonunuzu (24 saat öncesine kadar) tamamlayın.`,
                color: 0xd4af37,
                fields,
                footer: { text: `Yayınlayan: ${session.username} · TURX FOREVER` },
                timestamp: new Date().toISOString(),
              },
            ],
          }),
        }).catch(() => undefined)
      }
    }

    return NextResponse.json({ ok: true, ...(preparedPug ? { pug: preparedPug } : {}) })
  } catch (err: unknown) {
    const code = err instanceof Error ? err.message : String(err)
    const errorMap: Record<string, [string, number]> = {
      ACCOUNT_NOT_FOUND: ['Hesap bulunamadı.', 404],
      OFFICER_REQUIRED: ['Bu işlem için GM veya Görevli (Officer) yetkisi gereklidir.', 403],
      GM_REQUIRED: ['Bu işlem yalnızca Guild Master yetkisiyle yapılabilir.', 403],
      EVENT_NOT_FOUND: ['Raid etkinliği bulunamadı.', 404],
      EVENT_ARCHIVED: ['Arşivlenmiş raid üzerinde işlem yapılamaz.', 400],
      EVENT_NOT_ARCHIVED: ['Bu işlem yalnızca arşivlenmiş raidler üzerinde yapılabilir.', 400],
      PUG_PREPARE_FAILED: ['PUG karakter verisi hazırlanamadı.', 400],
      PUG_ALREADY_ADDED: ['Bu PUG oyuncu bu raid listesinde zaten ekli.', 400],
      SIGNUP_CLOSED: ['İmza süresi dolmuştur.', 400],
      CONFIRM_CLOSED: ['Konfirmasyon süresi dolmuştur.', 400],
      CONFIRM_NOT_REQUIRED: ['Bu etkinlikte konfirmasyon imzası kapalıdır.', 400],
      EVENT_NO_POINTS: ['Bu etkinlik puansız (0p) olarak açıldığı için puanlama yapılamaz.', 400],
      NOT_SIGNED_UP: ['Önce bu raide imza atmalısınız.', 400],
      CANNOT_WITHDRAW_PUBLISHED: ['Roster yayınlandıktan sonra geri çekme yerine mazeretli iptal kullanın.', 400],
      CHAR_REQUIRED: ['Karakter bilgisi zorunludur.', 400],
      RAID_NAME_REQUIRED: ['Etkinlik / raid adı boş bırakılamaz.', 400],
      DATE_REQUIRED: ['Raid tarih ve saati zorunludur.', 400],
      INVALID_DATE_ORDER: ['Tarih sırası geçersiz: İmza kapanışı < Konfirmasyon kapanışı < Etkinlik başlangıcı olmalıdır.', 400],
      RAID_NOT_UNLOCKED_YET: ['Gerçek raidler Blizzard Phase 1 açılış tarihi olan 9 Aralık 2026 öncesine planlanamaz.', 400],
      EVENT_NOT_STARTED_YET: ['Etkinlik başlangıç saati gelmeden puanlama, arşivleme veya canlı loot işlemi yapılamaz.', 400],
      ROSTERS_NOT_SCORED: ['Arşivlemeden önce tüm dolu grupların (ve varsa Bench grubunun) puanlamasını onaylamalısınız.', 400],
      UNSCORED_MEMBERS_IN_GROUP: ['Grubu onaylamadan önce bu gruptaki tüm oyuncuların katılım durumunu seçmelisiniz.', 400],
      EMPTY_GROUP: ['Boş grup onaylanamaz.', 400],
      MEETING_CANNOT_AWARD_LOOT: ['Guild toplantısı üzerinden canlı raid loot dağıtımı yapılamaz.', 400],
      LAST_ROSTER: ['En az bir roster grubu kalmalıdır.', 400],
      ROSTER_NOT_FOUND: ['Grup bulunamadı.', 404],
      SIGNUP_NOT_FOUND: ['Kayıtlı oyuncu bulunamadı.', 404],
      NO_OFFSPEC: ['Bu oyuncunun profilinde kayıtlı bir Off-Spec bulunmuyor.', 400],
      MEMBER_NOT_FOUND: ['Guild üyesi bulunamadı.', 404],
      LOOT_FIELDS_REQUIRED: ['Item adı, boss adı ve en az 1 öncelik sırası zorunludur.', 400],
      LOOT_NOT_FOUND: ['Loot kaydı bulunamadı.', 404],
      INVALID_SLOT: ['Geçersiz öncelik sırası.', 400],
      ALREADY_RECEIVED_ITEM: ['Bu oyuncu bu itemı daha önce aldı (aynı item aynı oyuncuya 2. kez verilemez).', 400],
      CANNOT_CHANGE_STAFF_RANK: ['GM ve Görevli rütbeleri buradan değiştirilemez.', 403],
      UNKNOWN_ACTION: ['Bilinmeyen aksiyon.', 400],
    }
    if (errorMap[code]) {
      return NextResponse.json({ error: errorMap[code][0] }, { status: errorMap[code][1] })
    }
    console.error('raid-system POST', err)
    return NextResponse.json({ error: 'İşlem sırasında bir hata oluştu.' }, { status: 500 })
  }
}
