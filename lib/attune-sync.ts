import { CLASS_COLORS, type WowClass } from '@/lib/guild-data'

export type AttuneGroupId = 'raid' | 'key' | 'misc'

export type AttuneCatalogItem = {
  id: string
  name: string
  short: string
  group: AttuneGroupId
  required?: boolean
  target?: number
  note: string
}

/**
 * WoW: Forever Alliance Attunement catalog derived from Attune addon (AttuneData.lua).
 * IDs match Attune_DB.toons[name].attuned keys directly.
 */
export const FOREVER_ATTUNE_CATALOG: AttuneCatalogItem[] = [
  // Raids
  {
    id: '40',
    name: "Onyxia's Lair",
    short: 'Onyxia',
    group: 'raid',
    required: true,
    target: 40,
    note: 'Drakefire Amulet (Phase 1’de attunement gerektiren tek raid. Barrow Deeps ve Hyjal Summit attunement gerektirmez.)',
  },
  {
    id: '50',
    name: 'Blackwing Lair',
    short: 'BWL',
    group: 'raid',
    target: 40,
    note: "Blackhand's Command — UBRS General Drakkisath sonrası Orb erişimi (İleri Faz).",
  },
  {
    id: '60',
    name: 'Naxxramas',
    short: 'Naxx',
    group: 'raid',
    target: 40,
    note: 'Argent Dawn itibarı (Honored / Revered / Exalted) + The Dread Citadel görevi.',
  },
  // Keys
  {
    id: '120',
    name: 'Blackrock Depths Key',
    short: 'BRD Key',
    group: 'key',
    note: 'Shadowforge Key — BRD kapıları ve Onyxia zinciri için kritik anahtar.',
  },
  {
    id: '150',
    name: 'Scholomance Key',
    short: 'Scholo Key',
    group: 'key',
    note: 'Skeleton Key — Scholomance giriş kapısını açar (grupta en az 1 kişi yeterli).',
  },
  {
    id: '154',
    name: 'Dalaran Sewer Key',
    short: 'Dalaran Key',
    group: 'key',
    note: 'WoW: Forever City of Dalaran zindan erişim anahtarı.',
  },
  {
    id: '159',
    name: 'Tome of Dalaran',
    short: 'Dalaran Boss',
    group: 'key',
    note: 'City of Dalaran özel bonus boss çağrı kitabı.',
  },
  {
    id: '125',
    name: 'Scarlet Key',
    short: 'SM Key',
    group: 'key',
    note: 'Scarlet Monastery Armory & Cathedral kapı anahtarı.',
  },
  // Misc
  {
    id: '80',
    name: 'Aqual Quintessence',
    short: 'Aqual Q.',
    group: 'misc',
    note: 'Hydraxian Waterlords zinciri — Molten Core rün söndürme hazırlığı.',
  },
  {
    id: '95',
    name: 'Cozy Sleeping Bag',
    short: 'Sleeping Bag',
    group: 'misc',
    note: 'Dinlenme XP bonusu veren özel keşif görev zinciri.',
  },
  {
    id: '100',
    name: 'Scepter of the Shifting Sands',
    short: 'AQ Scepter',
    group: 'misc',
    note: "Ahn'Qiraj kapı açılışı efsanevi görev zinciri.",
  },
]

export const TRACKED_ATTUNE_IDS = FOREVER_ATTUNE_CATALOG.map((item) => item.id)
export const TRACKED_ATTUNE_SET = new Set<string>(TRACKED_ATTUNE_IDS)

/**
 * Human-readable step labels for key chains (especially Onyxia Alliance ID 40 & BWL ID 50).
 */
export const ATTUNE_STEP_LABELS: Record<string, string> = {
  // Onyxia Alliance (ID 40)
  '40-10': 'Seviye 48 Ol',
  '40-20': 'Dragonkin Menace (Burning Steppes)',
  '40-30': 'The True Masters #1 (Burning Steppes)',
  '40-40': 'The True Masters #2 (Redridge)',
  '40-50': 'The True Masters #3 (Stormwind)',
  '40-60': 'The True Masters #4 (Stormwind)',
  '40-70': 'The True Masters #5 (Redridge)',
  '40-80': 'The True Masters #6 (Burning Steppes)',
  '40-90': 'Marshal Windsor (BRD)',
  '40-100': 'Abandoned Hope (BRD)',
  '40-110': 'A Crumpled Up Note (BRD Drop)',
  '40-120': 'A Crumpled Up Note Teslimi (BRD)',
  '40-130': 'A Shred of Hope (BRD)',
  '40-140': 'Golem Lord Argelmach (BRD)',
  '40-150': 'General Angerforge (BRD)',
  '40-160': "Marshal Windsor's Info #1 (BRD)",
  '40-170': "Marshal Windsor's Info #2 (BRD)",
  '40-175': 'A Shred of Hope Teslimi (BRD)',
  '40-180': 'Jail Break! (BRD Escort)',
  '40-190': 'Stormwind Rendezvous (Burning Steppes)',
  '40-200': 'Squire Rowe (Stormwind Kapısı)',
  '40-210': 'The Great Masquerade (Stormwind)',
  '40-220': "The Dragon's Eye (Stormwind)",
  '40-230': 'Haleh ile Görüş (Winterspring)',
  '40-240': 'Drakefire Amulet Görevini Al (Winterspring)',
  '40-250': 'General Drakkisath Kes (UBRS)',
  '40-260': 'Haleh’e Dön (Winterspring)',
  '40-265': 'Drakefire Amulet Teslimi (Winterspring)',
  '40-270': 'Tamamlandı (Attuned)',
  // BWL (ID 50)
  '50-10': 'Seviye 55 Ol',
  '50-20': 'Scarshield Quartermaster (BRM)',
  '50-30': "Blackhand's Command Drop (BRM)",
  '50-40': "Blackhand's Command Al",
  '50-50': 'General Drakkisath Kes (UBRS)',
  '50-60': "Drakkisath's Brand Tıkla (UBRS)",
  '50-65': "Blackhand's Command Teslimi",
  '50-70': 'Tamamlandı (Attuned)',
}

export type StoredAttuneCharacter = {
  name: string
  wowClass: WowClass | 'Unknown'
  level: number
  race?: string
  /** Map of Attune ID -> percentage (0..100) */
  attuned: Record<string, number>
  /** Human-readable next step labels per Attune ID (e.g. '40' -> 'General Drakkisath Kes (UBRS)') */
  nextSteps: Record<string, string>
  addonVersion?: string
}

export type StoredAttuneSnapshot = {
  guildName: string
  syncedAt: string
  syncedBy: string
  source: 'auto_sync' | 'manual_upload'
  fileModifiedAt?: string
  addonVersion?: string
  characters: StoredAttuneCharacter[]
}

const VALID_CLASSES = new Set<string>(Object.keys(CLASS_COLORS))

export function normalizeWowClassFromAttune(raw: unknown): WowClass | 'Unknown' {
  if (typeof raw !== 'string') return 'Unknown'
  const clean = raw.trim().toLowerCase()
  if (!clean) return 'Unknown'
  for (const cls of VALID_CLASSES) {
    if (cls.toLowerCase() === clean) return cls as WowClass
  }
  return 'Unknown'
}

/**
 * Lightweight, safe recursive Lua SavedVariables parser (no eval, bounded depth).
 */
function parseLuaTableAt(src: string, startPos: number): unknown {
  let pos = startPos
  let depth = 0
  const MAX_DEPTH = 16

  function skipWs() {
    while (pos < src.length) {
      const ch = src[pos]
      if (ch === ' ' || ch === '\t' || ch === '\r' || ch === '\n') {
        pos++
        continue
      }
      if (ch === '-' && src[pos + 1] === '-') {
        while (pos < src.length && src[pos] !== '\n') pos++
        continue
      }
      break
    }
  }

  function parseString(): string {
    const quote = src[pos++]
    let out = ''
    while (pos < src.length) {
      const ch = src[pos++]
      if (ch === quote) return out
      if (ch === '\\' && pos < src.length) {
        const next = src[pos++]
        if (next === 'n') out += '\n'
        else if (next === 'r') out += '\r'
        else if (next === 't') out += '\t'
        else if (next === '\\') out += '\\'
        else if (next === '"') out += '"'
        else if (next === "'") out += "'"
        else out += next
      } else {
        out += ch
      }
    }
    return out
  }

  function parseValue(): unknown {
    skipWs()
    if (pos >= src.length) return undefined
    const ch = src[pos]
    if (ch === '"' || ch === "'") return parseString()
    if (ch === '{') return parseTable()
    if (src.startsWith('true', pos) && !/[a-zA-Z0-9_]/.test(src[pos + 4] || '')) {
      pos += 4
      return true
    }
    if (src.startsWith('false', pos) && !/[a-zA-Z0-9_]/.test(src[pos + 5] || '')) {
      pos += 5
      return false
    }
    if (src.startsWith('nil', pos) && !/[a-zA-Z0-9_]/.test(src[pos + 3] || '')) {
      pos += 3
      return null
    }
    // Number
    const numMatch = src.slice(pos, pos + 40).match(/^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/)
    if (numMatch) {
      pos += numMatch[0].length
      return Number(numMatch[0])
    }
    // Fallback bare identifier
    const idMatch = src.slice(pos, pos + 64).match(/^[a-zA-Z_][a-zA-Z0-9_]*/)
    if (idMatch) {
      pos += idMatch[0].length
      return idMatch[0]
    }
    throw new Error(`Beklenmeyen Lua karakteri (konum ${pos})`)
  }

  function parseTable(): Record<string, unknown> {
    if (depth >= MAX_DEPTH) throw new Error('Lua tablo derinliği sınırı aşıldı.')
    depth++
    pos++ // skip {
    const obj: Record<string, unknown> = {}
    let arrIndex = 1
    while (pos < src.length) {
      skipWs()
      if (pos >= src.length) break
      if (src[pos] === '}') {
        pos++
        depth--
        return obj
      }
      if (src[pos] === '[') {
        pos++ // skip [
        skipWs()
        const key = parseValue()
        skipWs()
        if (src[pos] === ']') pos++
        skipWs()
        if (src[pos] === '=') pos++
        const val = parseValue()
        if (key !== undefined && key !== null) {
          obj[String(key)] = val
        }
      } else {
        // Check bare key = value or array element
        const bareKey = src.slice(pos, pos + 64).match(/^([a-zA-Z_][a-zA-Z0-9_]*)\s*=/)
        if (bareKey) {
          pos += bareKey[0].length
          obj[bareKey[1]] = parseValue()
        } else {
          obj[String(arrIndex++)] = parseValue()
        }
      }
      skipWs()
      if (src[pos] === ',' || src[pos] === ';') pos++
    }
    depth--
    return obj
  }

  return parseValue()
}

function resolveNextStepLabels(nextMap: unknown): Record<string, string> {
  if (!nextMap || typeof nextMap !== 'object') return {}
  const highestStepByAttune = new Map<string, { stepNum: number; key: string }>()

  for (const [rawKey, flag] of Object.entries(nextMap as Record<string, unknown>)) {
    if (!flag) continue
    const match = rawKey.match(/^(\d+)-(\d+)$/)
    if (!match) continue
    const attuneId = match[1]
    if (!TRACKED_ATTUNE_SET.has(attuneId)) continue
    const stepNum = Number(match[2])
    const prev = highestStepByAttune.get(attuneId)
    if (!prev || stepNum > prev.stepNum) {
      highestStepByAttune.set(attuneId, { stepNum, key: rawKey })
    }
  }

  const labels: Record<string, string> = {}
  for (const [attuneId, info] of highestStepByAttune.entries()) {
    labels[attuneId] = ATTUNE_STEP_LABELS[info.key] || `Adım #${info.stepNum}`
  }
  return labels
}

/**
 * Parses a raw Attune.lua SavedVariables file into a compact StoredAttuneSnapshot.
 */
export function parseAttuneLua(
  rawLua: string,
  options?: {
    guildName?: string
    syncedBy?: string
    source?: 'auto_sync' | 'manual_upload'
    fileModifiedAt?: string
  },
): StoredAttuneSnapshot {
  const guildTarget = (options?.guildName || 'TURX').trim().toUpperCase()
  const dbIndex = rawLua.indexOf('Attune_DB')
  if (dbIndex < 0) {
    throw new Error('Geçerli bir Attune.lua dosyası değil (Attune_DB bulunamadı).')
  }
  const braceIndex = rawLua.indexOf('{', dbIndex)
  if (braceIndex < 0) {
    throw new Error('Attune_DB tablosu okunamadı.')
  }

  const parsed = parseLuaTableAt(rawLua, braceIndex)
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Attune_DB içeriği ayrıştırılamadı.')
  }

  const db = parsed as Record<string, unknown>
  const rawToons = db.toons
  if (!rawToons || typeof rawToons !== 'object') {
    throw new Error('Attune.lua içinde lonca karakter verisi ("toons") bulunamadı. Önce oyun içinde /attune → Survey yapın.')
  }

  const characters: StoredAttuneCharacter[] = []
  for (const [toonKey, rawToon] of Object.entries(rawToons as Record<string, unknown>)) {
    if (!rawToon || typeof rawToon !== 'object') continue
    const t = rawToon as Record<string, unknown>
    const guild = typeof t.guild === 'string' ? t.guild.trim() : ''
    if (guildTarget && guild.toUpperCase() !== guildTarget) continue

    const cleanName = (typeof t.name === 'string' && t.name.trim() ? t.name.trim() : toonKey.trim())
    if (!cleanName) continue

    const rawAttuned = (t.attuned && typeof t.attuned === 'object' ? t.attuned : {}) as Record<string, unknown>
    const attuned: Record<string, number> = {}
    for (const id of TRACKED_ATTUNE_IDS) {
      const val = Number(rawAttuned[id])
      attuned[id] = Number.isFinite(val) ? Math.max(0, Math.min(100, Math.round(val))) : 0
    }

    const levelNum = Number(t.level)
    const nextSteps = resolveNextStepLabels(t.next)
    // If attuned is already 100%, clear nextSteps for that ID
    for (const id of TRACKED_ATTUNE_IDS) {
      if (attuned[id] >= 100) {
        delete nextSteps[id]
      }
    }

    characters.push({
      name: cleanName,
      wowClass: normalizeWowClassFromAttune(t.class),
      level: Number.isFinite(levelNum) && levelNum > 0 ? Math.min(80, Math.round(levelNum)) : 0,
      ...(typeof t.race === 'string' && t.race.trim() ? { race: t.race.trim() } : {}),
      attuned,
      nextSteps,
      ...(typeof t.version === 'string' && t.version.trim() ? { addonVersion: t.version.trim() } : {}),
    })
  }

  if (characters.length === 0) {
    throw new Error(`Attune.lua dosyasında "${guildTarget}" loncasına ait karakter bulunamadı.`)
  }

  characters.sort((a, b) => {
    const onyDiff = (b.attuned['40'] || 0) - (a.attuned['40'] || 0)
    if (onyDiff !== 0) return onyDiff
    const lvlDiff = b.level - a.level
    if (lvlDiff !== 0) return lvlDiff
    return a.name.localeCompare(b.name, 'tr')
  })

  return {
    guildName: guildTarget,
    syncedAt: new Date().toISOString(),
    syncedBy: options?.syncedBy || 'Otomatik Attune Sync',
    source: options?.source || 'manual_upload',
    ...(options?.fileModifiedAt ? { fileModifiedAt: options.fileModifiedAt } : {}),
    ...(typeof db.version === 'string' && db.version.trim() ? { addonVersion: db.version.trim() } : {}),
    characters,
  }
}

/**
 * Normalizes a stored or incoming Attune snapshot (accepts raw Lua string or JSON object).
 */
export function normalizeAttunePayload(
  rawBody: unknown,
  options?: { syncedBy?: string; source?: 'auto_sync' | 'manual_upload' },
): StoredAttuneSnapshot {
  if (typeof rawBody === 'string') {
    const trimmed = rawBody.trim()
    if (!trimmed) throw new Error('Boş Attune verisi gönderildi.')
    if (trimmed.startsWith('{')) {
      const parsedJson = JSON.parse(trimmed) as unknown
      return normalizeAttunePayload(parsedJson, options)
    }
    return parseAttuneLua(trimmed, options)
  }

  if (!rawBody || typeof rawBody !== 'object') {
    throw new Error('Geçersiz Attune veri formatı.')
  }

  const obj = rawBody as Record<string, unknown>

  // Wrapper { rawLua: "..." }
  if (typeof obj.rawLua === 'string' && obj.rawLua.includes('Attune_DB')) {
    return parseAttuneLua(obj.rawLua, {
      guildName: typeof obj.guildName === 'string' ? obj.guildName : 'TURX',
      syncedBy: typeof obj.syncedBy === 'string' && obj.syncedBy.trim() ? obj.syncedBy.trim() : options?.syncedBy,
      source: options?.source || (obj.source === 'auto_sync' ? 'auto_sync' : 'manual_upload'),
      fileModifiedAt: typeof obj.fileModifiedAt === 'string' ? obj.fileModifiedAt : undefined,
    })
  }

  // Wrapper { rawLuaB64: "..." } (UTF-8 safe Base64 transport from PowerShell script)
  if (typeof obj.rawLuaB64 === 'string' && obj.rawLuaB64.trim().length > 20) {
    const decoded = Buffer.from(obj.rawLuaB64.replace(/\s+/g, ''), 'base64').toString('utf8')
    return parseAttuneLua(decoded, {
      guildName: typeof obj.guildName === 'string' ? obj.guildName : 'TURX',
      syncedBy: typeof obj.syncedBy === 'string' && obj.syncedBy.trim() ? obj.syncedBy.trim() : options?.syncedBy,
      source: options?.source || (obj.source === 'auto_sync' ? 'auto_sync' : 'manual_upload'),
      fileModifiedAt: typeof obj.fileModifiedAt === 'string' ? obj.fileModifiedAt : undefined,
    })
  }

  // Already structured StoredAttuneSnapshot
  const normalized = normalizeStoredAttuneSnapshot(obj)
  if (!normalized || normalized.characters.length === 0) {
    throw new Error('Attune verisinde geçerli karakter listesi bulunamadı.')
  }
  return {
    ...normalized,
    syncedAt: new Date().toISOString(),
    syncedBy: options?.syncedBy || normalized.syncedBy || 'Otomatik Attune Sync',
    source: options?.source || normalized.source || 'manual_upload',
  }
}

export function normalizeStoredAttuneSnapshot(raw: unknown): StoredAttuneSnapshot | null {
  if (!raw || typeof raw !== 'object') return null
  const obj = raw as Record<string, unknown>
  if (!Array.isArray(obj.characters)) return null

  const characters: StoredAttuneCharacter[] = []
  for (const entry of obj.characters) {
    if (!entry || typeof entry !== 'object') continue
    const c = entry as Record<string, unknown>
    const name = typeof c.name === 'string' ? c.name.trim() : ''
    if (!name) continue

    const rawAttuned = (c.attuned && typeof c.attuned === 'object' ? c.attuned : {}) as Record<string, unknown>
    const attuned: Record<string, number> = {}
    for (const id of TRACKED_ATTUNE_IDS) {
      const val = Number(rawAttuned[id])
      attuned[id] = Number.isFinite(val) ? Math.max(0, Math.min(100, Math.round(val))) : 0
    }

    const rawNext = (c.nextSteps && typeof c.nextSteps === 'object' ? c.nextSteps : {}) as Record<string, unknown>
    const nextSteps: Record<string, string> = {}
    for (const [k, v] of Object.entries(rawNext)) {
      if (TRACKED_ATTUNE_SET.has(k) && typeof v === 'string' && v.trim() && (attuned[k] || 0) < 100) {
        nextSteps[k] = v.trim().slice(0, 120)
      }
    }

    const lvl = Number(c.level)
    characters.push({
      name,
      wowClass: normalizeWowClassFromAttune(c.wowClass),
      level: Number.isFinite(lvl) && lvl > 0 ? Math.min(80, Math.round(lvl)) : 0,
      ...(typeof c.race === 'string' && c.race.trim() ? { race: c.race.trim() } : {}),
      attuned,
      nextSteps,
      ...(typeof c.addonVersion === 'string' && c.addonVersion.trim() ? { addonVersion: c.addonVersion.trim() } : {}),
    })
  }

  return {
    guildName: typeof obj.guildName === 'string' && obj.guildName.trim() ? obj.guildName.trim().toUpperCase() : 'TURX',
    syncedAt: typeof obj.syncedAt === 'string' && obj.syncedAt ? obj.syncedAt : new Date().toISOString(),
    syncedBy: typeof obj.syncedBy === 'string' && obj.syncedBy.trim() ? obj.syncedBy.trim() : 'Attune Sync',
    source: obj.source === 'auto_sync' ? 'auto_sync' : 'manual_upload',
    ...(typeof obj.fileModifiedAt === 'string' && obj.fileModifiedAt ? { fileModifiedAt: obj.fileModifiedAt } : {}),
    ...(typeof obj.addonVersion === 'string' && obj.addonVersion ? { addonVersion: obj.addonVersion } : {}),
    characters,
  }
}

/**
 * Generates the local PowerShell sync script that finds the newest WoW: Forever
 * SavedVariables\Attune.lua file and uploads it securely to /api/attune/sync.
 */
export function buildAttuneSyncPowerShellScript(): string {
  return `# TURX Attune Sync - Gunluk Otomatik Senkronizasyon
# WoW: Forever SavedVariables\\Attune.lua dosyasini okur ve TURX Guild Dashboard'a gonderir.

param(
  [switch]$Force
)

$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$ConfigDir = Join-Path $env:LOCALAPPDATA 'TURXAttuneSync'
$ConfigPath = Join-Path $ConfigDir 'config.json'
$LogPath = Join-Path $ConfigDir 'sync.log'
$StatePath = Join-Path $ConfigDir 'last-hash.txt'

function Write-Log([string]$msg) {
  $ts = (Get-Date).ToString('yyyy-MM-dd HH:mm:ss')
  Add-Content -Path $LogPath -Value "[$ts] $msg" -Encoding UTF8
  if ((Get-Item $LogPath -ErrorAction SilentlyContinue).Length -gt 262144) {
    $tail = Get-Content $LogPath -Tail 200
    Set-Content -Path $LogPath -Value $tail -Encoding UTF8
  }
}

if (-not (Test-Path $ConfigPath)) {
  Write-Log "Config bulunamadi: $ConfigPath"
  exit 1
}

$Config = Get-Content -Path $ConfigPath -Raw -Encoding UTF8 | ConvertFrom-Json
$ApiUrl = [string]$Config.apiUrl
$SyncToken = [string]$Config.syncToken
$WatchRoots = @($Config.watchRoots | Where-Object { $_ -and (Test-Path $_) })

if (-not $ApiUrl -or -not $SyncToken) {
  Write-Log "apiUrl veya syncToken eksik."
  exit 1
}

# Find account-level SavedVariables\Attune.lua (has full guild survey data, largest & newest)
$candidates = @()
foreach ($root in $WatchRoots) {
  $wtf = Join-Path $root 'WTF\\Account'
  if (Test-Path $wtf) {
    $acctDirs = Get-ChildItem -Path $wtf -Directory -ErrorAction SilentlyContinue
    foreach ($acct in $acctDirs) {
      $f = Join-Path $acct.FullName 'SavedVariables\\Attune.lua'
      if (Test-Path $f) {
        $item = Get-Item $f
        if ($item.Length -gt 5000) {
          $candidates += $item
        }
      }
    }
  }
}

$targetFile = $candidates | Sort-Object LastWriteTimeUtc -Descending | Select-Object -First 1
if (-not $targetFile) {
  Write-Log "Gecerli Attune.lua dosyasi bulunamadi."
  exit 0
}

try {
  $bytes = [System.IO.File]::ReadAllBytes($targetFile.FullName)
  $sha = [System.Security.Cryptography.SHA256]::Create()
  $hash = ([BitConverter]::ToString($sha.ComputeHash($bytes))).Replace('-', '')

  $lastHash = ''
  if (Test-Path $StatePath) {
    $lastHash = (Get-Content -Path $StatePath -Raw -Encoding UTF8).Trim()
  }

  if (-not $Force -and $hash -eq $lastHash) {
    Write-Log "Degisiklik yok (hash ayni), atlandi: $($targetFile.FullName)"
    exit 0
  }

  $b64 = [Convert]::ToBase64String($bytes)
  $payload = @{
    rawLuaB64      = $b64
    guildName      = 'TURX'
    source         = 'auto_sync'
    fileModifiedAt = $targetFile.LastWriteTimeUtc.ToString('o')
  } | ConvertTo-Json -Compress

  $headers = @{
    'Authorization' = "Bearer $SyncToken"
    'Content-Type'  = 'application/json; charset=utf-8'
  }

  $resp = Invoke-RestMethod -Uri $ApiUrl -Method Post -Headers $headers -Body ([System.Text.Encoding]::UTF8.GetBytes($payload)) -TimeoutSec 30
  if ($resp -and $resp.ok) {
    Set-Content -Path $StatePath -Value $hash -Encoding UTF8
    Write-Log "BASARILI! Dosya: $($targetFile.FullName) | Karakter: $($resp.characterCount) | Onyxia Hazir: $($resp.onyxiaReady)"
  } else {
    Write-Log "Beklenmeyen yanit: $($resp | ConvertTo-Json -Compress)"
  }
} catch {
  Write-Log "Senkronizasyon hatasi: $($_.Exception.Message)"
  exit 1
}
`
}

/**
 * Generates a 1-click Windows .bat installer that registers a daily Scheduled Task
 * (20:30 local time + immediate run) to sync WoW: Forever Attune.lua to TURX Dashboard.
 */
export function buildAttuneOneClickInstallerBat(params: { apiUrl: string; syncToken: string; dailyTime?: string }): string {
  const dailyTime = params.dailyTime || '20:30'
  const syncPs1B64 = Buffer.from(buildAttuneSyncPowerShellScript(), 'utf8').toString('base64')

  const installerPs1 = `# TURX Attune Sync - Tek Tik Gunluk Otomatik Kurulum
$ErrorActionPreference = 'Stop'
[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$ApiUrl = '${params.apiUrl.replace(/'/g, "''")}'
$SyncToken = '${params.syncToken.replace(/'/g, "''")}'
$DailyTime = '${dailyTime}'
$SyncPs1B64 = '${syncPs1B64}'

Write-Host ""
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host "   TURX Attune Sync - Gunluk Otomatik Kurulum         " -ForegroundColor Cyan
Write-Host "======================================================" -ForegroundColor Cyan
Write-Host ""

$candidates = New-Object System.Collections.Generic.List[string]
$drives = Get-PSDrive -PSProvider FileSystem | Where-Object { $_.Root -match '^[A-Z]:\\\\$' }
foreach ($d in $drives) {
  foreach ($sub in @(
    'Program Files (x86)\\World of Warcraft\\_forever_',
    'Program Files\\World of Warcraft\\_forever_',
    'Games\\World of Warcraft\\_forever_',
    'World of Warcraft\\_forever_'
  )) {
    $p = Join-Path $d.Root $sub
    if (Test-Path $p) { $candidates.Add($p) }
  }
}

$wowDirs = @($candidates | Select-Object -Unique)
if ($wowDirs.Count -eq 0) {
  Write-Host "WoW: Forever (_forever_) klasoru otomatik bulunamadi. Lutfen secin..." -ForegroundColor Yellow
  Add-Type -AssemblyName System.Windows.Forms
  $dialog = New-Object System.Windows.Forms.FolderBrowserDialog
  $dialog.Description = "World of Warcraft\\_forever_ klasorunu secin"
  if ($dialog.ShowDialog() -eq [System.Windows.Forms.DialogResult]::OK) {
    $wowDirs = @($dialog.SelectedPath)
  } else {
    exit 1
  }
}

$AppDir = Join-Path $env:LOCALAPPDATA 'TURXAttuneSync'
New-Item -ItemType Directory -Path $AppDir -Force | Out-Null

$Utf8NoBom = New-Object System.Text.UTF8Encoding($false)
$Utf8Bom = New-Object System.Text.UTF8Encoding($true)
$SyncScriptPath = Join-Path $AppDir 'sync-attune.ps1'
$SyncText = [System.Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($SyncPs1B64))
[System.IO.File]::WriteAllText($SyncScriptPath, $SyncText, $Utf8Bom)

$ConfigObj = [ordered]@{
  apiUrl      = $ApiUrl
  syncToken   = $SyncToken
  watchRoots  = $wowDirs
  dailyTime   = $DailyTime
  installedAt = (Get-Date).ToString('o')
}
[System.IO.File]::WriteAllText((Join-Path $AppDir 'config.json'), ($ConfigObj | ConvertTo-Json -Depth 4), $Utf8NoBom)

Write-Host "[1/2] Gunluk Windows gorevi kaydediliyor (Her gun saat $DailyTime)..." -ForegroundColor Cyan
$TaskName = 'TURXAttuneDailySync'
$Action = New-ScheduledTaskAction -Execute 'powershell.exe' -Argument "-NoProfile -ExecutionPolicy Bypass -WindowStyle Hidden -File \`"$SyncScriptPath\`""
$Trigger = New-ScheduledTaskTrigger -Daily -At $DailyTime
$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable
Register-ScheduledTask -TaskName $TaskName -Action $Action -Trigger $Trigger -Settings $Settings -Description 'TURX WoW Forever Attune.lua gunluk otomatik senkronizasyonu' -Force | Out-Null

Write-Host "[2/2] Ilk senkronizasyon calistiriliyor..." -ForegroundColor Cyan
& powershell.exe -NoProfile -ExecutionPolicy Bypass -File $SyncScriptPath -Force

Write-Host ""
Write-Host "KURULUM TAMAMLANDI! Her gun saat $DailyTime civarinda Attune.lua otomatik gonderilecek." -ForegroundColor Green
Write-Host "Log: $AppDir\\sync.log" -ForegroundColor DarkGray
Read-Host "Kapatmak icin Enter'a basin"
`

  const ps1B64 = Buffer.from(installerPs1, 'utf8').toString('base64')
  const b64Lines = ps1B64.match(/.{1,76}/g)?.join('\r\n') || ps1B64

  return [
    '@echo off',
    'setlocal',
    'title TURX Attune Sync - Gunluk Otomatik Kurulum',
    'set "B64FILE=%TEMP%\\TURXAttuneSync_Install.b64"',
    'set "PS1FILE=%TEMP%\\TURXAttuneSync_Install.ps1"',
    'del /f /q "%B64FILE%" "%PS1FILE%" >nul 2>&1',
    'echo Kurulum hazirlaniyor...',
    '(',
    ...b64Lines.split('\r\n').map((line) => `echo ${line}`),
    ') > "%B64FILE%"',
    'powershell.exe -NoProfile -ExecutionPolicy Bypass -Command "$b=[IO.File]::ReadAllText($env:B64FILE) -replace \'\\s+\',\'\'; [IO.File]::WriteAllBytes($env:PS1FILE, [Convert]::FromBase64String($b))"',
    'del /f /q "%B64FILE%" >nul 2>&1',
    'powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%PS1FILE%"',
    'del /f /q "%PS1FILE%" >nul 2>&1',
    'endlocal',
    '',
  ].join('\r\n')
}
