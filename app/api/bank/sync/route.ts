import { randomBytes, timingSafeEqual } from 'node:crypto'
import { NextResponse } from 'next/server'
import { sessionFromRequest } from '@/lib/auth-email'
import { formatCopperText, mergeBankHistory, normalizeBankSnapshot } from '@/lib/bank-sync'
import { isGuildMasterEmail } from '@/lib/turx-identity'
import { blobConfigured, loadGuildStore, mutateGuildStore, type StoredBankTransaction } from '@/lib/turx-store'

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
  const header = (request.headers.get('authorization') || request.headers.get('x-bank-sync-token') || '').trim()
  if (!header) return ''
  return header.replace(/^bearer\s+/i, '').trim()
}

function generateSyncToken(): string {
  return `turx_bank_${randomBytes(24).toString('hex')}`
}

/**
 * POST /api/bank/sync
 * Accepts bank scan payload from:
 * 1) Background PC watcher using Bearer <bankSyncToken>
 * 2) Authenticated GM / Officer using dashboard manual paste or .lua upload
 */
export async function POST(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Hesap deposu henüz bağlı değil.' }, { status: 503 })
    }

    const store = await loadGuildStore()
    const bearer = extractBearerToken(request)
    const tokenAuthorized = Boolean(store.bankSyncToken && bearer && safeEqual(bearer, store.bankSyncToken))

    let actorName = 'Otomatik Addon'
    if (!tokenAuthorized) {
      const session = sessionFromRequest(request)
      if (!session || !isOfficerOrGm(session.username, store)) {
        return NextResponse.json(
          { error: 'Yetkisiz senkronizasyon isteği. Geçerli Sync Token veya GM/Officer oturumu gereklidir.' },
          { status: 401 },
        )
      }
      actorName = session.username
    }

    const contentType = (request.headers.get('content-type') || '').toLowerCase()
    let rawBody: unknown
    if (contentType.includes('application/json')) {
      rawBody = await request.json()
    } else {
      rawBody = await request.text()
    }

    const snapshot = normalizeBankSnapshot(rawBody, actorName)
    const totalQty = snapshot.items.reduce((acc, it) => acc + it.qty, 0)

    let historyCount = 0
    await mutateGuildStore((draft) => {
      draft.bankSnapshot = snapshot
      draft.bankHistory = mergeBankHistory(draft.bankHistory, snapshot.recentLogs, 500)
      historyCount = draft.bankHistory.length
      if (!Array.isArray(draft.bankLedger)) draft.bankLedger = []

      const summaryEntry: StoredBankTransaction = {
        id: `${Date.now()}-sync`,
        who: snapshot.scannedBy || actorName,
        what: `Banka Tarandı (${snapshot.tabs.length} sekme · ${totalQty} eşya · ${formatCopperText(snapshot.moneyCopper)})`,
        time: 'Az önce',
      }
      draft.bankLedger.unshift(summaryEntry)
      if (draft.bankLedger.length > 50) {
        draft.bankLedger = draft.bankLedger.slice(0, 50)
      }
    })

    return NextResponse.json(
      {
        ok: true,
        scannedAt: snapshot.scannedAt,
        scannedBy: snapshot.scannedBy,
        tabCount: snapshot.tabs.length,
        itemCount: snapshot.items.length,
        totalQty,
        moneyCopper: snapshot.moneyCopper,
        historyCount,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : 'Banka verisi işlenemedi.'
    console.error('bank/sync POST', err)
    return NextResponse.json({ error: message }, { status: 400 })
  }
}

/**
 * PATCH /api/bank/sync
 * GM / Officer only — ensure or rotate the automatic sync token.
 */
export async function PATCH(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Hesap deposu henüz bağlı değil.' }, { status: 503 })
    }

    const session = sessionFromRequest(request)
    if (!session) {
      return NextResponse.json({ error: 'Oturum açmanız gerekmektedir.' }, { status: 401 })
    }

    const body = (await request.json().catch(() => ({}))) as { rotate?: boolean }
    let resultingToken = ''

    await mutateGuildStore((draft) => {
      if (!isOfficerOrGm(session.username, draft)) {
        throw new Error('OFFICER_REQUIRED')
      }
      if (!draft.bankSyncToken || body.rotate) {
        draft.bankSyncToken = generateSyncToken()
      }
      resultingToken = draft.bankSyncToken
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
    console.error('bank/sync PATCH', err)
    return NextResponse.json({ error: 'Sync token oluşturulamadı.' }, { status: 500 })
  }
}
