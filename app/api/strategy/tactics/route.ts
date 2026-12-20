import { NextResponse } from 'next/server'
import { sessionFromRequest } from '@/lib/auth-email'
import { isGuildMasterEmail } from '@/lib/turx-identity'
import {
  blobConfigured,
  loadGuildStore,
  mutateGuildStore,
  normalizeBossTacticOverride,
  type StoredBossTacticOverride,
  type StoredBossTacticsMap,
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
        { ok: true, tactics: {}, canEdit: false },
        { headers: { 'Cache-Control': 'no-store' } },
      )
    }
    const store = await loadGuildStore()
    const session = sessionFromRequest(request)
    const canEdit = Boolean(session && isOfficerOrGm(session.username, store))
    return NextResponse.json(
      {
        ok: true,
        tactics: store.tacticalBossOverrides || {},
        canEdit,
      },
      {
        headers: {
          'Cache-Control': session
            ? 'no-store, no-cache, must-revalidate'
            : 'public, max-age=60, s-maxage=180, stale-while-revalidate=300',
        },
      },
    )
  } catch (err) {
    console.error('strategy/tactics GET', err)
    return NextResponse.json({ error: 'Boss taktikleri okunamadı.' }, { status: 500 })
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
      bossId?: string
      resetAll?: boolean
      patch?: {
        summary?: string | null
        ptrNote?: string | null
        wipeCondition?: string | null
        quickMeta?: StoredBossTacticOverride['quickMeta'] | null
        recommendedPotions?: string[] | null
        totemBreakdown?: StoredBossTacticOverride['totemBreakdown'] | null
        abilities?: StoredBossTacticOverride['abilities'] | null
        roleDirectives?: {
          tank?: string[] | null
          healer?: string[] | null
          melee?: string[] | null
          ranged?: string[] | null
        } | null
      }
    }

    const bossId = typeof body.bossId === 'string' ? body.bossId.trim().slice(0, 64) : ''
    if (!bossId) {
      return NextResponse.json({ error: 'bossId zorunludur.' }, { status: 400 })
    }

    let updatedTactics: StoredBossTacticsMap = {}

    await mutateGuildStore((draft) => {
      if (!isOfficerOrGm(session.username, draft)) {
        throw new Error('OFFICER_REQUIRED')
      }
      if (!draft.tacticalBossOverrides || typeof draft.tacticalBossOverrides !== 'object') {
        draft.tacticalBossOverrides = {}
      }

      if (body.resetAll) {
        delete draft.tacticalBossOverrides[bossId]
        updatedTactics = draft.tacticalBossOverrides
        return
      }

      const patch = body.patch || {}
      const current: StoredBossTacticOverride = {
        ...(draft.tacticalBossOverrides[bossId] || {}),
      }

      if ('summary' in patch) {
        if (patch.summary === null) delete current.summary
        else current.summary = patch.summary
      }
      if ('ptrNote' in patch) {
        if (patch.ptrNote === null) delete current.ptrNote
        else current.ptrNote = patch.ptrNote
      }
      if ('wipeCondition' in patch) {
        if (patch.wipeCondition === null) delete current.wipeCondition
        else current.wipeCondition = patch.wipeCondition
      }
      if ('quickMeta' in patch) {
        if (patch.quickMeta === null) delete current.quickMeta
        else current.quickMeta = patch.quickMeta
      }
      if ('recommendedPotions' in patch) {
        if (patch.recommendedPotions === null) delete current.recommendedPotions
        else current.recommendedPotions = patch.recommendedPotions
      }
      if ('totemBreakdown' in patch) {
        if (patch.totemBreakdown === null) delete current.totemBreakdown
        else current.totemBreakdown = patch.totemBreakdown
      }
      if ('abilities' in patch) {
        if (patch.abilities === null) delete current.abilities
        else current.abilities = patch.abilities
      }
      if ('roleDirectives' in patch) {
        if (patch.roleDirectives === null) {
          delete current.roleDirectives
        } else if (patch.roleDirectives && typeof patch.roleDirectives === 'object') {
          const nextRd: NonNullable<StoredBossTacticOverride['roleDirectives']> = {
            ...(current.roleDirectives || {}),
          }
          for (const rk of ['tank', 'healer', 'melee', 'ranged'] as const) {
            if (rk in patch.roleDirectives) {
              const val = patch.roleDirectives[rk]
              if (val === null) delete nextRd[rk]
              else if (Array.isArray(val)) nextRd[rk] = val
            }
          }
          if (Object.keys(nextRd).length > 0) {
            current.roleDirectives = nextRd
          } else {
            delete current.roleDirectives
          }
        }
      }

      current.updatedAt = new Date().toISOString()
      current.updatedBy = session.username

      const normalized = normalizeBossTacticOverride(current)
      if (normalized) {
        draft.tacticalBossOverrides[bossId] = normalized
      } else {
        delete draft.tacticalBossOverrides[bossId]
      }

      updatedTactics = draft.tacticalBossOverrides
    })

    return NextResponse.json(
      { ok: true, tactics: updatedTactics },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : String(err)
    if (msg === 'OFFICER_REQUIRED') {
      return NextResponse.json({ error: 'Taktik notlarını yalnızca GM ve Officer düzenleyebilir.' }, { status: 403 })
    }
    console.error('strategy/tactics POST', err)
    return NextResponse.json({ error: 'Boss taktikleri kaydedilemedi.' }, { status: 500 })
  }
}
