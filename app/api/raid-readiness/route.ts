import { NextResponse } from 'next/server'
import { sessionFromRequest } from '@/lib/auth-email'
import { fetchMissingForeverItemsBatch } from '@/lib/forever-item-db'
import { CLASS_COLORS, type WowClass } from '@/lib/guild-data'
import {
  createDefaultReadinessConfig,
  evaluateCharacterReadiness,
  normalizeRaidReadinessState,
  normalizeReadinessConfig,
  toCompactReadinessBadge,
  type CompactReadinessBadgeData,
  type EvaluatedReadinessRow,
  type ReadinessConfig,
  type ReadinessRoleGroup,
  type ReadinessRules,
  type SpecStatWeights,
  type StoredReadinessSnapshot,
  type TalentBonusRule,
} from '@/lib/raid-readiness'
import { canAccessAdminPanel, isGuildMasterEmail } from '@/lib/turx-identity'
import {
  blobConfigured,
  loadGuildStore,
  mutateGuildStore,
  resolveUserRole,
  type GuildStore,
  type StoredAccount,
} from '@/lib/turx-store'
import {
  foreverArmorySlug,
  foreverArmoryUrl,
  loadArmoryReadinessProfile,
  loadArmoryReadinessProfilesBatch,
} from '@/lib/wow-armory'
import { CLASS_SPECS, hasValidOffSpec } from '@/lib/wow-specs'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

type ReadinessSummaryBadges = {
  badges: Record<string, CompactReadinessBadgeData>
  offSpecBadges: Record<string, CompactReadinessBadgeData>
}

type ReadinessStoreCacheEntry = {
  readiness: ReturnType<typeof normalizeRaidReadinessState>
  evaluated?: ReturnType<typeof evaluateAllGuildRows>
  summaryBadges?: ReadinessSummaryBadges
}

const readinessStoreCache = new WeakMap<GuildStore, ReadinessStoreCacheEntry>()

function getCachedReadinessEntry(store: GuildStore): ReadinessStoreCacheEntry {
  let entry = readinessStoreCache.get(store)
  if (!entry) {
    entry = { readiness: normalizeRaidReadinessState(store.raidReadiness) }
    readinessStoreCache.set(store, entry)
  }
  return entry
}

type StoredChar = {
  id?: string
  firstName?: string
  lastName?: string
  wowClass?: string
  spec?: string
  offSpec?: string
  role?: string
  level?: number
  armoryLevel?: number | null
  onyxiaAttuned?: boolean
  hasDrakefireAmulet?: boolean
  isMain?: boolean
}

function isWowClass(value: unknown): value is WowClass {
  return typeof value === 'string' && value in CLASS_COLORS
}

function isAuthorizedBySecret(request: Request): boolean {
  const secret = process.env.AUTH_SECRET?.trim()
  if (secret && secret.length >= 16 && request.headers.get('x-admin-secret')?.trim() === secret) {
    return true
  }
  const cronSecret = process.env.CRON_SECRET?.trim()
  if (cronSecret && request.headers.get('authorization')?.trim() === `Bearer ${cronSecret}`) {
    return true
  }
  return false
}

function resolveMainTarget(account: StoredAccount): {
  username: string
  firstName: string
  lastName: string
  characterName: string
  slug: string
  armoryUrl: string
  wowClass: WowClass
  spec: string
  offSpec: string | null
  level: number | null
  onyxiaAttuned: boolean
} | null {
  const chars = Array.isArray(account.characters) ? (account.characters as StoredChar[]) : []
  const main =
    chars.find((c) => c.isMain && Boolean(c.firstName?.trim()) && Boolean(c.lastName?.trim())) ||
    chars.find((c) => Boolean(c.firstName?.trim()) && Boolean(c.lastName?.trim()))

  if (!main || !main.firstName?.trim() || !main.lastName?.trim()) return null

  const firstName = main.firstName.trim()
  const lastName = main.lastName.trim()
  const wowClass: WowClass = isWowClass(main.wowClass) ? main.wowClass : 'Warrior'
  const spec = (main.spec || '').trim() || CLASS_SPECS[wowClass][0].label
  const offSpec = hasValidOffSpec(main.offSpec) ? main.offSpec!.trim() : null
  const level =
    typeof main.armoryLevel === 'number' && main.armoryLevel > 0
      ? main.armoryLevel
      : typeof main.level === 'number' && main.level > 0
        ? main.level
        : null

  return {
    username: account.username,
    firstName,
    lastName,
    characterName: `${firstName} ${lastName}`,
    slug: foreverArmorySlug(firstName, lastName),
    armoryUrl: foreverArmoryUrl(firstName, lastName),
    wowClass,
    spec,
    offSpec,
    level,
    onyxiaAttuned: Boolean(main.onyxiaAttuned || main.hasDrakefireAmulet),
  }
}

function collectEquippedItemIds(snapshots: Iterable<StoredReadinessSnapshot | null | undefined>): number[] {
  const ids: number[] = []
  for (const snap of snapshots) {
    if (!snap?.found || !snap.gear) continue
    for (const item of Object.values(snap.gear)) {
      if (item && typeof item.id === 'number' && item.id > 0) {
        ids.push(item.id)
      }
    }
  }
  return ids
}

function evaluateAllGuildRows(
  store: GuildStore,
  preNormalized?: ReturnType<typeof normalizeRaidReadinessState>,
): {
  rows: EvaluatedReadinessRow[]
  summary: {
    totalMembers: number
    lv60Count: number
    scannedCount: number
    readyCount: number
    warningCount: number
    notReadyCount: number
    unscannedCount: number
    avgEpByRole: Record<ReadinessRoleGroup, number>
  }
} {
  const readiness = preNormalized ?? normalizeRaidReadinessState(store.raidReadiness)
  const rows: EvaluatedReadinessRow[] = []

  for (const account of store.users) {
    const target = resolveMainTarget(account)
    if (!target) continue
    const userKey = account.username.toLowerCase()
    const snap = readiness.snapshots[userKey] || null
    // Only reuse snapshot if it matches the player's current main character slug
    const validSnap = snap && snap.slug === target.slug ? snap : null

    rows.push(
      evaluateCharacterReadiness({
        username: target.username,
        characterName: target.characterName,
        slug: target.slug,
        armoryUrl: target.armoryUrl,
        wowClass: target.wowClass,
        spec: target.spec,
        offSpec: target.offSpec,
        level: target.level,
        onyxiaAttuned: target.onyxiaAttuned,
        previousScoreEntry: readiness.previousScores?.[userKey] || null,
        snapshot: validSnap,
        config: readiness.config,
        itemCache: readiness.itemCache,
      }),
    )
  }

  // Sort: READY / WARNING / NOT_READY first by EP descending, UNSCANNED at bottom alphabetically
  const statusRank: Record<EvaluatedReadinessRow['status'], number> = {
    READY: 0,
    WARNING: 1,
    NOT_READY: 2,
    UNSCANNED: 3,
  }
  rows.sort((a, b) => {
    if (a.status === 'UNSCANNED' && b.status !== 'UNSCANNED') return 1
    if (b.status === 'UNSCANNED' && a.status !== 'UNSCANNED') return -1
    if (b.normalizedEp !== a.normalizedEp) return b.normalizedEp - a.normalizedEp
    if (b.epScore !== a.epScore) return b.epScore - a.epScore
    if (statusRank[a.status] !== statusRank[b.status]) return statusRank[a.status] - statusRank[b.status]
    return a.characterName.localeCompare(b.characterName, 'tr')
  })

  const roleSums: Record<ReadinessRoleGroup, { total: number; count: number }> = {
    PHYSICAL_DPS: { total: 0, count: 0 },
    CASTER_DPS: { total: 0, count: 0 },
    HEALER: { total: 0, count: 0 },
    TANK: { total: 0, count: 0 },
  }

  let lv60Count = 0
  let scannedCount = 0
  let readyCount = 0
  let warningCount = 0
  let notReadyCount = 0
  let unscannedCount = 0

  for (const r of rows) {
    if ((r.level ?? 0) >= 60) lv60Count += 1
    if (r.status === 'UNSCANNED') {
      unscannedCount += 1
    } else {
      scannedCount += 1
      roleSums[r.roleGroup].total += r.normalizedEp
      roleSums[r.roleGroup].count += 1
      if (r.status === 'READY') readyCount += 1
      else if (r.status === 'WARNING') warningCount += 1
      else notReadyCount += 1
    }
  }

  const avgEpByRole: Record<ReadinessRoleGroup, number> = {
    PHYSICAL_DPS: roleSums.PHYSICAL_DPS.count
      ? Math.round(roleSums.PHYSICAL_DPS.total / roleSums.PHYSICAL_DPS.count)
      : 0,
    CASTER_DPS: roleSums.CASTER_DPS.count
      ? Math.round(roleSums.CASTER_DPS.total / roleSums.CASTER_DPS.count)
      : 0,
    HEALER: roleSums.HEALER.count ? Math.round(roleSums.HEALER.total / roleSums.HEALER.count) : 0,
    TANK: roleSums.TANK.count ? Math.round(roleSums.TANK.total / roleSums.TANK.count) : 0,
  }

  return {
    rows,
    summary: {
      totalMembers: rows.length,
      lv60Count,
      scannedCount,
      readyCount,
      warningCount,
      notReadyCount,
      unscannedCount,
      avgEpByRole,
    },
  }
}

export async function GET(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Veritabanı bağlı değil.' }, { status: 503 })
    }

    const secretOk = isAuthorizedBySecret(request)
    const session = sessionFromRequest(request)
    if (!secretOk && !session) {
      return NextResponse.json({ error: 'Bu alan yalnızca giriş yapmış TURX üyelerine açıktır.' }, { status: 401 })
    }

    const store = await loadGuildStore()
    let isOfficer = secretOk
    let isGm = secretOk

    if (!secretOk && session) {
      const caller = store.users.find((u) => u.username.toLowerCase() === session.username.toLowerCase())
      if (!caller) {
        return NextResponse.json({ error: 'Hesap bulunamadı.' }, { status: 401 })
      }
      const role = resolveUserRole(caller)
      isGm = isGuildMasterEmail(caller.email) || role === 'Guild Master'
      isOfficer = isGm || canAccessAdminPanel(role)
    }

    const { searchParams } = new URL(request.url)
    const selfOnly = searchParams.get('self') === '1'
    const summaryOnly = searchParams.get('summary') === '1'
    const publicMods = store.raidSystem?.settings?.publicModules

    // Self readiness card on Profile page: any logged-in member can view their own character's readiness
    if (selfOnly && session) {
      const { readiness } = getCachedReadinessEntry(store)
      const caller = store.users.find((u) => u.username.toLowerCase() === session.username.toLowerCase())
      const target = caller ? resolveMainTarget(caller) : null
      if (!target) {
        return NextResponse.json(
          {
            ok: true,
            row: null,
            phaseLabel: readiness.config.rules.phaseLabel,
            scoring: readiness.config.rules.scoring,
            minLevel: readiness.config.rules.minLevel,
            cooldownRemainingSec: 0,
            isOfficer,
          },
          { headers: { 'Cache-Control': 'no-store' } },
        )
      }

      const selfKey = target.username.toLowerCase()
      const snap = readiness.snapshots[selfKey] || null
      const validSnap = snap && snap.slug === target.slug ? snap : null
      const row = evaluateCharacterReadiness({
        username: target.username,
        characterName: target.characterName,
        slug: target.slug,
        armoryUrl: target.armoryUrl,
        wowClass: target.wowClass,
        spec: target.spec,
        offSpec: target.offSpec,
        level: target.level,
        onyxiaAttuned: target.onyxiaAttuned,
        previousScoreEntry: readiness.previousScores?.[selfKey] || null,
        snapshot: validSnap,
        config: readiness.config,
        itemCache: readiness.itemCache,
      })

      let cooldownRemainingSec = 0
      if (!isOfficer && validSnap?.scannedAt) {
        const elapsedSec = Math.floor((Date.now() - new Date(validSnap.scannedAt).getTime()) / 1000)
        if (Number.isFinite(elapsedSec) && elapsedSec >= 0 && elapsedSec < 300) {
          cooldownRemainingSec = 300 - elapsedSec
        }
      }

      return NextResponse.json(
        {
          ok: true,
          row,
          phaseLabel: readiness.config.rules.phaseLabel,
          scoring: readiness.config.rules.scoring,
          minLevel: readiness.config.rules.minLevel,
          cooldownRemainingSec,
          isOfficer,
        },
        { headers: { 'Cache-Control': 'no-store' } },
      )
    }

    if (!isOfficer) {
      const allowedForSummary = Boolean(publicMods?.raidReadiness || publicMods?.raidSignup)
      const allowedForFull = Boolean(publicMods?.raidReadiness)
      if ((summaryOnly && !allowedForSummary) || (!summaryOnly && !allowedForFull)) {
        return NextResponse.json(
          { error: 'Raid Hazırlık modülü şu an yalnızca GM ve Görevli deneme yayınına açıktır.' },
          { status: 403 },
        )
      }
    }

    const cacheEntry = getCachedReadinessEntry(store)
    const readiness = cacheEntry.readiness
    if (!cacheEntry.evaluated) {
      cacheEntry.evaluated = evaluateAllGuildRows(store, readiness)
    }
    const { rows, summary } = cacheEntry.evaluated

    if (summaryOnly) {
      if (!cacheEntry.summaryBadges) {
        const badges: Record<string, CompactReadinessBadgeData> = {}
        const offSpecBadges: Record<string, CompactReadinessBadgeData> = {}
        for (const row of rows) {
          const key = row.username.toLowerCase()
          badges[key] = toCompactReadinessBadge(row)
          // Also pre-evaluate off-spec EP if the player has a distinct off-spec and a snapshot exists
          const snap = readiness.snapshots[key]
          if (row.offSpec && snap && snap.found && snap.slug === row.slug) {
            const offEval = evaluateCharacterReadiness({
              username: row.username,
              characterName: row.characterName,
              slug: row.slug,
              armoryUrl: row.armoryUrl,
              wowClass: row.wowClass,
              spec: row.offSpec,
              offSpec: row.spec,
              level: row.level,
              snapshot: snap,
              config: readiness.config,
              itemCache: readiness.itemCache,
            })
            offSpecBadges[key] = toCompactReadinessBadge(offEval)
          }
        }
        cacheEntry.summaryBadges = { badges, offSpecBadges }
      }
      return NextResponse.json(
        {
          ok: true,
          lastFullScanAt: readiness.lastFullScanAt,
          badges: cacheEntry.summaryBadges.badges,
          offSpecBadges: cacheEntry.summaryBadges.offSpecBadges,
          canOpenReadinessPage: isOfficer || Boolean(publicMods?.raidReadiness),
        },
        { headers: { 'Cache-Control': 'no-store' } },
      )
    }

    return NextResponse.json(
      {
        ok: true,
        rows,
        summary,
        config: readiness.config,
        lastFullScanAt: readiness.lastFullScanAt,
        lastFullScanBy: readiness.lastFullScanBy,
        lastFullScanSource: readiness.lastFullScanSource,
        cachedItemCount: Object.keys(readiness.itemCache || {}).length,
        isOfficer,
        isGm,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err) {
    console.error('raid-readiness GET', err)
    return NextResponse.json({ error: 'Raid hazırlık verisi yüklenemedi.' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Veritabanı bağlı değil.' }, { status: 503 })
    }

    const secretOk = isAuthorizedBySecret(request)
    const session = sessionFromRequest(request)
    if (!secretOk && !session) {
      return NextResponse.json({ error: 'Oturum gerekli.' }, { status: 401 })
    }

    const preStore = await loadGuildStore(true)
    let actorName = 'Sistem'
    let isOfficer = secretOk
    let sessionUsername = ''
    if (!secretOk) {
      const caller = preStore.users.find((u) => u.username.toLowerCase() === session!.username.toLowerCase())
      if (!caller) {
        return NextResponse.json({ error: 'Hesap bulunamadı.' }, { status: 401 })
      }
      const role = resolveUserRole(caller)
      isOfficer = isGuildMasterEmail(caller.email) || role === 'Guild Master' || canAccessAdminPanel(role)
      actorName = caller.username
      sessionUsername = caller.username.toLowerCase()
    }

    const body = (await request.json().catch(() => ({}))) as {
      action?: 'scan_all' | 'scan_one' | 'scan_self' | 'reset_config'
      username?: string
    }

    const action = body.action || 'scan_all'

    // Self-scan: any logged-in TURX member can refresh their own Main character (5-min cooldown for non-officers)
    if (action === 'scan_self') {
      if (!sessionUsername) {
        return NextResponse.json({ error: 'Oturum gerekli.' }, { status: 401 })
      }
      const account = preStore.users.find((u) => u.username.toLowerCase() === sessionUsername)
      if (!account) {
        return NextResponse.json({ error: 'Kullanıcı bulunamadı.' }, { status: 404 })
      }
      const target = resolveMainTarget(account)
      if (!target) {
        return NextResponse.json({ error: 'Hesabınızda kayıtlı Main karakter bulunamadı.' }, { status: 400 })
      }

      const preReadiness = normalizeRaidReadinessState(preStore.raidReadiness)
      const existingSnap = preReadiness.snapshots[sessionUsername]
      if (!isOfficer && existingSnap && existingSnap.slug === target.slug && existingSnap.scannedAt) {
        const elapsedSec = Math.floor((Date.now() - new Date(existingSnap.scannedAt).getTime()) / 1000)
        const cooldownSec = 300
        if (Number.isFinite(elapsedSec) && elapsedSec >= 0 && elapsedSec < cooldownSec) {
          const left = cooldownSec - elapsedSec
          const mins = Math.floor(left / 60)
          const secs = left % 60
          return NextResponse.json(
            {
              ok: false,
              cooldownRemainingSec: left,
              error: `Çok sık tarama yapılamaz. ${mins > 0 ? `${mins} dk ` : ''}${secs} sn sonra tekrar deneyin (oyundan logout olmayı unutmayın).`,
            },
            { status: 429 },
          )
        }
      }

      const snap = await loadArmoryReadinessProfile(target.firstName, target.lastName, target.wowClass)
      const newCachedItems = snap.found
        ? await fetchMissingForeverItemsBatch(collectEquippedItemIds([snap]), preReadiness.itemCache || {}, {
            concurrency: 6,
            maxNewFetches: 20,
          })
        : {}
      let updatedStore!: GuildStore
      await mutateGuildStore((store) => {
        const current = normalizeRaidReadinessState(store.raidReadiness)
        const nextItemCache =
          Object.keys(newCachedItems).length > 0
            ? { ...(current.itemCache || {}), ...newCachedItems }
            : current.itemCache
        if (snap.found) {
          const prevSnap = current.snapshots[sessionUsername]
          if (prevSnap && prevSnap.found && prevSnap.slug === target.slug) {
            const oldEval = evaluateCharacterReadiness({
              username: target.username,
              characterName: target.characterName,
              slug: target.slug,
              armoryUrl: target.armoryUrl,
              wowClass: target.wowClass,
              spec: target.spec,
              offSpec: target.offSpec,
              level: target.level,
              onyxiaAttuned: target.onyxiaAttuned,
              snapshot: prevSnap,
              config: current.config,
              itemCache: nextItemCache,
            })
            const newEval = evaluateCharacterReadiness({
              username: target.username,
              characterName: target.characterName,
              slug: target.slug,
              armoryUrl: target.armoryUrl,
              wowClass: target.wowClass,
              spec: target.spec,
              offSpec: target.offSpec,
              level: target.level,
              onyxiaAttuned: target.onyxiaAttuned,
              snapshot: snap,
              config: current.config,
              itemCache: nextItemCache,
            })
            if (oldEval.normalizedEp > 0 && newEval.normalizedEp !== oldEval.normalizedEp) {
              current.previousScores = {
                ...(current.previousScores || {}),
                [sessionUsername]: {
                  score: oldEval.normalizedEp,
                  at: prevSnap.scannedAt || new Date().toISOString(),
                },
              }
            }
          }
          current.snapshots[sessionUsername] = snap
        }
        current.itemCache = nextItemCache
        store.raidReadiness = current
        updatedStore = store
      })

      const finalReadiness = normalizeRaidReadinessState(updatedStore.raidReadiness)
      const validSnap =
        finalReadiness.snapshots[sessionUsername] &&
        finalReadiness.snapshots[sessionUsername].slug === target.slug
          ? finalReadiness.snapshots[sessionUsername]
          : null
      const row = evaluateCharacterReadiness({
        username: target.username,
        characterName: target.characterName,
        slug: target.slug,
        armoryUrl: target.armoryUrl,
        wowClass: target.wowClass,
        spec: target.spec,
        offSpec: target.offSpec,
        level: target.level,
        onyxiaAttuned: target.onyxiaAttuned,
        previousScoreEntry: finalReadiness.previousScores?.[sessionUsername] || null,
        snapshot: validSnap,
        config: finalReadiness.config,
        itemCache: finalReadiness.itemCache,
      })

      return NextResponse.json(
        {
          ok: true,
          found: snap.found,
          row,
          phaseLabel: finalReadiness.config.rules.phaseLabel,
          scoring: finalReadiness.config.rules.scoring,
          minLevel: finalReadiness.config.rules.minLevel,
          cooldownRemainingSec: isOfficer ? 0 : 300,
          message: snap.found
            ? `${target.characterName} Armory'den güncellendi! (${row.normalizedEp} / ${row.scoreBreakdown.totalMax} puan)`
            : `${target.characterName} Armory'de bulunamadı veya yanıt vermedi. Oyundan çıkış (logout) yaptığınızdan emin olun.`,
        },
        { headers: { 'Cache-Control': 'no-store' } },
      )
    }

    if (!isOfficer) {
      return NextResponse.json({ error: 'Bu işlem için GM veya Görevli yetkisi gereklidir.' }, { status: 403 })
    }

    if (action === 'reset_config') {
      const nowIso = new Date().toISOString()
      const freshConfig = createDefaultReadinessConfig()
      let updatedStore!: GuildStore
      await mutateGuildStore((store) => {
        const current = normalizeRaidReadinessState(store.raidReadiness)
        freshConfig.updatedAt = nowIso
        freshConfig.updatedBy = actorName
        freshConfig.auditLog = [
          { at: nowIso, by: actorName, summary: 'Varsayılan WoW: Forever katsayı ve kurallarına dönüldü.' },
          ...current.config.auditLog,
        ].slice(0, 30)
        store.raidReadiness = {
          ...current,
          config: freshConfig,
        }
        updatedStore = store
      })
      const { rows, summary } = evaluateAllGuildRows(updatedStore)
      return NextResponse.json({
        ok: true,
        config: updatedStore.raidReadiness!.config,
        rows,
        summary,
      })
    }

    if (action === 'scan_one') {
      const targetUsername = (body.username || '').trim().toLowerCase()
      const account = preStore.users.find((u) => u.username.toLowerCase() === targetUsername)
      if (!account) {
        return NextResponse.json({ error: 'Kullanıcı bulunamadı.' }, { status: 404 })
      }
      const target = resolveMainTarget(account)
      if (!target) {
        return NextResponse.json({ error: 'Kullanıcının kayıtlı Main karakteri yok.' }, { status: 400 })
      }

      const snap = await loadArmoryReadinessProfile(target.firstName, target.lastName, target.wowClass)
      const preReadiness = normalizeRaidReadinessState(preStore.raidReadiness)
      const newCachedItems = snap.found
        ? await fetchMissingForeverItemsBatch(collectEquippedItemIds([snap]), preReadiness.itemCache || {}, {
            concurrency: 6,
            maxNewFetches: 20,
          })
        : {}
      let updatedStore!: GuildStore
      await mutateGuildStore((store) => {
        const current = normalizeRaidReadinessState(store.raidReadiness)
        const nextItemCache =
          Object.keys(newCachedItems).length > 0
            ? { ...(current.itemCache || {}), ...newCachedItems }
            : current.itemCache
        if (snap.found) {
          const prevSnap = current.snapshots[targetUsername]
          if (prevSnap && prevSnap.found && prevSnap.slug === target.slug) {
            const oldEval = evaluateCharacterReadiness({
              username: target.username,
              characterName: target.characterName,
              slug: target.slug,
              armoryUrl: target.armoryUrl,
              wowClass: target.wowClass,
              spec: target.spec,
              offSpec: target.offSpec,
              level: target.level,
              onyxiaAttuned: target.onyxiaAttuned,
              snapshot: prevSnap,
              config: current.config,
              itemCache: nextItemCache,
            })
            const newEval = evaluateCharacterReadiness({
              username: target.username,
              characterName: target.characterName,
              slug: target.slug,
              armoryUrl: target.armoryUrl,
              wowClass: target.wowClass,
              spec: target.spec,
              offSpec: target.offSpec,
              level: target.level,
              onyxiaAttuned: target.onyxiaAttuned,
              snapshot: snap,
              config: current.config,
              itemCache: nextItemCache,
            })
            if (oldEval.normalizedEp > 0 && newEval.normalizedEp !== oldEval.normalizedEp) {
              current.previousScores = {
                ...(current.previousScores || {}),
                [targetUsername]: {
                  score: oldEval.normalizedEp,
                  at: prevSnap.scannedAt || new Date().toISOString(),
                },
              }
            }
          }
          current.snapshots[targetUsername] = snap
        }
        current.itemCache = nextItemCache
        store.raidReadiness = current
        updatedStore = store
      })

      const { rows, summary } = evaluateAllGuildRows(updatedStore)
      const row = rows.find((r) => r.username.toLowerCase() === targetUsername) || null
      return NextResponse.json({
        ok: true,
        found: snap.found,
        row,
        rows,
        summary,
        message: snap.found
          ? `${target.characterName} Armory'den güncellendi.`
          : `${target.characterName} Armory'de bulunamadı veya yanıt vermedi.`,
      })
    }

    // action === 'scan_all'
    const targets = preStore.users
      .map((u) => resolveMainTarget(u))
      .filter((t): t is NonNullable<typeof t> => t !== null)

    const scannedMap = await loadArmoryReadinessProfilesBatch(
      targets.map((t) => ({
        username: t.username,
        firstName: t.firstName,
        lastName: t.lastName,
        wowClass: t.wowClass,
      })),
      5,
    )

    // Enrich any unseen item IDs once from foreverchanges.pro and persist in itemCache
    const preReadiness = normalizeRaidReadinessState(preStore.raidReadiness)
    const allItemIds = collectEquippedItemIds([
      ...scannedMap.values(),
      ...Object.values(preReadiness.snapshots),
    ])
    const newCachedItems = await fetchMissingForeverItemsBatch(allItemIds, preReadiness.itemCache || {}, {
      concurrency: 10,
      maxNewFetches: 400,
    })

    const nowIso = new Date().toISOString()
    let foundCount = 0
    let failedCount = 0

    let updatedStore!: GuildStore
    const targetByUser = new Map(targets.map((t) => [t.username.toLowerCase(), t]))
    await mutateGuildStore((store) => {
      const current = normalizeRaidReadinessState(store.raidReadiness)
      const nextItemCache =
        Object.keys(newCachedItems).length > 0
          ? { ...(current.itemCache || {}), ...newCachedItems }
          : current.itemCache
      const nextPrevScores = { ...(current.previousScores || {}) }

      for (const [uKey, snap] of scannedMap.entries()) {
        if (snap.found) {
          const prevSnap = current.snapshots[uKey]
          const t = targetByUser.get(uKey)
          if (t && prevSnap && prevSnap.found && prevSnap.slug === t.slug) {
            const oldEval = evaluateCharacterReadiness({
              username: t.username,
              characterName: t.characterName,
              slug: t.slug,
              armoryUrl: t.armoryUrl,
              wowClass: t.wowClass,
              spec: t.spec,
              offSpec: t.offSpec,
              level: t.level,
              onyxiaAttuned: t.onyxiaAttuned,
              snapshot: prevSnap,
              config: current.config,
              itemCache: nextItemCache,
            })
            const newEval = evaluateCharacterReadiness({
              username: t.username,
              characterName: t.characterName,
              slug: t.slug,
              armoryUrl: t.armoryUrl,
              wowClass: t.wowClass,
              spec: t.spec,
              offSpec: t.offSpec,
              level: t.level,
              onyxiaAttuned: t.onyxiaAttuned,
              snapshot: snap,
              config: current.config,
              itemCache: nextItemCache,
            })
            if (oldEval.normalizedEp > 0 && newEval.normalizedEp !== oldEval.normalizedEp) {
              nextPrevScores[uKey] = {
                score: oldEval.normalizedEp,
                at: prevSnap.scannedAt || nowIso,
              }
            }
          }
          current.snapshots[uKey] = snap
          foundCount += 1
        } else {
          failedCount += 1
        }
      }
      current.itemCache = nextItemCache
      current.previousScores = nextPrevScores
      // Clean up snapshots for users no longer in guild store
      const validUsers = new Set(store.users.map((u) => u.username.toLowerCase()))
      for (const key of Object.keys(current.snapshots)) {
        if (!validUsers.has(key)) delete current.snapshots[key]
      }
      for (const key of Object.keys(current.previousScores)) {
        if (!validUsers.has(key)) delete current.previousScores[key]
      }
      current.lastFullScanAt = nowIso
      current.lastFullScanBy = actorName
      current.lastFullScanSource = secretOk ? 'cron' : 'manual'
      store.raidReadiness = current
      updatedStore = store
    })

    const { rows, summary } = evaluateAllGuildRows(updatedStore)
    return NextResponse.json(
      {
        ok: true,
        scannedCount: targets.length,
        foundCount,
        failedCount,
        lastFullScanAt: nowIso,
        lastFullScanBy: actorName,
        rows,
        summary,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err) {
    console.error('raid-readiness POST', err)
    return NextResponse.json({ error: 'Armory hazırlık taraması başarısız oldu.' }, { status: 500 })
  }
}

export async function PUT(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Veritabanı bağlı değil.' }, { status: 503 })
    }

    const session = sessionFromRequest(request)
    if (!session) {
      return NextResponse.json({ error: 'Oturum gerekli.' }, { status: 401 })
    }

    const body = (await request.json().catch(() => ({}))) as {
      weights?: Record<string, Partial<SpecStatWeights>>
      talentBonuses?: Partial<TalentBonusRule>[]
      rules?: Partial<ReadinessRules>
      note?: string
    }

    const nowIso = new Date().toISOString()
    let updatedStore!: GuildStore

    await mutateGuildStore((store) => {
      const caller = store.users.find((u) => u.username.toLowerCase() === session.username.toLowerCase())
      if (!caller || !canAccessAdminPanel(resolveUserRole(caller))) {
        throw new Error('FORBIDDEN')
      }

      const current = normalizeRaidReadinessState(store.raidReadiness)
      const mergedWeights: Record<string, SpecStatWeights> = { ...current.config.weights }
      if (body.weights && typeof body.weights === 'object') {
        for (const [k, patch] of Object.entries(body.weights)) {
          if (mergedWeights[k] && patch && typeof patch === 'object') {
            mergedWeights[k] = { ...mergedWeights[k], ...patch }
          }
        }
      }

      const nextConfig: ReadinessConfig = normalizeReadinessConfig({
        ...current.config,
        weights: mergedWeights,
        talentBonuses: Array.isArray(body.talentBonuses)
          ? (body.talentBonuses as TalentBonusRule[])
          : current.config.talentBonuses,
        rules: body.rules ? { ...current.config.rules, ...body.rules } : current.config.rules,
        updatedAt: nowIso,
        updatedBy: caller.username,
        auditLog: [
          {
            at: nowIso,
            by: caller.username,
            summary:
              typeof body.note === 'string' && body.note.trim()
                ? body.note.trim().slice(0, 200)
                : 'Katsayı matrisi ve hazırlık kuralları güncellendi.',
          },
          ...current.config.auditLog,
        ].slice(0, 30),
      })

      store.raidReadiness = {
        ...current,
        config: nextConfig,
      }
      updatedStore = store
    })

    const { rows, summary } = evaluateAllGuildRows(updatedStore)
    return NextResponse.json(
      {
        ok: true,
        config: updatedStore.raidReadiness!.config,
        rows,
        summary,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err: unknown) {
    if (err instanceof Error && err.message === 'FORBIDDEN') {
      return NextResponse.json({ error: 'Matrisi yalnızca GM ve Görevliler düzenleyebilir.' }, { status: 403 })
    }
    console.error('raid-readiness PUT', err)
    return NextResponse.json({ error: 'Katsayı matrisi kaydedilemedi.' }, { status: 500 })
  }
}
