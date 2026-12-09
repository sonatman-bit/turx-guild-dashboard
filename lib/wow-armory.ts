import { CLASS_COLORS, type AllianceRace, type WowClass } from '@/lib/guild-data'
import { formatCharacterFullName, formatCharacterNamePart } from '@/lib/name-format'
import {
  COMBAT_SLOT_LABELS,
  FOREVER_RATING_CONVERSIONS,
  type CombatSlotKey,
  type GearItemStats,
  type GearQualityType,
  type ParsedArmoryGearItem,
  type ParsedCharacterStatSummary,
  type SpellSchoolKey,
  type StoredReadinessSnapshot,
} from '@/lib/raid-readiness'
import { CLASS_SPECS } from '@/lib/wow-specs'

export const FOREVER_ARMORY_ORIGIN = 'https://worldofwarcraft.blizzard.com'
export const FOREVER_ARMORY_REGION = 'eu'
export const TURX_GUILD_NAME = 'TURX'
export const TURX_GUILD_SLUG = 'turx'

export type ArmorySnapshot = {
  url: string
  slug: string
  found: boolean
  level: number | null
  avatarUrl: string | null
  renderUrl: string | null
  classIconUrl: string
  guildName: string | null
  guildSlug: string | null
  inTurxGuild: boolean
  characterClass: string | null
  characterRace: string | null
  normalizedClass?: WowClass | null
  normalizedRace?: AllianceRace | null
  characterName?: string | null
  characterSurname?: string | null
  activeSpec?: string | null
  offSpec?: string | null
  isFeralAmbiguous?: boolean
  professions?: string[]
  hasDrakefireAmulet?: boolean
}

export type ArmoryVerificationStatus =
  | 'verified_turx'
  | 'wrong_guild'
  | 'no_guild'
  | 'not_found'
  | 'armory_unavailable'

export type ArmoryVerificationResult = {
  status: ArmoryVerificationStatus
  ok: boolean
  url: string
  slug: string
  level: number | null
  guildName: string | null
  guildSlug: string | null
  characterClass: string | null
  characterRace: string | null
  normalizedClass?: WowClass | null
  normalizedRace?: AllianceRace | null
  characterName?: string | null
  characterSurname?: string | null
  activeSpec?: string | null
  offSpec?: string | null
  isFeralAmbiguous?: boolean
  professions?: string[]
  hasDrakefireAmulet?: boolean
  avatarUrl: string | null
  message: string
}

export function normalizeArmoryWowClass(raw?: string | null): WowClass | null {
  const clean = (raw || '').trim().toLowerCase()
  if (!clean) return null
  for (const key of Object.keys(CLASS_COLORS) as WowClass[]) {
    if (key.toLowerCase() === clean) return key
  }
  return null
}

export function normalizeArmoryAllianceRace(raw?: string | null): AllianceRace | null {
  const clean = (raw || '').trim().toLowerCase()
  if (!clean) return null
  if (clean === 'human') return 'Human'
  if (clean === 'dwarf') return 'Dwarf'
  if (clean === 'night elf' || clean === 'night-elf' || clean === 'nightelf') return 'Night Elf'
  if (clean === 'gnome') return 'Gnome'
  if (clean.includes('skyborn')) return 'Skyborn'
  return null
}

type ArmorySpecTree = {
  id?: string
  name?: string
  active?: boolean
  spentPoints?: number
  talents?: Array<{ name?: string; rank?: number; description?: string } | null>
}

function mapArmorySpecTree(
  wowClass: WowClass,
  tree: ArmorySpecTree,
): { label: string; isFeralAmbiguous: boolean } | null {
  const rawName = (tree.name || tree.id || '').trim().toLowerCase()
  if (!rawName) return null

  if (wowClass === 'Druid' && rawName.includes('feral')) {
    const talentNames = (tree.talents || [])
      .map((t) => (t?.name || '').toLowerCase())
      .filter(Boolean)
    const tankSignals = ['thick hide', 'feral instinct', 'survival of the fittest', 'dire bear', 'feral charge']
    const dpsSignals = ['feline swiftness', 'savage fury', 'predatory strikes', 'shred', 'ferocious bite', 'blood frenzy']
    const tankScore = tankSignals.filter((sig) => talentNames.some((n) => n.includes(sig))).length
    const dpsScore = dpsSignals.filter((sig) => talentNames.some((n) => n.includes(sig))).length
    return {
      label: tankScore > dpsScore ? 'Feral Tank' : 'Feral DPS',
      isFeralAmbiguous: true,
    }
  }

  const specs = CLASS_SPECS[wowClass]
  const exact = specs.find((s) => s.label.toLowerCase() === rawName)
  if (exact) return { label: exact.label, isFeralAmbiguous: false }

  const partial = specs.find(
    (s) =>
      rawName.includes(s.label.toLowerCase()) ||
      s.label.toLowerCase().includes(rawName) ||
      (rawName.includes('marksman') && s.label.toLowerCase().includes('marksman')),
  )
  if (partial) return { label: partial.label, isFeralAmbiguous: false }
  return null
}

export function resolveArmorySpecs(
  wowClass: WowClass | null,
  specs?: ArmorySpecTree[] | null,
): { activeSpec: string | null; offSpec: string | null; isFeralAmbiguous: boolean } {
  if (!wowClass || !Array.isArray(specs) || specs.length === 0) {
    return { activeSpec: null, offSpec: null, isFeralAmbiguous: false }
  }

  const activeTrees = specs
    .filter((s) => s && s.active !== false && typeof s.spentPoints === 'number' && s.spentPoints > 0)
    .sort((a, b) => (b.spentPoints || 0) - (a.spentPoints || 0))
  const inactiveTrees = specs
    .filter((s) => s && s.active === false && typeof s.spentPoints === 'number' && s.spentPoints > 0)
    .sort((a, b) => (b.spentPoints || 0) - (a.spentPoints || 0))

  const topActive = activeTrees[0] ? mapArmorySpecTree(wowClass, activeTrees[0]) : null
  const topInactive = inactiveTrees[0] ? mapArmorySpecTree(wowClass, inactiveTrees[0]) : null
  const offSpec =
    topInactive && (!topActive || topInactive.label.toLowerCase() !== topActive.label.toLowerCase())
      ? topInactive.label
      : null

  return {
    activeSpec: topActive?.label || null,
    offSpec,
    isFeralAmbiguous: Boolean(topActive?.isFeralAmbiguous),
  }
}

const CLASS_ICON_SLUG: Record<WowClass, string> = {
  Warrior: 'warrior',
  Paladin: 'paladin',
  Hunter: 'hunter',
  Rogue: 'rogue',
  Priest: 'priest',
  Shaman: 'shaman',
  Mage: 'mage',
  Warlock: 'warlock',
  Druid: 'druid',
}

const CACHE_TTL_MS = 15 * 60 * 1000
const GUILD_ROSTER_CACHE_TTL_MS = 10 * 60 * 1000
const FETCH_TIMEOUT_MS = 8000
const FETCH_CONCURRENCY = 4
const FOREVER_GUILD_ROSTER_QUERY_HASH =
  '5f32b85faa248d321a08645d470fb38b82be64b9abd8b5b5fd2816620546794b'

export type ArmoryGuildRosterMember = {
  slug: string
  name: string
  surname: string
  level: number | null
  rankId: number
  className: string | null
  raceName: string | null
}

type CacheEntry = { expires: number; snapshot: ArmorySnapshot | null }
const memoryCache = new Map<string, CacheEntry>()

type GuildRosterCacheEntry = {
  expires: number
  fetchedAt: number
  members: Map<string, ArmoryGuildRosterMember>
}
let guildRosterCache: GuildRosterCacheEntry | null = null

export async function loadTurxGuildRosterRanks(options?: {
  bypassCache?: boolean
}): Promise<Map<string, ArmoryGuildRosterMember>> {
  const bypassCache = Boolean(options?.bypassCache)
  if (!bypassCache && guildRosterCache && guildRosterCache.expires > Date.now()) {
    return guildRosterCache.members
  }

  try {
    const res = await fetch(`${FOREVER_ARMORY_ORIGIN}/graphql`, {
      method: 'POST',
      cache: 'no-store',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'x-wow-variant': 'forever',
        Referer: `${FOREVER_ARMORY_ORIGIN}/en-us/forever/${FOREVER_ARMORY_REGION}/armory/guild/${TURX_GUILD_SLUG}`,
        'User-Agent': 'TURX-Guild-Dashboard/1.0 (Forever Armory guild roster)',
      },
      body: JSON.stringify({
        operationName: 'GetGuildRoster',
        variables: {
          guild: {
            nameSlug: TURX_GUILD_SLUG,
            region: FOREVER_ARMORY_REGION,
          },
          showMessageOfTheDay: false,
          showRoles: false,
        },
        extensions: {
          persistedQuery: {
            version: 1,
            sha256Hash: FOREVER_GUILD_ROSTER_QUERY_HASH,
          },
        },
      }),
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
    })

    if (!res.ok) {
      return guildRosterCache?.members || new Map()
    }

    const payload = (await res.json()) as {
      data?: {
        Guild?: {
          roster?: Array<{
            rank?: { rankId?: number | null } | null
            character?: {
              name?: string | null
              surname?: string | null
              level?: number | null
              class?: { name?: string | null } | null
              race?: { name?: string | null } | null
            } | null
          }>
        }
      }
    }

    const rosterList = payload?.data?.Guild?.roster
    if (!Array.isArray(rosterList)) {
      return guildRosterCache?.members || new Map()
    }

    const map = new Map<string, ArmoryGuildRosterMember>()
    for (const entry of rosterList) {
      const charName = (entry.character?.name || '').trim()
      const charSurname = (entry.character?.surname || '').trim()
      const rankId = typeof entry.rank?.rankId === 'number' ? entry.rank.rankId : null
      if (!charName || !charSurname || rankId === null) continue
      const slug = foreverArmorySlug(charName, charSurname)
      map.set(slug, {
        slug,
        name: charName,
        surname: charSurname,
        level: typeof entry.character?.level === 'number' ? entry.character.level : null,
        rankId,
        className: entry.character?.class?.name || null,
        raceName: entry.character?.race?.name || null,
      })
    }

    guildRosterCache = {
      expires: Date.now() + GUILD_ROSTER_CACHE_TTL_MS,
      fetchedAt: Date.now(),
      members: map,
    }
    return map
  } catch {
    return guildRosterCache?.members || new Map()
  }
}

export function foreverArmorySlug(firstName: string, lastName: string) {
  return `${firstName.trim()}-${lastName.trim()}`.normalize('NFC').toLowerCase()
}

export function foreverArmoryUrl(firstName: string, lastName: string) {
  const slug = foreverArmorySlug(firstName, lastName)
  return `${FOREVER_ARMORY_ORIGIN}/en-us/forever/${FOREVER_ARMORY_REGION}/armory/character/${encodeURI(slug)}`
}

export function classIconUrl(wowClass: WowClass) {
  return `https://render.worldofwarcraft.com/us/icons/56/classicon_${CLASS_ICON_SLUG[wowClass]}.jpg`
}

export function isTurxGuildMatch(guildName?: string | null, guildSlug?: string | null) {
  const slug = (guildSlug || '').trim().toLowerCase()
  const name = (guildName || '').trim().toUpperCase()
  return slug === TURX_GUILD_SLUG || name === TURX_GUILD_NAME
}

export function emptyArmory(firstName: string, lastName: string, wowClass: WowClass): ArmorySnapshot {
  return {
    url: foreverArmoryUrl(firstName, lastName),
    slug: foreverArmorySlug(firstName, lastName),
    found: false,
    level: null,
    avatarUrl: null,
    renderUrl: null,
    classIconUrl: classIconUrl(wowClass),
    guildName: null,
    guildSlug: null,
    inTurxGuild: false,
    characterClass: null,
    characterRace: null,
    hasDrakefireAmulet: false,
  }
}

type CharacterState = {
  character?: {
    name?: string
    surname?: string
    level?: number
    avatar?: { url?: string }
    media?: Record<string, { url?: string } | undefined>
    gear?: Record<string, { id?: number; name?: string } | undefined>
    specs?: ArmorySpecTree[]
    professions?: {
      primaries?: Array<{ name?: string } | null>
    } | null
    guild?: {
      name?: string
      slug?: string
    } | null
    class?: {
      name?: string
      slug?: string
    } | null
    race?: {
      name?: string
      slug?: string
    } | null
  }
}

function extractJsonObject(source: string, start: number) {
  if (source[start] !== '{') return null
  let depth = 0
  let inString = false
  let escape = false
  for (let index = start; index < source.length; index += 1) {
    const char = source[index]
    if (inString) {
      if (escape) {
        escape = false
      } else if (char === '\\') {
        escape = true
      } else if (char === '"') {
        inString = false
      }
      continue
    }
    if (char === '"') {
      inString = true
      continue
    }
    if (char === '{') depth += 1
    if (char === '}') {
      depth -= 1
      if (depth === 0) return source.slice(start, index + 1)
    }
  }
  return null
}

export function parseForeverCharacterHtml(
  html: string,
): Pick<
  ArmorySnapshot,
  | 'found'
  | 'level'
  | 'avatarUrl'
  | 'renderUrl'
  | 'guildName'
  | 'guildSlug'
  | 'inTurxGuild'
  | 'characterClass'
  | 'characterRace'
  | 'normalizedClass'
  | 'normalizedRace'
  | 'characterName'
  | 'characterSurname'
  | 'activeSpec'
  | 'offSpec'
  | 'isFeralAmbiguous'
  | 'professions'
  | 'hasDrakefireAmulet'
> | null {
  const marker = 'var characterProfileInitialState = '
  const markerAt = html.indexOf(marker)
  const jsonStart = markerAt >= 0 ? html.indexOf('{', markerAt) : html.indexOf('{"character":')
  if (jsonStart < 0) return null
  const raw = extractJsonObject(html, jsonStart)
  if (!raw) return null
  try {
    const data = JSON.parse(raw) as CharacterState
    const character = data.character
    if (!character) return null
    const media = character.media || {}
    const guildName = typeof character.guild?.name === 'string' && character.guild.name.trim()
      ? character.guild.name.trim()
      : null
    const guildSlug = typeof character.guild?.slug === 'string' && character.guild.slug.trim()
      ? character.guild.slug.trim().toLowerCase()
      : null
    const gearItems = Object.values(character.gear || {})
    const hasDrakefireAmulet = gearItems.some(
      (item) =>
        item?.id === 16309 ||
        (typeof item?.name === 'string' && item.name.toLowerCase().includes('drakefire amulet')),
    )
    const characterClass = typeof character.class?.name === 'string' ? character.class.name : null
    const characterRace = typeof character.race?.name === 'string' ? character.race.name : null
    const normalizedClass = normalizeArmoryWowClass(characterClass)
    const normalizedRace = normalizeArmoryAllianceRace(characterRace)
    const specInfo = resolveArmorySpecs(normalizedClass, character.specs)
    const professions = Array.isArray(character.professions?.primaries)
      ? character.professions.primaries
          .map((p) => (typeof p?.name === 'string' ? p.name.trim() : ''))
          .filter(Boolean)
          .slice(0, 2)
      : []

    return {
      found: true,
      level: typeof character.level === 'number' ? character.level : null,
      avatarUrl: media.avatar?.url || character.avatar?.url || media['avatar-sd']?.url || null,
      renderUrl: media['main-raw']?.url || media['main-sd-raw']?.url || null,
      guildName,
      guildSlug,
      inTurxGuild: isTurxGuildMatch(guildName, guildSlug),
      characterClass,
      characterRace,
      normalizedClass,
      normalizedRace,
      characterName:
        typeof character.name === 'string' && character.name.trim()
          ? formatCharacterNamePart(character.name)
          : null,
      characterSurname:
        typeof character.surname === 'string' && character.surname.trim()
          ? formatCharacterNamePart(character.surname)
          : null,
      activeSpec: specInfo.activeSpec,
      offSpec: specInfo.offSpec,
      isFeralAmbiguous: specInfo.isFeralAmbiguous,
      professions,
      hasDrakefireAmulet,
    }
  } catch {
    return null
  }
}

async function fetchArmoryPage(url: string, bypassCache = false): Promise<{ status: number; html: string | null }> {
  const response = await fetch(url, {
    cache: bypassCache ? 'no-store' : 'force-cache',
    headers: {
      Accept: 'text/html',
      'User-Agent': 'TURX-Guild-Dashboard/1.0 (Forever Armory roster)',
    },
    ...(bypassCache ? {} : { next: { revalidate: 900 } }),
    signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
  })
  if (!response.ok) return { status: response.status, html: null }
  return { status: response.status, html: await response.text() }
}

export async function loadArmorySnapshot(
  firstName: string,
  lastName: string,
  wowClass: WowClass,
  options?: { bypassCache?: boolean },
): Promise<ArmorySnapshot> {
  const base = emptyArmory(firstName, lastName, wowClass)
  const bypassCache = Boolean(options?.bypassCache)
  const cached = memoryCache.get(base.slug)
  if (!bypassCache && cached && cached.expires > Date.now()) {
    return cached.snapshot || base
  }

  try {
    const { html } = await fetchArmoryPage(base.url, bypassCache)
    const parsed = html ? parseForeverCharacterHtml(html) : null
    const snapshot: ArmorySnapshot = parsed
      ? { ...base, ...parsed }
      : bypassCache
        ? base
        : cached?.snapshot || base
    memoryCache.set(base.slug, {
      expires: Date.now() + CACHE_TTL_MS,
      snapshot: parsed ? snapshot : bypassCache ? null : cached?.snapshot || null,
    })
    return snapshot
  } catch {
    return bypassCache ? base : cached?.snapshot || base
  }
}

export async function verifyCharacterInTurxGuild(
  firstName: string,
  lastName: string,
  wowClass: WowClass = 'Warrior',
): Promise<ArmoryVerificationResult> {
  const cleanFirst = firstName.trim()
  const cleanLast = lastName.trim()
  const base = emptyArmory(cleanFirst, cleanLast, wowClass)

  if (!cleanFirst || !cleanLast) {
    return {
      status: 'not_found',
      ok: false,
      url: base.url,
      slug: base.slug,
      level: null,
      guildName: null,
      guildSlug: null,
      characterClass: null,
      characterRace: null,
      avatarUrl: null,
      message: 'Karakter adı ve soyadı boş bırakılamaz.',
    }
  }

  try {
    const { status, html } = await fetchArmoryPage(base.url, true)
    if (!html) {
      if (status === 404 || status === 500) {
        return {
          status: 'not_found',
          ok: false,
          url: base.url,
          slug: base.slug,
          level: null,
          guildName: null,
          guildSlug: null,
          characterClass: null,
          characterRace: null,
          avatarUrl: null,
          message: `"${cleanFirst} ${cleanLast}" karakteri WoW Forever Armory (EU) üzerinde bulunamadı. İsim/soyisim yazımını kontrol edin (karakterin en az Level 10 olması ve oyundan çıkış yapmış olması gerekir).`,
        }
      }
      return {
        status: 'armory_unavailable',
        ok: false,
        url: base.url,
        slug: base.slug,
        level: null,
        guildName: null,
        guildSlug: null,
        characterClass: null,
        characterRace: null,
        avatarUrl: null,
        message: 'WoW Forever Armory şu an yanıt vermiyor. Lütfen birkaç saniye sonra tekrar deneyin.',
      }
    }

    const parsed = parseForeverCharacterHtml(html)
    if (!parsed || !parsed.found) {
      return {
        status: 'not_found',
        ok: false,
        url: base.url,
        slug: base.slug,
        level: null,
        guildName: null,
        guildSlug: null,
        characterClass: null,
        characterRace: null,
        avatarUrl: null,
        message: `"${cleanFirst} ${cleanLast}" karakteri WoW Forever Armory üzerinde doğrulanamadı. Karakter isim ve soyismini tam olarak girdiğinizden emin olun.`,
      }
    }

    const snapshot: ArmorySnapshot = { ...base, ...parsed }
    memoryCache.set(base.slug, { expires: Date.now() + CACHE_TTL_MS, snapshot })

    if (parsed.inTurxGuild) {
      return {
        status: 'verified_turx',
        ok: true,
        url: base.url,
        slug: base.slug,
        level: parsed.level,
        guildName: parsed.guildName || TURX_GUILD_NAME,
        guildSlug: parsed.guildSlug || TURX_GUILD_SLUG,
        characterClass: parsed.characterClass,
        characterRace: parsed.characterRace,
        normalizedClass: parsed.normalizedClass,
        normalizedRace: parsed.normalizedRace,
        characterName: parsed.characterName,
        characterSurname: parsed.characterSurname,
        activeSpec: parsed.activeSpec,
        offSpec: parsed.offSpec,
        isFeralAmbiguous: parsed.isFeralAmbiguous,
        professions: parsed.professions,
        hasDrakefireAmulet: parsed.hasDrakefireAmulet,
        avatarUrl: parsed.avatarUrl,
        message: `${parsed.characterName || cleanFirst} ${parsed.characterSurname || cleanLast} (Lv${parsed.level ?? '?'} ${parsed.normalizedRace || parsed.characterRace || ''} ${parsed.normalizedClass || parsed.characterClass || ''}) TURX guild üyesi olarak WoW Armory'de doğrulandı!`,
      }
    }

    if (parsed.guildName) {
      return {
        status: 'wrong_guild',
        ok: false,
        url: base.url,
        slug: base.slug,
        level: parsed.level,
        guildName: parsed.guildName,
        guildSlug: parsed.guildSlug,
        characterClass: parsed.characterClass,
        characterRace: parsed.characterRace,
        normalizedClass: parsed.normalizedClass,
        normalizedRace: parsed.normalizedRace,
        characterName: parsed.characterName,
        characterSurname: parsed.characterSurname,
        activeSpec: parsed.activeSpec,
        offSpec: parsed.offSpec,
        isFeralAmbiguous: parsed.isFeralAmbiguous,
        professions: parsed.professions,
        hasDrakefireAmulet: parsed.hasDrakefireAmulet,
        avatarUrl: parsed.avatarUrl,
        message: `"${cleanFirst} ${cleanLast}" WoW Armory'de "${parsed.guildName}" guildinde görünüyor. Site kaydı için aktif olarak TURX guild listesinde yer alan main karakterinizi girmelisiniz.`,
      }
    }

    return {
      status: 'no_guild',
      ok: false,
      url: base.url,
      slug: base.slug,
      level: parsed.level,
      guildName: null,
      guildSlug: null,
      characterClass: parsed.characterClass,
      characterRace: parsed.characterRace,
      normalizedClass: parsed.normalizedClass,
      normalizedRace: parsed.normalizedRace,
      characterName: parsed.characterName,
      characterSurname: parsed.characterSurname,
      activeSpec: parsed.activeSpec,
      offSpec: parsed.offSpec,
      isFeralAmbiguous: parsed.isFeralAmbiguous,
      professions: parsed.professions,
      hasDrakefireAmulet: parsed.hasDrakefireAmulet,
      avatarUrl: parsed.avatarUrl,
      message: `"${cleanFirst} ${cleanLast}" WoW Armory'de herhangi bir guild üyesi olarak görünmüyor. Site kaydı için TURX guildinde bulunan aktif main karakterinizi girmelisiniz.`,
    }
  } catch {
    return {
      status: 'armory_unavailable',
      ok: false,
      url: base.url,
      slug: base.slug,
      level: null,
      guildName: null,
      guildSlug: null,
      characterClass: null,
      characterRace: null,
      avatarUrl: null,
      message: 'WoW Forever Armory bağlantısı zaman aşımına uğradı. Lütfen tekrar deneyin.',
    }
  }
}

export async function loadArmorySnapshots(
  characters: Array<{ firstName: string; lastName: string; wowClass: WowClass }>,
  options?: { bypassCache?: boolean },
) {
  const unique = new Map<string, { firstName: string; lastName: string; wowClass: WowClass }>()
  for (const character of characters) {
    const slug = foreverArmorySlug(character.firstName, character.lastName)
    if (slug === '-') continue
    if (!unique.has(slug)) unique.set(slug, character)
  }

  const entries = [...unique.values()]
  const results = new Map<string, ArmorySnapshot>()
  let cursor = 0

  async function worker() {
    while (cursor < entries.length) {
      const index = cursor
      cursor += 1
      const character = entries[index]
      const snapshot = await loadArmorySnapshot(character.firstName, character.lastName, character.wowClass, options)
      results.set(snapshot.slug, snapshot)
    }
  }

  await Promise.all(Array.from({ length: Math.min(FETCH_CONCURRENCY, entries.length) }, () => worker()))
  return results
}

// =============================================================================
// WoW: Forever Armory — Gear, Enchant & Stat Readiness Parser
// =============================================================================

type RawArmoryStatEntry = {
  type?: { type?: string; name?: string }
  value?: number
  display?: { display_string?: string }
}

type RawArmoryEnchantment = {
  display_string?: string
  source_item?: { name?: string }
  enchantment_slot?: { id?: number; type?: string }
}

type RawArmoryGearItem = {
  id?: number
  name?: string
  quality?: { type?: string; name?: string }
  level?: { value?: number } | number
  requirements?: { level?: { value?: number } }
  inventory_type?: { type?: string; name?: string }
  armor?: { value?: number }
  weapon?: { dps?: { value?: number } }
  media?: { content?: { assets?: Array<{ key?: string; value?: string }> } }
  stats?: RawArmoryStatEntry[]
  enchantments?: RawArmoryEnchantment[]
  spells?: Array<{ description?: string }>
  set?: {
    item_set?: { id?: number; name?: string }
    effects?: Array<{ is_active?: boolean; display_string?: string }>
  }
}

type RawCharacterStatItem = {
  enum?: string
  value?: { value?: number }
  details?: { effective?: { value?: number }; rating?: { value?: number } }
}

type FullCharacterState = CharacterState & {
  character?: CharacterState['character'] & {
    lastUpdatedTimestamp?: number
    gear?: Record<string, RawArmoryGearItem | undefined>
    stats?: {
      groups?: Array<{ name?: string; stats?: RawCharacterStatItem[] }>
      overview?: RawCharacterStatItem[]
    }
  }
}

const VALID_COMBAT_SLOTS = new Set<string>(Object.keys(COMBAT_SLOT_LABELS))

const TEMP_ENCHANT_PATTERNS = [
  /flametongue/i,
  /windfury/i,
  /rockbiter/i,
  /frostbrand/i,
  /earthliving/i,
  /deadly poison/i,
  /instant poison/i,
  /wound poison/i,
  /crippling poison/i,
  /mind-numbing poison/i,
  /sharpening stone/i,
  /weightstone/i,
  /wizard oil/i,
  /mana oil/i,
]

function isTemporaryEnchant(enc: RawArmoryEnchantment): boolean {
  const slotType = (enc.enchantment_slot?.type || '').toUpperCase()
  if (slotType === 'TEMPORARY') return true
  if (slotType === 'PERMANENT') return false
  const text = `${enc.display_string || ''} ${enc.source_item?.name || ''}`
  return TEMP_ENCHANT_PATTERNS.some((re) => re.test(text))
}

function normalizeGearQuality(raw?: string | null): GearQualityType {
  const up = (raw || '').toUpperCase()
  if (up === 'LEGENDARY') return 'LEGENDARY'
  if (up === 'EPIC') return 'EPIC'
  if (up === 'RARE') return 'RARE'
  if (up === 'UNCOMMON') return 'UNCOMMON'
  if (up === 'POOR') return 'POOR'
  return 'COMMON'
}

function addStat(target: GearItemStats, key: keyof Omit<GearItemStats, 'schoolSp'>, delta: number) {
  if (!Number.isFinite(delta) || delta === 0) return
  target[key] = (target[key] || 0) + delta
}

function addSchoolSp(target: GearItemStats, school: SpellSchoolKey, delta: number) {
  if (!Number.isFinite(delta) || delta === 0) return
  if (!target.schoolSp) target.schoolSp = {}
  target.schoolSp[school] = (target.schoolSp[school] || 0) + delta
}

/** Parses static stat text from permanent enchants, active set bonuses, or Equip: lines */
function parseStaticBonusTextIntoStats(text: string, target: GearItemStats, isEquipLine = false) {
  const clean = text.trim()
  if (!clean) return
  if (isEquipLine) {
    // Only parse static Equip: bonuses; never parse Use: or Chance on hit: procs
    if (!/^equip:/i.test(clean)) return
  }

  // Handle "+X All Stats" / "All Stats +X"
  const allStatsMatch =
    clean.match(/\+(\d+)\s+all\s+stats/i) || clean.match(/all\s+stats\s*\+(\d+)/i)
  if (allStatsMatch) {
    const v = Number(allStatsMatch[1])
    addStat(target, 'str', v)
    addStat(target, 'agi', v)
    addStat(target, 'int', v)
    addStat(target, 'stam', v)
    addStat(target, 'spirit', v)
  }

  // Primary stats (supports both "+15 Agility" and "Agility +15")
  const primaryPatterns: Array<[keyof Omit<GearItemStats, 'schoolSp'>, RegExp, RegExp]> = [
    ['str', /\+(\d+)\s+strength\b/i, /\bstrength\s*\+(\d+)/i],
    ['agi', /\+(\d+)\s+agility\b/i, /\bagility\s*\+(\d+)/i],
    ['int', /\+(\d+)\s+intellect\b/i, /\bintellect\s*\+(\d+)/i],
    ['stam', /\+(\d+)\s+stamina\b/i, /\bstamina\s*\+(\d+)/i],
    ['spirit', /\+(\d+)\s+spirit\b/i, /\bspirit\s*\+(\d+)/i],
    ['ap', /\+(\d+)\s+attack\s+power\b/i, /\battack\s+power\s*\+(\d+)/i],
    ['rangedAp', /\+(\d+)\s+ranged\s+attack\s+power\b/i, /\branged\s+attack\s+power\s*\+(\d+)/i],
    ['sp', /\+(\d+)\s+spell\s+(?:power|damage)\b/i, /\bspell\s+(?:power|damage)\s*\+(\d+)/i],
    ['heal', /\+(\d+)\s+(?:spell\s+)?healing\b/i, /\b(?:spell\s+)?healing\s*\+(\d+)/i],
    ['armor', /\+(\d+)\s+armor\b/i, /\barmor\s*\+(\d+)/i],
    ['defRating', /\+(\d+)\s+defense\s+rating\b/i, /\bdefense\s+rating\s*\+(\d+)/i],
    ['hitRating', /\+(\d+)\s+hit\s+rating\b/i, /\bhit\s+rating\s*\+(\d+)/i],
    ['critRating', /\+(\d+)\s+critical\s+strike\s+rating\b/i, /\bcritical\s+strike\s+rating\s*\+(\d+)/i],
    ['hasteRating', /\+(\d+)\s+haste\s+rating\b/i, /\bhaste\s+rating\s*\+(\d+)/i],
    ['expRating', /\+(\d+)\s+expertise\s+rating\b/i, /\bexpertise\s+rating\s*\+(\d+)/i],
    ['blockValue', /\+(\d+)\s+(?:shield\s+)?block\s+value\b/i, /\bblock\s+value\s*\+(\d+)/i],
  ]

  for (const [key, r1, r2] of primaryPatterns) {
    const m = clean.match(r1) || clean.match(r2)
    if (m) addStat(target, key, Number(m[1]))
  }

  // Classic/Forever prose Equip/Set lines:
  // "Increases damage and healing done by magical spells and effects by up to 18."
  const spProse = clean.match(
    /increases\s+damage\s+and\s+healing\s+done\s+by\s+magical\s+spells\s+and\s+effects\s+by\s+up\s+to\s+(\d+)/i,
  )
  if (spProse) addStat(target, 'sp', Number(spProse[1]))

  // "Increases healing done by spells and effects by up to 24."
  const healProse = clean.match(/increases\s+healing\s+done\s+by\s+(?:magical\s+)?spells\s+and\s+effects\s+by\s+up\s+to\s+(\d+)/i)
  if (healProse) addStat(target, 'heal', Number(healProse[1]))

  // "Restores 8 mana per 5 sec." or "+4 Mana per 5 sec"
  const mp5Match =
    clean.match(/restores\s+(\d+)\s+mana\s+per\s+5\s*sec/i) ||
    clean.match(/\+(\d+)\s+mana\s+(?:regeneration\s+)?per\s+5/i) ||
    clean.match(/(\d+)\s+mp5/i)
  if (mp5Match) addStat(target, 'mp5', Number(mp5Match[1]))

  // "Improves your chance to get a Critical Strike ... by 1.0%."
  const critPctMatch = clean.match(/critical\s+strike.*?by\s+(\d+(?:\.\d+)?)%/i)
  if (critPctMatch) {
    addStat(
      target,
      'critRating',
      Math.round(Number(critPctMatch[1]) * FOREVER_RATING_CONVERSIONS.critRatingPerPercent),
    )
  }

  // "Improves your chance to hit ... by 1%."
  const hitPctMatch = clean.match(/chance\s+to\s+hit.*?by\s+(\d+(?:\.\d+)?)%/i)
  if (hitPctMatch) {
    addStat(
      target,
      'hitRating',
      Math.round(Number(hitPctMatch[1]) * FOREVER_RATING_CONVERSIONS.hitRatingPerPercent),
    )
  }

  // "Increases your haste by 1%."
  const hastePctMatch = clean.match(/haste.*?by\s+(\d+(?:\.\d+)?)%/i)
  if (hastePctMatch) {
    addStat(
      target,
      'hasteRating',
      Math.round(Number(hastePctMatch[1]) * FOREVER_RATING_CONVERSIONS.hasteRatingPerPercent),
    )
  }

  // "Increases defense +5" / "+3 Defense" (skill points -> rating equivalent)
  const defSkillMatch = clean.match(/(?:increased\s+)?defense\s*\+(\d+)/i)
  if (defSkillMatch && !/rating/i.test(clean)) {
    addStat(
      target,
      'defRating',
      Math.round(Number(defSkillMatch[1]) * FOREVER_RATING_CONVERSIONS.defenseRatingPerSkill),
    )
  }
}

function parseRawItemStats(raw: RawArmoryGearItem): GearItemStats {
  const stats: GearItemStats = {}

  for (const st of raw.stats || []) {
    const val = typeof st?.value === 'number' ? st.value : 0
    if (!val) continue
    const code = (st?.type?.type || '').toUpperCase().replace(/,+$/, '')
    switch (code) {
      case 'STRENGTH':
        addStat(stats, 'str', val)
        break
      case 'AGILITY':
        addStat(stats, 'agi', val)
        break
      case 'INTELLECT':
        addStat(stats, 'int', val)
        break
      case 'STAMINA':
        addStat(stats, 'stam', val)
        break
      case 'SPIRIT':
        addStat(stats, 'spirit', val)
        break
      case 'ATTACK_POWER':
      case 'FERAL_ATTACK_POWER':
        addStat(stats, 'ap', val)
        break
      case 'RANGED_ATTACK_POWER':
        addStat(stats, 'rangedAp', val)
        break
      case 'SPELL_POWER':
      case 'SPELL_DAMAGE_DONE':
        addStat(stats, 'sp', val)
        break
      case 'SPELL_HEALING_DONE':
        addStat(stats, 'heal', val)
        break
      case 'MANA_REGENERATION':
        addStat(stats, 'mp5', val)
        break
      case 'HIT_RATING':
      case 'HIT_MELEE_RATING':
      case 'HIT_RANGED_RATING':
      case 'HIT_SPELL_RATING':
        addStat(stats, 'hitRating', val)
        break
      case 'CRIT_RATING':
      case 'CRIT_MELEE_RATING':
      case 'CRIT_RANGED_RATING':
      case 'CRIT_SPELL_RATING':
        addStat(stats, 'critRating', val)
        break
      case 'HASTE_RATING':
      case 'HASTE_MELEE_RATING':
      case 'HASTE_RANGED_RATING':
      case 'HASTE_SPELL_RATING':
        addStat(stats, 'hasteRating', val)
        break
      case 'EXPERTISE_RATING':
        addStat(stats, 'expRating', val)
        break
      case 'DEFENSE_SKILL_RATING':
        addStat(stats, 'defRating', val)
        break
      case 'EXTRA_ARMOR':
      case 'BONUS_ARMOR':
        addStat(stats, 'armor', val)
        break
      case 'DODGE_RATING':
      case 'PARRY_RATING':
      case 'BLOCK_RATING':
        addStat(stats, 'avoidRating', val)
        break
      case 'BLOCK_VALUE':
        addStat(stats, 'blockValue', val)
        break
      case 'BONUS_STAT_FIRE_DAMAGE_DONE':
        addSchoolSp(stats, 'fire', val)
        break
      case 'BONUS_STAT_FROST_DAMAGE_DONE':
        addSchoolSp(stats, 'frost', val)
        break
      case 'BONUS_STAT_SHADOW_DAMAGE_DONE':
        addSchoolSp(stats, 'shadow', val)
        break
      case 'BONUS_STAT_ARCANE_DAMAGE_DONE':
        addSchoolSp(stats, 'arcane', val)
        break
      case 'BONUS_STAT_NATURE_DAMAGE_DONE':
        addSchoolSp(stats, 'nature', val)
        break
      case 'BONUS_STAT_HOLY_DAMAGE_DONE':
        addSchoolSp(stats, 'holy', val)
        break
      default:
        break
    }
  }

  // Parse static Equip: spell lines (e.g. Trinket +1% Crit, +14 AP, +8 SP)
  for (const sp of raw.spells || []) {
    if (typeof sp?.description === 'string') {
      parseStaticBonusTextIntoStats(sp.description, stats, true)
    }
  }

  // Parse permanent enchant bonuses (e.g. "Enchanted: Stamina +5 and Armor +40")
  for (const enc of raw.enchantments || []) {
    if (isTemporaryEnchant(enc)) continue
    if (typeof enc?.display_string === 'string') {
      parseStaticBonusTextIntoStats(enc.display_string, stats, false)
    }
  }

  return stats
}

function extractStatSummary(
  stats?: FullCharacterState['character'] extends infer C
    ? C extends { stats?: infer S }
      ? S
      : never
    : never,
): ParsedCharacterStatSummary {
  const byEnum = new Map<string, RawCharacterStatItem>()
  for (const g of stats?.groups || []) {
    for (const s of g.stats || []) {
      if (s?.enum) byEnum.set(s.enum.toUpperCase(), s)
    }
  }
  for (const s of stats?.overview || []) {
    if (s?.enum && !byEnum.has(s.enum.toUpperCase())) byEnum.set(s.enum.toUpperCase(), s)
  }

  const valOf = (key: string): number | null => {
    const v = byEnum.get(key)?.value?.value
    return typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 100) / 100 : null
  }
  const ratingOf = (key: string): number | null => {
    const v = byEnum.get(key)?.details?.rating?.value
    return typeof v === 'number' && Number.isFinite(v) ? Math.round(v * 100) / 100 : null
  }

  return {
    health: valOf('HEALTH'),
    mana: valOf('MANA'),
    strength: valOf('STRENGTH'),
    agility: valOf('AGILITY'),
    intellect: valOf('INTELLECT'),
    stamina: valOf('STAMINA'),
    spirit: valOf('SPIRIT'),
    attackPower: valOf('ATTACKPOWER'),
    spellPower: valOf('SPELLPOWER'),
    armor: valOf('ARMOR'),
    critPercent: valOf('CRITICALSTRIKE'),
    critRating: ratingOf('CRITICALSTRIKE'),
    hastePercent: valOf('HASTE'),
    hasteRating: ratingOf('HASTE'),
    dodgePercent: valOf('DODGE'),
    parryPercent: valOf('PARRY'),
    blockPercent: valOf('BLOCK'),
    manaRegen: valOf('MANAREGEN'),
  }
}

export function parseForeverCharacterReadiness(
  html: string,
  fallback: { firstName: string; lastName: string; wowClass: WowClass },
): StoredReadinessSnapshot | null {
  const marker = 'var characterProfileInitialState = '
  const markerAt = html.indexOf(marker)
  const jsonStart = markerAt >= 0 ? html.indexOf('{', markerAt) : html.indexOf('{"character":')
  if (jsonStart < 0) return null
  const raw = extractJsonObject(html, jsonStart)
  if (!raw) return null

  try {
    const data = JSON.parse(raw) as FullCharacterState
    const character = data.character
    if (!character) return null

    const slug = foreverArmorySlug(fallback.firstName, fallback.lastName)
    const armoryUrl = foreverArmoryUrl(fallback.firstName, fallback.lastName)
    const media = character.media || {}
    const guildName = typeof character.guild?.name === 'string' ? character.guild.name.trim() : null
    const guildSlug = typeof character.guild?.slug === 'string' ? character.guild.slug.trim().toLowerCase() : null
    const normalizedClass = normalizeArmoryWowClass(character.class?.name) || fallback.wowClass
    const specInfo = resolveArmorySpecs(normalizedClass, character.specs)

    const gear: Partial<Record<CombatSlotKey, ParsedArmoryGearItem>> = {}
    const seenSetEffects = new Set<string>()
    const activeSetBonuses: StoredReadinessSnapshot['activeSetBonuses'] = []

    for (const [slotKey, rawItem] of Object.entries(character.gear || {})) {
      if (!rawItem || !VALID_COMBAT_SLOTS.has(slotKey)) continue
      const slot = slotKey as CombatSlotKey

      const permanentEnchants: string[] = []
      const temporaryEnchants: string[] = []
      for (const enc of rawItem.enchantments || []) {
        const label = (enc.display_string || enc.source_item?.name || '').trim()
        if (!label) continue
        if (isTemporaryEnchant(enc)) temporaryEnchants.push(label)
        else permanentEnchants.push(label)
      }

      const iconUrl =
        rawItem.media?.content?.assets?.find((a) => a.key === 'icon')?.value || null
      const itemLevel =
        typeof rawItem.level === 'number'
          ? rawItem.level
          : typeof rawItem.level?.value === 'number'
            ? rawItem.level.value
            : null
      const reqLevel =
        typeof rawItem.requirements?.level?.value === 'number' ? rawItem.requirements.level.value : null

      gear[slot] = {
        slot,
        id: typeof rawItem.id === 'number' ? rawItem.id : 0,
        name: typeof rawItem.name === 'string' ? rawItem.name : 'Bilinmeyen Eşya',
        quality: normalizeGearQuality(rawItem.quality?.type),
        iconUrl,
        reqLevel,
        itemLevel,
        inventoryType: rawItem.inventory_type?.type || null,
        armor: typeof rawItem.armor?.value === 'number' ? rawItem.armor.value : 0,
        weaponDps: typeof rawItem.weapon?.dps?.value === 'number' ? Math.round(rawItem.weapon.dps.value * 10) / 10 : null,
        hasSpecialEffect: Boolean(
          (rawItem.spells || []).some((sp) => typeof sp?.description === 'string' && sp.description.trim().length > 0),
        ),
        permanentEnchants,
        temporaryEnchants,
        stats: parseRawItemStats(rawItem),
      }

      // Active set bonuses (deduplicated per set + text)
      if (rawItem.set?.effects && Array.isArray(rawItem.set.effects)) {
        const setName = rawItem.set.item_set?.name || 'Set'
        const setId = rawItem.set.item_set?.id || setName
        for (const eff of rawItem.set.effects) {
          if (!eff?.is_active || !eff.display_string) continue
          const dedupeKey = `${setId}:${eff.display_string}`
          if (seenSetEffects.has(dedupeKey)) continue
          seenSetEffects.add(dedupeKey)
          const bonusStats: GearItemStats = {}
          parseStaticBonusTextIntoStats(eff.display_string, bonusStats, false)
          activeSetBonuses.push({ setName, text: eff.display_string, stats: bonusStats })
        }
      }
    }

    const displayName =
      character.name && character.surname
        ? formatCharacterFullName(character.name, character.surname)
        : formatCharacterFullName(fallback.firstName, fallback.lastName)

    const talents: NonNullable<StoredReadinessSnapshot['talents']> = []
    for (const tree of character.specs || []) {
      if (!tree || tree.active === false || !Array.isArray(tree.talents)) continue
      const treeName = (tree.name || '').trim()
      for (const t of tree.talents) {
        const rank = typeof t?.rank === 'number' ? t.rank : 0
        const tName = typeof t?.name === 'string' ? t.name.trim() : ''
        if (rank <= 0 || !tName) continue
        const desc = typeof t?.description === 'string' && t.description.trim()
          ? t.description.trim().slice(0, 260)
          : undefined
        talents.push({ tree: treeName, name: tName, rank, description: desc })
      }
    }

    return {
      slug,
      characterName: displayName,
      wowClass: normalizedClass,
      level: typeof character.level === 'number' ? character.level : null,
      avatarUrl: media.avatar?.url || character.avatar?.url || media['avatar-sd']?.url || null,
      armoryUrl,
      armoryActiveSpec: specInfo.activeSpec,
      armoryOffSpec: specInfo.offSpec,
      armoryLastUpdated: typeof character.lastUpdatedTimestamp === 'number' ? character.lastUpdatedTimestamp : null,
      scannedAt: new Date().toISOString(),
      found: true,
      inTurxGuild: isTurxGuildMatch(guildName, guildSlug),
      gear,
      activeSetBonuses,
      talents,
      statSummary: extractStatSummary(character.stats),
    }
  } catch {
    return null
  }
}

export async function loadArmoryReadinessProfile(
  firstName: string,
  lastName: string,
  wowClass: WowClass,
): Promise<StoredReadinessSnapshot> {
  const slug = foreverArmorySlug(firstName, lastName)
  const armoryUrl = foreverArmoryUrl(firstName, lastName)
  const empty: StoredReadinessSnapshot = {
    slug,
    characterName: `${firstName.trim()} ${lastName.trim()}`.trim(),
    wowClass,
    level: null,
    avatarUrl: null,
    armoryUrl,
    armoryActiveSpec: null,
    armoryOffSpec: null,
    armoryLastUpdated: null,
    scannedAt: new Date().toISOString(),
    found: false,
    inTurxGuild: false,
    gear: {},
    activeSetBonuses: [],
    talents: [],
    statSummary: {
      health: null,
      mana: null,
      strength: null,
      agility: null,
      intellect: null,
      stamina: null,
      spirit: null,
      attackPower: null,
      spellPower: null,
      armor: null,
      critPercent: null,
      critRating: null,
      hastePercent: null,
      hasteRating: null,
      dodgePercent: null,
      parryPercent: null,
      blockPercent: null,
      manaRegen: null,
    },
  }

  if (!firstName.trim() || !lastName.trim()) return empty
  try {
    const { html } = await fetchArmoryPage(armoryUrl, true)
    if (!html) return empty
    const parsed = parseForeverCharacterReadiness(html, { firstName, lastName, wowClass })
    return parsed || empty
  } catch {
    return empty
  }
}

export async function loadArmoryReadinessProfilesBatch(
  targets: Array<{ username: string; firstName: string; lastName: string; wowClass: WowClass }>,
  concurrency = 5,
): Promise<Map<string, StoredReadinessSnapshot>> {
  const results = new Map<string, StoredReadinessSnapshot>()
  let cursor = 0

  async function worker() {
    while (cursor < targets.length) {
      const idx = cursor
      cursor += 1
      const t = targets[idx]
      const snap = await loadArmoryReadinessProfile(t.firstName, t.lastName, t.wowClass)
      results.set(t.username.toLowerCase(), snap)
    }
  }

  const workers = Math.min(concurrency, Math.max(1, targets.length))
  await Promise.all(Array.from({ length: workers }, () => worker()))
  return results
}
