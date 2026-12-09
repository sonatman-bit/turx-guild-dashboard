import { randomBytes } from 'node:crypto'
import { NextResponse } from 'next/server'
import { sessionFromRequest } from '@/lib/auth-email'
import { buildCleanInstallerPs1 } from '@/lib/bank-addon-source'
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

function resolveOrigin(request: Request): string {
  const forwardedHost = (request.headers.get('x-forwarded-host') || request.headers.get('host') || '').trim()
  const forwardedProto = (request.headers.get('x-forwarded-proto') || 'https').split(',')[0].trim()
  if (forwardedHost && !forwardedHost.startsWith('localhost')) {
    const origin = `${forwardedProto}://${forwardedHost}`
    return origin.replace(/^https:\/\/turxforever\.com$/i, 'https://www.turxforever.com')
  }
  const envOrigin = (process.env.APP_URL || process.env.NEXT_PUBLIC_APP_URL || '').trim().replace(/\/+$/, '')
  if (envOrigin && /^https?:\/\//i.test(envOrigin)) {
    return envOrigin.replace(/^https:\/\/turxforever\.com$/i, 'https://www.turxforever.com')
  }
  return new URL(request.url).origin
}

export async function GET(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Hesap deposu henüz bağlı değil.' }, { status: 503 })
    }

    const session = sessionFromRequest(request)
    if (!session) {
      return NextResponse.json({ error: 'Oturum açmanız gerekmektedir.' }, { status: 401 })
    }

    let syncToken = ''
    await mutateGuildStore((draft) => {
      if (!isOfficerOrGm(session.username, draft)) {
        throw new Error('OFFICER_REQUIRED')
      }
      if (!draft.bankSyncToken) {
        draft.bankSyncToken = `turx_bank_${randomBytes(24).toString('hex')}`
      }
      syncToken = draft.bankSyncToken
    })

    const origin = resolveOrigin(request)
    const apiUrl = `${origin}/api/bank/sync`
    const ps1Content = `\uFEFF${buildCleanInstallerPs1({ apiUrl, syncToken })}`

    return new NextResponse(ps1Content, {
      status: 200,
      headers: {
        'Content-Type': 'text/plain; charset=utf-8',
        'Content-Disposition': 'attachment; filename="TURXBankSync-Kurulum.ps1"',
        'Cache-Control': 'no-store',
      },
    })
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg === 'OFFICER_REQUIRED') {
      return NextResponse.json({ error: 'Bu işlem için GM veya Officer yetkisi gereklidir.' }, { status: 403 })
    }
    console.error('bank/sync-installer GET', err)
    return NextResponse.json({ error: 'Kurulum dosyası oluşturulamadı.' }, { status: 500 })
  }
}
