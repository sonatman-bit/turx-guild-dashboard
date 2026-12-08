/**
 * Canonical "İsim Soyisim" (Title Case) formatting helpers for TURX Guild Dashboard.
 *
 * - WoW character names (`formatCharacterNamePart`) use standard Latin capitalization
 *   so English/Forever names like "ironclaw" become "Ironclaw" (not Turkish "İronclaw"),
 *   while accented Latin characters like "küçükeniste" become "Küçükeniste".
 * - Real human names (`formatTurkishPersonName`) use `tr-TR` locale capitalization
 *   so Turkish names like "ilker ışık" become "İlker Işık".
 */

function capitalizeToken(token: string, turkishLocale: boolean): string {
  if (!token) return ''
  const chars = Array.from(token)
  const first = chars[0]
  const rest = chars.slice(1).join('')
  if (turkishLocale) {
    return first.toLocaleUpperCase('tr-TR') + rest.toLocaleLowerCase('tr-TR')
  }
  return first.toUpperCase() + rest.toLowerCase()
}

function titleCaseWithSeparators(raw: string, turkishLocale: boolean): string {
  const collapsed = raw.trim().replace(/\s+/g, ' ')
  if (!collapsed || collapsed === '-' || collapsed === '—') return collapsed

  // Split by spaces, hyphens, and apostrophes while preserving the exact separators
  return collapsed
    .split(/([ \-']+)/)
    .map((part) => {
      if (!part || /^[ \-']+$/.test(part)) return part
      return capitalizeToken(part, turkishLocale)
    })
    .join('')
}

/** Formats a WoW character first name, surname, or full "Name Surname" into canonical Title Case. */
export function formatCharacterNamePart(raw?: string | null): string {
  if (typeof raw !== 'string') return ''
  return titleCaseWithSeparators(raw, false)
}

/** Formats a pair of WoW character first + last name into canonical "Name Surname". */
export function formatCharacterFullName(firstName?: string | null, lastName?: string | null): string {
  const f = formatCharacterNamePart(firstName)
  const l = formatCharacterNamePart(lastName)
  return `${f} ${l}`.trim()
}

/** Formats a real person's full name using Turkish Title Case (e.g. "ilker ışık" -> "İlker Işık"). */
export function formatTurkishPersonName(raw?: string | null): string {
  if (typeof raw !== 'string') return ''
  return titleCaseWithSeparators(raw, true)
}

/** Normalizes a character object's `firstName` and `lastName` into Title Case. */
export function normalizeCharacterNameFields<T extends { firstName?: unknown; lastName?: unknown }>(
  char: T,
): T {
  const next = { ...char }
  if (typeof next.firstName === 'string' && next.firstName.trim()) {
    next.firstName = formatCharacterNamePart(next.firstName)
  }
  if (typeof next.lastName === 'string' && next.lastName.trim()) {
    next.lastName = formatCharacterNamePart(next.lastName)
  }
  return next
}
