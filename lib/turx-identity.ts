export type GuildRank =
  | 'Guild Master'
  | 'GM'
  | 'Görevli'
  | 'Turx'
  | 'OnGoing'
  // Legacy aliases for backward compatibility (in-game ranks stay on character armoryRankMappings):
  | 'Officer'
  | 'Member'
  | 'Raid Leader'
  | 'Raider'
  | 'Alt'
  | 'Sosyal'

/** Site-level user account ranks (4 ranks: GM, Görevli, Turx, OnGoing). */
export const SITE_USER_RANKS = ['Guild Master', 'Görevli', 'Turx', 'OnGoing'] as const
export type SiteUserRank = (typeof SITE_USER_RANKS)[number]

export const PRIMARY_GUILD_RANKS = SITE_USER_RANKS
export type PrimaryGuildRank = SiteUserRank

export const GM_EMAIL = 'sonatman@hotmail.com'
export const DATA_EPOCH = '2026-11-03-auth-passwords'
const DATA_EPOCH_KEY = 'turx_data_epoch'

export function isGuildMasterEmail(email: string | null | undefined) {
  return (email ?? '').trim().toLowerCase() === GM_EMAIL
}

export function isGuildMasterRole(role: string | null | undefined, email?: string | null) {
  return role === 'Guild Master' || role === 'GM' || isGuildMasterEmail(email)
}

export function canAccessAdminPanel(role: string | null | undefined) {
  return role === 'Guild Master' || role === 'GM' || role === 'Görevli' || role === 'Officer'
}

export function normalizeGuildRank(role: string | null | undefined): SiteUserRank {
  const clean = (role ?? '').trim()
  const lower = clean.toLowerCase()
  if (clean === 'Guild Master' || lower === 'gm') return 'Guild Master'
  if (clean === 'Görevli' || lower === 'officer' || lower === 'görevli') return 'Görevli'
  if (lower === 'ongoing') return 'OnGoing'
  return 'Turx'
}

export function formatSiteRankLabel(role: string | null | undefined): 'GM' | 'Görevli' | 'Turx' | 'OnGoing' {
  const normalized = normalizeGuildRank(role)
  if (normalized === 'Guild Master') return 'GM'
  return normalized
}

export function wipeLegacyTurxData() {
  if (typeof window === 'undefined') return
  if (localStorage.getItem(DATA_EPOCH_KEY) === DATA_EPOCH) return

  const keys: string[] = []
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i)
    if (key?.startsWith('turx_')) keys.push(key)
  }
  keys.forEach((key) => localStorage.removeItem(key))
  localStorage.setItem(DATA_EPOCH_KEY, DATA_EPOCH)
}
