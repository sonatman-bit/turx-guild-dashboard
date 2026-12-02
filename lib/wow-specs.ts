import { CLASS_COLORS, type WowClass } from '@/lib/guild-data'

export type ExtendedRole = 'TANK' | 'HEALER' | 'MELEE' | 'RANGED'

export const CLASS_SPECS: Record<WowClass, { label: string; role: ExtendedRole }[]> = {
  Druid: [
    { label: 'Feral Tank', role: 'TANK' },
    { label: 'Feral DPS', role: 'MELEE' },
    { label: 'Restoration', role: 'HEALER' },
    { label: 'Balance', role: 'RANGED' },
  ],
  Warrior: [
    { label: 'Protection', role: 'TANK' },
    { label: 'Arms', role: 'MELEE' },
    { label: 'Fury', role: 'MELEE' },
  ],
  Shaman: [
    { label: 'Restoration', role: 'HEALER' },
    { label: 'Enhancement', role: 'MELEE' },
    { label: 'Elemental', role: 'RANGED' },
  ],
  Mage: [
    { label: 'Fire', role: 'RANGED' },
    { label: 'Frost', role: 'RANGED' },
    { label: 'Arcane', role: 'RANGED' },
  ],
  Paladin: [
    { label: 'Protection', role: 'TANK' },
    { label: 'Holy', role: 'HEALER' },
    { label: 'Retribution', role: 'MELEE' },
  ],
  Priest: [
    { label: 'Holy', role: 'HEALER' },
    { label: 'Discipline', role: 'HEALER' },
    { label: 'Shadow', role: 'RANGED' },
  ],
  Rogue: [
    { label: 'Combat', role: 'MELEE' },
    { label: 'Assassination', role: 'MELEE' },
    { label: 'Subtlety', role: 'MELEE' },
  ],
  Warlock: [
    { label: 'Affliction', role: 'RANGED' },
    { label: 'Destruction', role: 'RANGED' },
    { label: 'Demonology', role: 'RANGED' },
  ],
  Hunter: [
    { label: 'Beast Mastery', role: 'RANGED' },
    { label: 'Marksmanship', role: 'RANGED' },
    { label: 'Survival', role: 'RANGED' },
  ],
}

export function isValidWowClass(value: unknown): value is WowClass {
  return typeof value === 'string' && value in CLASS_COLORS
}

export function hasValidOffSpec(offSpec: string | null | undefined): boolean {
  const clean = (offSpec || '').trim()
  if (!clean) return false
  const lower = clean.toLowerCase()
  return lower !== 'yok' && lower !== '-' && lower !== '—' && lower !== 'none'
}

/**
 * Resolves canonical ExtendedRole from (wowClass, spec), prioritizing spec over any stale stored role.
 */
export function roleForWowSpec(
  wowClass?: string | null,
  spec?: string | null,
  fallbackRole?: string | null,
): ExtendedRole {
  const cleanSpec = (spec || '').trim().toLowerCase()
  if (cleanSpec && isValidWowClass(wowClass)) {
    const exact = CLASS_SPECS[wowClass].find((s) => s.label.toLowerCase() === cleanSpec)
    if (exact) return exact.role
  }

  if (cleanSpec) {
    if (cleanSpec.includes('tank') || cleanSpec.includes('prot')) return 'TANK'
    if (
      cleanSpec.includes('heal') ||
      cleanSpec.includes('resto') ||
      cleanSpec.includes('holy') ||
      cleanSpec.includes('disc')
    ) {
      return 'HEALER'
    }
    if (
      cleanSpec.includes('bal') ||
      cleanSpec.includes('ele') ||
      cleanSpec.includes('shadow') ||
      cleanSpec.includes('fire') ||
      cleanSpec.includes('frost') ||
      cleanSpec.includes('arcane') ||
      cleanSpec.includes('afflict') ||
      cleanSpec.includes('destr') ||
      cleanSpec.includes('demo') ||
      cleanSpec.includes('beast') ||
      cleanSpec.includes('marks') ||
      cleanSpec.includes('surviv')
    ) {
      return 'RANGED'
    }
    if (
      cleanSpec.includes('fury') ||
      cleanSpec.includes('arms') ||
      cleanSpec.includes('ret') ||
      cleanSpec.includes('enh') ||
      cleanSpec.includes('feral') ||
      cleanSpec.includes('combat') ||
      cleanSpec.includes('assassin') ||
      cleanSpec.includes('subtle')
    ) {
      return 'MELEE'
    }
  }

  const upperFallback = (fallbackRole || '').trim().toUpperCase()
  if (
    upperFallback === 'TANK' ||
    upperFallback === 'HEALER' ||
    upperFallback === 'MELEE' ||
    upperFallback === 'RANGED'
  ) {
    return upperFallback
  }

  if (wowClass === 'Mage' || wowClass === 'Warlock' || wowClass === 'Hunter') return 'RANGED'
  if (wowClass === 'Priest') return 'HEALER'
  return 'MELEE'
}

export function roleDisplayLabel(role: ExtendedRole): string {
  if (role === 'TANK') return 'Tank'
  if (role === 'HEALER') return 'Healer'
  if (role === 'RANGED') return 'Ranged DPS'
  return 'Melee DPS'
}
