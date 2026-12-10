import { NextResponse } from 'next/server'
import { sessionFromRequest } from '@/lib/auth-email'
import { isGuildMasterEmail } from '@/lib/turx-identity'
import {
  blobConfigured,
  loadGuildStore,
  mutateGuildStore,
  type StoredTacticalPoint,
} from '@/lib/turx-store'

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

export async function GET(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json(
        { ok: true, positions: {}, canEdit: false },
        { headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const store = await loadGuildStore()
    const session = sessionFromRequest(request)
    const canEdit = Boolean(session && isOfficerOrGm(session.username, store))

    return NextResponse.json(
      {
        ok: true,
        positions: store.tacticalPositions || {},
        canEdit,
      },
      { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } },
    )
  } catch (err) {
    console.error('strategy/positions GET', err)
    return NextResponse.json({ error: 'Taktik pozisyonları okunamadı.' }, { status: 500 })
  }
}

export async function POST(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Veritabanı bağlı değil.' }, { status: 503 })
    }

    const session = sessionFromRequest(request)
    if (!session) {
      return NextResponse.json({ error: 'Oturum açmanız gerekmektedir.' }, { status: 401 })
    }

    const body = (await request.json().catch(() => ({}))) as {
      layoutKey?: string
      positions?: Record<string, { x?: unknown; y?: unknown }> | null
    }

    const layoutKey = typeof body.layoutKey === 'string' ? body.layoutKey.trim().slice(0, 120) : ''
    if (!layoutKey) {
      return NextResponse.json({ error: 'layoutKey zorunludur.' }, { status: 400 })
    }

    let updatedMap: Record<string, Record<string, StoredTacticalPoint>> = {}

    await mutateGuildStore((draft) => {
      if (!isOfficerOrGm(session.username, draft)) {
        throw new Error('OFFICER_REQUIRED')
      }
      if (!draft.tacticalPositions || typeof draft.tacticalPositions !== 'object') {
        draft.tacticalPositions = {}
      }

      if (!body.positions || Object.keys(body.positions).length === 0) {
        delete draft.tacticalPositions[layoutKey]
      } else {
        const cleanSlots: Record<string, StoredTacticalPoint> = {}
        for (const [slotId, pt] of Object.entries(body.positions)) {
          const cleanSlot = slotId.trim().slice(0, 32)
          if (!cleanSlot || !pt || typeof pt !== 'object') continue
          const x = Number(pt.x)
          const y = Number(pt.y)
          if (!Number.isFinite(x) || !Number.isFinite(y)) continue
          cleanSlots[cleanSlot] = {
            x: Math.max(4, Math.min(96, Math.round(x * 10) / 10)),
            y: Math.max(6, Math.min(94, Math.round(y * 10) / 10)),
          }
        }
        if (Object.keys(cleanSlots).length > 0) {
          draft.tacticalPositions[layoutKey] = cleanSlots
        } else {
          delete draft.tacticalPositions[layoutKey]
        }
      }
      updatedMap = draft.tacticalPositions
    })

    return NextResponse.json(
      { ok: true, positions: updatedMap },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg === 'OFFICER_REQUIRED') {
      return NextResponse.json({ error: 'Taktik pozisyonlarını yalnızca GM ve Officer kaydedebilir.' }, { status: 403 })
    }
    console.error('strategy/positions POST', err)
    return NextResponse.json({ error: 'Taktik pozisyonları kaydedilemedi.' }, { status: 500 })
  }
}
