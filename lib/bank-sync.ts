import { BANK_ITEMS } from '@/lib/guild-data'

export type BankItemCategory = 'Potions' | 'Gems' | 'Enchants' | 'Other'

export type StoredBankTab = {
  index: number
  name: string
  icon?: string
  itemCount: number
  slotCount: number
}

export type StoredBankItemTabQty = {
  tabIndex: number
  tabName: string
  qty: number
}

export type StoredBankItem = {
  itemId: number
  name: string
  qty: number
  quality: number
  category: BankItemCategory
  itemType?: string
  itemSubType?: string
  icon?: string
  tabs: StoredBankItemTabQty[]
}

export type StoredBankLogEntry = {
  id: string
  type: 'deposit' | 'withdraw' | 'move' | 'money_deposit' | 'money_withdraw' | 'repair'
  player: string
  itemName?: string
  count?: number
  amountCopper?: number
  tabName?: string
  ageText?: string
  approxAt?: string
}

export type BankContributorSummary = {
  player: string
  depositEvents: number
  totalItems: number
  totalCopper: number
  score: number
  topItems: { name: string; qty: number }[]
  lastContributionAt?: string
}

export type StoredBankSnapshot = {
  guildName: string
  realm: string
  scannedBy: string
  scannedAt: string
  source: 'guild_bank' | 'bank_alt' | 'baganator'
  moneyCopper: number
  tabs: StoredBankTab[]
  items: StoredBankItem[]
  recentLogs: StoredBankLogEntry[]
}

const KNOWN_CATEGORY_BY_NAME = new Map<string, BankItemCategory>(
  BANK_ITEMS.map((item) => [item.name.toLowerCase(), item.category as BankItemCategory]),
)

export function classifyBankItem(input: {
  name: string
  itemType?: string
  itemSubType?: string
  classId?: number
  subClassId?: number
}): BankItemCategory {
  const nameLower = (input.name || '').trim().toLowerCase()
  const known = KNOWN_CATEGORY_BY_NAME.get(nameLower)
  if (known) return known

  const itemType = (input.itemType || '').toLowerCase()
  const itemSubType = (input.itemSubType || '').toLowerCase()

  // Enchants / Formulas / Librams / Arcanums / Enchanting mats
  if (
    itemSubType.includes('enchant') ||
    nameLower.startsWith('enchant ') ||
    nameLower.startsWith('formula:') ||
    nameLower.includes('arcanum of') ||
    nameLower.includes('libram of') ||
    /\b(illusion dust|dream dust|vision dust|soul dust|strange dust|planar essence|eternal essence|mystic essence|nether essence|astral essence|magic essence|brilliant shard|radiant shard|glowing shard|glimmering shard|nexus crystal|void crystal|righteous orb)\b/i.test(
      nameLower,
    )
  ) {
    return 'Enchants'
  }

  // Potions / Flasks / Elixirs / Consumables / Buff Food / Oils / Runes
  if (
    input.classId === 0 ||
    itemType.includes('consumable') ||
    itemSubType.includes('potion') ||
    itemSubType.includes('elixir') ||
    itemSubType.includes('flask') ||
    itemSubType.includes('food') ||
    itemSubType.includes('bandage') ||
    itemSubType.includes('scroll') ||
    /\b(potion|elixir|flask|mana oil|wizard oil|frost oil|shadow oil|sharpening stone|weightstone|juju|rumsey|whipper root|night dragon|thistle tea|dark rune|demonic rune|free action|living action|restorative|lips|sapper|dynamite|bandage|dumplings|nightfin|squid|dirge|sunfruit|blessed sunfruit|firewater|zanza|scroll of)\b/i.test(
      nameLower,
    )
  ) {
    return 'Potions'
  }

  // Gems & Trade Goods / Crafting Mats (Herbs, Ores, Bars, Cloth, Leather, Elementals)
  if (
    input.classId === 3 ||
    input.classId === 7 ||
    input.classId === 5 ||
    itemType.includes('trade') ||
    itemType.includes('gem') ||
    itemType.includes('reagent') ||
    itemSubType.includes('metal') ||
    itemSubType.includes('herb') ||
    itemSubType.includes('cloth') ||
    itemSubType.includes('leather') ||
    itemSubType.includes('elemental') ||
    itemSubType.includes('jewel') ||
    /\b(bar|ore|stone|shard|essence|dust|crystal|lotus|emerald|ruby|sapphire|diamond|opal|aquamarine|citrine|jade|topaz|leather|hide|cloth|silk|wool|linen|mageweave|runecloth|felcloth|mooncloth|scale|pearl|venom|sac|heart of|eye of|core leather|fiery core|lava core|dark iron|thorium|mithril|arcanite|dreamfoil|plaguebloom|mountain silversage|gromsblood|icecap|black lotus|fadeleaf|blindweed|sungrass|ghost mushroom|arthas|golden sansam|elemental fire|elemental earth|elemental water|elemental air|living essence|essence of)\b/i.test(
      nameLower,
    )
  ) {
    return 'Gems'
  }

  return 'Other'
}

export function normalizeIconSlug(raw: unknown): string | undefined {
  if (typeof raw !== 'string') return undefined
  const trimmed = raw.trim()
  if (!trimmed) return undefined
  const parts = trimmed.replace(/\\/g, '/').split('/')
  const last = (parts[parts.length - 1] || '')
    .replace(/\.(blp|tga|png|jpg|jpeg|webp)$/i, '')
    .toLowerCase()
  if (/^[a-z0-9_-]{2,80}$/.test(last)) return last
  return undefined
}

export function splitCopper(copper: number): { gold: number; silver: number; copper: number } {
  const safe = Math.max(0, Math.floor(Number.isFinite(copper) ? copper : 0))
  const gold = Math.floor(safe / 10000)
  const silver = Math.floor((safe % 10000) / 100)
  const remCopper = safe % 100
  return { gold, silver, copper: remCopper }
}

export function formatCopperText(copper: number): string {
  const { gold, silver, copper: c } = splitCopper(copper)
  const parts: string[] = []
  if (gold > 0) parts.push(`${gold.toLocaleString('tr-TR')}g`)
  if (silver > 0 || gold > 0) parts.push(`${silver}s`)
  parts.push(`${c}c`)
  return parts.join(' ')
}

// ---------------------------------------------------------------------------
// Minimal, battle-tested Lua SavedVariables parser (handles WoW -- [1] comments,
// nested tables, string/numeric/ident keys, escaped strings, booleans, nil)
// ---------------------------------------------------------------------------

type LuaValue = string | number | boolean | null | LuaTable
type LuaTable = {
  entries: Map<string | number, LuaValue>
  array: LuaValue[]
}

function isLuaTable(val: LuaValue | undefined): val is LuaTable {
  return Boolean(val && typeof val === 'object' && 'entries' in val && 'array' in val)
}

function luaGet(tbl: LuaTable | undefined, key: string | number): LuaValue | undefined {
  if (!tbl) return undefined
  if (tbl.entries.has(key)) return tbl.entries.get(key)
  if (typeof key === 'number' && key >= 1 && key <= tbl.array.length) {
    return tbl.array[key - 1]
  }
  return undefined
}

function luaIterableValues(tbl: LuaTable): Array<[string | number, LuaValue]> {
  const out: Array<[string | number, LuaValue]> = []
  for (let i = 0; i < tbl.array.length; i++) {
    out.push([i + 1, tbl.array[i]])
  }
  for (const [k, v] of tbl.entries.entries()) {
    out.push([k, v])
  }
  return out
}

function parseLuaValueAt(src: string, startPos = 0): { value: LuaValue; pos: number } {
  let pos = startPos
  const len = src.length

  function skipWsAndComments() {
    while (pos < len) {
      const ch = src.charCodeAt(pos)
      // space, tab, CR, LF
      if (ch === 32 || ch === 9 || ch === 13 || ch === 10) {
        pos++
        continue
      }
      // -- comment
      if (ch === 45 && src.charCodeAt(pos + 1) === 45) {
        pos += 2
        if (src.charCodeAt(pos) === 91 && src.charCodeAt(pos + 1) === 91) {
          const closeIdx = src.indexOf(']]', pos + 2)
          pos = closeIdx === -1 ? len : closeIdx + 2
        } else {
          while (pos < len && src.charCodeAt(pos) !== 10) pos++
        }
        continue
      }
      break
    }
  }

  function parseString(): string {
    const quote = src.charCodeAt(pos)
    pos++ // skip opening quote
    let out = ''
    while (pos < len) {
      const ch = src.charCodeAt(pos)
      if (ch === quote) {
        pos++
        return out
      }
      if (ch === 92) {
        // backslash escape
        pos++
        if (pos >= len) break
        const next = src[pos]
        if (next === 'n') {
          out += '\n'
          pos++
        } else if (next === 'r') {
          out += '\r'
          pos++
        } else if (next === 't') {
          out += '\t'
          pos++
        } else if (next === '\\' || next === '"' || next === "'") {
          out += next
          pos++
        } else if (next >= '0' && next <= '9') {
          let digits = next
          pos++
          if (pos < len && src[pos] >= '0' && src[pos] <= '9') {
            digits += src[pos]
            pos++
          }
          if (pos < len && src[pos] >= '0' && src[pos] <= '9') {
            digits += src[pos]
            pos++
          }
          out += String.fromCharCode(parseInt(digits, 10))
        } else {
          out += next
          pos++
        }
        continue
      }
      out += src[pos]
      pos++
    }
    return out
  }

  function parseNumber(): number {
    const start = pos
    if (src[pos] === '-' || src[pos] === '+') pos++
    while (pos < len && /[0-9.eE+-]/.test(src[pos])) {
      if ((src[pos] === '+' || src[pos] === '-') && src[pos - 1] !== 'e' && src[pos - 1] !== 'E') break
      pos++
    }
    const num = Number(src.slice(start, pos))
    return Number.isFinite(num) ? num : 0
  }

  function parseIdentifier(): string {
    const start = pos
    while (pos < len && /[A-Za-z0-9_]/.test(src[pos])) pos++
    return src.slice(start, pos)
  }

  function parseTable(): LuaTable {
    pos++ // skip '{'
    const entries = new Map<string | number, LuaValue>()
    const array: LuaValue[] = []

    while (pos < len) {
      skipWsAndComments()
      if (pos >= len) break
      if (src[pos] === '}') {
        pos++
        break
      }

      if (src[pos] === '[') {
        pos++ // skip '['
        skipWsAndComments()
        const keyVal = parseVal()
        skipWsAndComments()
        if (src[pos] === ']') pos++
        skipWsAndComments()
        if (src[pos] === '=') pos++
        skipWsAndComments()
        const val = parseVal()
        if (typeof keyVal === 'string' || typeof keyVal === 'number') {
          entries.set(keyVal, val)
        }
      } else {
        // Could be ident = value, or a positional array value
        const savedPos = pos
        if (/[A-Za-z_]/.test(src[pos])) {
          const ident = parseIdentifier()
          skipWsAndComments()
          if (src[pos] === '=') {
            pos++ // skip '='
            skipWsAndComments()
            const val = parseVal()
            entries.set(ident, val)
          } else {
            // Rewind — it was true/false/nil
            pos = savedPos
            array.push(parseVal())
          }
        } else {
          array.push(parseVal())
        }
      }

      skipWsAndComments()
      if (src[pos] === ',' || src[pos] === ';') {
        pos++
      }
    }

    return { entries, array }
  }

  function parseVal(): LuaValue {
    skipWsAndComments()
    if (pos >= len) return null
    const ch = src[pos]
    if (ch === '{') return parseTable()
    if (ch === '"' || ch === "'") return parseString()
    if (ch === '-' || (ch >= '0' && ch <= '9')) return parseNumber()
    const ident = parseIdentifier()
    if (ident === 'true') return true
    if (ident === 'false') return false
    if (ident === 'nil') return null
    return ident || null
  }

  const value = parseVal()
  return { value, pos }
}

/**
 * Extracts a brace-balanced Lua table starting at the first '{' after the matched prefix.
 * Fast even on multi-megabyte SavedVariables files because it skips unrelated sections.
 */
export function extractLuaNamedTable(rawLua: string, keyRegex: RegExp): string | null {
  const match = keyRegex.exec(rawLua)
  if (!match) return null
  const startBrace = rawLua.indexOf('{', match.index + match[0].length - 1)
  if (startBrace === -1) return null

  let depth = 0
  let inString: string | null = null
  let escaped = false

  for (let i = startBrace; i < rawLua.length; i++) {
    const ch = rawLua[i]
    if (inString) {
      if (escaped) {
        escaped = false
      } else if (ch === '\\') {
        escaped = true
      } else if (ch === inString) {
        inString = null
      }
      continue
    }

    if (ch === '"' || ch === "'") {
      inString = ch
      continue
    }

    if (ch === '-' && rawLua[i + 1] === '-') {
      const nl = rawLua.indexOf('\n', i + 2)
      if (nl === -1) break
      i = nl
      continue
    }

    if (ch === '{') {
      depth++
    } else if (ch === '}') {
      depth--
      if (depth === 0) {
        return rawLua.slice(startBrace, i + 1)
      }
    }
  }
  return null
}

const HEX_TO_QUALITY: Record<string, number> = {
  '9d9d9d': 0,
  ffffff: 1,
  '1eff00': 2,
  '0070dd': 3,
  a335ee: 4,
  ff8000: 5,
  e6cc80: 6,
}

function parseWowItemLink(link: string): { itemId: number; name: string; quality: number } {
  const idMatch = link.match(/item:(\d+)/)
  const nameMatch = link.match(/\[([^\]]+)\]/)
  const colorMatch = link.match(/\|cff([0-9a-fA-F]{6})/)
  const itemId = idMatch ? parseInt(idMatch[1], 10) : 0
  const name = nameMatch ? nameMatch[1].trim() : ''
  const quality = colorMatch ? (HEX_TO_QUALITY[colorMatch[1].toLowerCase()] ?? 1) : 1
  return { itemId, name, quality }
}

/**
 * Parses Baganator / Syndicator SavedVariables (SYNDICATOR_DATA.Guilds or BAGANATOR_DATA.Guilds)
 * into our unified RawSyncPayload format.
 */
function parseSyndicatorOrBaganatorGuilds(rawLua: string): RawSyncPayload | null {
  // Look for ["Guilds"] = { ... } (or Guilds = { ... }) inside Syndicator.lua / Baganator.lua
  const guildsTableStr = extractLuaNamedTable(rawLua, /(?:\["Guilds"\]|Guilds)\s*=\s*\{/)
  if (!guildsTableStr) return null

  const { value: guildsVal } = parseLuaValueAt(guildsTableStr, 0)
  if (!isLuaTable(guildsVal)) return null

  type CandidateGuild = {
    key: string
    guildName: string
    realm: string
    moneyCopper: number
    timestamp?: number
    tabs: RawSyncTab[]
    items: RawSyncItem[]
  }

  const candidates: CandidateGuild[] = []

  for (const [rawKey, guildVal] of luaIterableValues(guildsVal)) {
    if (!isLuaTable(guildVal)) continue
    const keyStr = String(rawKey)

    const detailsTbl = luaGet(guildVal, 'details')
    let guildName = ''
    let realm = ''

    if (isLuaTable(detailsTbl)) {
      const g = luaGet(detailsTbl, 'guild')
      const r = luaGet(detailsTbl, 'realm')
      if (typeof g === 'string' && g.trim()) guildName = g.trim()
      if (typeof r === 'string' && r.trim()) realm = r.trim()
    }

    if (!guildName) {
      // Keys look like "TURX-Realm" or "Realm - TURX" or "TURX"
      const dashParts = keyStr.split(/\s*-\s*/).filter(Boolean)
      if (dashParts.length >= 2) {
        const turxPart = dashParts.find((p) => p.toLowerCase().includes('turx'))
        if (turxPart) {
          guildName = turxPart
          realm = dashParts.find((p) => p !== turxPart) || 'WoW: Forever'
        } else {
          guildName = dashParts[0]
          realm = dashParts.slice(1).join(' - ')
        }
      } else {
        guildName = keyStr
        realm = 'WoW: Forever'
      }
    }

    const rawMoney = luaGet(guildVal, 'money')
    const moneyCopper = typeof rawMoney === 'number' ? Math.max(0, Math.floor(rawMoney)) : 0

    const rawTs = luaGet(guildVal, 'timestamp') ?? luaGet(guildVal, 'lastOpen')
    const timestamp = typeof rawTs === 'number' && rawTs > 1_000_000_000 ? rawTs : undefined

    const bankTbl = luaGet(guildVal, 'bank') ?? luaGet(guildVal, 'tabs')
    const tabs: RawSyncTab[] = []
    const items: RawSyncItem[] = []

    if (isLuaTable(bankTbl)) {
      const tabEntries = luaIterableValues(bankTbl)
      for (let i = 0; i < tabEntries.length; i++) {
        const [tabKey, tabVal] = tabEntries[i]
        if (!isLuaTable(tabVal)) continue
        const tabIndex = typeof tabKey === 'number' ? tabKey : i + 1
        const rawTabName = luaGet(tabVal, 'name')
        const tabName =
          typeof rawTabName === 'string' && rawTabName.trim() ? rawTabName.trim() : `Sekme ${tabIndex}`
        const rawTabIcon = luaGet(tabVal, 'iconTexture') ?? luaGet(tabVal, 'icon')
        const tabIcon = typeof rawTabIcon === 'string' ? rawTabIcon : undefined

        let tabItemTotal = 0
        let tabSlotsUsed = 0

        const slotsTbl = luaGet(tabVal, 'slots')
        if (isLuaTable(slotsTbl)) {
          for (const [, slotVal] of luaIterableValues(slotsTbl)) {
            if (!isLuaTable(slotVal)) continue
            const rawLink = luaGet(slotVal, 'itemLink') ?? luaGet(slotVal, 'link')
            const rawId = luaGet(slotVal, 'itemID') ?? luaGet(slotVal, 'id')
            const rawCount = luaGet(slotVal, 'itemCount') ?? luaGet(slotVal, 'count')
            const rawQuality = luaGet(slotVal, 'quality')
            const rawIcon = luaGet(slotVal, 'iconTexture') ?? luaGet(slotVal, 'icon')
            const rawName = luaGet(slotVal, 'itemName') ?? luaGet(slotVal, 'name')

            const parsedLink = typeof rawLink === 'string' ? parseWowItemLink(rawLink) : { itemId: 0, name: '', quality: 1 }
            const itemId = typeof rawId === 'number' && rawId > 0 ? Math.floor(rawId) : parsedLink.itemId
            const name =
              (typeof rawName === 'string' && rawName.trim()) ||
              parsedLink.name ||
              (itemId > 0 ? `Item #${itemId}` : '')

            if (!name) continue

            const qty = typeof rawCount === 'number' && rawCount > 0 ? Math.floor(rawCount) : 1
            const quality =
              typeof rawQuality === 'number' && rawQuality >= 0 ? Math.floor(rawQuality) : parsedLink.quality

            tabSlotsUsed += 1
            tabItemTotal += qty
            items.push({
              itemId,
              name,
              qty,
              quality,
              icon: typeof rawIcon === 'string' ? rawIcon : undefined,
              tabIndex,
              tabName,
            })
          }
        }

        tabs.push({
          index: tabIndex,
          name: tabName,
          icon: tabIcon,
          itemCount: tabItemTotal,
          slotCount: tabSlotsUsed,
        })
      }
    }

    candidates.push({
      key: keyStr,
      guildName,
      realm: realm || 'WoW: Forever',
      moneyCopper,
      timestamp,
      tabs,
      items,
    })
  }

  if (candidates.length === 0) return null

  // Prefer TURX guild first; otherwise the guild with most items / gold
  const preferred =
    candidates.find((c) => c.guildName.toLowerCase().includes('turx') || c.key.toLowerCase().includes('turx')) ||
    [...candidates].sort((a, b) => b.items.length - a.items.length || b.moneyCopper - a.moneyCopper)[0]

  return {
    guildName: preferred.guildName,
    realm: preferred.realm,
    scannedBy: 'Baganator (Otomatik)',
    timestamp: preferred.timestamp,
    source: 'baganator',
    moneyCopper: preferred.moneyCopper,
    tabs: preferred.tabs,
    items: preferred.items,
    recentLogs: [],
  }
}

type RawSyncItem = {
  itemId?: unknown
  id?: unknown
  name?: unknown
  count?: unknown
  qty?: unknown
  quality?: unknown
  itemType?: unknown
  itemSubType?: unknown
  classId?: unknown
  subClassId?: unknown
  icon?: unknown
  tabIndex?: unknown
  tabName?: unknown
  tabs?: unknown
}

type RawSyncTab = {
  index?: unknown
  name?: unknown
  icon?: unknown
  itemCount?: unknown
  slotCount?: unknown
}

type RawSyncLog = {
  type?: unknown
  player?: unknown
  itemName?: unknown
  count?: unknown
  amountCopper?: unknown
  tabName?: unknown
  ageText?: unknown
  approxTs?: unknown
  approxAt?: unknown
}

type RawSyncPayload = {
  guildName?: unknown
  realm?: unknown
  scannedBy?: unknown
  scannedAt?: unknown
  timestamp?: unknown
  source?: unknown
  moneyCopper?: unknown
  money?: unknown
  tabs?: unknown
  items?: unknown
  recentLogs?: unknown
  logs?: unknown
}

/**
 * Extracts a bank snapshot payload from any supported format:
 * 1) Already-parsed JSON object
 * 2) Raw JSON string
 * 3) Baganator / Syndicator SavedVariables (Syndicator.lua or Baganator.lua -> Guilds table)
 * 4) TURXBankSync.lua SavedVariables (payloadB64 / payloadJson)
 * 5) Direct Base64 string
 */
export function extractBankSyncPayload(input: unknown): RawSyncPayload {
  if (input && typeof input === 'object' && !Array.isArray(input)) {
    const obj = input as Record<string, unknown>
    if (typeof obj.rawLua === 'string') {
      const extracted = extractBankSyncPayload(obj.rawLua)
      if (typeof obj.scannedBy === 'string' && obj.scannedBy.trim()) {
        extracted.scannedBy = obj.scannedBy.trim()
      }
      return extracted
    }
    if (typeof obj.payloadB64 === 'string') {
      const decoded = Buffer.from(obj.payloadB64.trim(), 'base64').toString('utf8')
      return JSON.parse(decoded) as RawSyncPayload
    }
    if (typeof obj.payloadJson === 'string') {
      return JSON.parse(obj.payloadJson) as RawSyncPayload
    }
    return obj as RawSyncPayload
  }

  if (typeof input === 'string') {
    const trimmed = input.trim()
    if (!trimmed) throw new Error('Boş veri gönderildi.')

    // 1) Direct JSON string
    if (trimmed.startsWith('{')) {
      return JSON.parse(trimmed) as RawSyncPayload
    }

    // 2) TURXBankSync.lua — prefer base64 field
    const b64Match = trimmed.match(/\["payloadB64"\]\s*=\s*"([A-Za-z0-9+/=\s]+)"/)
    if (b64Match?.[1]) {
      const cleanB64 = b64Match[1].replace(/\s+/g, '')
      const decoded = Buffer.from(cleanB64, 'base64').toString('utf8')
      return JSON.parse(decoded) as RawSyncPayload
    }

    // 3) TURXBankSync.lua — escaped JSON string
    const jsonMatch = trimmed.match(/\["payloadJson"\]\s*=\s*"((?:\\.|[^"\\])*)"/)
    if (jsonMatch?.[1]) {
      const unescaped = jsonMatch[1]
        .replace(/\\"/g, '"')
        .replace(/\\\\/g, '\\')
        .replace(/\\n/g, '\n')
        .replace(/\\r/g, '\r')
        .replace(/\\t/g, '\t')
      return JSON.parse(unescaped) as RawSyncPayload
    }

    // 4) Baganator / Syndicator SavedVariables (Syndicator.lua / Baganator.lua)
    const baganatorPayload = parseSyndicatorOrBaganatorGuilds(trimmed)
    if (baganatorPayload) {
      return baganatorPayload
    }

    // 5) Direct Base64 string (e.g., pasted from /turxbank)
    if (/^[A-Za-z0-9+/=\s]{20,}$/.test(trimmed)) {
      const decoded = Buffer.from(trimmed.replace(/\s+/g, ''), 'base64').toString('utf8')
      if (decoded.trim().startsWith('{')) {
        return JSON.parse(decoded) as RawSyncPayload
      }
    }
  }

  throw new Error(
    'Geçerli Guild Bank verisi bulunamadı. Syndicator.lua (Baganator), TURXBankSync.lua veya JSON verisi bekleniyor.',
  )
}

export function normalizeBankSnapshot(
  rawInput: unknown,
  fallbackScannedBy = 'Baganator (Otomatik)',
): StoredBankSnapshot {
  const raw = extractBankSyncPayload(rawInput)

  const guildName =
    typeof raw.guildName === 'string' && raw.guildName.trim() ? raw.guildName.trim().slice(0, 80) : 'TURX'
  const realm =
    typeof raw.realm === 'string' && raw.realm.trim() ? raw.realm.trim().slice(0, 80) : 'WoW: Forever'
  const scannedBy =
    typeof raw.scannedBy === 'string' && raw.scannedBy.trim()
      ? raw.scannedBy.trim().slice(0, 60)
      : fallbackScannedBy

  let scannedAt = new Date().toISOString()
  if (typeof raw.scannedAt === 'string' && !Number.isNaN(Date.parse(raw.scannedAt))) {
    scannedAt = new Date(raw.scannedAt).toISOString()
  } else if (typeof raw.timestamp === 'number' && Number.isFinite(raw.timestamp) && raw.timestamp > 1_000_000_000) {
    const ms = raw.timestamp > 10_000_000_000 ? raw.timestamp : raw.timestamp * 1000
    scannedAt = new Date(ms).toISOString()
  }

  const source: StoredBankSnapshot['source'] =
    raw.source === 'bank_alt' ? 'bank_alt' : raw.source === 'baganator' ? 'baganator' : 'guild_bank'

  const rawMoney = raw.moneyCopper ?? raw.money ?? 0
  const moneyCopper = Math.max(0, Math.floor(Number(rawMoney) || 0))

  // Normalize tabs
  const rawTabs = Array.isArray(raw.tabs) ? (raw.tabs as RawSyncTab[]) : []
  const tabMap = new Map<number, StoredBankTab>()
  for (let i = 0; i < rawTabs.length; i++) {
    const t = rawTabs[i]
    if (!t || typeof t !== 'object') continue
    const idx = Math.max(1, Math.floor(Number(t.index) || i + 1))
    const name =
      typeof t.name === 'string' && t.name.trim() ? t.name.trim().slice(0, 50) : `Sekme ${idx}`
    tabMap.set(idx, {
      index: idx,
      name,
      icon: normalizeIconSlug(t.icon),
      itemCount: Math.max(0, Math.floor(Number(t.itemCount) || 0)),
      slotCount: Math.max(0, Math.floor(Number(t.slotCount) || 0)),
    })
  }

  // Normalize & aggregate items by itemId (or name if itemId missing)
  const rawItems = Array.isArray(raw.items) ? (raw.items as RawSyncItem[]) : []
  const itemAgg = new Map<
    string,
    {
      itemId: number
      name: string
      qty: number
      quality: number
      category: BankItemCategory
      itemType?: string
      itemSubType?: string
      icon?: string
      tabCounts: Map<number, { tabIndex: number; tabName: string; qty: number }>
    }
  >()

  for (const entry of rawItems) {
    if (!entry || typeof entry !== 'object') continue
    const name = typeof entry.name === 'string' ? entry.name.trim().slice(0, 120) : ''
    if (!name) continue

    const itemId = Math.max(0, Math.floor(Number(entry.itemId ?? entry.id) || 0))
    const qty = Math.max(1, Math.floor(Number(entry.qty ?? entry.count) || 1))
    const quality = Math.min(7, Math.max(0, Math.floor(Number(entry.quality) || 1)))
    const itemType = typeof entry.itemType === 'string' ? entry.itemType.trim().slice(0, 50) : undefined
    const itemSubType = typeof entry.itemSubType === 'string' ? entry.itemSubType.trim().slice(0, 50) : undefined
    const classId = typeof entry.classId === 'number' ? entry.classId : undefined
    const subClassId = typeof entry.subClassId === 'number' ? entry.subClassId : undefined
    const icon = normalizeIconSlug(entry.icon)

    const key = itemId > 0 ? `id:${itemId}` : `name:${name.toLowerCase()}`
    let acc = itemAgg.get(key)
    if (!acc) {
      acc = {
        itemId,
        name,
        qty: 0,
        quality,
        category: classifyBankItem({ name, itemType, itemSubType, classId, subClassId }),
        itemType,
        itemSubType,
        icon,
        tabCounts: new Map(),
      }
      itemAgg.set(key, acc)
    }

    acc.qty += qty
    if (!acc.icon && icon) acc.icon = icon
    if (!acc.itemType && itemType) acc.itemType = itemType
    if (!acc.itemSubType && itemSubType) acc.itemSubType = itemSubType
    if (quality > acc.quality) acc.quality = quality

    if (Array.isArray(entry.tabs) && entry.tabs.length > 0) {
      for (const tb of entry.tabs as Array<{ tabIndex?: unknown; tabName?: unknown; qty?: unknown }>) {
        if (!tb || typeof tb !== 'object') continue
        const tIdx = Math.max(1, Math.floor(Number(tb.tabIndex) || 1))
        const tName =
          typeof tb.tabName === 'string' && tb.tabName.trim()
            ? tb.tabName.trim().slice(0, 50)
            : tabMap.get(tIdx)?.name || `Sekme ${tIdx}`
        const tQty = Math.max(1, Math.floor(Number(tb.qty) || qty))
        const prev = acc.tabCounts.get(tIdx)
        if (prev) prev.qty += tQty
        else acc.tabCounts.set(tIdx, { tabIndex: tIdx, tabName: tName, qty: tQty })
      }
    } else {
      const tIdx = Math.max(1, Math.floor(Number(entry.tabIndex) || 1))
      const tName =
        typeof entry.tabName === 'string' && entry.tabName.trim()
          ? entry.tabName.trim().slice(0, 50)
          : tabMap.get(tIdx)?.name || `Sekme ${tIdx}`
      const prev = acc.tabCounts.get(tIdx)
      if (prev) prev.qty += qty
      else acc.tabCounts.set(tIdx, { tabIndex: tIdx, tabName: tName, qty })

      if (!tabMap.has(tIdx)) {
        tabMap.set(tIdx, { index: tIdx, name: tName, itemCount: 0, slotCount: 0 })
      }
    }
  }

  const items: StoredBankItem[] = [...itemAgg.values()]
    .map((item) => ({
      itemId: item.itemId,
      name: item.name,
      qty: item.qty,
      quality: item.quality,
      category: item.category,
      itemType: item.itemType,
      itemSubType: item.itemSubType,
      icon: item.icon,
      tabs: [...item.tabCounts.values()].sort((a, b) => a.tabIndex - b.tabIndex),
    }))
    .sort((a, b) => b.quality - a.quality || b.qty - a.qty || a.name.localeCompare(b.name))
    .slice(0, 1200)

  const tabs = [...tabMap.values()].sort((a, b) => a.index - b.index)
  for (const tab of tabs) {
    if (tab.itemCount === 0) {
      let total = 0
      let unique = 0
      for (const it of items) {
        const match = it.tabs.find((x) => x.tabIndex === tab.index)
        if (match) {
          total += match.qty
          unique += 1
        }
      }
      tab.itemCount = total
      if (tab.slotCount === 0) tab.slotCount = unique
    }
  }

  const rawLogs = Array.isArray(raw.recentLogs)
    ? (raw.recentLogs as RawSyncLog[])
    : Array.isArray(raw.logs)
      ? (raw.logs as RawSyncLog[])
      : []

  const allowedTypes = new Set([
    'deposit',
    'withdraw',
    'move',
    'money_deposit',
    'money_withdraw',
    'repair',
  ])

  const recentLogs: StoredBankLogEntry[] = rawLogs
    .slice(0, 250)
    .map((entry, idx): StoredBankLogEntry | null => {
      if (!entry || typeof entry !== 'object') return null
      const typeStr = typeof entry.type === 'string' ? entry.type.toLowerCase() : 'deposit'
      const type = (allowedTypes.has(typeStr) ? typeStr : 'deposit') as StoredBankLogEntry['type']
      const player =
        typeof entry.player === 'string' && entry.player.trim()
          ? entry.player.trim().slice(0, 50)
          : 'Bilinmiyor'
      const itemName =
        typeof entry.itemName === 'string' && entry.itemName.trim()
          ? entry.itemName.trim().slice(0, 120)
          : undefined
      const count = entry.count !== undefined ? Math.max(0, Math.floor(Number(entry.count) || 0)) : undefined
      const amountCopper =
        entry.amountCopper !== undefined
          ? Math.max(0, Math.floor(Number(entry.amountCopper) || 0))
          : undefined
      const tabName =
        typeof entry.tabName === 'string' && entry.tabName.trim()
          ? entry.tabName.trim().slice(0, 50)
          : undefined
      const ageText =
        typeof entry.ageText === 'string' && entry.ageText.trim()
          ? entry.ageText.trim().slice(0, 40)
          : undefined

      let approxAt: string | undefined
      if (typeof entry.approxAt === 'string' && !Number.isNaN(Date.parse(entry.approxAt))) {
        approxAt = new Date(entry.approxAt).toISOString()
      } else if (typeof entry.approxTs === 'number' && Number.isFinite(entry.approxTs) && entry.approxTs > 1_000_000_000) {
        const ms = entry.approxTs > 10_000_000_000 ? entry.approxTs : entry.approxTs * 1000
        approxAt = new Date(ms).toISOString()
      } else {
        approxAt = scannedAt
      }

      const hourBucket = approxAt ? Math.floor(Date.parse(approxAt) / 3_600_000) : idx
      return {
        id: `gblog-${type}-${player.toLowerCase()}-${(itemName || '').toLowerCase()}-${count || 0}-${amountCopper || 0}-${hourBucket}`,
        type,
        player,
        itemName,
        count,
        amountCopper,
        tabName,
        ageText,
        approxAt,
      }
    })
    .filter((x): x is StoredBankLogEntry => x !== null)

  return {
    guildName,
    realm,
    scannedBy,
    scannedAt,
    source,
    moneyCopper,
    tabs,
    items,
    recentLogs,
  }
}

export function normalizeStoredBankSnapshot(raw: unknown): StoredBankSnapshot | null {
  if (!raw || typeof raw !== 'object') return null
  try {
    return normalizeBankSnapshot(raw)
  } catch {
    return null
  }
}

/**
 * Merges newly scanned Guild Bank logs into persistent store history while avoiding duplicates.
 * WoW reports relative ages with 1-hour precision, so entries matching the same
 * (type, player, itemName, count, amountCopper, tabName) within a 2.5-hour window are treated as identical.
 */
export function mergeBankHistory(
  existing: StoredBankLogEntry[] | undefined,
  incoming: StoredBankLogEntry[] | undefined,
  maxEntries = 500,
): StoredBankLogEntry[] {
  const result: StoredBankLogEntry[] = Array.isArray(existing) ? existing.map((e) => ({ ...e })) : []
  const incomingList = Array.isArray(incoming) ? incoming : []
  const DEDUP_WINDOW_MS = 2.5 * 60 * 60 * 1000

  for (const item of incomingList) {
    if (!item || !item.player) continue
    const itemTs = item.approxAt ? Date.parse(item.approxAt) : NaN

    const duplicateIdx = result.findIndex((prev) => {
      if (prev.type !== item.type) return false
      if (prev.player.toLowerCase() !== item.player.toLowerCase()) return false
      if ((prev.itemName || '').toLowerCase() !== (item.itemName || '').toLowerCase()) return false
      if ((prev.count || 0) !== (item.count || 0)) return false
      if ((prev.amountCopper || 0) !== (item.amountCopper || 0)) return false
      if ((prev.tabName || '').toLowerCase() !== (item.tabName || '').toLowerCase()) return false

      const prevTs = prev.approxAt ? Date.parse(prev.approxAt) : NaN
      if (Number.isFinite(itemTs) && Number.isFinite(prevTs)) {
        return Math.abs(itemTs - prevTs) <= DEDUP_WINDOW_MS
      }
      return prev.id === item.id
    })

    if (duplicateIdx === -1) {
      result.push({ ...item })
    } else if (item.ageText) {
      // Keep fresher relative text while preserving original approxAt
      result[duplicateIdx].ageText = item.ageText
    }
  }

  result.sort((a, b) => {
    const ta = a.approxAt ? Date.parse(a.approxAt) : 0
    const tb = b.approxAt ? Date.parse(b.approxAt) : 0
    return tb - ta
  })

  return result.slice(0, maxEntries)
}

function normalizePlayerMatchKeys(raw: string): string[] {
  const cleaned = (raw || '').trim().toLowerCase()
  if (!cleaned) return []
  const withoutRealm = cleaned.split('-')[0].trim()
  const firstWord = withoutRealm.split(/\s+/)[0].trim()
  const compact = withoutRealm.replace(/\s+/g, '')
  return [...new Set([cleaned, withoutRealm, firstWord, compact].filter(Boolean))]
}

/**
 * Aggregates Guild Bank deposits (items + gold) to rank top contributors.
 * Supports excluding staff (GM & Officers) characters so recognition stays focused on guild members.
 */
export function computeBankContributors(
  history: StoredBankLogEntry[] | undefined,
  options?: { excludePlayers?: Iterable<string> },
): BankContributorSummary[] {
  if (!Array.isArray(history) || history.length === 0) return []

  const excluded = new Set<string>()
  if (options?.excludePlayers) {
    for (const raw of options.excludePlayers) {
      for (const k of normalizePlayerMatchKeys(raw)) {
        excluded.add(k)
      }
    }
  }

  const byPlayer = new Map<
    string,
    {
      player: string
      depositEvents: number
      totalItems: number
      totalCopper: number
      itemCounts: Map<string, number>
      lastContributionAt?: string
    }
  >()

  for (const entry of history) {
    if (entry.type !== 'deposit' && entry.type !== 'money_deposit') continue
    const rawName = (entry.player || '').trim()
    if (!rawName || rawName === 'Bilinmiyor') continue

    const matchKeys = normalizePlayerMatchKeys(rawName)
    if (excluded.size > 0 && matchKeys.some((k) => excluded.has(k))) continue

    const key = rawName.toLowerCase()

    let acc = byPlayer.get(key)
    if (!acc) {
      acc = {
        player: rawName,
        depositEvents: 0,
        totalItems: 0,
        totalCopper: 0,
        itemCounts: new Map(),
      }
      byPlayer.set(key, acc)
    }

    acc.depositEvents += 1
    if (entry.type === 'deposit') {
      const qty = Math.max(1, entry.count || 1)
      acc.totalItems += qty
      if (entry.itemName) {
        acc.itemCounts.set(entry.itemName, (acc.itemCounts.get(entry.itemName) || 0) + qty)
      }
    } else if (entry.type === 'money_deposit') {
      acc.totalCopper += Math.max(0, entry.amountCopper || 0)
    }

    if (entry.approxAt && (!acc.lastContributionAt || entry.approxAt > acc.lastContributionAt)) {
      acc.lastContributionAt = entry.approxAt
    }
  }

  return [...byPlayer.values()]
    .map((acc) => {
      const gold = acc.totalCopper / 10000
      // Balanced contribution score: 10 pts per gold + 1 pt per item + 2 pts per deposit event
      const score = Math.round(gold * 10 + acc.totalItems + acc.depositEvents * 2)
      const topItems = [...acc.itemCounts.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, 3)
        .map(([name, qty]) => ({ name, qty }))
      return {
        player: acc.player,
        depositEvents: acc.depositEvents,
        totalItems: acc.totalItems,
        totalCopper: acc.totalCopper,
        score,
        topItems,
        lastContributionAt: acc.lastContributionAt,
      }
    })
    .sort((a, b) => b.score - a.score || b.totalCopper - a.totalCopper || b.totalItems - a.totalItems)
}
