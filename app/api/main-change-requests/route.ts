import { NextResponse } from 'next/server'
import { sessionFromRequest } from '@/lib/auth-email'
import { type WowClass } from '@/lib/guild-data'
import { formatCharacterNamePart } from '@/lib/name-format'
import { canAccessAdminPanel } from '@/lib/turx-identity'
import {
  blobConfigured,
  loadGuildStore,
  mutateGuildStore,
  resolveUserRole,
  type StoredMainChangeRequest,
  type StoredMainChangeSnapshot,
} from '@/lib/turx-store'
import { verifyCharacterInTurxGuild } from '@/lib/wow-armory'
import { CLASS_SPECS, hasValidOffSpec, isValidWowClass, roleDisplayLabel, roleForWowSpec } from '@/lib/wow-specs'

export const dynamic = 'force-dynamic'

type StoredChar = {
  id?: string
  firstName?: string
  lastName?: string
  wowClass?: string
  race?: string
  spec?: string
  offSpec?: string
  role?: string
  isMain?: boolean
  professions?: [string, string]
  attunements?: Record<string, boolean>
  armoryVerified?: boolean
  armoryGuild?: string | null
  armoryCheckedAt?: string
  armoryLevel?: number | null
}

function json(data: unknown, status = 200) {
  return NextResponse.json(data, { status, headers: { 'Cache-Control': 'no-store' } })
}

function charFullName(c?: Pick<StoredChar, 'firstName' | 'lastName'> | null): string {
  if (!c) return ''
  return `${(c.firstName || '').trim()} ${(c.lastName || '').trim()}`.trim()
}

function snapshotFromChar(c: StoredChar): StoredMainChangeSnapshot {
  const wowClass = isValidWowClass(c.wowClass) ? c.wowClass : 'Warrior'
  const spec = (c.spec || '').trim() || 'DPS'
  return {
    characterId: c.id,
    firstName: (c.firstName || '').trim(),
    lastName: (c.lastName || '').trim(),
    wowClass,
    race: (c.race || '').trim() || undefined,
    spec,
    offSpec: (c.offSpec || '').trim() || undefined,
    role: roleForWowSpec(wowClass, spec, c.role),
    armoryLevel: typeof c.armoryLevel === 'number' ? c.armoryLevel : null,
    armoryGuild: c.armoryGuild ?? null,
  }
}

export async function GET(request: Request) {
  try {
    if (!blobConfigured()) {
      return json({ ok: true, requests: [], pendingCount: 0 })
    }
    const session = sessionFromRequest(request)
    if (!session) return json({ error: 'Oturum gerekli.' }, 401)

    const { searchParams } = new URL(request.url)
    const scope = searchParams.get('scope') || 'mine'

    const store = await loadGuildStore(true)
    const caller = store.users.find(
      (u) => u.username.toLowerCase() === session.username.toLowerCase(),
    )
    if (!caller) return json({ error: 'Hesap bulunamadı.' }, 404)

    const isStaff = canAccessAdminPanel(resolveUserRole(caller))
    const allRequests = (store.mainChangeRequests || [])
      .slice()
      .sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || ''))

    if (scope === 'all') {
      if (!isStaff) return json({ error: 'Yetki yok.' }, 403)
      const openEvents = (store.raidSystem?.events || []).filter((e) => e.status !== 'ARCHIVED')
      const enriched = allRequests.map((req) => {
        const uLower = req.username.toLowerCase()
        const matchingEvents = openEvents.filter((ev) =>
          ev.signups.some((s) => s.username.toLowerCase() === uLower),
        )
        return {
          ...req,
          openRaidCount: matchingEvents.length,
          openRaidNames: matchingEvents.map((e) => e.raidName),
        }
      })
      const pendingCount = enriched.filter((r) => r.status === 'PENDING').length
      return json({ ok: true, requests: enriched, pendingCount })
    }

    const ownLower = caller.username.toLowerCase()
    const myRequests = allRequests.filter((r) => r.username.toLowerCase() === ownLower)
    const pendingRequest = myRequests.find((r) => r.status === 'PENDING') || null
    return json({ ok: true, requests: myRequests, pendingRequest })
  } catch (err) {
    console.error('main-change-requests GET', err)
    return json({ error: 'Talepler okunamadı.' }, 500)
  }
}

export async function POST(request: Request) {
  try {
    if (!blobConfigured()) return json({ error: 'Veritabanı bağlı değil.' }, 503)
    const session = sessionFromRequest(request)
    if (!session) return json({ error: 'Oturum gerekli.' }, 401)

    const body = (await request.json().catch(() => ({}))) as {
      targetCharacterId?: string
      firstName?: string
      lastName?: string
      wowClass?: string
      race?: string
      spec?: string
      offSpec?: string
      reason?: string
    }

    const preStore = await loadGuildStore(true)
    const account = preStore.users.find(
      (u) => u.username.toLowerCase() === session.username.toLowerCase(),
    )
    if (!account) return json({ error: 'Hesap bulunamadı.' }, 404)

    const chars = Array.isArray(account.characters) ? (account.characters as StoredChar[]) : []
    const currentMain = chars.find(
      (c) => c.isMain && c.firstName?.trim() && c.lastName?.trim(),
    )
    if (!currentMain) {
      return json(
        { error: 'Henüz kayıtlı bir Main karakteriniz yok. İlk Main karakterinizi doğrudan ekleyebilirsiniz.' },
        400,
      )
    }

    const targetExisting = body.targetCharacterId
      ? chars.find((c) => c.id === body.targetCharacterId)
      : undefined

    const reqFirst = formatCharacterNamePart(body.firstName ?? targetExisting?.firstName ?? currentMain.firstName ?? '')
    const reqLast = formatCharacterNamePart(body.lastName ?? targetExisting?.lastName ?? currentMain.lastName ?? '')
    const reqClass: WowClass = isValidWowClass(body.wowClass)
      ? body.wowClass
      : isValidWowClass(targetExisting?.wowClass)
        ? targetExisting.wowClass
        : isValidWowClass(currentMain.wowClass)
          ? currentMain.wowClass
          : 'Warrior'
    const reqRace = (body.race ?? targetExisting?.race ?? currentMain.race ?? '').trim()
    const reqSpec = (body.spec ?? targetExisting?.spec ?? currentMain.spec ?? '').trim()
    const reqOffSpecRaw = (body.offSpec ?? targetExisting?.offSpec ?? currentMain.offSpec ?? '').trim()
    const reqOffSpec = reqOffSpecRaw.toLowerCase() === reqSpec.toLowerCase() ? 'Yok' : reqOffSpecRaw || 'Yok'
    const reason = (body.reason || '').trim().slice(0, 350)

    if (!reqFirst || !reqLast || !reqSpec) {
      return json({ error: 'Karakter adı, soyadı ve Main Spec zorunludur.' }, 400)
    }

    const curNameLower = charFullName(currentMain).toLowerCase()
    const reqNameLower = `${reqFirst} ${reqLast}`.trim().toLowerCase()
    const isMainCharChange =
      Boolean(targetExisting && targetExisting.id !== currentMain.id) ||
      reqNameLower !== curNameLower ||
      reqClass !== (currentMain.wowClass || 'Warrior')

    const curSpecLower = (currentMain.spec || '').trim().toLowerCase()
    const reqSpecLower = reqSpec.toLowerCase()

    if (!isMainCharChange && curSpecLower === reqSpecLower) {
      return json(
        { error: 'Talep edilen Main karakter ve Spec mevcut bilgilerinizle aynı.' },
        400,
      )
    }

    let armoryLevel: number | null =
      typeof targetExisting?.armoryLevel === 'number'
        ? targetExisting.armoryLevel
        : typeof currentMain.armoryLevel === 'number'
          ? currentMain.armoryLevel
          : null
    let armoryGuild: string | null = currentMain.armoryGuild || 'TURX'

    let finalFirst = reqFirst
    let finalLast = reqLast
    let finalClass: WowClass = reqClass
    let finalRace = reqRace
    let finalSpec = reqSpec
    let finalOffSpec = reqOffSpec

    if (isMainCharChange) {
      const armoryRes = await verifyCharacterInTurxGuild(reqFirst, reqLast, reqClass)
      if (!armoryRes.ok) {
        return json(
          {
            error:
              armoryRes.message ||
              'Talep edilen yeni Main karakter WoW Forever Armory üzerinde TURX guildinde doğrulanamadı.',
            armoryResult: armoryRes,
          },
          400,
        )
      }
      armoryLevel = armoryRes.level
      armoryGuild = armoryRes.guildName || 'TURX'
      if (armoryRes.characterName) finalFirst = armoryRes.characterName
      if (armoryRes.characterSurname) finalLast = armoryRes.characterSurname
      if (armoryRes.normalizedClass) finalClass = armoryRes.normalizedClass
      if (armoryRes.normalizedRace) finalRace = armoryRes.normalizedRace
      const validSpecsForClass = CLASS_SPECS[finalClass]
      if (!validSpecsForClass.some((s) => s.label.toLowerCase() === finalSpec.toLowerCase())) {
        finalSpec = armoryRes.activeSpec || validSpecsForClass[0].label
      }
      if (
        finalOffSpec !== 'Yok' &&
        (!validSpecsForClass.some((s) => s.label.toLowerCase() === finalOffSpec.toLowerCase()) ||
          finalOffSpec.toLowerCase() === finalSpec.toLowerCase())
      ) {
        finalOffSpec =
          armoryRes.offSpec && armoryRes.offSpec.toLowerCase() !== finalSpec.toLowerCase()
            ? armoryRes.offSpec
            : 'Yok'
      }
    }

    const nowIso = new Date().toISOString()
    const newRequest: StoredMainChangeRequest = {
      id: `mcr_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      username: account.username,
      type: isMainCharChange ? 'MAIN_CHAR_CHANGE' : 'SPEC_CHANGE',
      currentMain: snapshotFromChar(currentMain),
      requestedMain: {
        characterId: targetExisting?.id || currentMain.id,
        firstName: finalFirst,
        lastName: finalLast,
        wowClass: finalClass,
        race: finalRace || undefined,
        spec: finalSpec,
        offSpec: finalOffSpec,
        role: roleForWowSpec(finalClass, finalSpec),
        armoryLevel,
        armoryGuild,
      },
      ...(targetExisting && targetExisting.id !== currentMain.id
        ? { targetCharacterId: targetExisting.id }
        : {}),
      ...(reason ? { reason } : {}),
      status: 'PENDING',
      createdAt: nowIso,
    }

    await mutateGuildStore((store) => {
      const existingList = Array.isArray(store.mainChangeRequests) ? store.mainChangeRequests : []
      // Keep only 1 PENDING request per user (replace any older PENDING one, keep APPROVED/REJECTED history)
      const filtered = existingList.filter(
        (r) => !(r.username.toLowerCase() === account.username.toLowerCase() && r.status === 'PENDING'),
      )
      store.mainChangeRequests = [newRequest, ...filtered]
    })

    return json({ ok: true, request: newRequest })
  } catch (err) {
    console.error('main-change-requests POST', err)
    return json({ error: 'Değişiklik talebi gönderilemedi.' }, 500)
  }
}

export async function DELETE(request: Request) {
  try {
    if (!blobConfigured()) return json({ error: 'Veritabanı bağlı değil.' }, 503)
    const session = sessionFromRequest(request)
    if (!session) return json({ error: 'Oturum gerekli.' }, 401)

    const { searchParams } = new URL(request.url)
    const id = (searchParams.get('id') || '').trim()

    let removed = false
    await mutateGuildStore((store) => {
      const list = Array.isArray(store.mainChangeRequests) ? store.mainChangeRequests : []
      const ownLower = session.username.toLowerCase()
      const next = list.filter((r) => {
        const isOwnPending = r.username.toLowerCase() === ownLower && r.status === 'PENDING'
        if (!isOwnPending) return true
        if (id && r.id !== id) return true
        removed = true
        return false
      })
      store.mainChangeRequests = next
    })

    if (!removed) {
      return json({ error: 'Geri çekilecek bekleyen talep bulunamadı.' }, 404)
    }
    return json({ ok: true })
  } catch (err) {
    console.error('main-change-requests DELETE', err)
    return json({ error: 'Talep geri çekilemedi.' }, 500)
  }
}

export async function PATCH(request: Request) {
  try {
    if (!blobConfigured()) return json({ error: 'Veritabanı bağlı değil.' }, 503)
    const session = sessionFromRequest(request)
    if (!session) return json({ error: 'Oturum gerekli.' }, 401)

    const body = (await request.json().catch(() => ({}))) as {
      id?: string
      decision?: 'APPROVED' | 'REJECTED'
      reviewNote?: string
      updateOpenRaids?: boolean
    }

    const reqId = (body.id || '').trim()
    const decision = body.decision
    const reviewNote = (body.reviewNote || '').trim().slice(0, 350)
    const updateOpenRaids = Boolean(body.updateOpenRaids)

    if (!reqId || (decision !== 'APPROVED' && decision !== 'REJECTED')) {
      return json({ error: 'Geçersiz istek parametreleri.' }, 400)
    }

    let updatedRequest: StoredMainChangeRequest | null = null

    await mutateGuildStore((store) => {
      const caller = store.users.find(
        (u) => u.username.toLowerCase() === session.username.toLowerCase(),
      )
      if (!caller || !canAccessAdminPanel(resolveUserRole(caller))) {
        throw new Error('FORBIDDEN')
      }

      const list = Array.isArray(store.mainChangeRequests) ? store.mainChangeRequests : []
      const req = list.find((r) => r.id === reqId)
      if (!req) throw new Error('NOT_FOUND')
      if (req.status !== 'PENDING') throw new Error('ALREADY_DECIDED')

      const targetUser = store.users.find(
        (u) => u.username.toLowerCase() === req.username.toLowerCase(),
      )
      if (!targetUser) throw new Error('USER_NOT_FOUND')

      const nowIso = new Date().toISOString()

      if (decision === 'APPROVED') {
        const chars = Array.isArray(targetUser.characters) ? (targetUser.characters as StoredChar[]) : []
        const nextSpec = req.requestedMain.spec
        const nextRole = roleForWowSpec(req.requestedMain.wowClass, nextSpec, req.requestedMain.role)

        let updatedMainChar: StoredChar | null = null

        if (req.type === 'MAIN_CHAR_CHANGE' && req.targetCharacterId && chars.some((c) => c.id === req.targetCharacterId)) {
          // Promote existing Alt character to Main
          targetUser.characters = chars.map((c) => {
            if (c.id === req.targetCharacterId) {
              const cleanedOffSpec =
                c.offSpec && c.offSpec.trim().toLowerCase() === nextSpec.toLowerCase()
                  ? 'Yok'
                  : req.requestedMain.offSpec || c.offSpec || 'Yok'
              updatedMainChar = {
                ...c,
                isMain: true,
                firstName: req.requestedMain.firstName,
                lastName: req.requestedMain.lastName,
                wowClass: req.requestedMain.wowClass,
                race: req.requestedMain.race || c.race,
                spec: nextSpec,
                offSpec: cleanedOffSpec,
                role: nextRole,
                armoryVerified: true,
                armoryGuild: req.requestedMain.armoryGuild || 'TURX',
                armoryCheckedAt: nowIso,
                armoryLevel: req.requestedMain.armoryLevel ?? c.armoryLevel ?? null,
              }
              return updatedMainChar
            }
            return { ...c, isMain: false }
          })
        } else {
          // Update existing Main character (spec change or main character rename/replacement)
          let matchedMain = false
          targetUser.characters = chars.map((c) => {
            if (c.isMain) {
              matchedMain = true
              const cleanedOffSpec =
                c.offSpec && c.offSpec.trim().toLowerCase() === nextSpec.toLowerCase()
                  ? 'Yok'
                  : req.requestedMain.offSpec || c.offSpec || 'Yok'
              updatedMainChar = {
                ...c,
                firstName: req.requestedMain.firstName,
                lastName: req.requestedMain.lastName,
                wowClass: req.requestedMain.wowClass,
                race: req.requestedMain.race || c.race,
                spec: nextSpec,
                offSpec: cleanedOffSpec,
                role: nextRole,
                isMain: true,
                armoryVerified: true,
                armoryGuild: req.requestedMain.armoryGuild || c.armoryGuild || 'TURX',
                armoryCheckedAt: nowIso,
                armoryLevel: req.requestedMain.armoryLevel ?? c.armoryLevel ?? null,
              }
              return updatedMainChar
            }
            return c
          })

          if (!matchedMain) {
            updatedMainChar = {
              id: req.requestedMain.characterId || `${Date.now()}`,
              firstName: req.requestedMain.firstName,
              lastName: req.requestedMain.lastName,
              wowClass: req.requestedMain.wowClass,
              race: req.requestedMain.race || 'Human',
              spec: nextSpec,
              offSpec: req.requestedMain.offSpec || 'Yok',
              role: nextRole,
              isMain: true,
              professions: ['Yok', 'Yok'],
              attunements: { onyxia: false, mc: false, bwl: false, naxx: false },
              armoryVerified: true,
              armoryGuild: req.requestedMain.armoryGuild || 'TURX',
              armoryCheckedAt: nowIso,
              armoryLevel: req.requestedMain.armoryLevel ?? null,
            }
            targetUser.characters = [...chars, updatedMainChar]
          }
        }

        // Optionally propagate approved Main/Spec change to open (non-archived) raid signups
        if (updateOpenRaids && updatedMainChar) {
          const finalMain = updatedMainChar as StoredChar
          const finalFullName = charFullName(finalMain) || targetUser.username
          const finalClass = (isValidWowClass(finalMain.wowClass) ? finalMain.wowClass : 'Warrior') as WowClass
          const finalOffSpec = hasValidOffSpec(finalMain.offSpec) ? finalMain.offSpec!.trim() : undefined
          const uLower = targetUser.username.toLowerCase()

          if (store.raidSystem?.events) {
            for (const ev of store.raidSystem.events) {
              if (ev.status === 'ARCHIVED') continue
              for (const s of ev.signups) {
                if (s.username.toLowerCase() !== uLower) continue
                s.characterId = finalMain.id || s.characterId
                s.characterName = finalFullName
                s.wowClass = finalClass
                s.spec = nextSpec
                s.role = nextRole
                s.isOffSpec = false
                s.mainSpec = nextSpec
                s.mainRole = nextRole
                s.offSpec = finalOffSpec
                if (typeof finalMain.armoryLevel === 'number' && finalMain.armoryLevel > 0) {
                  s.level = finalMain.armoryLevel
                }
              }
            }
          }

          if (store.raidStates) {
            for (const state of Object.values(store.raidStates)) {
              if (!Array.isArray(state.signups)) continue
              for (const s of state.signups) {
                if (s.username.toLowerCase() !== uLower) continue
                s.characterId = finalMain.id || s.characterId
                s.characterName = finalFullName
                s.wowClass = finalClass
                s.spec = nextSpec
                s.role = nextRole
              }
            }
          }
        }
      }

      req.status = decision
      req.reviewedBy = caller.username
      req.reviewedAt = nowIso
      req.reviewNote = reviewNote || undefined
      req.updatedOpenRaids = decision === 'APPROVED' ? updateOpenRaids : undefined
      updatedRequest = { ...req }

      // Send automatic in-app notification to the player
      if (!store.messages) store.messages = []
      const reqLabel =
        req.type === 'MAIN_CHAR_CHANGE'
          ? `Main Karakter değişikliği (${req.currentMain.firstName} ${req.currentMain.lastName} → ${req.requestedMain.firstName} ${req.requestedMain.lastName} · ${req.requestedMain.spec})`
          : `Main Spec değişikliği (${req.currentMain.spec} → ${req.requestedMain.spec} / ${roleDisplayLabel(req.requestedMain.role)})`

      store.messages.unshift({
        id: `msg_mcr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
        title:
          decision === 'APPROVED'
            ? 'Main Karakter / Spec Talebiniz Onaylandı ✅'
            : 'Main Karakter / Spec Talebiniz Reddedildi',
        content:
          decision === 'APPROVED'
            ? `${reqLabel} talebiniz ${caller.username} tarafından onaylandı ve Guild Kadrosu ile Raid sistemine yansıtıldı.${
                updateOpenRaids ? ' Açık raid imzalarınız da yeni bilgilerinize göre güncellendi.' : ''
              }${reviewNote ? `\n\nYönetici Notu: ${reviewNote}` : ''}`
            : `${reqLabel} talebiniz ${caller.username} tarafından onaylanmadı. Mevcut Main karakter ve spec bilginiz korundu.${
                reviewNote ? `\n\nGerekçe: ${reviewNote}` : ''
              }`,
        category: 'BILDIRIM',
        icon: decision === 'APPROVED' ? '✅' : '⚠️',
        senderUsername: caller.username,
        senderRole: resolveUserRole(caller),
        targetType: 'USER',
        targetUsername: targetUser.username,
        createdAt: nowIso,
        readBy: {},
      })
    })

    return json({ ok: true, request: updatedRequest })
  } catch (err) {
    const msg = err instanceof Error ? err.message : ''
    if (msg === 'FORBIDDEN') return json({ error: 'Bu işlem için GM veya Görevli yetkisi gereklidir.' }, 403)
    if (msg === 'NOT_FOUND') return json({ error: 'Değişiklik talebi bulunamadı.' }, 404)
    if (msg === 'ALREADY_DECIDED') return json({ error: 'Bu talep zaten sonuçlandırılmış.' }, 409)
    if (msg === 'USER_NOT_FOUND') return json({ error: 'İlgili üye hesabı bulunamadı.' }, 404)
    console.error('main-change-requests PATCH', err)
    return json({ error: 'Talep işlenemedi.' }, 500)
  }
}
