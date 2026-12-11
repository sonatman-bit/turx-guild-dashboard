import { NextResponse } from 'next/server'
import { fetchMissingForeverItemsBatch } from '@/lib/forever-item-db'
import { CLASS_COLORS, type WowClass } from '@/lib/guild-data'
import { evaluateCharacterReadiness, normalizeRaidReadinessState } from '@/lib/raid-readiness'
import { blobConfigured, loadGuildStore, mutateGuildStore, type StoredAccount } from '@/lib/turx-store'
import { foreverArmorySlug, foreverArmoryUrl, loadArmoryReadinessProfilesBatch } from '@/lib/wow-armory'
import { CLASS_SPECS } from '@/lib/wow-specs'

export const dynamic = 'force-dynamic'
export const maxDuration = 60

type StoredChar = {
  firstName?: string
  lastName?: string
  wowClass?: string
  spec?: string
  offSpec?: string
  level?: number
  armoryLevel?: number | null
  onyxiaAttuned?: boolean
  hasDrakefireAmulet?: boolean
  isMain?: boolean
}

function isWowClass(value: unknown): value is WowClass {
  return typeof value === 'string' && value in CLASS_COLORS
}

function authorized(request: Request) {
  const cronSecret = process.env.CRON_SECRET?.trim()
  if (cronSecret && request.headers.get('authorization') === `Bearer ${cronSecret}`) return true
  const authSecret = process.env.AUTH_SECRET?.trim()
  if (authSecret && authSecret.length >= 16 && request.headers.get('x-admin-secret')?.trim() === authSecret) {
    return true
  }
  return request.headers.get('x-vercel-cron') === '1'
}

function resolveScanTarget(account: StoredAccount): {
  username: string
  firstName: string
  lastName: string
  wowClass: WowClass
  spec: string
  offSpec: string | null
  level: number | null
  onyxiaAttuned: boolean
  slug: string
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
    wowClass,
    spec,
    offSpec: (main.offSpec || '').trim() || null,
    level,
    onyxiaAttuned: Boolean(main.onyxiaAttuned || main.hasDrakefireAmulet),
    slug: foreverArmorySlug(firstName, lastName),
  }
}

export async function GET(request: Request) {
  if (!authorized(request)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }
  if (!blobConfigured()) {
    return NextResponse.json({ ok: false, error: 'Veritabanı bağlı değil.' }, { status: 503 })
  }

  try {
    const preStore = await loadGuildStore(true)
    const targets = preStore.users
      .map((u) => resolveScanTarget(u))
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
    const itemIds: number[] = []
    for (const snap of [...scannedMap.values(), ...Object.values(preReadiness.snapshots)]) {
      if (!snap?.found || !snap.gear) continue
      for (const item of Object.values(snap.gear)) {
        if (item && typeof item.id === 'number' && item.id > 0) itemIds.push(item.id)
      }
    }
    const newCachedItems = await fetchMissingForeverItemsBatch(itemIds, preReadiness.itemCache || {}, {
      concurrency: 10,
      maxNewFetches: 400,
    })

    const nowIso = new Date().toISOString()
    let foundCount = 0
    let failedCount = 0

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
            const armoryUrl = foreverArmoryUrl(t.firstName, t.lastName)
            const characterName = `${t.firstName} ${t.lastName}`
            const oldEval = evaluateCharacterReadiness({
              username: t.username,
              characterName,
              slug: t.slug,
              armoryUrl,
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
              characterName,
              slug: t.slug,
              armoryUrl,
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
      const validUsers = new Set(store.users.map((u) => u.username.toLowerCase()))
      for (const key of Object.keys(current.snapshots)) {
        if (!validUsers.has(key)) delete current.snapshots[key]
      }
      current.lastFullScanAt = nowIso
      current.lastFullScanBy = 'Otomatik Gece Taraması'
      current.lastFullScanSource = 'cron'
      store.raidReadiness = current
    })

    return NextResponse.json(
      {
        ok: true,
        source: 'cron',
        scannedAt: nowIso,
        totalTargets: targets.length,
        foundCount,
        failedCount,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err) {
    console.error('cron readiness-sync', err)
    return NextResponse.json({ error: 'Günlük Raid Hazırlık Armory taraması başarısız.' }, { status: 500 })
  }
}
