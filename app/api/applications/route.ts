import { NextResponse } from 'next/server'
import { sessionFromRequest } from '@/lib/auth-email'
import { formatCharacterNamePart } from '@/lib/name-format'
import { canAccessAdminPanel } from '@/lib/turx-identity'
import {
  blobConfigured,
  deduplicateApplications,
  findMatchingDuplicateApplication,
  loadGuildStore,
  mutateGuildStore,
  resolveUserRole,
  type StoredApplication,
} from '@/lib/turx-store'

export const dynamic = 'force-dynamic'

function json(data: unknown, status = 200) {
  return NextResponse.json(data, {
    status,
    headers: { 'Cache-Control': 'no-store, max-age=0' },
  })
}

async function requireAdminSession(
  request: Request,
): Promise<{ ok: true; username: string } | { ok: false; response: NextResponse }> {
  const session = sessionFromRequest(request)
  if (!session) {
    return { ok: false, response: json({ error: 'Oturum gerekli.' }, 401) }
  }
  const store = await loadGuildStore(true)
  const viewer = store.users.find((item) => item.username.toLowerCase() === session.username.toLowerCase())
  if (!viewer || !canAccessAdminPanel(resolveUserRole(viewer))) {
    return { ok: false, response: json({ error: 'Bu işlem için GM veya Subay yetkisi gerekli.' }, 403) }
  }
  return { ok: true, username: viewer.username }
}

export async function GET() {
  try {
    if (!blobConfigured()) {
      return json({ error: 'Başvuru deposu henüz bağlı değil.' }, 503)
    }
    const store = await loadGuildStore(true)
    return json({ applications: store.applications })
  } catch (err) {
    console.error('applications GET', err)
    return json({ error: 'Başvurular okunamadı.' }, 500)
  }
}

export async function POST(request: Request) {
  try {
    if (!blobConfigured()) {
      return json({ error: 'Başvuru deposu henüz bağlı değil.' }, 503)
    }
    const body = (await request.json()) as Partial<StoredApplication>
    const rawId =
      typeof body.id === 'string'
        ? body.id.trim()
        : body.id !== undefined && body.id !== null
          ? String(body.id).trim()
          : ''
    const application: StoredApplication = {
      id: rawId || Date.now().toString(),
      accountName: (body.accountName || '').trim(),
      charName: formatCharacterNamePart(body.charName),
      charSurname: formatCharacterNamePart(body.charSurname),
      discord: (body.discord || '').trim(),
      race: body.race || '',
      characterClass: body.characterClass || 'Warrior',
      spec: body.spec || '',
      logs: body.logs || 'Belirtilmemiş',
      experience: body.experience || '',
      previousGuilds: body.previousGuilds || '',
      status: 'PENDING',
      date: body.date || new Date().toISOString(),
    }
    if (!application.charName || !application.discord) {
      return json({ error: 'Karakter adı ve Discord gerekli.' }, 400)
    }

    const saved = await mutateGuildStore((store) => {
      const existing = findMatchingDuplicateApplication(store.applications, application)
      if (existing) {
        if (!existing.accountName && application.accountName) existing.accountName = application.accountName
        if (!existing.race && application.race) existing.race = application.race
        if (!existing.experience && application.experience) existing.experience = application.experience
        if (!existing.previousGuilds && application.previousGuilds) {
          existing.previousGuilds = application.previousGuilds
        }
        if (
          (!existing.logs || existing.logs === 'Belirtilmemiş') &&
          application.logs &&
          application.logs !== 'Belirtilmemiş'
        ) {
          existing.logs = application.logs
        }
        return { application: existing, deduplicated: true }
      }
      store.applications.unshift(application)
      return { application, deduplicated: false }
    })
    return json({ ok: true, application: saved.application, deduplicated: saved.deduplicated })
  } catch (err) {
    console.error('applications POST', err)
    return json({ error: 'Başvuru kaydedilemedi.' }, 500)
  }
}

export async function PATCH(request: Request) {
  try {
    if (!blobConfigured()) {
      return json({ error: 'Başvuru deposu henüz bağlı değil.' }, 503)
    }
    const auth = await requireAdminSession(request)
    if (!auth.ok) return auth.response

    const body = (await request.json().catch(() => ({}))) as { id?: string | number; status?: StoredApplication['status'] }
    const id = typeof body.id === 'string' ? body.id.trim() : body.id !== undefined && body.id !== null ? String(body.id).trim() : ''
    if (!id || (body.status !== 'APPROVED' && body.status !== 'REJECTED' && body.status !== 'PENDING')) {
      return json({ error: 'Geçersiz güncelleme.' }, 400)
    }
    const result = await mutateGuildStore((store) => {
      store.applications = deduplicateApplications(store.applications, store.deletedApplicationIds)
      const matches = store.applications.filter((item) => item.id === id)
      if (matches.length === 0) throw new Error('NOT_FOUND')
      for (const item of matches) {
        item.status = body.status as StoredApplication['status']
      }
      return { updated: matches[0], applications: store.applications }
    })
    return json({ ok: true, application: result.updated, applications: result.applications })
  } catch (err) {
    if (err instanceof Error && err.message === 'NOT_FOUND') {
      return json({ error: 'Başvuru bulunamadı.' }, 404)
    }
    console.error('applications PATCH', err)
    return json({ error: 'Başvuru güncellenemedi.' }, 500)
  }
}

export async function DELETE(request: Request) {
  try {
    if (!blobConfigured()) {
      return json({ error: 'Başvuru deposu henüz bağlı değil.' }, 503)
    }
    const auth = await requireAdminSession(request)
    if (!auth.ok) return auth.response

    const url = new URL(request.url)
    let id = (url.searchParams.get('id') || '').trim()
    if (!id) {
      const body = (await request.json().catch(() => ({}))) as { id?: string | number }
      id =
        typeof body.id === 'string'
          ? body.id.trim()
          : body.id !== undefined && body.id !== null
            ? String(body.id).trim()
            : ''
    }
    if (!id) {
      return json({ error: 'Silinecek başvuru kimliği gerekli.' }, 400)
    }

    const applications = await mutateGuildStore((store) => {
      const beforeCount = store.applications.length
      store.applications = store.applications.filter((item) => item.id !== id)
      if (store.applications.length === beforeCount) {
        throw new Error('NOT_FOUND')
      }
      store.deletedApplicationIds = {
        ...(store.deletedApplicationIds || {}),
        [id]: new Date().toISOString(),
      }
      return store.applications
    })
    return json({ ok: true, deletedId: id, applications })
  } catch (err) {
    if (err instanceof Error && err.message === 'NOT_FOUND') {
      return json({ error: 'Başvuru bulunamadı.' }, 404)
    }
    console.error('applications DELETE', err)
    return json({ error: 'Başvuru silinemedi.' }, 500)
  }
}
