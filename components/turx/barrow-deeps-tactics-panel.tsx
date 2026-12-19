'use client'

import {
  AlertTriangle,
  Check,
  ChevronDown,
  Compass,
  Crosshair,
  DoorOpen,
  ExternalLink,
  Flame,
  Heart,
  HelpCircle,
  Info,
  KeyRound,
  ListChecks,
  Lock,
  Map as MapIcon,
  Maximize2,
  Package,
  Pencil,
  PlayCircle,
  Plus,
  RotateCcw,
  Save,
  Shield,
  ShieldAlert,
  Skull,
  Sparkles,
  Swords,
  Trash2,
  Users,
  X,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  BARROW_BOSS_GUIDES,
  BARROW_DEEPS_OVERVIEW,
  placeRosterOnBoss,
  type BarrowBossGuide,
  type LiveRosterPlayer,
  type PlacedPlayer,
  type TacticalZone,
} from '@/lib/barrow-deeps-guide'
import { authHeaders } from '@/lib/client-session'
import { CLASS_COLORS } from '@/lib/guild-data'
import { getNarratedGuide } from '@/lib/narrated-guides'
import type { RaidEvent, RaidRoleType, RaidSubRoster } from '@/lib/raid-loot-system'
import type {
  StoredBossAbilityOverride,
  StoredBossTacticOverride,
  StoredBossTacticsMap,
  StoredBossTotemBreakdownOverride,
} from '@/lib/turx-store'
import { useRaidSystem } from '@/lib/use-raid-system'
import { cn } from '@/lib/utils'
import { NarratedTacticsPlayer } from './narrated-tactics-player'
import { useToast } from './toast'
import { Badge, Modal, inputClass } from './ui'

type CustomTacticalMarker = {
  id: string
  icon: string
  x: number
  y: number
  note: string
}

const CUSTOM_MARKER_PRESETS = [
  { id: 'skull', symbol: '💀', label: 'Kurukafa', defaultNote: '1. Öncelik Hedef', color: '#f8fafc', ring: '#ef4444' },
  { id: 'cross', symbol: '❌', label: 'Çarpı', defaultNote: '2. Hedef / Switch', color: '#fca5a5', ring: '#f97316' },
  { id: 'star', symbol: '⭐', label: 'Yıldız', defaultNote: 'Toplanma / Lider Noktası', color: '#fde047', ring: '#eab308' },
  { id: 'triangle', symbol: '🔺', label: 'Üçgen', defaultNote: 'Totem / Güvenli Nokta', color: '#86efac', ring: '#22c55e' },
  { id: 'diamond', symbol: '💎', label: 'Elmas', defaultNote: 'Kite / Özel Nokta', color: '#e879f9', ring: '#a855f7' },
  { id: 'square', symbol: '🟦', label: 'Kare', defaultNote: 'Tank / Trap Noktası', color: '#7dd3fc', ring: '#38bdf8' },
  { id: 'moon', symbol: '🌙', label: 'Ay', defaultNote: 'CC / Kontrol', color: '#cbd5e1', ring: '#94a3b8' },
  { id: 'circle', symbol: '🟠', label: 'Daire', defaultNote: 'Soak / Stack Alanı', color: '#fdba74', ring: '#f97316' },
  { id: 'hazard', symbol: '⚠️', label: 'Tehlike', defaultNote: 'Kaçış / Dikkat', color: '#fde047', ring: '#ef4444' },
] as const

function getMarkerPreset(iconId: string) {
  return CUSTOM_MARKER_PRESETS.find((p) => p.id === iconId) || CUSTOM_MARKER_PRESETS[0]
}

type BarrowRosterOption = {
  key: string
  eventId: string
  eventDate: string
  rosterId: string
  rosterName: string
  color?: string
  leader?: string
  players: LiveRosterPlayer[]
  isRedTeam: boolean
}

function isRedTeamRoster(roster: RaidSubRoster): boolean {
  const n = (roster.name || '').toLocaleLowerCase('tr-TR')
  const c = (roster.color || '').toLowerCase()
  return (
    n.includes('kırmızı') ||
    n.includes('kirmizi') ||
    n.includes('red') ||
    c === 'rose' ||
    c === 'red'
  )
}

function formatEventShortDate(iso: string): string {
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  return new Intl.DateTimeFormat('tr-TR', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  }).format(d)
}

function roleIcon(role: RaidRoleType) {
  if (role === 'TANK') return Shield
  if (role === 'HEALER') return Heart
  if (role === 'MELEE') return Swords
  return Crosshair
}

function roleLabel(role: RaidRoleType): string {
  if (role === 'TANK') return 'Tank'
  if (role === 'HEALER') return 'Healer'
  if (role === 'MELEE') return 'Melee DPS'
  return 'Ranged DPS'
}

function zoneColors(tone: TacticalZone['tone']): { fill: string; stroke: string; text: string } {
  switch (tone) {
    case 'danger':
      return { fill: 'rgba(239, 68, 68, 0.10)', stroke: 'rgba(248, 113, 113, 0.44)', text: '#fca5a5' }
    case 'frost':
      return { fill: 'rgba(56, 189, 248, 0.10)', stroke: 'rgba(56, 189, 248, 0.44)', text: '#7dd3fc' }
    case 'poison':
      return { fill: 'rgba(34, 197, 94, 0.10)', stroke: 'rgba(74, 222, 128, 0.44)', text: '#86efac' }
    case 'arcane':
      return { fill: 'rgba(168, 85, 247, 0.10)', stroke: 'rgba(192, 132, 252, 0.44)', text: '#d8b4fe' }
    case 'gold':
      return { fill: 'rgba(212, 175, 55, 0.08)', stroke: 'rgba(212, 175, 55, 0.42)', text: '#fde68a' }
    case 'safe':
    default:
      return { fill: 'rgba(0, 242, 254, 0.04)', stroke: 'rgba(0, 242, 254, 0.30)', text: '#67e8f9' }
  }
}

function arrowStroke(tone: 'gold' | 'neon' | 'danger' | 'emerald'): string {
  if (tone === 'gold') return '#f5c842'
  if (tone === 'danger') return '#f87171'
  if (tone === 'emerald') return '#34d399'
  return '#00f2fe'
}

function shortPlayerTag(name: string): string {
  const clean = (name || '').trim()
  if (!clean) return '---'
  return Array.from(clean).slice(0, 3).join('')
}

function splitCardLines(raw: string): string[] {
  const out: string[] = []
  for (const rawLine of raw.split(/\r?\n/)) {
    const trimmed = rawLine.trim()
    if (!trimmed) continue
    const parenMatch = trimmed.match(/^(.+?)\s*\(([^()]+)\)$/)
    if (parenMatch && parenMatch[2].includes('·')) {
      const head = parenMatch[1].trim()
      if (head) out.push(head)
      for (const sub of parenMatch[2].split(/\s*·\s*/)) {
        const cleanSub = sub.trim()
        if (cleanSub) out.push(cleanSub)
      }
      continue
    }
    let depth = 0
    let buf = ''
    for (let i = 0; i < trimmed.length; i++) {
      const ch = trimmed[i]
      if (ch === '(') depth++
      else if (ch === ')' && depth > 0) depth--
      if (ch === '·' && depth === 0) {
        const part = buf.trim()
        if (part) out.push(part)
        buf = ''
      } else {
        buf += ch
      }
    }
    const last = buf.trim()
    if (last) out.push(last)
  }
  return out
}

function buildConePath(x: number, y: number, angleDeg: number, spreadDeg: number, length: number): string {
  const half = spreadDeg / 2
  const a1 = ((angleDeg - half) * Math.PI) / 180
  const a2 = ((angleDeg + half) * Math.PI) / 180
  const x1 = x + Math.cos(a1) * length
  const y1 = y + Math.sin(a1) * length
  const x2 = x + Math.cos(a2) * length
  const y2 = y + Math.sin(a2) * length
  const largeArc = spreadDeg > 180 ? 1 : 0
  return `M ${x.toFixed(2)} ${y.toFixed(2)} L ${x1.toFixed(2)} ${y1.toFixed(2)} A ${length} ${length} 0 ${largeArc} 1 ${x2.toFixed(2)} ${y2.toFixed(2)} Z`
}

function slugifyTeamKey(name?: string): string {
  const clean = (name || 'default')
    .trim()
    .toLocaleLowerCase('tr-TR')
    .replace(/ı/g, 'i')
    .replace(/ğ/g, 'g')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ö/g, 'o')
    .replace(/ç/g, 'c')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
  return clean || 'default'
}

function TacticalArenaBoard({
  boss,
  placedPlayers,
  customPositions,
  onMoveSlot,
  onDragEnd,
  customMarkers,
  selectedMarkerId,
  onSelectMarker,
  onMoveMarker,
  onMarkerDragEnd,
  highlightedSlotId,
  onHighlightSlot,
  showOverlays,
  interactiveDrag = true,
}: {
  boss: BarrowBossGuide
  placedPlayers: PlacedPlayer[]
  customPositions: Record<string, { x: number; y: number }>
  onMoveSlot: (slotId: string, x: number, y: number) => void
  onDragEnd?: () => void
  customMarkers: CustomTacticalMarker[]
  selectedMarkerId: string | null
  onSelectMarker: (markerId: string | null) => void
  onMoveMarker: (markerId: string, x: number, y: number) => void
  onMarkerDragEnd?: () => void
  highlightedSlotId: string | null
  onHighlightSlot: (slotId: string | null) => void
  showOverlays: boolean
  interactiveDrag?: boolean
}) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [draggingTarget, setDraggingTarget] = useState<{ kind: 'slot' | 'marker'; id: string } | null>(null)
  const didMoveRef = useRef(false)

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingTarget || !interactiveDrag || !containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return
    const x = Math.max(4, Math.min(96, ((e.clientX - rect.left) / rect.width) * 100))
    const y = Math.max(6, Math.min(94, ((e.clientY - rect.top) / rect.height) * 100))
    const rx = Math.round(x * 10) / 10
    const ry = Math.round(y * 10) / 10
    didMoveRef.current = true
    if (draggingTarget.kind === 'slot') {
      onMoveSlot(draggingTarget.id, rx, ry)
    } else {
      onMoveMarker(draggingTarget.id, rx, ry)
    }
  }

  const finishDrag = () => {
    if (draggingTarget) {
      const finishedKind = draggingTarget.kind
      setDraggingTarget(null)
      if (didMoveRef.current) {
        didMoveRef.current = false
        if (finishedKind === 'slot') {
          onDragEnd?.()
        } else {
          onMarkerDragEnd?.()
        }
      }
    }
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerUp={finishDrag}
      onPointerLeave={finishDrag}
      className="relative aspect-video w-full select-none overflow-hidden rounded-xl border border-gold/30 bg-[#050d17] shadow-[0_0_32px_rgb(0_0_0/0.6)]"
    >
      {/* Top-down Boss Arena Artwork */}
      <img
        src={boss.arenaImage}
        alt={`${boss.name} taktik haritası`}
        draggable={false}
        className="pointer-events-none size-full object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-[#050d17]/25" />

      {/* Tactical SVG Overlay (True 16:9 160x90 viewBox so circles are mathematically round) */}
      {showOverlays && (
        <svg
          viewBox="0 0 160 90"
          preserveAspectRatio="xMidYMid meet"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <defs>
            {(['gold', 'neon', 'danger', 'emerald'] as const).map((tone) => (
              <marker
                key={tone}
                id={`arrow-${boss.id}-${tone}`}
                markerWidth="3.8"
                markerHeight="3.8"
                refX="2.8"
                refY="1.9"
                orient="auto"
              >
                <path d="M 0 0 L 3.8 1.9 L 0 3.8 z" fill={arrowStroke(tone)} fillOpacity="0.68" />
              </marker>
            ))}
          </defs>

          {boss.zones.map((z, idx) => {
            const c = zoneColors(z.tone)
            const sx = z.x * 1.6
            const sy = z.y * 0.9
            if (z.kind === 'circle') {
              return (
                <g key={`z-${idx}`}>
                  <circle
                    cx={sx}
                    cy={sy}
                    r={z.r}
                    fill={c.fill}
                    stroke={c.stroke}
                    strokeWidth="0.32"
                    strokeDasharray={z.dashed ? '1.8 1.5' : undefined}
                  />
                  {z.label && (
                    <text
                      x={sx}
                      y={sy + z.r + 2.8}
                      textAnchor="middle"
                      fill={c.text}
                      fontSize="2.1"
                      fontWeight="600"
                      opacity="0.78"
                      style={{ paintOrder: 'stroke', stroke: '#050d17', strokeWidth: '0.55px' }}
                    >
                      {z.label}
                    </text>
                  )}
                </g>
              )
            }
            const d = buildConePath(sx, sy, z.angleDeg, z.spreadDeg, z.length)
            const rad = (z.angleDeg * Math.PI) / 180
            const lx = sx + Math.cos(rad) * (z.length * 0.62)
            const ly = sy + Math.sin(rad) * (z.length * 0.62)
            return (
              <g key={`z-${idx}`}>
                <path d={d} fill={c.fill} stroke={c.stroke} strokeWidth="0.32" />
                {z.label && (
                  <text
                    x={lx}
                    y={ly}
                    textAnchor="middle"
                    fill={c.text}
                    fontSize="2.1"
                    fontWeight="600"
                    opacity="0.78"
                    style={{ paintOrder: 'stroke', stroke: '#050d17', strokeWidth: '0.55px' }}
                  >
                    {z.label}
                  </text>
                )}
              </g>
            )
          })}

          {boss.arrows.map((a, idx) => {
            const stroke = arrowStroke(a.tone)
            const fx = a.fromX * 1.6
            const fy = a.fromY * 0.9
            const tx = a.toX * 1.6
            const ty = a.toY * 0.9
            const cx = a.curveX !== undefined ? a.curveX * 1.6 : undefined
            const cy = a.curveY !== undefined ? a.curveY * 0.9 : undefined
            const d =
              cx !== undefined && cy !== undefined
                ? `M ${fx} ${fy} Q ${cx} ${cy} ${tx} ${ty}`
                : `M ${fx} ${fy} L ${tx} ${ty}`
            const mx = cx ?? (fx + tx) / 2
            const my = cy ?? (fy + ty) / 2
            return (
              <g key={`a-${idx}`}>
                <path
                  d={d}
                  fill="none"
                  stroke={stroke}
                  strokeWidth="0.42"
                  strokeOpacity="0.62"
                  strokeDasharray="1.8 1.4"
                  markerEnd={`url(#arrow-${boss.id}-${a.tone})`}
                />
                {a.label && (
                  <text
                    x={mx}
                    y={my - 1.8}
                    textAnchor="middle"
                    fill={stroke}
                    fontSize="2.1"
                    fontWeight="600"
                    opacity="0.78"
                    style={{ paintOrder: 'stroke', stroke: '#050d17', strokeWidth: '0.55px' }}
                  >
                    {a.label}
                  </text>
                )}
              </g>
            )
          })}
        </svg>
      )}

      {/* Boss / Add / Totem Markers */}
      {boss.bossMarkers.map((bm, idx) => (
        <div
          key={`bm-${idx}`}
          style={{ left: `${bm.x}%`, top: `${bm.y}%` }}
          className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
        >
          <div className="flex flex-col items-center">
            <div
              className={cn(
                'flex items-center justify-center rounded-full shadow-[0_0_16px_rgb(0_0_0/0.8)]',
                bm.tone === 'boss'
                  ? 'size-9 border-2 border-rose-400 bg-rose-950/90 text-rose-200 sm:size-11'
                  : bm.tone === 'totem'
                    ? 'size-7 border border-amber-400/80 bg-amber-950/85 text-amber-200 opacity-90 sm:size-8'
                    : bm.tone === 'object'
                      ? 'size-7 border border-purple-400/80 bg-purple-950/85 text-purple-200 opacity-90 sm:size-8'
                      : 'size-7 border border-orange-400/80 bg-orange-950/85 text-orange-200 opacity-90 sm:size-8',
              )}
            >
              {bm.tone === 'totem' ? (
                <Flame className="size-3.5 sm:size-4" />
              ) : bm.tone === 'object' ? (
                <Sparkles className="size-3.5 sm:size-4" />
              ) : bm.tone === 'boss' ? (
                <Skull className="size-4 sm:size-5" />
              ) : (
                <Skull className="size-3.5 sm:size-4" />
              )}
            </div>
            <span className="mt-0.5 rounded-md border border-white/15 bg-[#050d17]/88 px-1.5 py-0.5 text-[9px] font-bold whitespace-nowrap text-white shadow sm:text-[10px]">
              {bm.label}
            </span>
            {bm.sublabel && (
              <span className="rounded bg-black/70 px-1 text-[8px] font-medium whitespace-nowrap text-gold/90">
                {bm.sublabel}
              </span>
            )}
          </div>
        </div>
      ))}

      {/* Live Raid Player Tokens */}
      {placedPlayers.map(({ slot, player }) => {
        const pos = customPositions[slot.slotId] || { x: slot.x, y: slot.y }
        const isHighlighted = highlightedSlotId === slot.slotId
        const effectiveRole = player?.role || slot.preferredRole
        const Icon = roleIcon(effectiveRole)
        const color = player ? CLASS_COLORS[player.wowClass] || '#c0c8d4' : '#8ea1b8'

        return (
          <div
            key={slot.slotId}
            style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
            onPointerDown={(e) => {
              if (!interactiveDrag) return
              e.stopPropagation()
              setDraggingTarget({ kind: 'slot', id: slot.slotId })
              onSelectMarker(null)
              onHighlightSlot(slot.slotId)
            }}
            onClick={(e) => {
              e.stopPropagation()
              onSelectMarker(null)
              onHighlightSlot(isHighlighted ? null : slot.slotId)
            }}
            className={cn(
              'group absolute -translate-x-1/2 -translate-y-1/2 transition-transform',
              interactiveDrag ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer',
              isHighlighted ? 'z-30 scale-110' : 'z-20 hover:z-30 hover:scale-105',
            )}
            title={
              player
                ? `${player.characterName} (${player.wowClass} · ${player.spec}) — ${slot.duty}`
                : `${slot.shortLabel} (${roleLabel(slot.preferredRole)}) — ${slot.duty}`
            }
          >
            <div className="flex flex-col items-center">
              <div
                style={{
                  borderColor: color,
                  boxShadow: isHighlighted
                    ? `0 0 0 2.5px rgba(0,242,254,0.5), 0 0 14px ${color}`
                    : `0 0 8px rgba(0,0,0,0.85)`,
                }}
                className={cn(
                  'relative flex size-5 items-center justify-center rounded-full border-[1.5px] bg-[#071422]/95 sm:size-6',
                  !player && 'border-dashed opacity-75',
                )}
              >
                <Icon className="size-2.5 sm:size-3" style={{ color }} />
                <span
                  className="absolute -top-1.5 -right-2 rounded border border-white/20 bg-[#050d17] px-0.5 font-mono text-[7px] leading-tight font-bold text-white"
                >
                  {slot.shortLabel}
                </span>
              </div>
              <span
                style={{ color: player ? color : '#94a3b8' }}
                className={cn(
                  'mt-0.5 rounded border bg-[#050d17]/92 px-1 py-0.5 font-mono text-[9px] leading-none font-bold tracking-tight shadow',
                  isHighlighted ? 'border-neon/75' : 'border-white/15',
                )}
              >
                {player ? shortPlayerTag(player.characterName) : slot.shortLabel}
              </span>
            </div>
          </div>
        )
      })}

      {/* Custom Draggable Raid Target / Tactical Markers */}
      {customMarkers.map((marker) => {
        const preset = getMarkerPreset(marker.icon)
        const isSel = selectedMarkerId === marker.id
        return (
          <div
            key={marker.id}
            style={{ left: `${marker.x}%`, top: `${marker.y}%` }}
            onPointerDown={(e) => {
              if (!interactiveDrag) return
              e.stopPropagation()
              setDraggingTarget({ kind: 'marker', id: marker.id })
              onHighlightSlot(null)
              onSelectMarker(marker.id)
            }}
            onClick={(e) => {
              e.stopPropagation()
              onHighlightSlot(null)
              onSelectMarker(isSel ? null : marker.id)
            }}
            title={`${preset.label}${marker.note ? `: ${marker.note}` : ''}`}
            className={cn(
              'absolute -translate-x-1/2 -translate-y-1/2 transition-transform',
              interactiveDrag ? 'cursor-grab active:cursor-grabbing' : 'cursor-pointer',
              isSel ? 'z-30 scale-125' : 'z-25 hover:z-30 hover:scale-115',
            )}
          >
            <div
              style={{
                borderColor: preset.ring,
                boxShadow: isSel
                  ? `0 0 0 2.5px rgba(0,242,254,0.6), 0 0 14px ${preset.ring}`
                  : '0 0 10px rgba(0,0,0,0.9)',
              }}
              className="flex size-6 items-center justify-center rounded-full border-2 bg-[#050d17]/95 text-xs leading-none sm:size-7 sm:text-sm"
            >
              <span aria-hidden>{preset.symbol}</span>
            </div>
          </div>
        )
      })}

      {/* Floating Corner Legend for Placed Custom Markers */}
      {customMarkers.length > 0 && (
        <div
          onPointerDown={(e) => e.stopPropagation()}
          className="absolute top-2.5 right-2.5 z-30 max-w-[210px] rounded-xl border border-gold/40 bg-[#050d17]/88 p-2.5 shadow-[0_8px_28px_rgb(0_0_0/0.75)] backdrop-blur-md sm:max-w-[255px]"
        >
          <div className="mb-1.5 flex items-center justify-between gap-2 border-b border-white/10 pb-1">
            <span className="font-display text-[10px] font-bold tracking-wider text-gold uppercase">
              Harita İşaretleri
            </span>
            <span className="font-mono text-[9px] text-muted-foreground">{customMarkers.length}</span>
          </div>
          <ul className="space-y-1">
            {customMarkers.map((m) => {
              const preset = getMarkerPreset(m.icon)
              const isSel = selectedMarkerId === m.id
              return (
                <li key={m.id}>
                  <button
                    type="button"
                    onClick={() => {
                      onHighlightSlot(null)
                      onSelectMarker(isSel ? null : m.id)
                    }}
                    className={cn(
                      'flex w-full items-start gap-1.5 rounded-md px-1.5 py-0.5 text-left text-[10px] leading-snug transition sm:text-[11px]',
                      isSel ? 'bg-neon/15 text-neon' : 'text-silver hover:bg-white/5',
                    )}
                  >
                    <span className="shrink-0 text-xs leading-tight">{preset.symbol}</span>
                    <span className="min-w-0 break-words">
                      {m.note || <em className="text-muted-foreground">{preset.label} (açıklama yok)</em>}
                    </span>
                  </button>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      {/* Bottom Legend Bar */}
      <div className="pointer-events-none absolute right-2.5 bottom-2.5 left-2.5 flex flex-wrap items-center justify-between gap-2">
        <span className="rounded-lg border border-white/15 bg-[#050d17]/85 px-2.5 py-1 text-[10px] font-medium text-silver backdrop-blur-sm sm:text-xs">
          {boss.arenaLegend}
        </span>
        {interactiveDrag && (
          <span className="hidden rounded-lg border border-neon/30 bg-[#050d17]/85 px-2 py-1 text-[10px] text-neon backdrop-blur-sm sm:inline-flex">
            Oyuncu & işaret ikonlarını sürükleyerek yerleştirebilirsiniz
          </span>
        )}
      </div>
    </div>
  )
}

export function BarrowDeepsTacticsPanel() {
  const { data: raidData, loading: rosterLoading } = useRaidSystem()
  const toast = useToast()

  const [subView, setSubView] = useState<'tactics' | 'roadmap'>('tactics')
  const [selectedBossId, setSelectedBossId] = useState<string>(BARROW_BOSS_GUIDES[0].id)
  const [selectedRosterKey, setSelectedRosterKey] = useState<string>('')
  const [highlightedSlotId, setHighlightedSlotId] = useState<string | null>(null)
  const [showOverlays, setShowOverlays] = useState(true)
  const [fullscreenOpen, setFullscreenOpen] = useState(false)
  const [canEditPositions, setCanEditPositions] = useState(false)
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle')
  const [customPositionsByKey, setCustomPositionsByKey] = useState<
    Record<string, Record<string, { x: number; y: number }>>
  >({})
  const [customMarkersByKey, setCustomMarkersByKey] = useState<Record<string, CustomTacticalMarker[]>>({})
  const [tacticsByBossId, setTacticsByBossId] = useState<StoredBossTacticsMap>({})
  const [editingSection, setEditingSection] = useState<
    null | 'summary' | 'totems' | 'abilities' | 'role:tank' | 'role:healer' | 'role:melee' | 'role:ranged'
  >(null)
  const [tacticSaving, setTacticSaving] = useState(false)

  // Draft states for inline tactic editors
  const [quickMetaDraft, setQuickMetaDraft] = useState<Array<{ label: string; value: string }>>([])
  const [wipeConditionDraft, setWipeConditionDraft] = useState('')
  const [ptrNoteDraft, setPtrNoteDraft] = useState('')
  const [potionsDraft, setPotionsDraft] = useState<string[]>([])
  const [newPotionInput, setNewPotionInput] = useState('')
  const [totemDraft, setTotemDraft] = useState<StoredBossTotemBreakdownOverride | null>(null)
  const [abilitiesDraft, setAbilitiesDraft] = useState<StoredBossAbilityOverride[]>([])
  const [roleLinesDraft, setRoleLinesDraft] = useState<string[]>([])

  const [selectedMarkerId, setSelectedMarkerId] = useState<string | null>(null)
  const [markerNoteDraft, setMarkerNoteDraft] = useState('')
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0)
  const [lootExpanded, setLootExpanded] = useState(false)
  const latestPositionsRef = useRef<Record<string, Record<string, { x: number; y: number }>>>({})
  const latestMarkersRef = useRef<Record<string, CustomTacticalMarker[]>>({})

  // Load persisted tactical positions, custom markers & boss tactic overrides from server
  useEffect(() => {
    let cancelled = false
    fetch('/api/strategy/positions', {
      credentials: 'same-origin',
      headers: authHeaders(),
      cache: 'no-store',
    })
      .then(async (res) => {
        const json = (await res.json().catch(() => ({}))) as {
          ok?: boolean
          positions?: Record<string, Record<string, { x: number; y: number }>>
          markers?: Record<string, CustomTacticalMarker[]>
          tactics?: StoredBossTacticsMap
          canEdit?: boolean
        }
        if (cancelled || !res.ok || !json.ok) return
        const serverPositions = json.positions || {}
        const serverMarkers = json.markers || {}
        latestPositionsRef.current = serverPositions
        latestMarkersRef.current = serverMarkers
        setCustomPositionsByKey(serverPositions)
        setCustomMarkersByKey(serverMarkers)
        setTacticsByBossId(json.tactics || {})
        setCanEditPositions(Boolean(json.canEdit))
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  // Extract all Barrow Deeps sub-rosters from live /api/raid-system events (auto-prioritizing Kırmızı Takım)
  const rosterOptions = useMemo<BarrowRosterOption[]>(() => {
    const events: RaidEvent[] = raidData?.raidSystem?.events || []
    const barrowEvents = events
      .filter((ev) => ev.raidId === 'barrow' || ev.raidName.toLowerCase().includes('barrow'))
      .sort((a, b) => {
        // Active / non-archived first, then closest/newest scheduledAt
        const archDiff = (a.status === 'ARCHIVED' ? 1 : 0) - (b.status === 'ARCHIVED' ? 1 : 0)
        if (archDiff !== 0) return archDiff
        return new Date(b.scheduledAt).getTime() - new Date(a.scheduledAt).getTime()
      })

    const options: BarrowRosterOption[] = []
    for (const ev of barrowEvents) {
      let maxSubRosterCount = 0
      if (ev.rosters && ev.rosters.length > 0) {
        for (const r of ev.rosters) {
          const assignedPlayers: LiveRosterPlayer[] = (ev.signups || [])
            .filter((s) => s.assignment === r.id)
            .map((s) => ({
              id: s.id,
              characterName: s.characterName,
              wowClass: s.wowClass,
              spec: s.spec,
              role: s.role,
              level: s.level,
            }))
          if (assignedPlayers.length > maxSubRosterCount) {
            maxSubRosterCount = assignedPlayers.length
          }
          options.push({
            key: `${ev.id}::${r.id}`,
            eventId: ev.id,
            eventDate: formatEventShortDate(ev.scheduledAt),
            rosterId: r.id,
            rosterName: r.name,
            color: r.color,
            leader: r.leader,
            players: assignedPlayers,
            isRedTeam: isRedTeamRoster(r),
          })
        }
      }
      const allNonBench: LiveRosterPlayer[] = (ev.signups || [])
        .filter((s) => s.assignment !== 'BENCH')
        .map((s) => ({
          id: s.id,
          characterName: s.characterName,
          wowClass: s.wowClass,
          spec: s.spec,
          role: s.role,
          level: s.level,
        }))
      if (!ev.rosters || ev.rosters.length === 0 || allNonBench.length > maxSubRosterCount) {
        options.push({
          key: `${ev.id}::all`,
          eventId: ev.id,
          eventDate: formatEventShortDate(ev.scheduledAt),
          rosterId: 'all',
          rosterName: ev.rosters && ev.rosters.length > 0 ? `${ev.raidName} — Tüm Kadro` : ev.raidName,
          players: allNonBench,
          isRedTeam: false,
        })
      }
    }

    // Sort: Kırmızı Takım with players first, then any roster with players (bigger rosters first)
    options.sort((a, b) => {
      const aScore = (a.isRedTeam ? 10 : 0) + (a.players.length > 0 ? 5 : 0)
      const bScore = (b.isRedTeam ? 10 : 0) + (b.players.length > 0 ? 5 : 0)
      if (aScore !== bScore) return bScore - aScore
      return b.players.length - a.players.length
    })

    return options
  }, [raidData])

  useEffect(() => {
    if (rosterOptions.length === 0) return
    if (!selectedRosterKey || !rosterOptions.some((o) => o.key === selectedRosterKey)) {
      setSelectedRosterKey(rosterOptions[0].key)
    }
  }, [rosterOptions, selectedRosterKey])

  const activeRoster = useMemo(
    () => rosterOptions.find((o) => o.key === selectedRosterKey) || rosterOptions[0] || null,
    [rosterOptions, selectedRosterKey],
  )

  const activePlayers = useMemo(() => activeRoster?.players ?? [], [activeRoster])

  const boss = useMemo(
    () => BARROW_BOSS_GUIDES.find((b) => b.id === selectedBossId) || BARROW_BOSS_GUIDES[0],
    [selectedBossId],
  )

  const narratedGuide = useMemo(() => getNarratedGuide(boss.id), [boss.id])
  const [arenaViewMode, setArenaViewMode] = useState<'narrated' | 'board'>(() =>
    getNarratedGuide(BARROW_BOSS_GUIDES[0].id) ? 'narrated' : 'board',
  )

  useEffect(() => {
    setArenaViewMode(narratedGuide ? 'narrated' : 'board')
  }, [boss.id, narratedGuide])

  const placedPlayers = useMemo(
    () => placeRosterOnBoss(boss.slots, activePlayers),
    [boss.slots, activePlayers],
  )

  const roleCounts = useMemo(() => {
    const counts: Record<RaidRoleType, number> = { TANK: 0, HEALER: 0, MELEE: 0, RANGED: 0 }
    for (const p of activePlayers) counts[p.role] = (counts[p.role] || 0) + 1
    return counts
  }, [activePlayers])

  const layoutKey = `${boss.id}::${slugifyTeamKey(activeRoster?.rosterName)}`
  const customPositions = customPositionsByKey[layoutKey] || customPositionsByKey[boss.id] || {}
  const customMarkers = useMemo(
    () => customMarkersByKey[layoutKey] || customMarkersByKey[boss.id] || [],
    [customMarkersByKey, layoutKey, boss.id],
  )
  const hasCustomPositions = Object.keys(customPositions).length > 0
  const allowDrag = canEditPositions || Boolean(raidData?.isOfficer || raidData?.isGm)

  const selectedMarker = useMemo(
    () => customMarkers.find((m) => m.id === selectedMarkerId) || null,
    [customMarkers, selectedMarkerId],
  )

  useEffect(() => {
    setMarkerNoteDraft(selectedMarker?.note ?? '')
  }, [selectedMarker?.id, selectedMarker?.note])

  const persistLayout = useCallback(
    async (
      targetKey: string,
      payload: {
        positions?: Record<string, { x: number; y: number }> | null
        markers?: CustomTacticalMarker[] | null
      },
    ) => {
      if (!allowDrag) return
      setSaveState('saving')
      try {
        const res = await fetch('/api/strategy/positions', {
          method: 'POST',
          credentials: 'same-origin',
          headers: authHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({ layoutKey: targetKey, ...payload }),
        })
        const json = (await res.json().catch(() => ({}))) as {
          ok?: boolean
          error?: string
          positions?: Record<string, Record<string, { x: number; y: number }>>
          markers?: Record<string, CustomTacticalMarker[]>
        }
        if (!res.ok || !json.ok) {
          throw new Error(json.error || 'Değişiklikler kaydedilemedi.')
        }
        if (json.positions) {
          latestPositionsRef.current = json.positions
          setCustomPositionsByKey(json.positions)
        }
        if (json.markers) {
          latestMarkersRef.current = json.markers
          setCustomMarkersByKey(json.markers)
        }
        setSaveState('saved')
        setTimeout(() => setSaveState((s) => (s === 'saved' ? 'idle' : s)), 2500)
      } catch (err) {
        setSaveState('idle')
        toast({
          title: 'Kaydedilemedi',
          description: err instanceof Error ? err.message : 'Sunucuya kaydedilirken hata oluştu.',
          variant: 'error',
        })
      }
    },
    [allowDrag, toast],
  )

  const handleMoveSlot = (slotId: string, x: number, y: number) => {
    setCustomPositionsByKey((prev) => {
      const updatedForKey = {
        ...(prev[layoutKey] || prev[boss.id] || {}),
        [slotId]: { x, y },
      }
      const nextAll = { ...prev, [layoutKey]: updatedForKey }
      latestPositionsRef.current = nextAll
      return nextAll
    })
  }

  const handleDragEnd = () => {
    const currentLayout = latestPositionsRef.current[layoutKey]
    if (currentLayout && Object.keys(currentLayout).length > 0) {
      void persistLayout(layoutKey, { positions: currentLayout })
    }
  }

  const handleResetPositions = () => {
    setCustomPositionsByKey((prev) => {
      const next = { ...prev }
      delete next[layoutKey]
      delete next[boss.id]
      latestPositionsRef.current = next
      return next
    })
    void persistLayout(layoutKey, { positions: null })
  }

  const handleAddMarker = (iconId: string) => {
    if (!allowDrag) return
    const preset = getMarkerPreset(iconId)
    const existing = latestMarkersRef.current[layoutKey] || latestMarkersRef.current[boss.id] || []
    const offset = existing.length % 6
    const newMarker: CustomTacticalMarker = {
      id: `m-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      icon: preset.id,
      x: Math.min(82, 22 + offset * 6),
      y: Math.min(78, 22 + (existing.length % 4) * 7),
      note: preset.defaultNote,
    }
    const nextList = [...existing, newMarker]
    latestMarkersRef.current = { ...latestMarkersRef.current, [layoutKey]: nextList }
    setCustomMarkersByKey((prev) => ({ ...prev, [layoutKey]: nextList }))
    setHighlightedSlotId(null)
    setSelectedMarkerId(newMarker.id)
    setMarkerNoteDraft(newMarker.note)
    void persistLayout(layoutKey, { markers: nextList })
  }

  const handleMoveMarker = (markerId: string, x: number, y: number) => {
    setCustomMarkersByKey((prev) => {
      const curr = prev[layoutKey] || prev[boss.id] || []
      const nextList = curr.map((m) => (m.id === markerId ? { ...m, x, y } : m))
      const nextAll = { ...prev, [layoutKey]: nextList }
      latestMarkersRef.current = nextAll
      return nextAll
    })
  }

  const handleMarkerDragEnd = () => {
    const nextList = latestMarkersRef.current[layoutKey]
    if (Array.isArray(nextList)) {
      void persistLayout(layoutKey, { markers: nextList })
    }
  }

  const handleSaveMarkerNote = () => {
    if (!selectedMarkerId) return
    const curr = latestMarkersRef.current[layoutKey] || latestMarkersRef.current[boss.id] || []
    const nextList = curr.map((m) =>
      m.id === selectedMarkerId ? { ...m, note: markerNoteDraft.trim().slice(0, 140) } : m,
    )
    latestMarkersRef.current = { ...latestMarkersRef.current, [layoutKey]: nextList }
    setCustomMarkersByKey((prev) => ({ ...prev, [layoutKey]: nextList }))
    void persistLayout(layoutKey, { markers: nextList })
  }

  const handleDeleteMarker = (markerId: string) => {
    const curr = latestMarkersRef.current[layoutKey] || latestMarkersRef.current[boss.id] || []
    const nextList = curr.filter((m) => m.id !== markerId)
    latestMarkersRef.current = { ...latestMarkersRef.current, [layoutKey]: nextList }
    setCustomMarkersByKey((prev) => ({ ...prev, [layoutKey]: nextList }))
    if (selectedMarkerId === markerId) setSelectedMarkerId(null)
    void persistLayout(layoutKey, { markers: nextList })
  }

  // Close inline tactic editor when switching bosses
  useEffect(() => {
    setEditingSection(null)
    setOpenFaqIdx(0)
    setLootExpanded(false)
  }, [boss.id])

  const bossOverride: StoredBossTacticOverride | undefined = tacticsByBossId[boss.id]
  const defaultQuickMeta = useMemo(() => {
    const baseMeta = (boss.quickMeta || []).filter(
      (m) => !['raid', 'hasar tipi'].includes(m.label.toLowerCase()),
    )
    return (baseMeta.length > 4 ? baseMeta.filter((m) => m.label.toLowerCase() !== 'kadro') : baseMeta).slice(0, 4)
  }, [boss.quickMeta])
  const effectiveQuickMeta = bossOverride?.quickMeta ?? defaultQuickMeta
  const effectiveWipeCondition =
    bossOverride && 'wipeCondition' in bossOverride ? bossOverride.wipeCondition : boss.wipeCondition
  const effectivePtrNote =
    bossOverride && 'ptrNote' in bossOverride ? bossOverride.ptrNote : boss.ptrNote
  const effectivePotions = bossOverride?.recommendedPotions ?? boss.recommendedPotions
  const effectiveTotemBreakdown: StoredBossTotemBreakdownOverride | undefined =
    bossOverride?.totemBreakdown ?? boss.totemBreakdown
  const effectiveAbilities: StoredBossAbilityOverride[] =
    bossOverride?.abilities ?? boss.abilities
  const effectiveRoleDirectives = {
    tank: bossOverride?.roleDirectives?.tank ?? boss.roleDirectives.tank,
    healer: bossOverride?.roleDirectives?.healer ?? boss.roleDirectives.healer,
    melee: bossOverride?.roleDirectives?.melee ?? boss.roleDirectives.melee,
    ranged: bossOverride?.roleDirectives?.ranged ?? boss.roleDirectives.ranged,
  }

  const persistBossTacticPatch = useCallback(
    async (
      bossId: string,
      patch: {
        summary?: string | null
        ptrNote?: string | null
        wipeCondition?: string | null
        quickMeta?: Array<{ label: string; value: string }> | null
        recommendedPotions?: string[] | null
        totemBreakdown?: StoredBossTotemBreakdownOverride | null
        abilities?: StoredBossAbilityOverride[] | null
        roleDirectives?: {
          tank?: string[] | null
          healer?: string[] | null
          melee?: string[] | null
          ranged?: string[] | null
        } | null
      },
      successMsg = 'Taktik notları kaydedildi.',
    ) => {
      if (!allowDrag) return false
      setTacticSaving(true)
      try {
        const res = await fetch('/api/strategy/tactics', {
          method: 'POST',
          credentials: 'same-origin',
          headers: authHeaders({ 'Content-Type': 'application/json' }),
          body: JSON.stringify({ bossId, patch }),
        })
        const json = (await res.json().catch(() => ({}))) as {
          ok?: boolean
          error?: string
          tactics?: StoredBossTacticsMap
        }
        if (!res.ok || !json.ok) {
          throw new Error(json.error || 'Taktik kaydedilemedi.')
        }
        if (json.tactics) {
          setTacticsByBossId(json.tactics)
        }
        setEditingSection(null)
        toast({ title: 'Kaydedildi', description: successMsg, variant: 'success' })
        return true
      } catch (err) {
        toast({
          title: 'Kaydedilemedi',
          description: err instanceof Error ? err.message : 'Taktik kaydedilirken hata oluştu.',
          variant: 'error',
        })
        return false
      } finally {
        setTacticSaving(false)
      }
    },
    [allowDrag, toast],
  )

  const openSummaryEditor = () => {
    const padded = Array.from({ length: 4 }, (_, idx) => {
      const existing = effectiveQuickMeta[idx]
      return {
        label: existing?.label || `Kutu ${idx + 1}`,
        value: existing ? splitCardLines(existing.value).join('\n') : '',
      }
    })
    setQuickMetaDraft(padded)
    setWipeConditionDraft(effectiveWipeCondition || '')
    setPtrNoteDraft(effectivePtrNote || '')
    setPotionsDraft([...effectivePotions])
    setNewPotionInput('')
    setEditingSection('summary')
  }

  const openTotemEditor = () => {
    if (!effectiveTotemBreakdown) return
    setTotemDraft({
      title: effectiveTotemBreakdown.title,
      ruleNote: effectiveTotemBreakdown.ruleNote,
      resurgenceNote: effectiveTotemBreakdown.resurgenceNote,
      totems: effectiveTotemBreakdown.totems.map((t) => ({ ...t })),
    })
    setEditingSection('totems')
  }

  const openAbilitiesEditor = () => {
    setAbilitiesDraft(effectiveAbilities.map((ab) => ({ ...ab })))
    setEditingSection('abilities')
  }

  const openRoleEditor = (roleKey: 'tank' | 'healer' | 'melee' | 'ranged') => {
    setRoleLinesDraft([...effectiveRoleDirectives[roleKey]])
    setEditingSection(`role:${roleKey}`)
  }

  const hasSummaryOverride = Boolean(
    bossOverride &&
      (bossOverride.quickMeta !== undefined ||
        bossOverride.wipeCondition !== undefined ||
        bossOverride.ptrNote !== undefined ||
        bossOverride.recommendedPotions !== undefined ||
        bossOverride.summary !== undefined),
  )
  const hasTotemOverride = Boolean(bossOverride?.totemBreakdown !== undefined)
  const hasAbilitiesOverride = Boolean(bossOverride?.abilities !== undefined)

  const highlightedEntry = placedPlayers.find((p) => p.slot.slotId === highlightedSlotId) || null
  const week1Bosses = BARROW_BOSS_GUIDES.filter((b) => b.wing === 'week1')
  const vordanaarBosses = BARROW_BOSS_GUIDES.filter((b) => b.wing === 'vordanaar')

  return (
    <div className="space-y-3">
      {/* Standardized Raid Overview & Segmented Tab Switcher */}
      <div className="rounded-xl border border-gold/25 bg-gradient-to-br from-[#0b1f35] via-[#081626] to-[#071422] px-4 py-3">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <h3 className="font-display text-sm font-bold text-foreground sm:text-base">
              {BARROW_DEEPS_OVERVIEW.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-medium">
              <span className="text-gold">10-Man · Phase 1</span>
              <span className="text-border">·</span>
              <span className="text-rose-300">World Buff Çalışmaz</span>
              <span className="text-border">·</span>
              <span className="text-emerald-300">Attunement Yok</span>
              <span className="text-border">·</span>
              <span className="text-neon">8 Boss</span>
            </div>
          </div>

          <div className="grid shrink-0 grid-cols-2 gap-1 rounded-lg border border-border/80 bg-[#050d17] p-1 sm:w-[368px]">
            <button
              type="button"
              onClick={() => setSubView('tactics')}
              className={cn(
                'inline-flex w-full items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition',
                subView === 'tactics'
                  ? 'bg-gold/15 text-gold ring-1 ring-gold/50'
                  : 'text-silver hover:text-foreground',
              )}
            >
              <Swords className="size-3.5 shrink-0" />
              Boss Taktikleri
            </button>
            <button
              type="button"
              onClick={() => setSubView('roadmap')}
              className={cn(
                'inline-flex w-full items-center justify-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition',
                subView === 'roadmap'
                  ? 'bg-neon/15 text-neon ring-1 ring-neon/50'
                  : 'text-silver hover:text-foreground',
              )}
            >
              <MapIcon className="size-3.5 shrink-0" />
              Yol Haritası & Hazırlık
            </button>
          </div>
        </div>
      </div>

      {/* VIEW 1: YOL HARİTASI, KAPI & HAZIRLIK */}
      {subView === 'roadmap' ? (
        <div className="space-y-5">
          {/* Interactive Dungeon Map */}
          <div className="rounded-xl border border-border bg-[#071422] p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-gold uppercase">
                <Compass className="size-4 text-neon" />
                The Barrow Deeps — İnteraktif Zindan Yol Haritası
              </h4>
              <span className="text-xs text-muted-foreground">
                Bir boss pinine tıklayarak doğrudan taktik haritasına ve Kırmızı Takım yerleşimine geçin
              </span>
            </div>

            <div className="relative aspect-video w-full overflow-hidden rounded-xl border border-gold/30 bg-[#050d17]">
              <img
                src={BARROW_DEEPS_OVERVIEW.roadmapImage}
                alt="Barrow Deeps Yol Haritası"
                className="size-full object-cover"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050d17]/75 via-transparent to-[#050d17]/25" />

              {/* 3 External Raid Entrance Gate Pins */}
              {BARROW_DEEPS_OVERVIEW.entrances.map((ent) => (
                <div
                  key={ent.name}
                  style={{ left: `${ent.mapPin.x}%`, top: `${ent.mapPin.y}%` }}
                  className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
                >
                  <div className="flex flex-col items-center">
                    <div className="flex size-7 items-center justify-center rounded-full border-2 border-emerald-400 bg-emerald-950/95 text-emerald-300 shadow-[0_0_16px_rgb(52_211_153/0.65)]">
                      <DoorOpen className="size-3.5" />
                    </div>
                    <span className="mt-0.5 rounded border border-emerald-400/60 bg-[#050d17]/95 px-1.5 py-0.5 text-[9px] font-bold whitespace-nowrap text-emerald-300 shadow sm:text-[10px]">
                      GİRİŞ · {ent.name.replace(' (Ana Giriş)', '').replace(' Girişi', '')}
                    </span>
                  </div>
                </div>
              ))}

              {/* Vord'anaar Sealed Door Pin */}
              <div
                style={{ left: '77%', top: '50%' }}
                className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2"
              >
                <div className="flex flex-col items-center">
                  <div className="flex size-8 items-center justify-center rounded-full border-2 border-gold bg-[#08121e]/95 text-gold shadow-[0_0_16px_rgb(212_175_55/0.6)]">
                    <Lock className="size-4" />
                  </div>
                  <span className="mt-1 rounded border border-gold/50 bg-[#050d17]/95 px-1.5 py-0.5 text-[9px] font-bold whitespace-nowrap text-gold sm:text-[10px]">
                    Vord&apos;anaar Kapısı (5 Shard)
                  </span>
                </div>
              </div>

              {/* 8 Boss Pins (Only published pilot boss is active right now) */}
              {BARROW_BOSS_GUIDES.map((b) => {
                const isPublished = Boolean(b.published)
                return (
                  <button
                    key={b.id}
                    type="button"
                    disabled={!isPublished}
                    style={{ left: `${b.mapPin.x}%`, top: `${b.mapPin.y}%` }}
                    onClick={() => {
                      if (!isPublished) return
                      setSelectedBossId(b.id)
                      setSubView('tactics')
                    }}
                    className={cn(
                      'group absolute -translate-x-1/2 -translate-y-1/2 transition',
                      isPublished ? 'cursor-pointer hover:z-30 hover:scale-110' : 'cursor-not-allowed opacity-65',
                    )}
                    title={isPublished ? `${b.name} — Taktik Panosunu Aç` : `${b.name} — Sıradaki incelemede açılacak`}
                  >
                    <div className="flex flex-col items-center">
                      <span
                        className={cn(
                          'flex size-7 items-center justify-center rounded-full border-2 font-mono text-xs font-bold shadow-[0_0_16px_rgb(0_0_0/0.85)] sm:size-8',
                          isPublished
                            ? 'border-neon bg-neon/20 text-neon ring-4 ring-neon/25 group-hover:bg-neon group-hover:text-[#050d17]'
                            : 'border-border bg-[#071422]/90 text-muted-foreground',
                        )}
                      >
                        {b.order}
                      </span>
                      <span
                        className={cn(
                          'mt-1 rounded border px-1.5 py-0.5 text-[9px] font-bold whitespace-nowrap shadow sm:text-[10px]',
                          isPublished
                            ? 'border-neon/60 bg-[#050d17]/95 text-neon'
                            : 'border-white/10 bg-[#050d17]/85 text-muted-foreground',
                        )}
                      >
                        {b.name} {!isPublished && '· Yakında'}
                      </span>
                    </div>
                  </button>
                )
              })}
            </div>

            {/* Key Facts Grid */}
            <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {BARROW_DEEPS_OVERVIEW.facts.map((f) => (
                <div key={f.label} className="rounded-lg border border-border/80 bg-[#0b1b2d]/70 px-3 py-2">
                  <div className="text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">{f.label}</div>
                  <div className="mt-0.5 text-xs font-bold text-foreground">{f.value}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3 Entrances + Vord'anaar Gate (Brooch of the Wardens) */}
          <div className="grid gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-border bg-[#071422] p-4">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-neon uppercase">
                <Compass className="size-4" />
                3 Farklı Zindan Girişi
              </h4>
              <ul className="mt-3 space-y-2.5">
                {BARROW_DEEPS_OVERVIEW.entrances.map((e) => (
                  <li key={e.name} className="rounded-lg border border-border/70 bg-[#0b1b2d]/60 p-3">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-foreground">{e.name}</span>
                      <Badge className="border-neon/35 text-[10px] text-neon">{e.coords}</Badge>
                    </div>
                    <p className="mt-1 text-xs text-muted-foreground">{e.note}</p>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-gold/30 bg-[#071422] p-4">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-gold uppercase">
                <KeyRound className="size-4" />
                {BARROW_DEEPS_OVERVIEW.watchersGate.title}
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-silver">
                {BARROW_DEEPS_OVERVIEW.watchersGate.summary}
              </p>
              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                {BARROW_DEEPS_OVERVIEW.watchersGate.shards.map((s, idx) => (
                  <div key={s.shard} className="flex items-center gap-2 rounded-lg border border-border/80 bg-[#0b1b2d]/70 px-2.5 py-2 text-xs">
                    <span className="flex size-5 shrink-0 items-center justify-center rounded bg-gold/15 font-mono text-[10px] font-bold text-gold">
                      {idx + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="truncate font-semibold text-foreground">{s.boss}</div>
                      <div className="truncate text-[10px] text-amber-300/90">{s.shard}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Trash Warnings + Consumable Prep */}
          <div className="grid gap-4 lg:grid-cols-[1fr_1.4fr]">
            <div className="rounded-xl border border-rose-500/30 bg-rose-950/15 p-4">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-rose-300 uppercase">
                <AlertTriangle className="size-4" />
                Trash & Çevre Tuzakları (Çok Kritik!)
              </h4>
              <ul className="mt-3 space-y-2">
                {BARROW_DEEPS_OVERVIEW.trashWarnings.map((w) => (
                  <li key={w} className="flex items-start gap-2 text-xs leading-relaxed text-silver">
                    <span className="mt-1.5 size-1.5 shrink-0 rounded-full bg-rose-400" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-border bg-[#071422] p-4">
              <h4 className="flex items-center gap-2 font-display text-sm font-bold text-gold uppercase">
                <Sparkles className="size-4 text-neon" />
                Zorunlu Hazırlık & Consumable Paketi (World Buff Yok!)
              </h4>
              <div className="mt-3 grid gap-3 sm:grid-cols-3">
                {BARROW_DEEPS_OVERVIEW.prepChecklist.map((cat) => (
                  <div key={cat.title} className="rounded-lg border border-border/70 bg-[#0b1b2d]/60 p-3">
                    <div className="text-xs font-bold text-neon">{cat.title}</div>
                    <ul className="mt-2 space-y-1.5">
                      {cat.items.map((it) => (
                        <li key={it} className="text-[11px] leading-snug text-silver/90">
                          • {it}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* VIEW 2: BOSS TAKTİKLERİ & KIRMIZI TAKIM YERLEŞİMİ */
        <div className="space-y-3">
          {/* Unified Compact Wing & Boss Selector Bar (Equal-Width Columns) */}
          <div className="space-y-1.5 rounded-xl border border-border bg-[#071422] px-3 py-2.5">
            <div className="grid grid-cols-1 gap-1.5 md:grid-cols-[205px_minmax(0,1fr)] md:items-center">
              <span className="truncate text-[10px] font-bold tracking-wide text-neon uppercase">
                1. Kanat (5 Boss)
              </span>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                {week1Bosses.map((b) => {
                  const isPublished = Boolean(b.published)
                  return (
                    <button
                      key={b.id}
                      type="button"
                      disabled={!isPublished}
                      onClick={() => {
                        if (!isPublished) return
                        setSelectedBossId(b.id)
                        setHighlightedSlotId(null)
                      }}
                      title={b.name}
                      className={cn(
                        'flex w-full min-w-0 items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition',
                        !isPublished
                          ? 'cursor-not-allowed border-border/50 bg-[#071422]/60 text-muted-foreground/70 opacity-65'
                          : selectedBossId === b.id
                            ? 'border-gold bg-gold/15 text-gold shadow-[0_0_12px_rgb(212_175_55/0.15)]'
                            : 'border-border/75 bg-[#0b1b2d]/70 text-silver hover:border-neon/40 hover:text-foreground',
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className="shrink-0 font-mono text-[10px] opacity-70">#{b.order}</span>
                        <span className="truncate">{b.name}</span>
                      </span>
                      {getNarratedGuide(b.id) ? (
                        <PlayCircle className="size-3.5 shrink-0 text-gold" />
                      ) : !isPublished ? (
                        <span className="shrink-0 text-[9px] opacity-75">Yakında</span>
                      ) : null}
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="grid grid-cols-1 gap-1.5 md:grid-cols-[205px_minmax(0,1fr)] md:items-center">
              <span className="inline-flex items-center gap-1 truncate text-[10px] font-bold tracking-wide text-amber-300 uppercase">
                <Lock className="size-3 shrink-0" />
                2. Vord&apos;anaar Kapısı
              </span>
              <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
                {vordanaarBosses.map((b) => {
                  const isPublished = Boolean(b.published)
                  return (
                    <button
                      key={b.id}
                      type="button"
                      disabled={!isPublished}
                      onClick={() => {
                        if (!isPublished) return
                        setSelectedBossId(b.id)
                        setHighlightedSlotId(null)
                      }}
                      title={b.name}
                      className={cn(
                        'flex w-full min-w-0 items-center justify-between gap-1.5 rounded-lg border px-2.5 py-1.5 text-left text-xs font-semibold transition',
                        !isPublished
                          ? 'cursor-not-allowed border-border/50 bg-[#071422]/60 text-muted-foreground/70 opacity-65'
                          : selectedBossId === b.id
                            ? 'border-gold bg-gold/15 text-gold shadow-[0_0_12px_rgb(212_175_55/0.15)]'
                            : 'border-border/75 bg-[#0b1b2d]/70 text-silver hover:border-amber-400/50 hover:text-foreground',
                      )}
                    >
                      <span className="flex min-w-0 items-center gap-1.5">
                        <span className="shrink-0 font-mono text-[10px] opacity-70">#{b.order}</span>
                        <span className="truncate">{b.name}</span>
                      </span>
                      {getNarratedGuide(b.id) ? (
                        <PlayCircle className="size-3.5 shrink-0 text-gold" />
                      ) : isPublished ? (
                        <span className="shrink-0 rounded bg-amber-500/20 px-1 py-0.5 font-mono text-[8px] font-bold text-amber-300">
                          KAPI
                        </span>
                      ) : (
                        <span className="shrink-0 text-[9px] opacity-75">Yakında</span>
                      )}
                    </button>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Compact Visual Boss Header Card */}
          <div className="rounded-xl border border-border bg-[#071422] px-3.5 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge className="border-gold/50 bg-gold/15 px-1.5 py-0.5 text-[10px] text-gold">#{boss.order}</Badge>
                <h4 className="font-display text-base font-bold text-gold sm:text-lg">{boss.name}</h4>
                {boss.wowheadNpcUrl && (
                  <a
                    href={boss.wowheadNpcUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-md border border-gold/30 bg-gold/10 px-1.5 py-0.5 text-[10px] font-semibold text-gold transition hover:bg-gold/20"
                  >
                    Wowhead
                    <ExternalLink className="size-2.5" />
                  </a>
                )}
                <Badge
                  className={cn(
                    'px-1.5 py-0.5 text-[10px]',
                    boss.difficulty === 'Çok Zor' || boss.difficulty === 'Final'
                      ? 'border-rose-500/50 bg-rose-500/15 text-rose-300'
                      : boss.difficulty === 'Zor'
                        ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                        : 'border-emerald-500/45 bg-emerald-500/10 text-emerald-300',
                  )}
                >
                  {boss.difficulty}
                </Badge>
                {boss.shardDrop && (
                  <Badge className="border-purple-400/45 bg-purple-500/15 px-1.5 py-0.5 text-[10px] text-purple-200">
                    Shard: {boss.shardDrop}
                  </Badge>
                )}
                {boss.damageSchools.map((sc) => (
                  <Badge key={sc} className="border-border bg-[#0b1b2d] px-1.5 py-0.5 text-[10px] text-silver">
                    {sc}
                  </Badge>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {hasSummaryOverride && (
                  <Badge className="border-neon/35 bg-neon/10 px-1.5 py-0.5 text-[10px] text-neon">Özel Not</Badge>
                )}
                {allowDrag && editingSection !== 'summary' && (
                  <button
                    type="button"
                    onClick={openSummaryEditor}
                    className="inline-flex items-center gap-1 rounded-lg border border-gold/40 bg-gold/10 px-2 py-1 text-[11px] font-semibold text-gold transition hover:bg-gold/20"
                  >
                    <Pencil className="size-3" />
                    Düzenle
                  </button>
                )}
              </div>
            </div>

            {editingSection === 'summary' ? (
              <div className="mt-3 space-y-3 rounded-xl border border-gold/35 bg-[#0b1b2d]/85 p-3.5">
                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold text-emerald-400 uppercase">
                    Özet Bilgi Kutucukları (Her satıra bir bilgi yazın)
                  </label>
                  <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
                    {quickMetaDraft.map((box, idx) => (
                      <div key={idx} className="space-y-1.5 rounded-lg border border-border/80 bg-[#071422]/85 p-2.5">
                        <input
                          type="text"
                          value={box.label}
                          onChange={(e) =>
                            setQuickMetaDraft((prev) =>
                              prev.map((item, i) => (i === idx ? { ...item, label: e.target.value } : item)),
                            )
                          }
                          placeholder={`Kutu ${idx + 1} Başlığı`}
                          maxLength={48}
                          className={cn(inputClass, 'w-full py-1 text-[11px] font-bold text-emerald-300 uppercase')}
                        />
                        <textarea
                          rows={3}
                          value={box.value}
                          onChange={(e) =>
                            setQuickMetaDraft((prev) =>
                              prev.map((item, i) => (i === idx ? { ...item, value: e.target.value } : item)),
                            )
                          }
                          placeholder="Her satıra bir bilgi..."
                          maxLength={280}
                          className={cn(inputClass, 'w-full resize-y text-xs leading-snug')}
                        />
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="mb-1.5 block text-[11px] font-semibold text-emerald-400 uppercase">
                    5. Kutu — Önerilen İksirler (Her öğe ayrı satırda listelenir)
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {potionsDraft.map((pot, idx) => (
                      <span
                        key={`${pot}-${idx}`}
                        className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/15 px-2.5 py-1 text-[11px] text-emerald-200"
                      >
                        {pot}
                        <button
                          type="button"
                          onClick={() => setPotionsDraft((prev) => prev.filter((_, i) => i !== idx))}
                          aria-label={`${pot} kaldır`}
                          className="rounded-full p-0.5 text-emerald-300 transition hover:bg-rose-500/30 hover:text-rose-200"
                        >
                          <X className="size-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <input
                      type="text"
                      value={newPotionInput}
                      onChange={(e) => setNewPotionInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') {
                          e.preventDefault()
                          const clean = newPotionInput.trim()
                          if (clean && potionsDraft.length < 16) {
                            setPotionsDraft((prev) => [...prev, clean])
                            setNewPotionInput('')
                          }
                        }
                      }}
                      placeholder="Yeni iksir veya eşya ekle..."
                      maxLength={100}
                      className={cn(inputClass, 'min-w-[200px] flex-1 py-1.5 text-xs')}
                    />
                    <button
                      type="button"
                      onClick={() => {
                        const clean = newPotionInput.trim()
                        if (clean && potionsDraft.length < 16) {
                          setPotionsDraft((prev) => [...prev, clean])
                          setNewPotionInput('')
                        }
                      }}
                      className="inline-flex items-center gap-1 rounded-lg border border-emerald-500/45 bg-emerald-500/15 px-2.5 py-1.5 text-xs font-semibold text-emerald-200 transition hover:bg-emerald-500/25"
                    >
                      <Plus className="size-3.5" />
                      Ekle
                    </button>
                  </div>
                </div>

                <div className="grid gap-2.5 md:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-rose-300 uppercase">
                      Wipe Sebebi (Tek Satır Uyarı)
                    </label>
                    <input
                      type="text"
                      value={wipeConditionDraft}
                      onChange={(e) => setWipeConditionDraft(e.target.value)}
                      maxLength={500}
                      placeholder="Örn: Yanlış totem önceliği veya patlama..."
                      className={cn(inputClass, 'w-full py-1.5 text-xs')}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-amber-300 uppercase">
                      Raid Lideri / Ek Uyarı Notu (Opsiyonel)
                    </label>
                    <input
                      type="text"
                      value={ptrNoteDraft}
                      onChange={(e) => setPtrNoteDraft(e.target.value)}
                      maxLength={800}
                      placeholder="Boş bırakılırsa gizlenir..."
                      className={cn(inputClass, 'w-full py-1.5 text-xs')}
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={tacticSaving}
                      onClick={() => {
                        const cleanMeta = quickMetaDraft
                          .map((m) => ({ label: m.label.trim(), value: m.value.trim() }))
                          .filter((m) => m.label && m.value)
                        void persistBossTacticPatch(
                          boss.id,
                          {
                            quickMeta: cleanMeta,
                            wipeCondition: wipeConditionDraft.trim(),
                            ptrNote: ptrNoteDraft.trim(),
                            recommendedPotions: potionsDraft,
                          },
                          'Boss özet kutucukları güncellendi.',
                        )
                      }}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-[#e8c65a] to-[#b8922a] px-3 py-1.5 text-xs font-semibold text-[#1a1305] transition hover:brightness-110 disabled:opacity-60"
                    >
                      <Save className="size-3.5" />
                      {tacticSaving ? 'Kaydediliyor...' : 'Kaydet'}
                    </button>
                    <button
                      type="button"
                      disabled={tacticSaving}
                      onClick={() => setEditingSection(null)}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-[#071422] px-3 py-1.5 text-xs text-silver transition hover:border-white/30"
                    >
                      <X className="size-3.5" />
                      İptal
                    </button>
                  </div>
                  {hasSummaryOverride && (
                    <button
                      type="button"
                      disabled={tacticSaving}
                      onClick={() =>
                        void persistBossTacticPatch(
                          boss.id,
                          {
                            quickMeta: null,
                            wipeCondition: null,
                            ptrNote: null,
                            recommendedPotions: null,
                            summary: null,
                          },
                          'Boss özet kutucukları varsayılan haline döndürüldü.',
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-xs text-amber-300 transition hover:bg-amber-500/20"
                    >
                      <RotateCcw className="size-3" />
                      Varsayılana Dön
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <>
                {/* Uniform 5-Column Equal-Width Summary Boxes */}
                <div className="mt-2.5 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-5">
                  {effectiveQuickMeta.slice(0, 4).map((m) => {
                    const lines = splitCardLines(m.value)
                    return (
                      <div
                        key={m.label}
                        className="flex flex-col justify-start rounded-lg border border-border/80 bg-[#0b1b2d]/75 px-3 py-2.5"
                      >
                        <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-emerald-400 uppercase">
                          <span className="inline-block size-1.5 shrink-0 rounded-full bg-emerald-400" />
                          <span className="truncate">{m.label}</span>
                        </div>
                        <ul className="space-y-0.5 text-xs leading-snug font-medium text-foreground/95">
                          {lines.map((line, idx) => (
                            <li key={`${idx}-${line}`}>{line}</li>
                          ))}
                        </ul>
                      </div>
                    )
                  })}
                  <div className="flex flex-col justify-start rounded-lg border border-border/80 bg-[#0b1b2d]/75 px-3 py-2.5">
                    <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold tracking-wider text-emerald-400 uppercase">
                      <span className="inline-block size-1.5 shrink-0 rounded-full bg-emerald-400" />
                      <span>İksirler</span>
                    </div>
                    <ul className="space-y-0.5 text-xs leading-snug font-medium text-foreground/95">
                      {(effectivePotions.length > 0 ? effectivePotions : ['Standart Raid İksirleri']).map((pot) => (
                        <li key={pot}>{pot}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Slim 1-line Wipe Condition */}
                {effectiveWipeCondition && (
                  <div className="mt-2 flex items-center gap-2 rounded-lg border border-rose-500/40 bg-rose-950/25 px-2.5 py-1.5 text-[11px] leading-snug text-rose-200">
                    <AlertTriangle className="size-3.5 shrink-0 text-rose-400" />
                    <div>
                      <strong className="font-bold text-rose-300 uppercase">Wipe Sebebi: </strong>
                      <span>{effectiveWipeCondition}</span>
                    </div>
                  </div>
                )}

                {effectivePtrNote && (
                  <p className="mt-2 flex items-center gap-2 rounded-lg border border-amber-500/35 bg-amber-500/10 px-2.5 py-1.5 text-[11px] text-amber-200">
                    <Info className="size-3.5 shrink-0 text-amber-400" />
                    <span>{effectivePtrNote}</span>
                  </p>
                )}
              </>
            )}
          </div>

          {/* FULL-WIDTH TACTICAL ARENA VISUAL + BELOW SLOT ASSIGNMENT & UTILITY GRID */}
          <div className="space-y-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h5 className="flex items-center gap-2 font-display text-xs font-bold tracking-wider text-neon uppercase">
                  <Crosshair className="size-4" />
                  Taktik Arena Görseli & {activeRoster?.rosterName || 'Kırmızı Takım'} Dizilimi
                </h5>
                <div className="flex flex-wrap items-center gap-2">
                  {(!narratedGuide || arenaViewMode === 'board') && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      {saveState === 'saving' && (
                        <Badge className="border-neon/40 bg-neon/10 text-[10px] text-neon">
                          <Save className="size-3 animate-pulse" />
                          Kaydediliyor...
                        </Badge>
                      )}
                      {saveState === 'saved' && (
                        <Badge className="border-emerald-500/50 bg-emerald-500/15 text-[10px] text-emerald-300">
                          <Check className="size-3" />
                          Kaydedildi
                        </Badge>
                      )}
                      <button
                        type="button"
                        onClick={() => setShowOverlays((v) => !v)}
                        className="rounded-lg border border-border bg-[#071422] px-2.5 py-1 text-[11px] text-silver transition hover:border-neon/40 hover:text-neon"
                      >
                        {showOverlays ? 'Ok/Alan Gizle' : 'Ok/Alan Göster'}
                      </button>
                      {hasCustomPositions && allowDrag && (
                        <button
                          type="button"
                          onClick={handleResetPositions}
                          className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1 text-[11px] text-amber-300 transition hover:bg-amber-500/20"
                        >
                          <RotateCcw className="size-3" />
                          Sıfırla
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setFullscreenOpen(true)}
                        className="inline-flex items-center gap-1 rounded-lg border border-gold/40 bg-gold/10 px-2.5 py-1 text-[11px] font-semibold text-gold transition hover:bg-gold/20"
                      >
                        <Maximize2 className="size-3" />
                        Tam Ekran
                      </button>
                    </div>
                  )}
                  {narratedGuide && (
                    <div className="grid shrink-0 grid-cols-2 gap-1 rounded-lg border border-border/80 bg-[#050d17] p-0.5 sm:w-[368px]">
                      <button
                        type="button"
                        onClick={() => setArenaViewMode('narrated')}
                        className={cn(
                          'inline-flex w-full items-center justify-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition',
                          arenaViewMode === 'narrated'
                            ? 'bg-gold/15 text-gold ring-1 ring-gold/50'
                            : 'text-muted-foreground hover:text-foreground',
                        )}
                      >
                        <PlayCircle className="size-3.5 shrink-0" />
                        2D Sesli Anlatım
                      </button>
                      <button
                        type="button"
                        onClick={() => setArenaViewMode('board')}
                        className={cn(
                          'inline-flex w-full items-center justify-center gap-1.5 rounded-md px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition',
                          arenaViewMode === 'board'
                            ? 'bg-neon/15 text-neon ring-1 ring-neon/50'
                            : 'text-muted-foreground hover:text-foreground',
                        )}
                      >
                        Sürükle-Bırak Pano
                      </button>
                    </div>
                  )}
                </div>
              </div>

              {narratedGuide && arenaViewMode === 'narrated' ? (
                <NarratedTacticsPlayer
                  guide={narratedGuide}
                  rosterCount={activePlayers.length}
                  rosterLabel={activeRoster?.rosterName}
                />
              ) : (
                <>
              {/* GM / Officer Quick Raid Marker Palette */}
              {allowDrag && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-[#071422] px-3 py-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="mr-1 text-[11px] font-semibold text-gold">İkon Ekle:</span>
                    {CUSTOM_MARKER_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleAddMarker(preset.id)}
                        title={`${preset.label} ekle (${preset.defaultNote})`}
                        className="inline-flex items-center gap-1 rounded-lg border border-border/80 bg-[#0b1b2d] px-2 py-1 text-xs transition hover:border-gold/60 hover:bg-gold/10"
                      >
                        <span className="text-sm leading-none">{preset.symbol}</span>
                        <span className="hidden text-[10px] text-silver sm:inline">{preset.label}</span>
                      </button>
                    ))}
                  </div>
                  <span className="text-[10px] text-muted-foreground">
                    Tıkla → ekle, sürükle → köşede açıklama yaz
                  </span>
                </div>
              )}

              <TacticalArenaBoard
                boss={boss}
                placedPlayers={placedPlayers}
                customPositions={customPositions}
                onMoveSlot={handleMoveSlot}
                onDragEnd={handleDragEnd}
                customMarkers={customMarkers}
                selectedMarkerId={selectedMarkerId}
                onSelectMarker={setSelectedMarkerId}
                onMoveMarker={handleMoveMarker}
                onMarkerDragEnd={handleMarkerDragEnd}
                highlightedSlotId={highlightedSlotId}
                onHighlightSlot={setHighlightedSlotId}
                showOverlays={showOverlays}
                interactiveDrag={allowDrag}
              />

              {/* Selected Custom Marker Note Editor (GM / Officer) */}
              {selectedMarker && allowDrag && (
                <div className="flex flex-wrap items-center gap-2 rounded-xl border border-gold/45 bg-gold/10 px-3 py-2.5 text-xs">
                  <span className="text-base leading-none">{getMarkerPreset(selectedMarker.icon).symbol}</span>
                  <span className="font-semibold text-gold">{getMarkerPreset(selectedMarker.icon).label}:</span>
                  <input
                    type="text"
                    value={markerNoteDraft}
                    onChange={(e) => setMarkerNoteDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveMarkerNote()
                    }}
                    placeholder="Köşede görünecek ikon açıklamasını yazın..."
                    maxLength={140}
                    className={cn(inputClass, 'min-w-[200px] flex-1 py-1.5 text-xs')}
                  />
                  <button
                    type="button"
                    onClick={handleSaveMarkerNote}
                    className="inline-flex items-center gap-1 rounded-lg bg-gradient-to-b from-[#e8c65a] to-[#b8922a] px-3 py-1.5 text-xs font-semibold text-[#1a1305] transition hover:brightness-110"
                  >
                    <Save className="size-3.5" />
                    Açıklamayı Kaydet
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteMarker(selectedMarker.id)}
                    className="inline-flex items-center gap-1 rounded-lg border border-rose-500/45 bg-rose-500/15 px-2.5 py-1.5 text-xs font-medium text-rose-300 transition hover:bg-rose-500/25"
                  >
                    <Trash2 className="size-3.5" />
                    Sil
                  </button>
                </div>
              )}

              {highlightedEntry && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-neon/40 bg-neon/10 px-3 py-2 text-xs">
                  <div>
                    <span className="font-mono font-bold text-gold">[{highlightedEntry.slot.shortLabel}]</span>{' '}
                    <strong
                      style={{
                        color: highlightedEntry.player
                          ? CLASS_COLORS[highlightedEntry.player.wowClass]
                          : '#e6edf5',
                      }}
                    >
                      {highlightedEntry.player
                        ? `${highlightedEntry.player.characterName} (${highlightedEntry.player.wowClass} · ${highlightedEntry.player.spec})`
                        : `Boş ${roleLabel(highlightedEntry.slot.preferredRole)} Slotu`}
                    </strong>
                    <span className="text-silver"> — {highlightedEntry.slot.duty}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setHighlightedSlotId(null)}
                    className="text-[11px] text-neon underline"
                  >
                    Seçimi Kaldır
                  </button>
                </div>
              )}
                </>
              )}
            </div>

            {boss.fightLoop && (
              <div className="rounded-xl border border-gold/35 bg-gradient-to-br from-[#0c1f34] via-[#081626] to-[#071422] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h5 className="flex items-center gap-2 font-display text-xs font-bold tracking-wider text-gold uppercase">
                    <ListChecks className="size-4 text-neon" />
                    {boss.fightLoop.title}
                  </h5>
                  {boss.fightLoop.footerNote && (
                    <Badge className="border-neon/35 bg-neon/10 text-[10px] text-neon">
                      {boss.fightLoop.footerNote}
                    </Badge>
                  )}
                </div>
                {boss.fightLoop.subtitle && (
                  <p className="mt-1.5 text-xs text-muted-foreground">{boss.fightLoop.subtitle}</p>
                )}
                <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                  {boss.fightLoop.steps.map((st) => (
                    <div
                      key={st.step}
                      className="flex flex-col rounded-xl border border-border/80 bg-[#0b1b2d]/75 p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex size-6 items-center justify-center rounded-full border border-gold/60 bg-gold/15 font-mono text-xs font-bold text-gold">
                          {st.step}
                        </span>
                        {st.badge && (
                          <Badge className="border-neon/35 bg-neon/10 text-[10px] text-neon">{st.badge}</Badge>
                        )}
                      </div>
                      <h6 className="mt-2 font-display text-sm font-bold text-foreground">{st.title}</h6>
                      <p className="mt-1 text-xs leading-relaxed text-silver/90">{st.detail}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Below Arena: Active Roster Selector Strip + Stacked 1-per-row Position Duty List */}
            <div className="space-y-3">
              {/* Aktif Raid Kadrosu Selector Strip (Directly above Position Duty List) */}
              <div className="rounded-xl border border-border/80 bg-[#071422] p-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Users className="size-4 text-rose-400" />
                    <span className="text-xs font-bold text-foreground">Aktif Raid Kadrosu:</span>
                    {rosterOptions.length > 0 ? (
                      <select
                        value={selectedRosterKey}
                        onChange={(e) => {
                          setSelectedRosterKey(e.target.value)
                          setHighlightedSlotId(null)
                        }}
                        aria-label="Barrow Deeps takım seçimi"
                        className="rounded-lg border border-rose-500/45 bg-rose-500/10 px-2.5 py-1 text-xs font-semibold text-rose-200 focus:border-neon focus:outline-none"
                      >
                        {rosterOptions.map((opt) => (
                          <option key={opt.key} value={opt.key} className="bg-[#08121e] text-foreground">
                            {opt.rosterName} ({opt.players.length} Oyuncu{opt.eventDate ? ` · ${opt.eventDate}` : ''})
                          </option>
                        ))}
                      </select>
                    ) : (
                      <Badge className="border-amber-500/40 bg-amber-500/10 text-amber-300">
                        {rosterLoading ? 'Kırmızı Takım yükleniyor...' : 'Giriş yapınca Kırmızı Takım otomatik yerleşir'}
                      </Badge>
                    )}
                    {activeRoster?.leader && (
                      <span className="text-[11px] text-muted-foreground">
                        Lider: <strong className="text-gold">{activeRoster.leader}</strong>
                      </span>
                    )}
                  </div>

                  {activePlayers.length > 0 && (
                    <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                      <Badge className="border-sky-500/40 bg-sky-500/10 text-sky-300">
                        {roleCounts.TANK} Tank
                      </Badge>
                      <Badge className="border-emerald-500/40 bg-emerald-500/10 text-emerald-300">
                        {roleCounts.HEALER} Healer
                      </Badge>
                      <Badge className="border-amber-500/40 bg-amber-500/10 text-amber-300">
                        {roleCounts.MELEE} Melee
                      </Badge>
                      <Badge className="border-purple-500/40 bg-purple-500/10 text-purple-300">
                        {roleCounts.RANGED} Ranged
                      </Badge>
                    </div>
                  )}
                </div>
              </div>

              {/* Pozisyon Görev Listesi (Full-Width, 1 Player Per Row) */}
              <div className="rounded-xl border border-border bg-[#071422] p-4">
                <h5 className="mb-3 flex items-center justify-between font-display text-xs font-bold tracking-wider text-gold uppercase">
                  <span>Pozisyon Görev Listesi ({activeRoster?.rosterName || 'Kırmızı Takım'})</span>
                  <span className="font-mono text-[10px] text-muted-foreground">
                    {activePlayers.length}/{Math.max(10, activePlayers.length)}
                  </span>
                </h5>
                <ul className="space-y-1.5">
                  {placedPlayers.map(({ slot, player }) => {
                    const color = player ? CLASS_COLORS[player.wowClass] || '#c0c8d4' : '#64748b'
                    const isHi = highlightedSlotId === slot.slotId
                    return (
                      <li key={slot.slotId}>
                        <button
                          type="button"
                          onClick={() => setHighlightedSlotId(isHi ? null : slot.slotId)}
                          className={cn(
                            'flex w-full items-center justify-between gap-3 rounded-lg border px-3 py-2 text-left text-xs transition',
                            isHi
                              ? 'border-neon bg-neon/10'
                              : 'border-border/60 bg-[#0b1b2d]/60 hover:border-gold/40',
                          )}
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span className="w-8 shrink-0 rounded bg-[#050d17] py-0.5 text-center font-mono text-[10px] font-bold text-gold">
                              {slot.shortLabel}
                            </span>
                            <span className="truncate font-semibold" style={{ color }}>
                              {player ? player.characterName : `Boş (${roleLabel(slot.preferredRole)})`}
                            </span>
                            {player?.spec && (
                              <span className="hidden text-[10px] text-muted-foreground sm:inline">· {player.spec}</span>
                            )}
                          </div>
                          <span className="shrink-0 text-[11px] text-silver/85">{slot.duty}</span>
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>
          </div>

          {/* Dedicated Elemental Totem Breakdown & Priority Matrix (Elder Tangleclaw) */}
          {effectiveTotemBreakdown && (
            <div className="rounded-xl border border-gold/35 bg-gradient-to-br from-[#0d1f33] via-[#081626] to-[#071422] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h5 className="flex items-center gap-2 font-display text-xs font-bold tracking-wider text-gold uppercase">
                  <Flame className="size-4 text-amber-400" />
                  {effectiveTotemBreakdown.title}
                </h5>
                <div className="flex flex-wrap items-center gap-2">
                  <Badge className="border-rose-500/45 bg-rose-500/15 text-[10px] text-rose-200">
                    DoT / Bleed Dirençli → Direkt Hasar Şart!
                  </Badge>
                  {hasTotemOverride && editingSection !== 'totems' && (
                    <Badge className="border-neon/35 bg-neon/10 text-[10px] text-neon">Özel</Badge>
                  )}
                  {allowDrag && editingSection !== 'totems' && (
                    <button
                      type="button"
                      onClick={openTotemEditor}
                      className="inline-flex items-center gap-1 rounded-lg border border-gold/40 bg-gold/10 px-2.5 py-1 text-[11px] font-semibold text-gold transition hover:bg-gold/20"
                    >
                      <Pencil className="size-3" />
                      Düzenle
                    </button>
                  )}
                </div>
              </div>

              {editingSection === 'totems' && totemDraft ? (
                <div className="mt-3 space-y-3 rounded-xl border border-gold/35 bg-[#071422]/90 p-3.5">
                  <div className="grid gap-3 md:grid-cols-2">
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-gold uppercase">Bölüm Başlığı</label>
                      <input
                        type="text"
                        value={totemDraft.title}
                        onChange={(e) => setTotemDraft({ ...totemDraft, title: e.target.value })}
                        maxLength={140}
                        className={cn(inputClass, 'w-full py-1.5 text-xs')}
                      />
                    </div>
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-amber-300 uppercase">
                        Üst Kural Notu
                      </label>
                      <input
                        type="text"
                        value={totemDraft.ruleNote}
                        onChange={(e) => setTotemDraft({ ...totemDraft, ruleNote: e.target.value })}
                        maxLength={600}
                        className={cn(inputClass, 'w-full py-1.5 text-xs')}
                      />
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    {totemDraft.totems.map((t, idx) => (
                      <div
                        key={idx}
                        className="rounded-xl border border-border/80 bg-[#0b1b2d]/85 p-3 space-y-2"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <label className="text-[10px] font-semibold text-muted-foreground">Sıra:</label>
                          <input
                            type="number"
                            min={1}
                            max={8}
                            value={t.priority}
                            onChange={(e) =>
                              setTotemDraft({
                                ...totemDraft,
                                totems: totemDraft.totems.map((item, i) =>
                                  i === idx ? { ...item, priority: Number(e.target.value) || 1 } : item,
                                ),
                              })
                            }
                            className={cn(inputClass, 'w-14 py-1 text-center font-mono text-xs')}
                          />
                          <select
                            value={t.marker}
                            onChange={(e) =>
                              setTotemDraft({
                                ...totemDraft,
                                totems: totemDraft.totems.map((item, i) =>
                                  i === idx ? { ...item, marker: e.target.value } : item,
                                ),
                              })
                            }
                            aria-label="Totem işareti"
                            className="rounded-lg border border-border bg-[#071422] px-2 py-1 text-xs text-foreground"
                          >
                            {['💀', '❌', '🔺', '🟦', '⭐', '💎', '🌙', '🟠', '⚠️'].map((sym) => (
                              <option key={sym} value={sym}>
                                {sym}
                              </option>
                            ))}
                          </select>
                          <select
                            value={t.element}
                            onChange={(e) =>
                              setTotemDraft({
                                ...totemDraft,
                                totems: totemDraft.totems.map((item, i) =>
                                  i === idx
                                    ? { ...item, element: e.target.value as 'Water' | 'Fire' | 'Air' | 'Earth' }
                                    : item,
                                ),
                              })
                            }
                            aria-label="Totem rengi"
                            className="rounded-lg border border-border bg-[#071422] px-2 py-1 text-xs text-foreground"
                          >
                            <option value="Water">Su (Mavi)</option>
                            <option value="Fire">Ateş (Turuncu)</option>
                            <option value="Air">Hava (Turkuaz)</option>
                            <option value="Earth">Toprak (Kehribar)</option>
                          </select>
                          <input
                            type="text"
                            value={t.name}
                            onChange={(e) =>
                              setTotemDraft({
                                ...totemDraft,
                                totems: totemDraft.totems.map((item, i) =>
                                  i === idx ? { ...item, name: e.target.value } : item,
                                ),
                              })
                            }
                            placeholder="Totem adı..."
                            maxLength={120}
                            className={cn(inputClass, 'min-w-[160px] flex-1 py-1 text-xs font-semibold')}
                          />
                          <input
                            type="text"
                            value={t.badge}
                            onChange={(e) =>
                              setTotemDraft({
                                ...totemDraft,
                                totems: totemDraft.totems.map((item, i) =>
                                  i === idx ? { ...item, badge: e.target.value } : item,
                                ),
                              })
                            }
                            placeholder="Öncelik etiketi..."
                            maxLength={60}
                            className={cn(inputClass, 'w-36 py-1 text-xs')}
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setTotemDraft({
                                ...totemDraft,
                                totems: totemDraft.totems.filter((_, i) => i !== idx),
                              })
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-rose-500/40 bg-rose-500/15 px-2 py-1 text-[11px] text-rose-300 hover:bg-rose-500/25"
                          >
                            <Trash2 className="size-3" />
                            Sil
                          </button>
                        </div>

                        <div className="grid gap-2 md:grid-cols-2">
                          <textarea
                            rows={2}
                            value={t.effect}
                            onChange={(e) =>
                              setTotemDraft({
                                ...totemDraft,
                                totems: totemDraft.totems.map((item, i) =>
                                  i === idx ? { ...item, effect: e.target.value } : item,
                                ),
                              })
                            }
                            placeholder="Totemin özelliği / etkisi..."
                            maxLength={500}
                            className={cn(inputClass, 'w-full resize-y text-xs')}
                          />
                          <textarea
                            rows={2}
                            value={t.howToKill}
                            onChange={(e) =>
                              setTotemDraft({
                                ...totemDraft,
                                totems: totemDraft.totems.map((item, i) =>
                                  i === idx ? { ...item, howToKill: e.target.value } : item,
                                ),
                              })
                            }
                            placeholder="Aksiyon / nasıl kesilir..."
                            maxLength={400}
                            className={cn(inputClass, 'w-full resize-y text-xs')}
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div>
                    <button
                      type="button"
                      disabled={totemDraft.totems.length >= 8}
                      onClick={() =>
                        setTotemDraft({
                          ...totemDraft,
                          totems: [
                            ...totemDraft.totems,
                            {
                              priority: totemDraft.totems.length + 1,
                              element: 'Fire',
                              marker: '⭐',
                              name: 'Yeni Totem / Hedef',
                              badge: `${totemDraft.totems.length + 1}. Öncelik`,
                              effect: '',
                              howToKill: '',
                            },
                          ],
                        })
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-neon/45 bg-neon/10 px-3 py-1.5 text-xs font-semibold text-neon transition hover:bg-neon/20 disabled:opacity-50"
                    >
                      <Plus className="size-3.5" />
                      Yeni Totem Kartı Ekle
                    </button>
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-rose-300 uppercase">
                      Alt Faz / Uyarı Notu (%30 Totemic Resurgence vb.)
                    </label>
                    <textarea
                      rows={2}
                      value={totemDraft.resurgenceNote}
                      onChange={(e) => setTotemDraft({ ...totemDraft, resurgenceNote: e.target.value })}
                      maxLength={600}
                      className={cn(inputClass, 'w-full resize-y text-xs')}
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        disabled={tacticSaving}
                        onClick={() =>
                          void persistBossTacticPatch(
                            boss.id,
                            { totemBreakdown: totemDraft },
                            'Totem özellikleri ve kesim önceliği güncellendi.',
                          )
                        }
                        className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-[#e8c65a] to-[#b8922a] px-3 py-1.5 text-xs font-semibold text-[#1a1305] transition hover:brightness-110 disabled:opacity-60"
                      >
                        <Save className="size-3.5" />
                        {tacticSaving ? 'Kaydediliyor...' : 'Kaydet'}
                      </button>
                      <button
                        type="button"
                        disabled={tacticSaving}
                        onClick={() => setEditingSection(null)}
                        className="inline-flex items-center gap-1 rounded-lg border border-border bg-[#071422] px-3 py-1.5 text-xs text-silver transition hover:border-white/30"
                      >
                        <X className="size-3.5" />
                        İptal
                      </button>
                    </div>
                    {hasTotemOverride && (
                      <button
                        type="button"
                        disabled={tacticSaving}
                        onClick={() =>
                          void persistBossTacticPatch(
                            boss.id,
                            { totemBreakdown: null },
                            'Totem kartları varsayılan haline döndürüldü.',
                          )
                        }
                        className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-xs text-amber-300 transition hover:bg-amber-500/20"
                      >
                        <RotateCcw className="size-3" />
                        Varsayılana Dön
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <>
                  {effectiveTotemBreakdown.ruleNote && (
                    <p className="mt-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs leading-relaxed text-amber-100">
                      {effectiveTotemBreakdown.ruleNote}
                    </p>
                  )}

                  <div className="mt-3 grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
                    {effectiveTotemBreakdown.totems.map((t, idx) => {
                      const styleByEl = {
                        Water: 'border-sky-400/45 bg-sky-950/25 text-sky-300',
                        Fire: 'border-orange-400/45 bg-orange-950/25 text-orange-300',
                        Air: 'border-teal-400/45 bg-teal-950/25 text-teal-300',
                        Earth: 'border-amber-500/40 bg-amber-950/20 text-amber-300',
                      }[t.element]
                      return (
                        <div
                          key={`${t.element}-${t.name}-${idx}`}
                          className={cn(
                            'flex flex-col rounded-xl border p-3.5',
                            styleByEl.split(' ').slice(0, 2).join(' '),
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-white">
                              <span className="text-base leading-none">{t.marker}</span>
                              #{t.priority}
                            </span>
                            {t.badge && (
                              <Badge className={cn('border-current/35 bg-black/30 text-[10px]', styleByEl.split(' ')[2])}>
                                {t.badge}
                              </Badge>
                            )}
                          </div>
                          <h6 className={cn('mt-2 font-display text-sm font-bold', styleByEl.split(' ')[2])}>
                            {t.name}
                          </h6>
                          {t.effect && <p className="mt-1.5 text-xs leading-relaxed text-silver/90">{t.effect}</p>}
                          {t.howToKill && (
                            <p className="mt-auto pt-2.5 text-[11px] leading-snug text-emerald-200">
                              <strong>Aksiyon:</strong> {t.howToKill}
                            </p>
                          )}
                        </div>
                      )
                    })}
                  </div>

                  {effectiveTotemBreakdown.resurgenceNote && (
                    <div className="mt-3 flex items-start gap-2 rounded-lg border border-rose-500/35 bg-rose-950/25 px-3 py-2 text-xs text-rose-200">
                      <AlertTriangle className="mt-0.5 size-4 shrink-0 text-rose-400" />
                      <span>{effectiveTotemBreakdown.resurgenceNote}</span>
                    </div>
                  )}
                </>
              )}
            </div>
          )}

          {/* Role Directives (4 Cards) */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                { key: 'tank', label: 'Tanklar', icon: Shield, tone: 'text-sky-300 border-sky-500/30' },
                { key: 'healer', label: 'Healerlar', icon: Heart, tone: 'text-emerald-300 border-emerald-500/30' },
                { key: 'melee', label: 'Melee DPS', icon: Swords, tone: 'text-amber-300 border-amber-500/30' },
                { key: 'ranged', label: 'Ranged DPS', icon: Crosshair, tone: 'text-purple-300 border-purple-500/30' },
              ] as const
            ).map((r) => {
              const Icon = r.icon
              const lines = effectiveRoleDirectives[r.key]
              const isEditingRole = editingSection === `role:${r.key}`
              const hasRoleOverride = Boolean(bossOverride?.roleDirectives?.[r.key] !== undefined)

              return (
                <div key={r.key} className={cn('rounded-xl border bg-[#071422] p-3.5', r.tone.split(' ')[1])}>
                  <div className="flex items-center justify-between gap-2">
                    <h6 className={cn('flex items-center gap-1.5 font-display text-xs font-bold uppercase', r.tone.split(' ')[0])}>
                      <Icon className="size-3.5" />
                      {r.label}
                    </h6>
                    <div className="flex items-center gap-1">
                      {hasRoleOverride && !isEditingRole && (
                        <span className="rounded bg-neon/15 px-1.5 py-0.5 text-[9px] font-bold text-neon">Özel</span>
                      )}
                      {allowDrag && !isEditingRole && (
                        <button
                          type="button"
                          onClick={() => openRoleEditor(r.key)}
                          title={`${r.label} notlarını düzenle`}
                          className="inline-flex items-center gap-1 rounded-md border border-gold/35 bg-gold/10 px-1.5 py-0.5 text-[10px] font-semibold text-gold transition hover:bg-gold/20"
                        >
                          <Pencil className="size-2.5" />
                          Düzenle
                        </button>
                      )}
                    </div>
                  </div>

                  {isEditingRole ? (
                    <div className="mt-2.5 space-y-2">
                      {roleLinesDraft.map((line, idx) => (
                        <div key={idx} className="flex items-start gap-1.5">
                          <textarea
                            rows={2}
                            value={line}
                            onChange={(e) =>
                              setRoleLinesDraft((prev) =>
                                prev.map((item, i) => (i === idx ? e.target.value : item)),
                              )
                            }
                            placeholder="Rol görevi / notu yazın..."
                            maxLength={400}
                            className={cn(inputClass, 'min-w-0 flex-1 resize-y px-2 py-1 text-[11px] leading-snug')}
                          />
                          <button
                            type="button"
                            onClick={() => setRoleLinesDraft((prev) => prev.filter((_, i) => i !== idx))}
                            aria-label="Maddeyi sil"
                            className="mt-0.5 rounded-md border border-rose-500/40 bg-rose-500/15 p-1 text-rose-300 hover:bg-rose-500/25"
                          >
                            <Trash2 className="size-3" />
                          </button>
                        </div>
                      ))}

                      <button
                        type="button"
                        disabled={roleLinesDraft.length >= 16}
                        onClick={() => setRoleLinesDraft((prev) => [...prev, ''])}
                        className="inline-flex w-full items-center justify-center gap-1 rounded-lg border border-dashed border-neon/45 bg-neon/5 py-1 text-[11px] font-semibold text-neon transition hover:bg-neon/15 disabled:opacity-50"
                      >
                        <Plus className="size-3" />
                        Madde Ekle
                      </button>

                      <div className="flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-2">
                        <button
                          type="button"
                          disabled={tacticSaving}
                          onClick={() =>
                            void persistBossTacticPatch(
                              boss.id,
                              {
                                roleDirectives: {
                                  [r.key]: roleLinesDraft.map((s) => s.trim()).filter(Boolean),
                                },
                              },
                              `${r.label} notları güncellendi.`,
                            )
                          }
                          className="inline-flex items-center gap-1 rounded-md bg-gradient-to-b from-[#e8c65a] to-[#b8922a] px-2.5 py-1 text-[11px] font-semibold text-[#1a1305] hover:brightness-110 disabled:opacity-60"
                        >
                          <Save className="size-3" />
                          Kaydet
                        </button>
                        <button
                          type="button"
                          disabled={tacticSaving}
                          onClick={() => setEditingSection(null)}
                          className="inline-flex items-center gap-1 rounded-md border border-border bg-[#0b1b2d] px-2 py-1 text-[11px] text-silver"
                        >
                          İptal
                        </button>
                        {hasRoleOverride && (
                          <button
                            type="button"
                            disabled={tacticSaving}
                            onClick={() =>
                              void persistBossTacticPatch(
                                boss.id,
                                { roleDirectives: { [r.key]: null } },
                                `${r.label} notları varsayılana döndürüldü.`,
                              )
                            }
                            title="Varsayılana Dön"
                            className="ml-auto inline-flex items-center gap-1 rounded-md border border-amber-500/40 bg-amber-500/10 px-2 py-1 text-[10px] text-amber-300"
                          >
                            <RotateCcw className="size-2.5" />
                            Sıfırla
                          </button>
                        )}
                      </div>
                    </div>
                  ) : (
                    <ul className="mt-2 space-y-2">
                      {lines.map((line, idx) => (
                        <li key={`${idx}-${line}`} className="text-xs leading-relaxed text-silver/90">
                          • {line}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              )
            })}
          </div>

          {/* Boss Abilities & Counters (Placed directly above FAQ summary at bottom) */}
          <div className="rounded-xl border border-border bg-[#071422] p-4">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <h5 className="flex items-center gap-2 font-display text-xs font-bold tracking-wider text-rose-300 uppercase">
                <ShieldAlert className="size-4" />
                Boss Yetenekleri (Oyun İçi Adlar & Türkçe Çözümler)
              </h5>
              <div className="flex items-center gap-2">
                {hasAbilitiesOverride && editingSection !== 'abilities' && (
                  <Badge className="border-neon/35 bg-neon/10 text-[10px] text-neon">Özel</Badge>
                )}
                {allowDrag && editingSection !== 'abilities' && (
                  <button
                    type="button"
                    onClick={openAbilitiesEditor}
                    className="inline-flex items-center gap-1 rounded-lg border border-gold/40 bg-gold/10 px-2.5 py-1 text-[11px] font-semibold text-gold transition hover:bg-gold/20"
                  >
                    <Pencil className="size-3" />
                    Düzenle
                  </button>
                )}
              </div>
            </div>

            {boss.abilitiesIntro && editingSection !== 'abilities' && (
              <p className="mb-3 text-xs leading-relaxed text-silver/90">{boss.abilitiesIntro}</p>
            )}

            {editingSection === 'abilities' ? (
              <div className="space-y-3">
                {abilitiesDraft.map((ab, idx) => (
                  <div key={idx} className="space-y-2 rounded-xl border border-gold/30 bg-[#0b1b2d]/80 p-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <input
                        type="text"
                        value={ab.name}
                        onChange={(e) =>
                          setAbilitiesDraft((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, name: e.target.value } : item)),
                          )
                        }
                        placeholder="Yetenek veya not başlığı..."
                        maxLength={140}
                        className={cn(inputClass, 'min-w-[180px] flex-1 py-1.5 text-xs font-semibold')}
                      />
                      <input
                        type="text"
                        value={ab.school}
                        onChange={(e) =>
                          setAbilitiesDraft((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, school: e.target.value } : item)),
                          )
                        }
                        placeholder="Okul / Tür (Frost, Fiziksel...)"
                        maxLength={60}
                        className={cn(inputClass, 'w-40 py-1.5 text-xs')}
                      />
                      <select
                        value={ab.severity}
                        onChange={(e) =>
                          setAbilitiesDraft((prev) =>
                            prev.map((item, i) =>
                              i === idx
                                ? {
                                    ...item,
                                    severity:
                                      e.target.value === 'critical'
                                        ? 'critical'
                                        : e.target.value === 'medium'
                                          ? 'medium'
                                          : 'high',
                                  }
                                : item,
                            ),
                          )
                        }
                        aria-label="Önem seviyesi"
                        className="rounded-lg border border-border bg-[#071422] px-2.5 py-1.5 text-xs text-foreground"
                      >
                        <option value="critical">Kritik</option>
                        <option value="high">Yüksek</option>
                        <option value="medium">Orta</option>
                      </select>
                      <button
                        type="button"
                        onClick={() => setAbilitiesDraft((prev) => prev.filter((_, i) => i !== idx))}
                        className="inline-flex items-center gap-1 rounded-lg border border-rose-500/45 bg-rose-500/15 px-2.5 py-1.5 text-xs text-rose-300 transition hover:bg-rose-500/25"
                      >
                        <Trash2 className="size-3.5" />
                        Sil
                      </button>
                    </div>
                    <div className="grid gap-2 md:grid-cols-3">
                      <input
                        type="text"
                        value={ab.castInfo || ''}
                        onChange={(e) =>
                          setAbilitiesDraft((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, castInfo: e.target.value } : item)),
                          )
                        }
                        placeholder="Cast / CD / Menzil"
                        maxLength={120}
                        className={cn(inputClass, 'py-1.5 text-xs')}
                      />
                      <input
                        type="text"
                        value={ab.damageNote || ''}
                        onChange={(e) =>
                          setAbilitiesDraft((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, damageNote: e.target.value } : item)),
                          )
                        }
                        placeholder="Hasar / Sayı"
                        maxLength={120}
                        className={cn(inputClass, 'py-1.5 text-xs')}
                      />
                      <select
                        value={ab.dispellable || ''}
                        onChange={(e) =>
                          setAbilitiesDraft((prev) =>
                            prev.map((item, i) =>
                              i === idx
                                ? {
                                    ...item,
                                    dispellable: (e.target.value || undefined) as StoredBossAbilityOverride['dispellable'],
                                  }
                                : item,
                            ),
                          )
                        }
                        aria-label="Dispel durumu"
                        className="rounded-lg border border-border bg-[#071422] px-2.5 py-1.5 text-xs text-foreground"
                      >
                        <option value="">Dispel Bilgisi Yok</option>
                        <option value="magic">Dispel: Magic ✓</option>
                        <option value="poison">Dispel: Poison ✓</option>
                        <option value="disease">Dispel: Disease ✓</option>
                        <option value="curse">Dispel: Curse ✓</option>
                        <option value="none">Dispel Edilemez ✗</option>
                      </select>
                    </div>
                    <input
                      type="text"
                      value={ab.telegraph || ''}
                      onChange={(e) =>
                        setAbilitiesDraft((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, telegraph: e.target.value } : item)),
                        )
                      }
                      placeholder="Görsel İpucu / Telegraph..."
                      maxLength={200}
                      className={cn(inputClass, 'w-full py-1.5 text-xs')}
                    />
                    <div className="grid gap-2 md:grid-cols-2">
                      <textarea
                        rows={2}
                        value={ab.description}
                        onChange={(e) =>
                          setAbilitiesDraft((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, description: e.target.value } : item)),
                          )
                        }
                        placeholder="Yetenek açıklaması..."
                        maxLength={700}
                        className={cn(inputClass, 'w-full resize-y text-xs')}
                      />
                      <textarea
                        rows={2}
                        value={ab.counter}
                        onChange={(e) =>
                          setAbilitiesDraft((prev) =>
                            prev.map((item, i) => (i === idx ? { ...item, counter: e.target.value } : item)),
                          )
                        }
                        placeholder="Çözüm / Karşı hamle..."
                        maxLength={700}
                        className={cn(inputClass, 'w-full resize-y text-xs')}
                      />
                    </div>
                  </div>
                ))}

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border/70 pt-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      disabled={abilitiesDraft.length >= 20}
                      onClick={() =>
                        setAbilitiesDraft((prev) => [
                          ...prev,
                          { name: '', school: 'Taktik Notu', severity: 'high', description: '', counter: '' },
                        ])
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg border border-neon/45 bg-neon/10 px-3 py-1.5 text-xs font-semibold text-neon transition hover:bg-neon/20 disabled:opacity-50"
                    >
                      <Plus className="size-3.5" />
                      Yeni Yetenek / Not Ekle
                    </button>
                    <button
                      type="button"
                      disabled={tacticSaving}
                      onClick={() =>
                        void persistBossTacticPatch(
                          boss.id,
                          { abilities: abilitiesDraft.filter((a) => a.name.trim()) },
                          'Boss yetenekleri ve karşı hamleler güncellendi.',
                        )
                      }
                      className="inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-b from-[#e8c65a] to-[#b8922a] px-3 py-1.5 text-xs font-semibold text-[#1a1305] transition hover:brightness-110 disabled:opacity-60"
                    >
                      <Save className="size-3.5" />
                      {tacticSaving ? 'Kaydediliyor...' : 'Kaydet'}
                    </button>
                    <button
                      type="button"
                      disabled={tacticSaving}
                      onClick={() => setEditingSection(null)}
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-[#071422] px-3 py-1.5 text-xs text-silver transition hover:border-white/30"
                    >
                      <X className="size-3.5" />
                      İptal
                    </button>
                  </div>
                  {hasAbilitiesOverride && (
                    <button
                      type="button"
                      disabled={tacticSaving}
                      onClick={() =>
                        void persistBossTacticPatch(
                          boss.id,
                          { abilities: null },
                          'Boss yetenekleri varsayılan haline döndürüldü.',
                        )
                      }
                      className="inline-flex items-center gap-1 rounded-lg border border-amber-500/40 bg-amber-500/10 px-2.5 py-1.5 text-xs text-amber-300 transition hover:bg-amber-500/20"
                    >
                      <RotateCcw className="size-3" />
                      Varsayılana Dön
                    </button>
                  )}
                </div>
              </div>
            ) : effectiveAbilities.some((ab) => ab.castInfo || ab.damageNote || ab.telegraph || ab.dispellable) ? (
              <div className="overflow-x-auto rounded-xl border border-border/80">
                <table className="w-full min-w-[640px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/80 bg-[#0b1b2d]/90 text-[11px] font-bold tracking-wider text-gold uppercase">
                      <th className="w-[26%] px-3.5 py-2.5">Yetenek (Oyun İçi Ad)</th>
                      <th className="w-[37%] px-3.5 py-2.5">Ne Yapar?</th>
                      <th className="w-[37%] px-3.5 py-2.5">Ne Yapmalı?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/60">
                    {effectiveAbilities.map((ab, idx) => (
                      <tr
                        key={`${ab.name}-${idx}`}
                        className={ab.severity === 'critical' ? 'bg-rose-950/15' : 'bg-[#071422]/60'}
                      >
                        <td className="align-top px-3.5 py-3">
                          <div className="flex flex-wrap items-center gap-1.5">
                            {ab.wowheadUrl ? (
                              <a
                                href={ab.wowheadUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-1 font-display text-sm font-bold text-gold hover:underline"
                              >
                                {ab.name}
                                <ExternalLink className="size-3 opacity-75" />
                              </a>
                            ) : (
                              <span className="font-display text-sm font-bold text-foreground">{ab.name}</span>
                            )}
                          </div>
                          <div className="mt-1.5 flex flex-wrap gap-1">
                            <Badge className="border-border bg-[#0b1b2d] text-[10px] text-silver">{ab.school}</Badge>
                            {ab.dispellable && (
                              <Badge
                                className={
                                  ab.dispellable === 'none'
                                    ? 'border-rose-500/40 bg-rose-500/10 text-[10px] text-rose-300'
                                    : 'border-emerald-500/45 bg-emerald-500/15 text-[10px] text-emerald-300'
                                }
                              >
                                {ab.dispellable === 'none'
                                  ? 'Dispel YOK ✗'
                                  : `Dispel: ${ab.dispellable.toUpperCase()} ✓`}
                              </Badge>
                            )}
                          </div>
                          {ab.castInfo && (
                            <div className="mt-1.5 font-mono text-[10px] text-muted-foreground">{ab.castInfo}</div>
                          )}
                        </td>
                        <td className="align-top px-3.5 py-3">
                          {ab.damageNote && (
                            <Badge className="mb-1.5 border-amber-500/45 bg-amber-500/15 text-[10px] font-bold text-amber-200">
                              {ab.damageNote}
                            </Badge>
                          )}
                          {ab.description && <p className="leading-relaxed text-silver/90">{ab.description}</p>}
                          {ab.telegraph && (
                            <p className="mt-2 rounded-md border border-neon/30 bg-neon/10 px-2.5 py-1.5 text-[11px] text-neon">
                              <strong>Görsel İpucu:</strong> {ab.telegraph}
                            </p>
                          )}
                        </td>
                        <td className="align-top px-3.5 py-3">
                          {ab.counter && (
                            <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 leading-relaxed text-emerald-200">
                              {ab.counter}
                            </div>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {effectiveAbilities.map((ab, idx) => (
                  <div
                    key={`${ab.name}-${idx}`}
                    className={cn(
                      'rounded-xl border p-3.5',
                      ab.severity === 'critical'
                        ? 'border-rose-500/35 bg-rose-950/15'
                        : 'border-border/80 bg-[#0b1b2d]/60',
                    )}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display text-sm font-bold text-foreground">{ab.name}</span>
                      <div className="flex items-center gap-1.5">
                        <Badge className="border-border bg-[#071422] text-[10px] text-silver">{ab.school}</Badge>
                        <Badge
                          className={
                            ab.severity === 'critical'
                              ? 'border-rose-500/50 bg-rose-500/15 text-[10px] text-rose-300'
                              : ab.severity === 'medium'
                                ? 'border-sky-500/45 bg-sky-500/15 text-[10px] text-sky-300'
                                : 'border-amber-500/50 bg-amber-500/15 text-[10px] text-amber-300'
                          }
                        >
                          {ab.severity === 'critical' ? 'Kritik' : ab.severity === 'medium' ? 'Orta' : 'Yüksek'}
                        </Badge>
                      </div>
                    </div>
                    {ab.description && <p className="mt-2 text-xs leading-relaxed text-silver/90">{ab.description}</p>}
                    {ab.counter && (
                      <p className="mt-2 rounded-lg border border-emerald-500/25 bg-emerald-500/10 px-2.5 py-1.5 text-xs text-emerald-200">
                        <strong>Çözüm:</strong> {ab.counter}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Collapsible FAQ / Wipe Traps */}
          {boss.faq && boss.faq.length > 0 && (
            <div className="rounded-xl border border-border bg-[#071422] p-4">
              <h5 className="mb-3 flex items-center gap-2 font-display text-xs font-bold tracking-wider text-neon uppercase">
                <HelpCircle className="size-4" />
                Sık Sorulan Tuzaklar & Wipe Soruları ({boss.faq.length})
              </h5>
              <div className="space-y-2">
                {boss.faq.map((item, idx) => {
                  const isOpen = openFaqIdx === idx
                  return (
                    <div
                      key={item.question}
                      className="overflow-hidden rounded-lg border border-border/80 bg-[#0b1b2d]/60"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                        aria-expanded={isOpen}
                        className="flex w-full items-center justify-between gap-2 px-3.5 py-2.5 text-left text-xs font-semibold text-foreground transition hover:bg-white/5"
                      >
                        <span>{item.question}</span>
                        <ChevronDown
                          className={cn(
                            'size-4 shrink-0 text-gold transition-transform',
                            isOpen && 'rotate-180',
                          )}
                        />
                      </button>
                      {isOpen && (
                        <div className="border-t border-border/60 bg-[#071422]/60 px-3.5 py-2.5 text-xs leading-relaxed text-silver/90">
                          {item.answer}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Collapsible Notable Loot Highlights */}
          {boss.notableLoot && (
            <div className="rounded-xl border border-gold/30 bg-[#071422] p-4">
              <button
                type="button"
                onClick={() => setLootExpanded((v) => !v)}
                aria-expanded={lootExpanded}
                className="flex w-full items-center justify-between gap-2 text-left"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <Package className="size-4 text-gold" />
                  <h5 className="font-display text-xs font-bold tracking-wider text-gold uppercase">
                    Öne Çıkan Loot & Tier Özeti
                  </h5>
                  <Badge className="border-border bg-[#0b1b2d] text-[10px] text-silver">
                    {boss.notableLoot.items.length} Öne Çıkan Eşya
                  </Badge>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-gold">
                  {lootExpanded ? 'Gizle' : 'Listeyi Aç'}
                  <ChevronDown className={cn('size-4 transition-transform', lootExpanded && 'rotate-180')} />
                </span>
              </button>
              <p className="mt-1.5 text-xs text-muted-foreground">{boss.notableLoot.summary}</p>

              {lootExpanded && (
                <div className="mt-3 overflow-x-auto rounded-lg border border-border/80">
                  <table className="w-full min-w-[520px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-border/80 bg-[#0b1b2d]/90 text-[10px] font-bold tracking-wider text-gold uppercase">
                        <th className="px-3 py-2">Eşya</th>
                        <th className="px-3 py-2">Slot</th>
                        <th className="px-3 py-2">Öne Çıkan Özellik</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border/60">
                      {boss.notableLoot.items.map((item) => (
                        <tr key={item.name} className="bg-[#071422]/60">
                          <td className="px-3 py-2 font-semibold">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {item.wowheadUrl ? (
                                <a
                                  href={item.wowheadUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1 text-purple-300 hover:text-gold hover:underline"
                                >
                                  {item.name}
                                  <ExternalLink className="size-2.5 opacity-75" />
                                </a>
                              ) : (
                                <span className="text-purple-300">{item.name}</span>
                              )}
                              {item.ilvl && (
                                <Badge
                                  className={
                                    item.ilvl >= 75
                                      ? 'border-gold/50 bg-gold/15 text-[9px] text-gold'
                                      : 'border-border bg-[#0b1b2d] text-[9px] text-silver'
                                  }
                                >
                                  ilvl {item.ilvl}
                                </Badge>
                              )}
                            </div>
                          </td>
                          <td className="px-3 py-2 text-muted-foreground">{item.slot}</td>
                          <td className="px-3 py-2 text-silver/90">{item.stats}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Fullscreen Tactical Map Modal */}
      <Modal
        open={fullscreenOpen}
        onClose={() => setFullscreenOpen(false)}
        title={`${boss.name} — Taktik Arena (${activeRoster?.rosterName || 'Kırmızı Takım'})`}
        description="Oyuncu tokenlarını sürükleyerek Discord yayını / toplantı sırasında canlı pozisyon planlayabilirsiniz."
        className="max-h-[96dvh] w-[96vw] max-w-[96vw] sm:max-w-[94vw] xl:max-w-[1600px]"
      >
        <div className="mx-auto w-full max-w-[min(90vw,calc(80dvh*16/9))] space-y-2.5">
          {allowDrag && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-border/80 bg-[#071422] px-3 py-1.5">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 text-[11px] font-semibold text-gold">İkon Ekle:</span>
                {CUSTOM_MARKER_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => handleAddMarker(preset.id)}
                    title={`${preset.label} ekle`}
                    className="inline-flex items-center gap-1 rounded-lg border border-border/80 bg-[#0b1b2d] px-2 py-1 text-xs transition hover:border-gold/60 hover:bg-gold/10"
                  >
                    <span className="text-sm leading-none">{preset.symbol}</span>
                    <span className="text-[10px] text-silver">{preset.label}</span>
                  </button>
                ))}
              </div>
              {selectedMarker && (
                <div className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={markerNoteDraft}
                    onChange={(e) => setMarkerNoteDraft(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveMarkerNote()
                    }}
                    placeholder="İkon açıklaması..."
                    maxLength={140}
                    className={cn(inputClass, 'w-56 py-1 text-xs')}
                  />
                  <button
                    type="button"
                    onClick={handleSaveMarkerNote}
                    className="rounded-lg bg-gold px-2.5 py-1 text-xs font-semibold text-[#1a1305]"
                  >
                    Kaydet
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDeleteMarker(selectedMarker.id)}
                    className="rounded-lg border border-rose-500/45 bg-rose-500/15 px-2 py-1 text-xs text-rose-300"
                  >
                    Sil
                  </button>
                </div>
              )}
            </div>
          )}
          <TacticalArenaBoard
            boss={boss}
            placedPlayers={placedPlayers}
            customPositions={customPositions}
            onMoveSlot={handleMoveSlot}
            onDragEnd={handleDragEnd}
            customMarkers={customMarkers}
            selectedMarkerId={selectedMarkerId}
            onSelectMarker={setSelectedMarkerId}
            onMoveMarker={handleMoveMarker}
            onMarkerDragEnd={handleMarkerDragEnd}
            highlightedSlotId={highlightedSlotId}
            onHighlightSlot={setHighlightedSlotId}
            showOverlays={showOverlays}
            interactiveDrag={allowDrag}
          />
        </div>
      </Modal>
    </div>
  )
}
