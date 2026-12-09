import { NextResponse } from 'next/server'
import { fetchForeverItemDetails, type ForeverCachedItem } from '@/lib/forever-item-db'

export const dynamic = 'force-dynamic'

export type BankItemTooltipMeta = {
  id: number
  name?: string
  quality?: number
  icon?: string
  itemLevel?: number | null
  reqLevel?: number | null
  bindType?: string
  slotLeft?: string
  slotRight?: string
  armorText?: string
  dpsText?: string
  plainLines: string[]
  greenLines: string[]
  flavorLines: string[]
  source: 'forever' | 'wowhead' | 'fallback'
}

type CacheEntry = {
  meta: BankItemTooltipMeta
  fetchedAt: number
}

const CACHE_TTL_MS = 12 * 60 * 60 * 1000 // 12 hours warm cache
const globalCache = globalThis as unknown as {
  __turxWowItemMetaCache?: Map<number, CacheEntry>
}
const memCache = (globalCache.__turxWowItemMetaCache ??= new Map<number, CacheEntry>())

function decodeEntities(input: string): string {
  return input
    .replace(/&nbsp;/gi, ' ')
    .replace(/&#x27;|&#39;|&apos;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim()
}

type WowheadTooltipRaw = {
  name?: string
  quality?: number
  icon?: string
  tooltip?: string
}

function parseWowheadTooltipHtml(id: number, raw: WowheadTooltipRaw): BankItemTooltipMeta {
  const html = raw.tooltip || ''
  const plainLines: string[] = []
  const greenLines: string[] = []
  const flavorLines: string[] = []
  let itemLevel: number | null = null
  let reqLevel: number | null = null
  let bindType: string | undefined
  let slotLeft: string | undefined
  let slotRight: string | undefined
  let armorText: string | undefined
  let dpsText: string | undefined

  // Extract green spans (<span class="q2">...</span>)
  const greenRe = /<span[^>]*class="[^"]*\bq2\b[^"]*"[^>]*>([\s\S]*?)<\/span>/gi
  let gm: RegExpExecArray | null
  while ((gm = greenRe.exec(html)) !== null) {
    const txt = decodeEntities(gm[1].replace(/<[^>]+>/g, ' '))
    if (txt && !greenLines.includes(txt)) {
      greenLines.push(txt)
    }
  }

  // Extract flavor quotes (<span class="q">"...</span>)
  const flavorRe = /<span[^>]*class="[^"]*\bq\b[^"]*"[^>]*>([\s\S]*?)<\/span>/gi
  let fm: RegExpExecArray | null
  while ((fm = flavorRe.exec(html)) !== null) {
    const txt = decodeEntities(fm[1].replace(/<[^>]+>/g, ' '))
    if (txt && txt.startsWith('"') && !flavorLines.includes(txt)) {
      flavorLines.push(txt)
    }
  }

  // Extract slot / subtype table row (<table width="100%"><tr><td>Head</td><th>Cloth</th></tr></table>)
  const slotRow = html.match(/<table[^>]*>\s*<tr>\s*<td>([\s\S]*?)<\/td>\s*<th[^>]*>([\s\S]*?)<\/th>\s*<\/tr>\s*<\/table>/i)
  if (slotRow) {
    const left = decodeEntities(slotRow[1].replace(/<[^>]+>/g, ''))
    const right = decodeEntities(slotRow[2].replace(/<[^>]+>/g, ''))
    if (left && !/damage/i.test(left)) slotLeft = left
    if (right && !/speed/i.test(right)) slotRight = right
  }

  // Extract structured lines by splitting on <br /> and closing block tags
  const normalized = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<span[^>]*class="[^"]*\bmoney(?:gold|silver|copper)\b[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '')
    .replace(/<\/(?:div|tr|p|li|h\d)>/gi, '\n')
    .replace(/<br\s*\/?>/gi, '\n')

  const rawLines = normalized
    .split('\n')
    .map((line) => decodeEntities(line.replace(/<[^>]+>/g, ' ')))
    .filter(Boolean)

  const itemNameLower = (raw.name || '').trim().toLowerCase()

  for (const line of rawLines) {
    const lower = line.toLowerCase()
    if (!line || lower === itemNameLower) continue
    if (greenLines.includes(line) || flavorLines.includes(line)) continue
    if (/^sell price/i.test(line)) continue
    if (slotLeft && line === `${slotLeft} ${slotRight || ''}`.trim()) continue

    const ilvlM = line.match(/^item level\s+(\d+)/i)
    if (ilvlM) {
      itemLevel = Number(ilvlM[1])
      continue
    }

    const reqM = line.match(/^requires level\s+(\d+)/i)
    if (reqM) {
      reqLevel = Number(reqM[1])
      continue
    }

    if (/^binds when\b|^soulbound$|^quest item$/i.test(line)) {
      bindType = line
      continue
    }

    if (/^\d+\s+armor$/i.test(line)) {
      armorText = line
      continue
    }

    if (/damage per second/i.test(line)) {
      dpsText = line
      continue
    }

    // Keep meaningful WoW tooltip lines (stats, stacks, charges, classes, recipes, mats, reagents)
    if (
      /^[+-]\d+\s+/i.test(line) ||
      /^unique/i.test(line) ||
      /^classes:/i.test(line) ||
      /^requires\s+/i.test(line) ||
      /^max stack:/i.test(line) ||
      /^\d+\s+slot\s+/i.test(line) ||
      /^\d+\s+charges?\b/i.test(line) ||
      /^duration:/i.test(line) ||
      /^cooldown:/i.test(line) ||
      /resistance/i.test(line) ||
      /\d+\s*-\s*\d+\s+damage/i.test(line)
    ) {
      if (!plainLines.includes(line)) plainLines.push(line)
    }
  }

  // Extract clean icon slug
  const cleanIcon =
    typeof raw.icon === 'string' && /^[a-z0-9_-]{2,80}$/i.test(raw.icon.trim())
      ? raw.icon.trim().toLowerCase()
      : undefined

  return {
    id,
    name: raw.name ? decodeEntities(raw.name) : undefined,
    quality: typeof raw.quality === 'number' ? raw.quality : undefined,
    icon: cleanIcon,
    itemLevel,
    reqLevel,
    bindType,
    slotLeft,
    slotRight,
    armorText,
    dpsText,
    plainLines: plainLines.slice(0, 12),
    greenLines: greenLines.slice(0, 10),
    flavorLines: flavorLines.slice(0, 3),
    source: 'wowhead',
  }
}

async function fetchFromWowhead(id: number): Promise<BankItemTooltipMeta | null> {
  // Try Classic Era (dataEnv=4) first, then Retail/Mainline (dataEnv=1)
  for (const env of [4, 1]) {
    try {
      const res = await fetch(`https://nether.wowhead.com/tooltip/item/${id}?dataEnv=${env}&locale=0`, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (compatible; TURX-Guild-Dashboard/1.0)',
          Accept: 'application/json',
        },
        signal: AbortSignal.timeout(4500),
        next: { revalidate: 60 * 60 * 24 * 7 },
      })
      if (!res.ok) continue
      const data = (await res.json()) as WowheadTooltipRaw
      if (!data || (!data.name && !data.icon && !data.tooltip)) continue
      return parseWowheadTooltipHtml(id, data)
    } catch {
      // Try next dataEnv
    }
  }
  return null
}

function mergeForeverIntoMeta(
  id: number,
  wowheadMeta: BankItemTooltipMeta | null,
  forever: ForeverCachedItem | null,
): BankItemTooltipMeta {
  const base: BankItemTooltipMeta = wowheadMeta || {
    id,
    plainLines: [],
    greenLines: [],
    flavorLines: [],
    source: 'fallback',
  }

  if (!forever || !forever.found) return base

  const foreverPlain = (forever.tooltipLines || []).filter((l) => l.kind === 'plain').map((l) => l.text)
  const foreverGreen = (forever.tooltipLines || []).filter((l) => l.kind === 'green').map((l) => l.text)
  const foreverFlavor = (forever.tooltipLines || []).filter((l) => l.kind === 'flavor').map((l) => l.text)

  const statLines: string[] = []
  const st = forever.stats || {}
  if (st.str) statLines.push(`+${st.str} Strength`)
  if (st.agi) statLines.push(`+${st.agi} Agility`)
  if (st.stam) statLines.push(`+${st.stam} Stamina`)
  if (st.int) statLines.push(`+${st.int} Intellect`)
  if (st.spirit) statLines.push(`+${st.spirit} Spirit`)

  const mergedPlain = statLines.length > 0 || foreverPlain.length > 0
    ? [...new Set([...statLines, ...foreverPlain, ...base.plainLines.filter((l) => !/^\+\d+\s+(?:strength|agility|stamina|intellect|spirit)\b/i.test(l))])]
    : base.plainLines

  return {
    ...base,
    name: forever.name || base.name,
    itemLevel: forever.itemLevel ?? base.itemLevel,
    dpsText: forever.weaponDps ? `(${forever.weaponDps.toFixed(1)} damage per second)` : base.dpsText,
    plainLines: mergedPlain.slice(0, 12),
    greenLines: foreverGreen.length > 0 ? foreverGreen.slice(0, 10) : base.greenLines,
    flavorLines: foreverFlavor.length > 0 ? foreverFlavor.slice(0, 3) : base.flavorLines,
    source: 'forever',
  }
}

async function resolveItemMeta(id: number): Promise<BankItemTooltipMeta> {
  const cached = memCache.get(id)
  if (cached && Date.now() - cached.fetchedAt < CACHE_TTL_MS) {
    return cached.meta
  }

  // Fetch Wowhead (for icon + base tooltip) and foreverchanges.pro (for WoW: Forever overrides) in parallel
  const [whMeta, foreverMeta] = await Promise.all([
    fetchFromWowhead(id),
    fetchForeverItemDetails(id).catch(() => null),
  ])

  const merged = mergeForeverIntoMeta(id, whMeta, foreverMeta)
  memCache.set(id, { meta: merged, fetchedAt: Date.now() })
  return merged
}

async function mapWithConcurrency<T, R>(items: T[], limit: number, worker: (item: T) => Promise<R>): Promise<R[]> {
  const results = new Array<R>(items.length)
  let nextIdx = 0

  async function runWorker() {
    while (nextIdx < items.length) {
      const idx = nextIdx++
      results[idx] = await worker(items[idx])
    }
  }

  const workers = Array.from({ length: Math.min(limit, items.length) }, () => runWorker())
  await Promise.all(workers)
  return results
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const rawIds = (searchParams.get('ids') || '').trim()
    if (!rawIds) {
      return NextResponse.json({ items: {} }, { headers: { 'Cache-Control': 'public, max-age=300' } })
    }

    const uniqueIds = [
      ...new Set(
        rawIds
          .split(',')
          .map((s) => parseInt(s.trim(), 10))
          .filter((n) => Number.isFinite(n) && n > 0 && n < 2_000_000),
      ),
    ].slice(0, 120)

    if (uniqueIds.length === 0) {
      return NextResponse.json({ items: {} }, { headers: { 'Cache-Control': 'public, max-age=300' } })
    }

    const resolved = await mapWithConcurrency(uniqueIds, 8, resolveItemMeta)
    const itemsMap: Record<string, BankItemTooltipMeta> = {}
    for (const meta of resolved) {
      itemsMap[String(meta.id)] = meta
    }

    return NextResponse.json(
      { items: itemsMap },
      {
        headers: {
          'Cache-Control': 'public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800',
        },
      },
    )
  } catch (err) {
    console.error('wow-item GET', err)
    return NextResponse.json({ items: {} }, { status: 500 })
  }
}
