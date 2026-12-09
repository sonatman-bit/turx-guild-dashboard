import { NextResponse } from 'next/server'
import { sessionFromRequest } from '@/lib/auth-email'
import { FOREVER_ATTUNE_CATALOG } from '@/lib/attune-sync'
import { isGuildMasterEmail } from '@/lib/turx-identity'
import { blobConfigured, loadGuildStore } from '@/lib/turx-store'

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
        {
          ok: true,
          snapshot: null,
          catalog: FOREVER_ATTUNE_CATALOG,
          canManage: false,
          hasSyncToken: false,
        },
        { headers: { 'Cache-Control': 'no-store' } },
      )
    }

    const store = await loadGuildStore()
    const session = sessionFromRequest(request)
    const canManage = Boolean(session && isOfficerOrGm(session.username, store))

    return NextResponse.json(
      {
        ok: true,
        snapshot: store.attuneSnapshot ?? null,
        catalog: FOREVER_ATTUNE_CATALOG,
        canManage,
        hasSyncToken: Boolean(store.attuneSyncToken),
      },
      { headers: { 'Cache-Control': 'no-store, no-cache, must-revalidate' } },
    )
  } catch (err) {
    console.error('attune GET', err)
    return NextResponse.json({ error: 'Attunement verisi alınamadı.' }, { status: 500 })
  }
}
