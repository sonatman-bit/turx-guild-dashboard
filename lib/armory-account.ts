import { CLASS_COLORS, type WowClass } from '@/lib/guild-data'
import { formatCharacterNamePart, normalizeCharacterNameFields } from '@/lib/name-format'
import type { OnboardingCharacter } from '@/lib/profile-gate'
import { foreverArmorySlug, verifyCharacterInTurxGuild, type ArmoryVerificationResult } from '@/lib/wow-armory'
import { CLASS_SPECS, hasValidOffSpec, roleForWowSpec } from '@/lib/wow-specs'

type RichCharacter = OnboardingCharacter & {
  id?: string
  wowClass?: string
  race?: string
  spec?: string
  offSpec?: string
  role?: string
  professions?: [string, string]
  attunements?: Record<string, boolean>
  [key: string]: unknown
}

function isWowClass(value: unknown): value is WowClass {
  return typeof value === 'string' && value in CLASS_COLORS
}

function isValidSpecForClass(wowClass: WowClass, spec: unknown): spec is string {
  if (typeof spec !== 'string' || !spec.trim()) return false
  const clean = spec.trim().toLowerCase()
  return CLASS_SPECS[wowClass].some((s) => s.label.toLowerCase() === clean)
}

function canonicalSpecForClass(wowClass: WowClass, spec: string): string {
  const clean = spec.trim().toLowerCase()
  return CLASS_SPECS[wowClass].find((s) => s.label.toLowerCase() === clean)?.label || spec.trim()
}

/**
 * Verifies a user's Main character against WoW Forever Armory (EU) TURX guild.
 * Authoritatively syncs class, race, active spec (and optional dual spec / professions) from Armory
 * so users cannot mistakenly register with the wrong class, race, or spec.
 */
export async function syncMainCharacterArmory(
  incomingCharacters: unknown[],
  previousCharacters: unknown[] = [],
  options?: { forceCheck?: boolean },
): Promise<{
  characters: RichCharacter[]
  armoryResult: ArmoryVerificationResult | null
  changed: boolean
}> {
  const chars: RichCharacter[] = Array.isArray(incomingCharacters)
    ? incomingCharacters.map((c) => normalizeCharacterNameFields({ ...(c as RichCharacter) }))
    : []
  const prevChars: RichCharacter[] = Array.isArray(previousCharacters)
    ? (previousCharacters as RichCharacter[])
    : []

  const mainIndex = chars.findIndex(
    (c) => c.isMain === true && Boolean(c.firstName?.trim()) && Boolean(c.lastName?.trim()),
  )
  if (mainIndex < 0) {
    return { characters: chars, armoryResult: null, changed: false }
  }

  const main = chars[mainIndex]
  const mainSlug = foreverArmorySlug(main.firstName!.trim(), main.lastName!.trim())

  const prevVerifiedMatch = prevChars.find(
    (c) =>
      c.armoryVerified === true &&
      (c.armoryGuild || '').trim().toUpperCase() === 'TURX' &&
      Boolean(c.firstName?.trim()) &&
      Boolean(c.lastName?.trim()) &&
      foreverArmorySlug(c.firstName!.trim(), c.lastName!.trim()) === mainSlug,
  )

  if (prevVerifiedMatch && !options?.forceCheck) {
    chars[mainIndex] = {
      ...main,
      armoryVerified: true,
      armoryGuild: prevVerifiedMatch.armoryGuild || 'TURX',
      armoryCheckedAt: prevVerifiedMatch.armoryCheckedAt || new Date().toISOString(),
      armoryLevel: prevVerifiedMatch.armoryLevel ?? main.armoryLevel ?? null,
    }
    const changed = main.armoryVerified !== true || (main.armoryGuild || '').toUpperCase() !== 'TURX'
    return { characters: chars, armoryResult: null, changed }
  }

  const fallbackClass: WowClass = isWowClass(main.wowClass) ? main.wowClass : 'Warrior'
  const result = await verifyCharacterInTurxGuild(main.firstName!.trim(), main.lastName!.trim(), fallbackClass)
  const nowIso = new Date().toISOString()

  if (result.ok) {
    const resolvedClass: WowClass = result.normalizedClass || fallbackClass
    const resolvedRace = result.normalizedRace || (typeof main.race === 'string' && main.race.trim() ? main.race.trim() : 'Human')

    const incomingSpecValid = isValidSpecForClass(resolvedClass, main.spec)
    let resolvedSpec: string
    if (result.activeSpec) {
      if (
        result.isFeralAmbiguous &&
        incomingSpecValid &&
        (main.spec!.trim().toLowerCase() === 'feral tank' || main.spec!.trim().toLowerCase() === 'feral dps')
      ) {
        resolvedSpec = canonicalSpecForClass(resolvedClass, main.spec!)
      } else if (!prevVerifiedMatch || !incomingSpecValid) {
        resolvedSpec = result.activeSpec
      } else {
        resolvedSpec = canonicalSpecForClass(resolvedClass, main.spec!)
      }
    } else if (incomingSpecValid) {
      resolvedSpec = canonicalSpecForClass(resolvedClass, main.spec!)
    } else {
      resolvedSpec = CLASS_SPECS[resolvedClass][0].label
    }

    const incomingOffSpecValid =
      hasValidOffSpec(main.offSpec) &&
      isValidSpecForClass(resolvedClass, main.offSpec) &&
      main.offSpec!.trim().toLowerCase() !== resolvedSpec.toLowerCase()

    let resolvedOffSpec = 'Yok'
    if (incomingOffSpecValid) {
      resolvedOffSpec = canonicalSpecForClass(resolvedClass, main.offSpec!)
    } else if (
      result.offSpec &&
      isValidSpecForClass(resolvedClass, result.offSpec) &&
      result.offSpec.toLowerCase() !== resolvedSpec.toLowerCase()
    ) {
      resolvedOffSpec = result.offSpec
    }

    const incomingProfs = Array.isArray(main.professions) ? main.professions : ['Yok', 'Yok']
    const bothEmptyProfs =
      (!incomingProfs[0] || incomingProfs[0] === 'Yok') && (!incomingProfs[1] || incomingProfs[1] === 'Yok')
    const resolvedProfs: [string, string] =
      bothEmptyProfs && Array.isArray(result.professions) && result.professions.length > 0
        ? [result.professions[0] || 'Yok', result.professions[1] || 'Yok']
        : [incomingProfs[0] || 'Yok', incomingProfs[1] || 'Yok']

    const prevAtt = (main.attunements && typeof main.attunements === 'object' ? main.attunements : {}) as Record<
      string,
      boolean
    >

    chars[mainIndex] = {
      ...main,
      firstName: formatCharacterNamePart(result.characterName || main.firstName!),
      lastName: formatCharacterNamePart(result.characterSurname || main.lastName!),
      wowClass: resolvedClass,
      race: resolvedRace,
      spec: resolvedSpec,
      offSpec: resolvedOffSpec,
      role: roleForWowSpec(resolvedClass, resolvedSpec),
      professions: resolvedProfs,
      attunements: {
        ...prevAtt,
        ...(result.hasDrakefireAmulet ? { onyxia: true } : {}),
      },
      armoryVerified: true,
      armoryGuild: result.guildName || 'TURX',
      armoryCheckedAt: nowIso,
      armoryLevel: result.level,
    }
    return { characters: chars, armoryResult: result, changed: true }
  }

  // If Blizzard Armory is temporarily unavailable and this character was previously verified in DB, keep previous
  if (result.status === 'armory_unavailable' && prevVerifiedMatch) {
    chars[mainIndex] = {
      ...main,
      armoryVerified: true,
      armoryGuild: prevVerifiedMatch.armoryGuild || 'TURX',
      armoryCheckedAt: prevVerifiedMatch.armoryCheckedAt || nowIso,
      armoryLevel: prevVerifiedMatch.armoryLevel ?? null,
    }
    return { characters: chars, armoryResult: result, changed: false }
  }

  chars[mainIndex] = {
    ...main,
    armoryVerified: false,
    armoryGuild: result.guildName,
    armoryCheckedAt: nowIso,
    armoryLevel: result.level,
  }
  return { characters: chars, armoryResult: result, changed: true }
}
