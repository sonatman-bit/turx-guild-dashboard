import { randomBytes, timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'
import { sessionFromRequest } from '@/lib/auth-email'
import { normalizeAttunePayload } from '@/lib/attune-sync'
import { isGuildMasterEmail } from '@/lib/turx-identity'
import { blobConfigured, loadGuildStore, mutateGuildStore } from '@/lib/turx-store'

export const dynamic = 'force-dynamic'

function isOfficerOrGm(username: string, store: Awaited<ReturnType<typeof loadGuildStore>>) {
  const user = store.users.find((u) => u.username.toLowerCase() === username.toLowerCase())
  if (!user) return false
  return (
    isGuildMasterEmail(user.email) ||
    user.role === 'Guild Master' ||
    user.role === 'Görevli' ||
    user.role === 'Officer'
  )
}

function safeEqual(a: string, b: string): boolean {
  if (!a || !b) return false
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  if (left.length !== right.length) return false
  return timingSafeEqual(left, right)
}

function extractBearerToken(request: Request): string {
  const header = (request.headers.get('authorization') || request.headers.get('x-attune-sync-token') || '').trim()
  if (!header) return ''
  return header.replace(/^bearer\s+/i, '').trim()
}

function generateAttuneSyncToken(): string {
  return `turx_attune_${randomBytes(24).toString('hex')}`
}

function normalizeCharLookupName(first?: string, last?: string): string {
  return `${(first || '').trim()} ${(last || '').trim()}`
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/\s+/g, ' ')
}

/**
 * POST /api/attune/sync
 * Accepts Attune.lua / JSON survey snapshot from:
 * 1) Daily PC sync script using Bearer <attuneSyncToken> (or env TURX_ATTUNE_SYNC_TOKEN)
 * 2) Authenticated GM / Officer uploading Attune.lua from Strategy Center
 */
export async function POST(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Hesap deposu henüz bağlı değil.' }, { status: 503 })
    }

    const store = await loadGuildStore()
    const bearer = extractBearerToken(request)
    const envToken = (process.env.TURX_ATTUNE_SYNC_TOKEN || '').trim()
    const tokenAuthorized = Boolean(
      bearer &&
        ((store.attuneSyncToken && safeEqual(bearer, store.attuneSyncToken)) ||
          (envToken && safeEqual(bearer, envToken))),
    )

    let actorName = 'Otomatik Attune Sync'
    let source: 'auto_sync' | 'manual_upload' = 'auto_sync'

    if (!tokenAuthorized) {
      const session = sessionFromRequest(request)
      if (!session || !isOfficerOrGm(session.username, store)) {
        return NextResponse.json(
          { error: 'Yetkisiz senkronizasyon isteği. Geçerli Sync Token veya GM/Officer oturumu gereklidir.' },
          { status: 401 },
        )
      }
      actorName = session.username
      source = 'manual_upload'
    }

    const contentType = (request.headers.get('content-type') || '').toLowerCase()
    let rawBody: unknown
    if (contentType.includes('application/json')) {
      rawBody = await request.json()
    } else {
      rawBody = await request.text()
    }

    const snapshot = normalizeAttunePayload(rawBody, { syncedBy: actorName, source })

    const byName = new Map(
      snapshot.characters.map((c) => [c.name.trim().toLocaleLowerCase('tr-TR').replace(/\s+/g, ' '), c]),
    )

    let matchedRegisteredChars = 0

    await mutateGuildStore((draft) => {
      draft.attuneSnapshot = snapshot

      // Automatically sync Onyxia / BWL / Naxx completion flags onto registered guild member profiles
      for (const user of draft.users || []) {
        if (!Array.isArray(user.characters)) continue
        for (const rawChar of user.characters) {
          if (!rawChar || typeof rawChar !== 'object') continue
          const c = rawChar as {
            firstName?: string
            lastName?: string
            attunements?: { onyxia?: boolean; mc?: boolean; bwl?: boolean; naxx?: boolean }
          }
          const fullKey = normalizeCharLookupName(c.firstName, c.lastName)
          const firstOnly = (c.firstName || '').trim().toLocaleLowerCase('tr-TR')
          const match = (fullKey && byName.get(fullKey)) || (firstOnly && byName.get(firstOnly))
          if (!match) continue

          matchedRegisteredChars += 1
          const onyDone = (match.attuned['40'] || 0) >= 100
          const bwlDone = (match.attuned['50'] || 0) >= 100
          const naxxDone = (match.attuned['60'] || 0) >= 100

          c.attunements = {
            onyxia: Boolean(c.attunements?.onyxia) || onyDone,
            mc: Boolean(c.attunements?.mc),
            bwl: Boolean(c.attunements?.bwl) || bwlDone,
            naxx: Boolean(c.attunements?.naxx) || naxxDone,
          }
        }
      }
    })

    const onyxiaReady = snapshot.characters.filter((c) => (c.attuned['40'] || 0) >= 100).length
    const onyxiaInProgress = snapshot.characters.filter((c) => {
      const pct = c.attuned['40'] || 0
      return pct > 0 && pct < 100
    }).length

    return NextResponse.json(
      {
        ok: true,
        syncedAt: snapshot.syncedAt,
        syncedBy: snapshot.syncedBy,
        source: snapshot.source,
        characterCount: snapshot.characters.length,
        matchedRegisteredChars,
        onyxiaReady,
        onyxiaInProgress,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Attune verisi işlenemedi.'
    console.error('attune/sync POST', err)
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

/**
 * PATCH /api/attune/sync
 * GM / Officer only — ensure or rotate the automatic Attune sync token.
 */
export async function PATCH(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Hesap deposu henüz bağlı değil.' }, { status: 503 })
    }

    const bearer = extractBearerToken(request)
    const cronSecret = (process.env.CRON_SECRET || '').trim()
    const authSecret = (process.env.AUTH_SECRET || '').trim()
    const adminHeader = (request.headers.get('x-admin-secret') || '').trim()
    const cronAuthorized = Boolean(
      (bearer && cronSecret && safeEqual(bearer, cronSecret)) ||
        (adminHeader && authSecret.length >= 16 && safeEqual(adminHeader, authSecret)),
    )

    const session = cronAuthorized ? null : sessionFromRequest(request)
    if (!cronAuthorized && !session) {
      return NextResponse.json({ error: 'Oturum açmanız gerekmektedir.' }, { status: 401 })
    }

    const body = (await request.json().catch(() => ({}))) as { rotate?: boolean }
    let resultingToken = ''

    await mutateGuildStore((draft) => {
      if (!cronAuthorized && (!session || !isOfficerOrGm(session.username, draft))) {
        throw new Error('OFFICER_REQUIRED')
      }
      if (!draft.attuneSyncToken || body.rotate) {
        draft.attuneSyncToken = generateAttuneSyncToken()
      }
      resultingToken = draft.attuneSyncToken
    })

    return NextResponse.json(
      { ok: true, syncToken: resultingToken },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg === 'OFFICER_REQUIRED') {
      return NextResponse.json({ error: 'Bu işlem için GM veya Officer yetkisi gereklidir.' }, { status: 403 })
    }
    console.error('attune/sync PATCH', err)
    return NextResponse.json({ error: 'Sync token oluşturulamadı.' }, { status: 500 })
  }
}
