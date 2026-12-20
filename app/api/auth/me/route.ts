import { NextResponse } from 'next/server'
import { syncMainCharacterArmory } from '@/lib/armory-account'
import { createSessionToken, sessionFromRequest } from '@/lib/auth-email'
import { hasRequiredOnboarding, type OnboardingCharacter, type OnboardingProfile } from '@/lib/profile-gate'
import {
  blobConfigured,
  loadGuildStore,
  mutateGuildStore,
  promoteAccountIfArmoryVerified,
  publicAccount,
} from '@/lib/turx-store'

export const dynamic = 'force-dynamic'

export async function GET(request: Request) {
  try {
    if (!blobConfigured()) {
      return NextResponse.json({ error: 'Hesap deposu bağlı değil.' }, { status: 503 })
    }
    const session = sessionFromRequest(request)
    if (!session) {
      return NextResponse.json({ authenticated: false }, { status: 401 })
    }
    let store = await loadGuildStore()
    let found = store.users.find((u) => u.username.toLowerCase() === session.username.toLowerCase())
    if (!found) {
      store = await loadGuildStore(true)
      found = store.users.find((u) => u.username.toLowerCase() === session.username.toLowerCase())
    }
    if (!found) {
      return NextResponse.json({ authenticated: false }, { status: 404 })
    }
    const account = { ...found }
    const profile = (account.profile || null) as OnboardingProfile | null
    let characters = (account.characters || []) as OnboardingCharacter[]
    const mainChar = characters.find((c) => c.isMain && c.firstName?.trim() && c.lastName?.trim())
    if (mainChar && mainChar.armoryVerified !== true) {
      const synced = await syncMainCharacterArmory(characters, characters)
      if (synced.changed && synced.armoryResult?.ok) {
        characters = synced.characters
        account.characters = synced.characters
        promoteAccountIfArmoryVerified(account)
        await mutateGuildStore((s) => {
          const target = s.users.find((u) => u.username.toLowerCase() === account.username.toLowerCase())
          if (target) {
            target.characters = synced.characters
            promoteAccountIfArmoryVerified(target)
          }
        }).catch(() => undefined)
      }
    } else if (promoteAccountIfArmoryVerified(account)) {
      await mutateGuildStore((s) => {
        const target = s.users.find((u) => u.username.toLowerCase() === account.username.toLowerCase())
        if (target) promoteAccountIfArmoryVerified(target)
      }).catch(() => undefined)
    }
    const token = createSessionToken(account.username)
    return NextResponse.json(
      {
        ok: true,
        user: publicAccount(account),
        token,
        profileComplete: hasRequiredOnboarding(profile, characters),
        profile,
        characters,
      },
      { headers: { 'Cache-Control': 'no-store' } },
    )
  } catch (err) {
    console.error('auth me', err)
    return NextResponse.json({ error: 'Oturum okunamadı.' }, { status: 500 })
  }
}
