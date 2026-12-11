'use client'

import {
  Activity,
  AlertTriangle,
  ArrowDown,
  ArrowLeftRight,
  ArrowUp,
  ArrowUpDown,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Cross,
  ExternalLink,
  FileSpreadsheet,
  Filter,
  Flame,
  HelpCircle,
  History,
  Info,
  Lock,
  RefreshCw,
  RotateCcw,
  Save,
  Search,
  Shield,
  SlidersHorizontal,
  Sparkles,
  Swords,
  Target,
  Wrench,
  XCircle,
} from 'lucide-react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { authHeaders } from '@/lib/client-session'
import { CLASS_COLORS, type WowClass } from '@/lib/guild-data'
import {
  ENCHANTABLE_SLOTS,
  FOREVER_RATING_CONVERSIONS,
  READINESS_PHASE_PRESETS,
  ROLE_GROUP_LABELS,
  applyPhasePresetToConfig,
  evaluateCharacterReadiness,
  scaleAllSpecCeilings,
  type CapStatus,
  type EnchantableSlotKey,
  type EvaluatedReadinessRow,
  type GearQualityType,
  type ReadinessConfig,
  type ReadinessFlag,
  type ReadinessRoleGroup,
  type ReadinessStatus,
  type SpecStatWeights,
} from '@/lib/raid-readiness'
import { cn } from '@/lib/utils'
import { classIconUrl } from '@/lib/wow-armory'
import { CLASS_SPECS } from '@/lib/wow-specs'
import { downloadXlsxWorkbook, type XlsxCellValue } from '@/lib/xlsx-export'
import { useAuth } from '../auth-provider'
import { useToast } from '../toast'
import { Badge, GhostButton, GoldButton, Modal, Panel, PanelTitle, SectionHeader, inputClass } from '../ui'
import { ComparePlayersModal } from '../compare-players-modal'
import { ReadinessItemTooltipTrigger } from '../readiness-item-tooltip'

type SubTab = 'report' | 'matrix' | 'guide'
type TableViewMode = 'summary' | 'enchants' | 'readiness'
type MatrixRoleTab = ReadinessRoleGroup | 'TALENTS' | 'RULES'
type SortCol = 'player' | 'gear' | 'ep' | 'enchants' | 'flags' | 'status'
type SortDir = 'asc' | 'desc'

type ReadinessApiPayload = {
  ok: boolean
  rows: EvaluatedReadinessRow[]
  summary: {
    totalMembers: number
    lv60Count: number
    scannedCount: number
    readyCount: number
    warningCount: number
    notReadyCount: number
    unscannedCount: number
    avgEpByRole: Record<ReadinessRoleGroup, number>
  }
  config: ReadinessConfig
  lastFullScanAt: string | null
  lastFullScanBy: string | null
  lastFullScanSource: 'manual' | 'cron' | null
  isOfficer: boolean
  isGm: boolean
  error?: string
}

const QUALITY_STYLES: Record<GearQualityType, { text: string; border: string; bg: string; short: string }> = {
  LEGENDARY: { text: '#ff8000', border: '#ff800088', bg: 'rgba(255,128,0,0.12)', short: 'L' },
  EPIC: { text: '#c084fc', border: '#a335ee88', bg: 'rgba(163,53,238,0.14)', short: 'E' },
  RARE: { text: '#60a5fa', border: '#0070dd88', bg: 'rgba(0,112,221,0.14)', short: 'R' },
  UNCOMMON: { text: '#4ade80', border: '#1eff0066', bg: 'rgba(30,255,0,0.10)', short: 'G' },
  COMMON: { text: '#cbd5e1', border: '#94a3b855', bg: 'rgba(148,163,184,0.10)', short: 'W' },
  POOR: { text: '#94a3b8', border: '#64748b55', bg: 'rgba(100,116,139,0.10)', short: 'P' },
}

const STATUS_META: Record<
  ReadinessStatus,
  { label: string; dot: string; badge: string; rank: number }
> = {
  READY: {
    label: 'Hazır',
    dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.75)]',
    badge: 'border-emerald-500/40 bg-emerald-500/12 text-emerald-300',
    rank: 2,
  },
  WARNING: {
    label: 'Eksik Var',
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.75)]',
    badge: 'border-amber-500/40 bg-amber-500/12 text-amber-300',
    rank: 1,
  },
  NOT_READY: {
    label: 'Hazır Değil',
    dot: 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.75)]',
    badge: 'border-rose-500/40 bg-rose-500/12 text-rose-300',
    rank: 0,
  },
  UNSCANNED: {
    label: 'Taranmadı',
    dot: 'bg-slate-500',
    badge: 'border-slate-600/40 bg-slate-700/20 text-slate-400',
    rank: 3,
  },
}

const ROLE_ICON: Record<ReadinessRoleGroup, React.ComponentType<{ className?: string }>> = {
  PHYSICAL_DPS: Swords,
  CASTER_DPS: Target,
  HEALER: Cross,
  TANK: Shield,
}

function PlayerAvatar({
  avatarUrl,
  wowClass,
  roleGroup,
  characterName,
  sizeClass = 'size-8 rounded-lg',
}: {
  avatarUrl: string | null | undefined
  wowClass: WowClass
  roleGroup: ReadinessRoleGroup
  characterName: string
  sizeClass?: string
}) {
  const [step, setStep] = useState<0 | 1 | 2>(() => (avatarUrl ? 0 : 1))
  const RoleIc = ROLE_ICON[roleGroup]

  useEffect(() => {
    setStep(avatarUrl ? 0 : 1)
  }, [avatarUrl, wowClass])

  const src = step === 0 ? avatarUrl : step === 1 ? classIconUrl(wowClass) : null

  return (
    <div
      style={{ borderColor: `${CLASS_COLORS[wowClass]}66` }}
      className={cn(
        'flex shrink-0 items-center justify-center overflow-hidden border bg-[#071422]',
        sizeClass,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={characterName}
          className="size-full object-cover"
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setStep((prev) => (prev === 0 ? 1 : 2))}
        />
      ) : (
        <RoleIc className="size-4" />
      )}
    </div>
  )
}

function formatRelativeTime(iso: string | null | undefined): string {
  if (!iso) return 'Henüz taranmadı'
  const ts = new Date(iso).getTime()
  if (!Number.isFinite(ts)) return iso
  const diffMin = Math.floor((Date.now() - ts) / 60_000)
  if (diffMin < 1) return 'Az önce'
  if (diffMin < 60) return `${diffMin} dk önce`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr} saat önce`
  const diffDay = Math.floor(diffHr / 24)
  return `${diffDay} gün önce`
}

function formatTrTimestamp(iso: string | null | undefined): string {
  if (!iso) return '—'
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      timeZone: 'Europe/Istanbul',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

function capToneClass(status: CapStatus): string {
  if (status === 'ok') return 'text-emerald-300'
  if (status === 'missing') return 'text-rose-300'
  if (status === 'overcap') return 'text-amber-300'
  return 'text-muted-foreground/60'
}

function flagBadgeClass(severity: ReadinessFlag['severity']): string {
  if (severity === 'error') return 'border-rose-500/40 bg-rose-500/12 text-rose-300'
  if (severity === 'warn') return 'border-amber-500/40 bg-amber-500/12 text-amber-200'
  return 'border-cyan-500/35 bg-cyan-500/10 text-cyan-200'
}

/** Splits a readiness flag into a compact { label, value } pair for equal-sized 2x2 grid boxes */
function splitFlagForBox(flag: ReadinessFlag): { label: string; value: string } {
  switch (flag.code) {
    case 'HIT_MISSING':
    case 'HIT_OVERCAP':
      return {
        label: 'Hit',
        value: flag.label.replace(/^Hit\s*/i, '').replace(/\s*Overcap$/i, ''),
      }
    case 'EXP_MISSING':
    case 'EXP_OVERCAP':
      return {
        label: 'Exp',
        value: flag.label.replace(/^Exp\s*/i, '').replace(/\s*Overcap$/i, ''),
      }
    case 'DEF_MISSING':
      return {
        label: 'Def',
        value: flag.label.replace(/^Def\s*/i, '+'),
      }
    case 'LOW_LEVEL':
      return {
        label: 'Seviye',
        value: flag.label.split(' ')[0] || flag.label,
      }
    case 'LOW_EP': {
      const m = flag.label.match(/\(([^)]+)\)/)
      return {
        label: 'EP',
        value: m ? m[1] : 'Düşük',
      }
    }
    case 'EMPTY_SLOT': {
      const m = flag.label.match(/(\d+)/)
      return {
        label: 'Boş Slot',
        value: m ? `${m[1]} adet` : flag.label,
      }
    }
    case 'LOW_QUALITY': {
      const m = flag.label.match(/(\d+)/)
      return {
        label: 'Yeşil',
        value: m ? `${m[1]} adet` : flag.label,
      }
    }
    case 'SPEC_MISMATCH':
      return {
        label: 'Armory',
        value: flag.label.replace(/^Armory:\s*/i, ''),
      }
    default:
      return { label: flag.label, value: '' }
  }
}

type WeightColDef = {
  key: keyof Pick<
    SpecStatWeights,
    | 'str'
    | 'agi'
    | 'int'
    | 'stam'
    | 'spirit'
    | 'ap'
    | 'sp'
    | 'heal'
    | 'mp5'
    | 'hitCapPct'
    | 'hitPre'
    | 'hitPost'
    | 'crit'
    | 'haste'
    | 'expCapPct'
    | 'expPre'
    | 'expPost'
    | 'defCapSkill'
    | 'defPre'
    | 'defPost'
    | 'armor'
    | 'avoid'
    | 'blockValue'
    | 'readyMinEp'
    | 'warnMinEp'
  >
  label: string
  short: string
  step?: number
  suffix?: string
  accent?: 'ready' | 'warn'
}

const MATRIX_COLS_BY_ROLE: Record<ReadinessRoleGroup, WeightColDef[]> = {
  PHYSICAL_DPS: [
    { key: 'readyMinEp', label: 'Aktif Faz Full BiS Ham EP Tavanı (650 Tam Puan)', short: 'Faz BiS EP', step: 25, accent: 'ready' },
    { key: 'str', label: 'Strength', short: 'Str', step: 0.05 },
    { key: 'agi', label: 'Agility', short: 'Agi', step: 0.05 },
    { key: 'int', label: 'Intellect', short: 'Int', step: 0.05 },
    { key: 'ap', label: 'Attack Power', short: 'AP', step: 0.05 },
    { key: 'sp', label: 'Spell Power', short: 'SP', step: 0.05 },
    { key: 'hitCapPct', label: 'Hit Cap %', short: 'Hit Cap', step: 0.5, suffix: '%' },
    { key: 'hitPre', label: 'Hit (Cap Öncesi)', short: 'Hit Pre', step: 0.05 },
    { key: 'hitPost', label: 'Hit (Cap Sonrası)', short: 'Hit Post', step: 0.05 },
    { key: 'crit', label: 'Crit Rating', short: 'Crit', step: 0.05 },
    { key: 'expCapPct', label: 'Exp Cap %', short: 'Exp Cap', step: 0.5, suffix: '%' },
    { key: 'expPre', label: 'Exp (Cap Öncesi)', short: 'Exp Pre', step: 0.05 },
    { key: 'expPost', label: 'Exp (Cap Sonrası)', short: 'Exp Post', step: 0.05 },
    { key: 'haste', label: 'Haste Rating', short: 'Haste', step: 0.05 },
  ],
  CASTER_DPS: [
    { key: 'readyMinEp', label: 'Aktif Faz Full BiS Ham EP Tavanı (650 Tam Puan)', short: 'Faz BiS EP', step: 25, accent: 'ready' },
    { key: 'sp', label: 'Spell Power', short: 'SP', step: 0.05 },
    { key: 'hitCapPct', label: 'Spell Hit Cap %', short: 'Hit Cap', step: 0.5, suffix: '%' },
    { key: 'hitPre', label: 'Hit (Cap Öncesi)', short: 'Hit Pre', step: 0.05 },
    { key: 'hitPost', label: 'Hit (Cap Sonrası)', short: 'Hit Post', step: 0.05 },
    { key: 'crit', label: 'Crit Rating', short: 'Crit', step: 0.05 },
    { key: 'haste', label: 'Haste Rating', short: 'Haste', step: 0.05 },
    { key: 'int', label: 'Intellect', short: 'Int', step: 0.05 },
    { key: 'spirit', label: 'Spirit', short: 'Spirit', step: 0.05 },
    { key: 'stam', label: 'Stamina', short: 'Stam', step: 0.05 },
  ],
  HEALER: [
    { key: 'readyMinEp', label: 'Aktif Faz Full BiS Ham EP Tavanı (650 Tam Puan)', short: 'Faz BiS EP', step: 25, accent: 'ready' },
    { key: 'heal', label: 'Healing Power', short: 'Heal', step: 0.05 },
    { key: 'sp', label: 'Spell Power', short: 'SP', step: 0.05 },
    { key: 'int', label: 'Intellect', short: 'Int', step: 0.05 },
    { key: 'mp5', label: 'Mana / 5s', short: 'MP5', step: 0.05 },
    { key: 'spirit', label: 'Spirit', short: 'Spirit', step: 0.05 },
    { key: 'crit', label: 'Crit Rating', short: 'Crit', step: 0.05 },
    { key: 'haste', label: 'Haste Rating', short: 'Haste', step: 0.05 },
  ],
  TANK: [
    { key: 'readyMinEp', label: 'Aktif Faz Full BiS Ham EP Tavanı (650 Tam Puan)', short: 'Faz BiS EP', step: 25, accent: 'ready' },
    { key: 'stam', label: 'Stamina', short: 'Stam', step: 0.05 },
    { key: 'defCapSkill', label: 'Def Cap (+Skill, 440 için 140)', short: 'Def Cap', step: 5 },
    { key: 'defPre', label: 'Def (Cap Öncesi)', short: 'Def Pre', step: 0.05 },
    { key: 'defPost', label: 'Def (Cap Sonrası)', short: 'Def Post', step: 0.05 },
    { key: 'armor', label: 'Armor', short: 'Armor', step: 0.01 },
    { key: 'avoid', label: 'Dodge/Parry/Block Rating', short: 'Avoid', step: 0.05 },
    { key: 'agi', label: 'Agility', short: 'Agi', step: 0.05 },
    { key: 'str', label: 'Strength', short: 'Str', step: 0.05 },
    { key: 'hitCapPct', label: 'Hit Cap %', short: 'Hit Cap', step: 0.5, suffix: '%' },
    { key: 'hitPre', label: 'Hit (Cap Öncesi)', short: 'Hit Pre', step: 0.05 },
    { key: 'expCapPct', label: 'Exp Cap %', short: 'Exp Cap', step: 0.5, suffix: '%' },
    { key: 'expPre', label: 'Exp (Cap Öncesi)', short: 'Exp Pre', step: 0.05 },
    { key: 'blockValue', label: 'Block Value', short: 'Block', step: 0.05 },
    { key: 'sp', label: 'Spell Power', short: 'SP', step: 0.05 },
    { key: 'int', label: 'Intellect', short: 'Int', step: 0.05 },
  ],
}

export function RaidReadinessView({
  focusPlayerSlug,
  onClearFocusPlayer,
}: {
  focusPlayerSlug?: string | null
  onClearFocusPlayer?: () => void
}) {
  const { user } = useAuth()
  const toast = useToast()
  const currentUsernameLower = (user?.username || '').trim().toLowerCase()
  const [data, setData] = useState<ReadinessApiPayload | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [scanningAll, setScanningAll] = useState(false)
  const [scanningOneUser, setScanningOneUser] = useState<string | null>(null)

  const [subTab, setSubTab] = useState<SubTab>('report')
  const [tableView, setTableView] = useState<TableViewMode>('summary')
  const [showQuickExplainer, setShowQuickExplainer] = useState(false)
  const [compareOpen, setCompareOpen] = useState(false)
  const [compareLeftUser, setCompareLeftUser] = useState<string | null>(null)

  // Report Filters
  const [search, setSearch] = useState('')
  const [roleFilter, setRoleFilter] = useState<'ALL' | ReadinessRoleGroup>('ALL')
  const [statusFilter, setStatusFilter] = useState<'ALL' | ReadinessStatus>('ALL')
  const [classFilter, setClassFilter] = useState<'ALL' | WowClass>('ALL')
  const [onlyIssues, setOnlyIssues] = useState(false)
  const [sortCol, setSortCol] = useState<SortCol>('ep')
  const [sortDir, setSortDir] = useState<SortDir>('desc')

  const handleSortHeaderClick = (col: SortCol) => {
    if (sortCol === col) {
      setSortDir((d) => (d === 'desc' ? 'asc' : 'desc'))
    } else {
      setSortCol(col)
      setSortDir(col === 'player' ? 'asc' : 'desc')
    }
  }

  // Detail Modal
  const [selectedUsername, setSelectedUsername] = useState<string | null>(null)
  const [previewSpec, setPreviewSpec] = useState<string | null>(null)

  // Officer Matrix Editor Draft
  const [matrixTab, setMatrixTab] = useState<MatrixRoleTab>('PHYSICAL_DPS')
  const [draftConfig, setDraftConfig] = useState<ReadinessConfig | null>(null)
  const [changeNote, setChangeNote] = useState('')
  const [savingConfig, setSavingConfig] = useState(false)
  const [resettingConfig, setResettingConfig] = useState(false)

  const loadReadiness = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const res = await fetch('/api/raid-readiness', {
        credentials: 'same-origin',
        headers: authHeaders(),
        cache: 'no-store',
      })
      const json = (await res.json()) as ReadinessApiPayload
      if (!res.ok || !json.ok) {
        setError(json.error || 'Raid hazırlık verisi yüklenemedi.')
        setData(null)
      } else {
        setData(json)
        setDraftConfig(structuredClone(json.config))
      }
    } catch {
      setError('Sunucu bağlantısı kurulamadı.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadReadiness()
  }, [loadReadiness])

  // Open detail modal automatically if navigated from Raid Signup tooltip
  useEffect(() => {
    if (!focusPlayerSlug || !data?.rows?.length) return
    const clean = focusPlayerSlug.trim().toLowerCase()
    const match = data.rows.find(
      (r) => r.slug.toLowerCase() === clean || r.username.toLowerCase() === clean,
    )
    if (match) {
      setSubTab('report')
      setSelectedUsername(match.username)
      setPreviewSpec(null)
      onClearFocusPlayer?.()
    }
  }, [focusPlayerSlug, data?.rows, onClearFocusPlayer])

  const hasUnsavedChanges = useMemo(() => {
    if (!data?.config || !draftConfig) return false
    return (
      JSON.stringify(data.config.weights) !== JSON.stringify(draftConfig.weights) ||
      JSON.stringify(data.config.talentBonuses) !== JSON.stringify(draftConfig.talentBonuses) ||
      JSON.stringify(data.config.rules) !== JSON.stringify(draftConfig.rules)
    )
  }, [data?.config, draftConfig])

  const handleScanAll = async () => {
    setScanningAll(true)
    try {
      const res = await fetch('/api/raid-readiness', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ action: 'scan_all' }),
      })
      const json = (await res.json()) as {
        ok?: boolean
        error?: string
        foundCount?: number
        scannedCount?: number
        failedCount?: number
        rows?: EvaluatedReadinessRow[]
        summary?: ReadinessApiPayload['summary']
        lastFullScanAt?: string
        lastFullScanBy?: string
      }
      if (!res.ok || !json.ok) {
        toast({ variant: 'error', title: 'Tarama hatası', description: json.error || 'Armory taraması başarısız.' })
        return
      }
      setData((prev) =>
        prev
          ? {
              ...prev,
              rows: json.rows || prev.rows,
              summary: json.summary || prev.summary,
              lastFullScanAt: json.lastFullScanAt || prev.lastFullScanAt,
              lastFullScanBy: json.lastFullScanBy || prev.lastFullScanBy,
            }
          : prev,
      )
      toast({
        variant: 'success',
        title: 'Armory taraması tamamlandı',
        description: `${json.foundCount ?? 0} / ${json.scannedCount ?? 0} karakter başarıyla güncellendi${
          json.failedCount ? ` (${json.failedCount} erişilemedi)` : ''
        }.`,
      })
    } catch {
      toast({ variant: 'error', title: 'Bağlantı hatası', description: 'Armory taraması tamamlanamadı.' })
    } finally {
      setScanningAll(false)
    }
  }

  const handleScanOne = async (username: string) => {
    setScanningOneUser(username)
    const useSelfAction = !data?.isOfficer && username.toLowerCase() === currentUsernameLower
    try {
      const res = await fetch('/api/raid-readiness', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify(useSelfAction ? { action: 'scan_self' } : { action: 'scan_one', username }),
      })
      const json = (await res.json()) as {
        ok?: boolean
        found?: boolean
        error?: string
        message?: string
        row?: EvaluatedReadinessRow | null
        rows?: EvaluatedReadinessRow[]
        summary?: ReadinessApiPayload['summary']
      }
      if (!res.ok || !json.ok) {
        toast({ variant: 'error', title: 'Güncellenemedi', description: json.error || 'Karakter taranamadı.' })
        return
      }
      setData((prev) => {
        if (!prev) return prev
        if (json.rows) {
          return {
            ...prev,
            rows: json.rows,
            summary: json.summary || prev.summary,
          }
        }
        if (json.row) {
          const updatedRow = json.row
          return {
            ...prev,
            rows: prev.rows.map((r) =>
              r.username.toLowerCase() === updatedRow.username.toLowerCase() ? updatedRow : r,
            ),
          }
        }
        return prev
      })
      toast({
        variant: json.found ? 'success' : 'error',
        title: json.found ? 'Oyuncu güncellendi' : 'Armory yanıt vermedi',
        description: json.message || '',
      })
    } catch {
      toast({ variant: 'error', title: 'Bağlantı hatası', description: 'Karakter taranamadı.' })
    } finally {
      setScanningOneUser(null)
    }
  }

  const handleSaveConfig = async () => {
    if (!draftConfig) return
    setSavingConfig(true)
    try {
      const res = await fetch('/api/raid-readiness', {
        method: 'PUT',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({
          weights: draftConfig.weights,
          talentBonuses: draftConfig.talentBonuses,
          rules: draftConfig.rules,
          note: changeNote.trim() || undefined,
        }),
      })
      const json = (await res.json()) as {
        ok?: boolean
        error?: string
        config?: ReadinessConfig
        rows?: EvaluatedReadinessRow[]
        summary?: ReadinessApiPayload['summary']
      }
      if (!res.ok || !json.ok || !json.config) {
        toast({ variant: 'error', title: 'Kaydedilemedi', description: json.error || 'Matris kaydedilemedi.' })
        return
      }
      setData((prev) =>
        prev
          ? {
              ...prev,
              config: json.config!,
              rows: json.rows || prev.rows,
              summary: json.summary || prev.summary,
            }
          : prev,
      )
      setDraftConfig(structuredClone(json.config))
      setChangeNote('')
      toast({
        variant: 'success',
        title: 'Matris kaydedildi',
        description: 'Tüm guild oyuncuları yeni katsayı ve kurallarla anında yeniden hesaplandı.',
      })
    } catch {
      toast({ variant: 'error', title: 'Bağlantı hatası', description: 'Matris kaydedilemedi.' })
    } finally {
      setSavingConfig(false)
    }
  }

  const handleResetConfig = async () => {
    if (!window.confirm('Tüm stat katsayıları ve raid kuralları WoW: Forever varsayılanlarına sıfırlansın mı?')) {
      return
    }
    setResettingConfig(true)
    try {
      const res = await fetch('/api/raid-readiness', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ action: 'reset_config' }),
      })
      const json = (await res.json()) as {
        ok?: boolean
        error?: string
        config?: ReadinessConfig
        rows?: EvaluatedReadinessRow[]
        summary?: ReadinessApiPayload['summary']
      }
      if (!res.ok || !json.ok || !json.config) {
        toast({ variant: 'error', title: 'Sıfırlanamadı', description: json.error || 'İşlem başarısız.' })
        return
      }
      setData((prev) =>
        prev
          ? {
              ...prev,
              config: json.config!,
              rows: json.rows || prev.rows,
              summary: json.summary || prev.summary,
            }
          : prev,
      )
      setDraftConfig(structuredClone(json.config))
      toast({
        variant: 'success',
        title: 'Varsayılanlara dönüldü',
        description: 'Tüm guild yeniden puanlandı.',
      })
    } catch {
      toast({ variant: 'error', title: 'Hata', description: 'Varsayılanlara dönülemedi.' })
    } finally {
      setResettingConfig(false)
    }
  }

  const updateWeightField = (specKey: string, field: WeightColDef['key'], rawVal: string) => {
    const num = Number(rawVal)
    setDraftConfig((prev) => {
      if (!prev || !prev.weights[specKey]) return prev
      return {
        ...prev,
        weights: {
          ...prev.weights,
          [specKey]: {
            ...prev.weights[specKey],
            [field]: Number.isFinite(num) ? Math.max(0, num) : 0,
          },
        },
      }
    })
  }

  const toggleRequiredEnchant = (slot: EnchantableSlotKey) => {
    setDraftConfig((prev) => {
      if (!prev) return prev
      const set = new Set(prev.rules.requiredEnchantSlots)
      if (set.has(slot)) set.delete(slot)
      else set.add(slot)
      return {
        ...prev,
        rules: {
          ...prev.rules,
          requiredEnchantSlots: ENCHANTABLE_SLOTS.map((s) => s.key).filter((k) => set.has(k)),
        },
      }
    })
  }

  const filteredRows = useMemo(() => {
    if (!data?.rows) return []
    const q = search.trim().toLowerCase()
    const list = data.rows.filter((r) => {
      if (roleFilter !== 'ALL' && r.roleGroup !== roleFilter) return false
      if (statusFilter !== 'ALL' && r.status !== statusFilter) return false
      if (classFilter !== 'ALL' && r.wowClass !== classFilter) return false
      if (onlyIssues && (r.status === 'READY' || r.status === 'UNSCANNED')) return false
      if (q) {
        const hay = `${r.characterName} ${r.username} ${r.wowClass} ${r.spec} ${r.offSpec || ''}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })

    const sorted = [...list]
    const dir = sortDir === 'asc' ? 1 : -1

    sorted.sort((a, b) => {
      // Keep unscanned rows at the bottom for numeric/scanned columns
      if (sortCol !== 'player') {
        if (a.status === 'UNSCANNED' && b.status !== 'UNSCANNED') return 1
        if (b.status === 'UNSCANNED' && a.status !== 'UNSCANNED') return -1
      }

      if (sortCol === 'player') {
        return a.characterName.localeCompare(b.characterName, 'tr') * dir
      }

      if (sortCol === 'gear') {
        const aLvl = a.avgItemLevel ?? a.avgReqLevel ?? 0
        const bLvl = b.avgItemLevel ?? b.avgReqLevel ?? 0
        if (aLvl !== bLvl) return (aLvl - bLvl) * dir
        const aQ = a.qualityCounts.legendary * 100 + a.qualityCounts.epic * 10 + a.qualityCounts.rare
        const bQ = b.qualityCounts.legendary * 100 + b.qualityCounts.epic * 10 + b.qualityCounts.rare
        if (aQ !== bQ) return (aQ - bQ) * dir
        return (a.epScore - b.epScore) * dir
      }

      if (sortCol === 'ep') {
        if (a.normalizedEp !== b.normalizedEp) return (a.normalizedEp - b.normalizedEp) * dir
        if (a.epScore !== b.epScore) return (a.epScore - b.epScore) * dir
        return a.characterName.localeCompare(b.characterName, 'tr')
      }

      if (sortCol === 'enchants') {
        if (a.enchants.missingCount !== b.enchants.missingCount) {
          return (a.enchants.missingCount - b.enchants.missingCount) * dir
        }
        return (b.epScore - a.epScore)
      }

      if (sortCol === 'flags') {
        if (a.flags.length !== b.flags.length) return (a.flags.length - b.flags.length) * dir
        return (b.epScore - a.epScore)
      }

      // status: READY (rank 2) > WARNING (rank 1) > NOT_READY (rank 0)
      const diff = STATUS_META[a.status].rank - STATUS_META[b.status].rank
      if (diff !== 0) return diff * dir
      return (a.epScore - b.epScore) * dir
    })
    return sorted
  }, [data?.rows, search, roleFilter, statusFilter, classFilter, onlyIssues, sortCol, sortDir])

  const lv60Rows = useMemo(
    () => filteredRows.filter((r) => (r.level ?? 0) >= 60),
    [filteredRows],
  )
  const sub60Rows = useMemo(
    () => filteredRows.filter((r) => (r.level ?? 0) < 60),
    [filteredRows],
  )
  const exportOrderedRows = useMemo(() => [...lv60Rows, ...sub60Rows], [lv60Rows, sub60Rows])

  const selectedRow = useMemo(() => {
    if (!selectedUsername || !data?.rows) return null
    return data.rows.find((r) => r.username.toLowerCase() === selectedUsername.toLowerCase()) || null
  }, [selectedUsername, data?.rows])

  // Allow live spec simulation inside the player detail modal using the already-loaded gear slots!
  const displayedDetailRow = useMemo(() => {
    if (!selectedRow || !data?.config) return null
    if (!previewSpec || previewSpec === selectedRow.spec) return selectedRow
    const gearMap: Record<string, NonNullable<EvaluatedReadinessRow['slots'][number]['item']>> = {}
    for (const s of selectedRow.slots) {
      if (s.item) gearMap[s.slot] = s.item
    }
    return evaluateCharacterReadiness({
      username: selectedRow.username,
      characterName: selectedRow.characterName,
      slug: selectedRow.slug,
      armoryUrl: selectedRow.armoryUrl,
      wowClass: selectedRow.wowClass,
      spec: previewSpec,
      offSpec: selectedRow.offSpec,
      level: selectedRow.level,
      snapshot: selectedRow.status === 'UNSCANNED'
        ? null
        : {
            slug: selectedRow.slug,
            characterName: selectedRow.characterName,
            wowClass: selectedRow.wowClass,
            level: selectedRow.level,
            avatarUrl: selectedRow.avatarUrl,
            armoryUrl: selectedRow.armoryUrl,
            armoryActiveSpec: selectedRow.armoryActiveSpec,
            armoryOffSpec: selectedRow.offSpec,
            armoryLastUpdated: selectedRow.armoryLastUpdated,
            scannedAt: selectedRow.scannedAt || new Date().toISOString(),
            found: true,
            inTurxGuild: true,
            gear: gearMap,
            activeSetBonuses: [],
            statSummary: selectedRow.statSummary || {
              health: null, mana: null, strength: null, agility: null, intellect: null,
              stamina: null, spirit: null, attackPower: null, spellPower: null, armor: null,
              critPercent: null, critRating: null, hastePercent: null, hasteRating: null,
              dodgePercent: null, parryPercent: null, blockPercent: null, manaRegen: null,
            },
          },
      config: data.config,
    })
  }, [selectedRow, previewSpec, data?.config])

  const matrixSpecsForRole = useMemo(() => {
    if (!draftConfig || matrixTab === 'RULES' || matrixTab === 'TALENTS') return []
    return Object.values(draftConfig.weights)
      .filter((w) => w.roleGroup === matrixTab)
      .sort((a, b) => a.wowClass.localeCompare(b.wowClass) || a.spec.localeCompare(b.spec))
  }, [draftConfig, matrixTab])

  if (loading) {
    return (
      <div className="space-y-4">
        <SectionHeader
          eyebrow="WoW: Forever · Armory Analitik"
          title="Raid Hazırlık & Stat Puanı"
          description="Guild üyelerinin ekipman, stat puanı (EP), cap ve enchant durumu yükleniyor..."
        />
        <Panel className="flex items-center justify-center gap-3 p-12 text-sm text-muted-foreground">
          <RefreshCw className="size-4 animate-spin text-neon" />
          <span>Hazırlık raporu yükleniyor...</span>
        </Panel>
      </div>
    )
  }

  if (error || !data) {
    return (
      <div className="space-y-4">
        <SectionHeader
          eyebrow="WoW: Forever · Armory Analitik"
          title="Raid Hazırlık & Stat Puanı"
        />
        <Panel className="border-rose-500/40 bg-rose-500/10 p-6 text-center">
          <p className="text-sm font-semibold text-rose-300">{error || 'Veri yüklenemedi.'}</p>
          <GhostButton onClick={() => void loadReadiness()} className="mt-4">
            <RefreshCw className="size-3.5" /> Tekrar Dene
          </GhostButton>
        </Panel>
      </div>
    )
  }

  const { summary, isOfficer, config } = data

  const handleExportExcel = () => {
    const capStatusLabel = (s: CapStatus) =>
      s === 'ok' ? 'Tamam' : s === 'missing' ? 'Eksik' : s === 'overcap' ? 'Overcap' : '-'

    const sc = config.rules.scoring
    const totalMax = sc.gearMaxPoints + sc.capMaxPoints + sc.enchantMaxPoints

    const reportHeaders = [
      'Oyuncu',
      'Kullanıcı Adı',
      'Sınıf',
      'Spec',
      'Off-Spec',
      'Rol',
      'Seviye',
      'Durum',
      `Hazırlık Puanı (/${totalMax})`,
      `Ekipman Puanı (/${sc.gearMaxPoints})`,
      `Cap & Rol Puanı (/${sc.capMaxPoints})`,
      'Cap / Rol Detayı',
      `Enchant Puanı (/${sc.enchantMaxPoints})`,
      'Spec Ham EP',
      `Spec Faz BiS Tavan EP (${config.rules.phaseLabel})`,
      'Hazırlık %',
      'iLvL',
      'Legendary',
      'Epic',
      'Rare',
      'Yeşil/Düşük',
      'Boş Slot',
      'Hit % (Toplam)',
      'Gear Hit %',
      'Talent Hit %',
      'Hit Cap %',
      'Hit Fark %',
      'Tahmini Hit DPS Kaybı %',
      'Hit Rating',
      'Hit Durumu',
      'Expertise %',
      'Talent Exp %',
      'Exp Cap %',
      'Exp Fark %',
      'Exp Rating',
      'Exp Durumu',
      'Defense (+)',
      'Def Cap',
      'Def Durumu',
      'Zorunlu Enchant (Var/Gerekli)',
      'Eksik Enchant Sayısı',
      'Eksik Enchant Slotları',
      'Str',
      'Agi',
      'Int',
      'Stam',
      'Spirit',
      'AP',
      'SP',
      'Heal',
      'MP5',
      'Crit Rating',
      'Haste Rating',
      'Avoid Rating',
      'Armor',
      'Block Value',
      'Armory Aktif Spec',
      'Spec Uyuşmazlığı',
      'Eksik & Fazla Özeti',
      'Öneri',
      'Son Tarama',
      'Armory Linki',
    ]

    const reportRows: XlsxCellValue[][] = exportOrderedRows.map((r) => {
      const scanned = r.status !== 'UNSCANNED'
      const ilvl = r.avgItemLevel ?? r.avgReqLevel
      return [
        r.characterName,
        r.username,
        r.wowClass,
        r.spec,
        r.offSpec || '-',
        ROLE_GROUP_LABELS[r.roleGroup],
        r.level ?? '',
        STATUS_META[r.status].label,
        scanned ? r.normalizedEp : '',
        scanned ? r.scoreBreakdown.gearScore : '',
        scanned ? r.scoreBreakdown.capScore : '',
        scanned ? r.scoreBreakdown.capDetail : '-',
        scanned ? r.scoreBreakdown.enchantScore : '',
        scanned ? r.epScore : '',
        r.epReadyTarget,
        scanned ? r.epPercentOfTarget : '',
        scanned && ilvl ? ilvl : '',
        scanned ? r.qualityCounts.legendary : '',
        scanned ? r.qualityCounts.epic : '',
        scanned ? r.qualityCounts.rare : '',
        scanned ? r.qualityCounts.uncommon + r.qualityCounts.common : '',
        scanned ? r.emptySlotCount : '',
        scanned && r.hit.status !== 'na' ? r.hit.percent : '',
        scanned && r.hit.status !== 'na' ? r.hit.gearPercent : '',
        scanned && r.hit.status !== 'na' ? r.hit.talentPercent : '',
        r.hit.capPercent > 0 ? r.hit.capPercent : '',
        scanned && r.hit.status !== 'na' ? r.hit.diffPercent : '',
        scanned && r.hit.estimatedDpsLossPct > 0 ? r.hit.estimatedDpsLossPct : '',
        scanned ? r.hit.rating : '',
        scanned ? capStatusLabel(r.hit.status) : '-',
        scanned && r.expertise.status !== 'na' ? r.expertise.percent : '',
        scanned && r.expertise.status !== 'na' ? r.expertise.talentPercent : '',
        r.expertise.capPercent > 0 ? r.expertise.capPercent : '',
        scanned && r.expertise.status !== 'na' ? r.expertise.diffPercent : '',
        scanned ? r.expertise.rating : '',
        scanned ? capStatusLabel(r.expertise.status) : '-',
        scanned && r.defense.status !== 'na' ? r.defense.bonusSkill : '',
        r.defense.capSkill > 0 ? r.defense.capSkill : '',
        scanned ? capStatusLabel(r.defense.status) : '-',
        scanned ? `${r.enchants.presentCount}/${r.enchants.requiredCount}` : '-',
        scanned ? r.enchants.missingCount : '',
        scanned ? r.enchants.missingSlots.map((m) => m.label).join(', ') || 'Tamam' : '-',
        scanned ? r.totals.str : '',
        scanned ? r.totals.agi : '',
        scanned ? r.totals.int : '',
        scanned ? r.totals.stam : '',
        scanned ? r.totals.spirit : '',
        scanned ? r.totals.ap : '',
        scanned ? r.totals.sp : '',
        scanned ? r.totals.heal : '',
        scanned ? r.totals.mp5 : '',
        scanned ? r.totals.critRating : '',
        scanned ? r.totals.hasteRating : '',
        scanned ? r.totals.avoidRating : '',
        scanned ? r.totals.armor : '',
        scanned ? r.totals.blockValue : '',
        r.armoryActiveSpec || '-',
        r.specMismatch ? 'Evet (Farklı)' : 'Hayır',
        r.flags.map((f) => f.label).join(' | ') || (scanned ? 'Eksik Yok' : 'Taranmadı'),
        r.quickTip || '',
        formatTrTimestamp(r.scannedAt),
        r.armoryUrl,
      ]
    })

    const matrixHeaders = [
      'Sınıf',
      'Spec',
      'Rol',
      `Spec Faz BiS Tavan EP (${sc.gearMaxPoints} Puan)`,
      'Str',
      'Agi',
      'Int',
      'Stam',
      'Spirit',
      'AP',
      'SP',
      'Heal',
      'MP5',
      'Hit Cap %',
      'Hit Pre',
      'Hit Post',
      'Crit',
      'Haste',
      'Exp Cap %',
      'Exp Pre',
      'Exp Post',
      'Def Cap (+)',
      'Def Pre',
      'Def Post',
      'Armor',
      'Avoid',
      'Block Value',
      'Not',
    ]

    const matrixRows: XlsxCellValue[][] = Object.values(config.weights)
      .sort((a, b) => a.roleGroup.localeCompare(b.roleGroup) || a.wowClass.localeCompare(b.wowClass) || a.spec.localeCompare(b.spec))
      .map((w) => [
        w.wowClass,
        w.spec,
        ROLE_GROUP_LABELS[w.roleGroup],
        w.readyMinEp,
        w.str,
        w.agi,
        w.int,
        w.stam,
        w.spirit,
        w.ap,
        w.sp,
        w.heal,
        w.mp5,
        w.hitCapPct,
        w.hitPre,
        w.hitPost,
        w.crit,
        w.haste,
        w.expCapPct,
        w.expPre,
        w.expPost,
        w.defCapSkill,
        w.defPre,
        w.defPost,
        w.armor,
        w.avoid,
        w.blockValue,
        w.note,
      ])

    const dateStamp = new Date().toISOString().slice(0, 10)
    downloadXlsxWorkbook(`turx-raid-hazirlik-${dateStamp}.xlsx`, [
      { name: 'Raid Hazirlik Raporu', headers: reportHeaders, rows: reportRows },
      { name: 'Katsayi Matrisi', headers: matrixHeaders, rows: matrixRows },
    ])

    toast({
      variant: 'success',
      title: 'Excel raporu indirildi',
      description: `${filteredRows.length} oyuncunun tam detaylı raporu (Hit, Exp, Def, tüm statlar + Katsayı Matrisi) .xlsx olarak indirildi.`,
    })
  }

  const renderReadinessTablePanel = (
    rows: EvaluatedReadinessRow[],
    sectionTitle: string,
    sectionBadgeClass: string,
    emptyText: string,
    showHintBanner = false,
  ) => (
    <Panel className="overflow-hidden p-0">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/60 bg-[#071526] px-4 py-2.5">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-display text-xs font-bold tracking-wide text-foreground uppercase">
            {sectionTitle}
          </span>
          <Badge className={cn('text-[10px]', sectionBadgeClass)}>{rows.length} oyuncu</Badge>
        </div>
        {showHintBanner && (
          <span className="inline-flex items-center gap-1.5 text-[11px] text-cyan-200/90">
            <Info className="size-3.5 shrink-0 text-cyan-300" />
            <span>
              <strong>Karakter detay raporu</strong>, ekipman slotları ve eksik enchant listesi için oyuncunun üzerine tıklayın.
            </span>
          </span>
        )}
      </div>
      <div className="overflow-x-auto">
        {tableView === 'enchants' ? (
          <table className="w-full min-w-[820px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border/70 bg-[#06101d] text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                <th className="px-4 py-2.5">Oyuncu &amp; Spec</th>
                {(
                  [
                    ['head', 'Kafa'],
                    ['neck', 'Boyun'],
                    ['shoulder', 'Omuz'],
                    ['back', 'Pelerin'],
                    ['chest', 'Göğüs'],
                    ['wrist', 'Bilek'],
                    ['hand', 'El'],
                    ['leg', 'Bacak'],
                    ['foot', 'Bot'],
                    ['weapon', 'Silah'],
                    ['offhand', 'İkincil'],
                  ] as const
                ).map(([sk, sl]) => (
                  <th key={sk} className="px-1.5 py-2.5 text-center">
                    {sl}
                  </th>
                ))}
                <th className="px-3 py-2.5 text-right">Puan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={13} className="px-4 py-8 text-center text-muted-foreground">
                    {emptyText}
                  </td>
                </tr>
              ) : (
                rows.map((row) => {
                  const slotMap = new Map(row.slots.map((s) => [s.slot, s]))
                  const enchantMatrixKeys = [
                    'head',
                    'neck',
                    'shoulder',
                    'back',
                    'chest',
                    'wrist',
                    'hand',
                    'leg',
                    'foot',
                    'weapon',
                    'offhand',
                  ] as const
                  return (
                    <tr
                      key={row.username}
                      onClick={() => {
                        setSelectedUsername(row.username)
                        setPreviewSpec(null)
                      }}
                      className="cursor-pointer bg-[#091626]/60 transition hover:bg-[#0e2238]"
                    >
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <PlayerAvatar
                            avatarUrl={row.avatarUrl}
                            wowClass={row.wowClass}
                            roleGroup={row.roleGroup}
                            characterName={row.characterName}
                            sizeClass="size-7 rounded-md"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-bold" style={{ color: CLASS_COLORS[row.wowClass] }}>
                              {row.characterName}
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              {row.spec} {row.wowClass}
                            </p>
                          </div>
                        </div>
                      </td>
                      {enchantMatrixKeys.map((sk) => {
                        const s = slotMap.get(sk)
                        if (row.status === 'UNSCANNED' || !s || !s.item) {
                          return (
                            <td key={sk} className="px-1.5 py-2.5 text-center text-muted-foreground/35">
                              —
                            </td>
                          )
                        }
                        if (s.hasPermanentEnchant) {
                          const isLow = s.enchantTier === 'low'
                          return (
                            <td key={sk} className="px-1.5 py-2.5 text-center">
                              <span
                                title={`${s.slotLabel} (${s.item.name}): ${s.enchantText}${isLow ? ' — Düşük seviye enchant' : ' — Raid seviyesi'}`}
                                className={cn(
                                  'inline-flex size-6 items-center justify-center rounded-md border text-[11px] font-bold',
                                  isLow
                                    ? 'border-amber-400/50 bg-amber-500/15 text-amber-300'
                                    : 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300',
                                )}
                              >
                                ✓
                              </span>
                            </td>
                          )
                        }
                        if (s.enchantRequired) {
                          return (
                            <td key={sk} className="px-1.5 py-2.5 text-center">
                              <span
                                title={`${s.slotLabel} (${s.item.name}): Zorunlu enchant eksik`}
                                className="inline-flex size-6 items-center justify-center rounded-md border border-rose-500/50 bg-rose-500/15 text-[11px] font-bold text-rose-300"
                              >
                                ✕
                              </span>
                            </td>
                          )
                        }
                        return (
                          <td key={sk} className="px-1.5 py-2.5 text-center">
                            <span
                              title={`${s.slotLabel} (${s.item.name}): Enchant opsiyonel`}
                              className="text-[11px] text-muted-foreground/45"
                            >
                              ·
                            </span>
                          </td>
                        )
                      })}
                      <td className="px-3 py-2.5 text-right font-mono font-bold text-gold tabular-nums">
                        {row.status === 'UNSCANNED' ? '—' : row.normalizedEp}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        ) : tableView === 'readiness' ? (
          <table className="w-full min-w-[780px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-border/70 bg-[#06101d] text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                <th className="px-4 py-2.5">Oyuncu &amp; Spec</th>
                <th className="px-3 py-2.5 text-center">Ort. iLvL</th>
                <th className="px-3 py-2.5 text-center">Onyxia</th>
                <th className="px-3 py-2.5 text-center">Fire Res</th>
                <th className="px-3 py-2.5 text-center">Shadow / Nature</th>
                <th className="px-3 py-2.5">Meslekler</th>
                <th className="px-3 py-2.5 text-center">Enchant (🟢/🟡/🔴)</th>
                <th className="px-3 py-2.5 text-right">Hazırlık Puanı</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/40">
              {rows.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-8 text-center text-muted-foreground">
                    {emptyText}
                  </td>
                </tr>
              ) : (
                rows.map((row) => {
                  const fire = row.resistances?.fire ?? 0
                  const shadow = row.resistances?.shadow ?? 0
                  const nature = row.resistances?.nature ?? 0
                  return (
                    <tr
                      key={row.username}
                      onClick={() => {
                        setSelectedUsername(row.username)
                        setPreviewSpec(null)
                      }}
                      className="cursor-pointer bg-[#091626]/60 transition hover:bg-[#0e2238]"
                    >
                      <td className="px-4 py-2.5">
                        <div className="flex items-center gap-2">
                          <PlayerAvatar
                            avatarUrl={row.avatarUrl}
                            wowClass={row.wowClass}
                            roleGroup={row.roleGroup}
                            characterName={row.characterName}
                            sizeClass="size-7 rounded-md"
                          />
                          <div className="min-w-0">
                            <p className="truncate font-bold" style={{ color: CLASS_COLORS[row.wowClass] }}>
                              {row.characterName}{' '}
                              {row.level !== null && (
                                <span className="text-[10px] font-normal text-muted-foreground">Lv{row.level}</span>
                              )}
                            </p>
                            <p className="text-[10px] text-muted-foreground">
                              {row.spec} {row.wowClass}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 text-center font-mono font-bold text-foreground tabular-nums">
                        {row.avgItemLevel ?? row.avgReqLevel ?? '—'}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        {row.onyxiaAttuned ? (
                          <span className="inline-flex items-center gap-1 rounded border border-emerald-500/40 bg-emerald-500/12 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                            ✓ Hazır
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 rounded border border-border/60 bg-white/5 px-2 py-0.5 text-[10px] text-muted-foreground">
                            —
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-center">
                        <span
                          className={cn(
                            'inline-flex items-center gap-1 font-mono font-bold tabular-nums',
                            fire >= 50 ? 'text-orange-300' : fire > 0 ? 'text-amber-200/80' : 'text-muted-foreground/50',
                          )}
                        >
                          <Flame className="size-3 text-orange-400/80" />
                          {fire}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-center font-mono text-[11px] text-muted-foreground tabular-nums">
                        <span className={shadow > 0 ? 'text-purple-300' : ''}>{shadow}</span>
                        {' / '}
                        <span className={nature > 0 ? 'text-emerald-300' : ''}>{nature}</span>
                      </td>
                      <td className="px-3 py-2.5">
                        {row.professions && row.professions.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {row.professions.map((p) => {
                              const maxed = p.skill >= 300
                              return (
                                <span
                                  key={p.name}
                                  className={cn(
                                    'rounded border px-1.5 py-0.5 text-[10px] font-medium',
                                    maxed
                                      ? 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300'
                                      : 'border-border/60 bg-[#071422] text-muted-foreground',
                                  )}
                                >
                                  {p.name} <strong className="font-mono">{p.skill}</strong>
                                </span>
                              )
                            })}
                          </div>
                        ) : (
                          <span className="text-[10px] text-muted-foreground/50">Tarama sonrası görünür</span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-center font-mono text-[11px] tabular-nums">
                        {row.status === 'UNSCANNED' ? (
                          <span className="text-muted-foreground/50">—</span>
                        ) : (
                          <span className="inline-flex items-center gap-1.5">
                            <span className="text-emerald-300">{row.enchants.highCount ?? row.enchants.presentCount}🟢</span>
                            <span className="text-amber-300">{row.enchants.lowCount ?? 0}🟡</span>
                            <span className="text-rose-300">{row.enchants.missingCount}🔴</span>
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-2.5 text-right font-mono font-bold text-gold tabular-nums">
                        {row.status === 'UNSCANNED' ? '—' : row.normalizedEp}
                        {row.scoreDelta ? (
                          <span
                            className={cn(
                              'ml-1.5 rounded px-1 py-0.5 text-[9.5px] font-bold',
                              row.scoreDelta > 0
                                ? 'bg-emerald-500/15 text-emerald-300'
                                : 'bg-rose-500/15 text-rose-300',
                            )}
                          >
                            {row.scoreDelta > 0 ? `+${row.scoreDelta}` : row.scoreDelta}
                          </span>
                        ) : null}
                      </td>
                    </tr>
                  )
                })
              )}
            </tbody>
          </table>
        ) : (
        <table className="w-full min-w-[740px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-border/70 bg-[#06101d] text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
              {(
                [
                  { col: 'player' as SortCol, label: 'Oyuncu & Spec', align: 'left', px: 'px-4' },
                  { col: 'gear' as SortCol, label: 'Ekipman', align: 'left', px: 'px-3' },
                  { col: 'ep' as SortCol, label: 'Hazırlık Puanı', align: 'left', px: 'px-3' },
                  { col: 'enchants' as SortCol, label: 'Eksik Enchant', align: 'center', px: 'px-3 w-28' },
                  { col: 'flags' as SortCol, label: 'Eksik & Fazla Özeti', align: 'left', px: 'px-3' },
                  { col: 'status' as SortCol, label: 'Durum', align: 'center', px: 'px-2 w-16' },
                ] as const
              ).map((h) => {
                const active = sortCol === h.col
                return (
                  <th
                    key={h.col}
                    aria-sort={active ? (sortDir === 'asc' ? 'ascending' : 'descending') : 'none'}
                    className={cn(h.px, 'py-2.5 select-none', h.align === 'center' && 'text-center')}
                  >
                    <button
                      type="button"
                      onClick={() => handleSortHeaderClick(h.col)}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1 rounded px-1 py-0.5 uppercase transition hover:text-foreground',
                        h.align === 'center' && 'mx-auto',
                        active ? 'text-gold' : 'text-muted-foreground',
                      )}
                      title={`${h.label} sütununa göre sırala`}
                    >
                      <span>{h.label}</span>
                      {active ? (
                        sortDir === 'asc' ? (
                          <ArrowUp className="size-3 shrink-0 text-gold" />
                        ) : (
                          <ArrowDown className="size-3 shrink-0 text-gold" />
                        )
                      ) : (
                        <ArrowUpDown className="size-3 shrink-0 opacity-40" />
                      )}
                    </button>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-border/40">
            {rows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-8 text-center text-muted-foreground">
                  {emptyText}
                </td>
              </tr>
            ) : (
              rows.map((row) => {
                const stMeta = STATUS_META[row.status]
                const sb = row.scoreBreakdown
                const totalMax = sb?.totalMax || 1000
                const readyMin = config.rules.scoring.readyMinScore
                const warnMin = config.rules.scoring.warnMinScore
                const progressPct = Math.min(100, Math.round((row.normalizedEp / Math.max(1, totalMax)) * 100))
                return (
                  <tr
                    key={row.username}
                    onClick={() => {
                      setSelectedUsername(row.username)
                      setPreviewSpec(null)
                    }}
                    className="group cursor-pointer bg-[#091626]/60 transition hover:bg-[#0e2238]"
                  >
                    {/* Player & Spec */}
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2.5">
                        <PlayerAvatar
                          avatarUrl={row.avatarUrl}
                          wowClass={row.wowClass}
                          roleGroup={row.roleGroup}
                          characterName={row.characterName}
                        />
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className="truncate font-bold"
                              style={{ color: CLASS_COLORS[row.wowClass] }}
                            >
                              {row.characterName}
                            </span>
                            {row.level !== null && (
                              <span
                                className={cn(
                                  'rounded px-1 py-0.5 text-[10px] font-semibold',
                                  row.level < config.rules.minLevel
                                    ? 'bg-rose-500/20 text-rose-300'
                                    : 'bg-white/5 text-muted-foreground',
                                )}
                              >
                                Lv{row.level}
                              </span>
                            )}
                            {row.specMismatch && (
                              <span
                                title={`Armory son çıkış spec: ${row.armoryActiveSpec} (Kayıtlı spec: ${row.spec})`}
                                className="inline-flex items-center text-amber-400"
                              >
                                <AlertTriangle className="size-3.5" />
                              </span>
                            )}
                          </div>
                          <div className="mt-0.5 flex flex-wrap items-center gap-1.5 text-[11px] text-muted-foreground">
                            <span>
                              {row.spec} {row.wowClass}
                            </span>
                            {row.offSpec && (
                              <span className="text-[10px] text-muted-foreground/70">
                                · OS: {row.offSpec}
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Gear iLvL (prominent on top) + Colored Quality Pills below */}
                    <td className="px-3 py-3">
                      {row.status === 'UNSCANNED' ? (
                        <span className="text-muted-foreground/50">—</span>
                      ) : (
                        <div className="space-y-1">
                          <p className="font-mono text-xs font-bold text-foreground tabular-nums">
                            {row.avgItemLevel ?? row.avgReqLevel ? (
                              <>
                                <span className="text-[10px] font-semibold text-muted-foreground">iLvL </span>
                                <span>{row.avgItemLevel ?? row.avgReqLevel}</span>
                              </>
                            ) : (
                              <span className="text-[11px] font-normal text-muted-foreground">iLvL —</span>
                            )}
                          </p>
                          <div className="flex items-center gap-1 text-[10px] font-bold">
                            {row.qualityCounts.legendary > 0 && (
                              <span className="rounded bg-[#ff8000]/15 px-1.5 py-0.5 text-[#ff8000]">
                                {row.qualityCounts.legendary}L
                              </span>
                            )}
                            <span className="rounded bg-purple-500/15 px-1.5 py-0.5 text-purple-300">
                              {row.qualityCounts.epic}E
                            </span>
                            <span className="rounded bg-sky-500/15 px-1.5 py-0.5 text-sky-300">
                              {row.qualityCounts.rare}R
                            </span>
                            {(row.qualityCounts.uncommon > 0 || row.qualityCounts.common > 0) && (
                              <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-emerald-300">
                                {row.qualityCounts.uncommon + row.qualityCounts.common}G
                              </span>
                            )}
                          </div>
                        </div>
                      )}
                    </td>

                    {/* Unified 0-1.000 Raid Readiness Score (Gear EP + Caps/Role + Enchants) */}
                    <td className="px-3 py-3">
                      {row.status === 'UNSCANNED' ? (
                        <span className="text-muted-foreground/50">—</span>
                      ) : (
                        <div
                          className="w-32 space-y-1"
                          title={`Ekipman: ${sb.gearScore}/${sb.gearMax} (Ham EP ${row.epScore}/${row.epReadyTarget}) · Cap/Rol: ${sb.capScore}/${sb.capMax} (${sb.capDetail}) · Enchant: ${sb.enchantScore}/${sb.enchantMax}`}
                        >
                          <div className="flex items-baseline justify-between gap-1">
                            <div className="flex items-baseline gap-1">
                              <span
                                className={cn(
                                  'font-mono text-sm font-bold tabular-nums',
                                  row.normalizedEp >= readyMin
                                    ? 'text-emerald-300'
                                    : row.normalizedEp >= warnMin
                                      ? 'text-gold'
                                      : 'text-rose-400',
                                )}
                              >
                                {row.normalizedEp.toLocaleString('tr-TR')}
                              </span>
                              {row.scoreDelta ? (
                                <span
                                  title={`Önceki tarama: ${row.previousScore} → Şimdi: ${row.normalizedEp}`}
                                  className={cn(
                                    'rounded px-1 py-0.5 font-mono text-[9.5px] font-bold leading-none tabular-nums',
                                    row.scoreDelta > 0
                                      ? 'bg-emerald-500/15 text-emerald-300'
                                      : 'bg-rose-500/15 text-rose-300',
                                  )}
                                >
                                  {row.scoreDelta > 0 ? `+${row.scoreDelta}` : row.scoreDelta}
                                </span>
                              ) : null}
                            </div>
                            <span className="text-[10px] text-muted-foreground">
                              /{totalMax.toLocaleString('tr-TR')}
                            </span>
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                            <div
                              className={cn(
                                'h-full rounded-full transition-all',
                                row.normalizedEp >= readyMin
                                  ? 'bg-emerald-400'
                                  : row.normalizedEp >= warnMin
                                    ? 'bg-amber-400'
                                    : 'bg-rose-500',
                              )}
                              style={{ width: `${progressPct}%` }}
                            />
                          </div>
                          <div className="flex items-center justify-between font-mono text-[9.5px] text-muted-foreground/85 tabular-nums">
                            <span>EP {sb.gearScore}</span>
                            <span>C {sb.capScore}</span>
                            <span>E {sb.enchantScore}</span>
                          </div>
                        </div>
                      )}
                    </td>

                    {/* Missing Enchants (Count + Low-rank indicator) */}
                    <td className="px-3 py-3 text-center">
                      {row.status === 'UNSCANNED' ? (
                        <span className="text-muted-foreground/50">—</span>
                      ) : row.enchants.missingCount === 0 ? (
                        <div className="inline-flex items-center gap-1">
                          <span
                            title="Tüm zorunlu enchant'lar tamam"
                            className="inline-flex items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] font-bold text-emerald-300"
                          >
                            <CheckCircle2 className="size-3" /> 0
                          </span>
                          {(row.enchants.lowCount ?? 0) > 0 && (
                            <span
                              title={`Düşük seviye enchant: ${(row.enchants.lowSlots || []).map((l) => `${l.label} (${l.enchantText})`).join(', ')}`}
                              className="rounded border border-amber-400/45 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300"
                            >
                              {row.enchants.lowCount}🟡
                            </span>
                          )}
                        </div>
                      ) : (
                        <div className="inline-flex items-center gap-1">
                          <span
                            title={`Eksik: ${row.enchants.missingSlots.map((m) => m.label).join(', ')} — Detay için tıklayın`}
                            className={cn(
                              'inline-flex min-w-[34px] items-center justify-center rounded-md border px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums',
                              row.enchants.missingCount >= 3
                                ? 'border-rose-500/45 bg-rose-500/12 text-rose-300'
                                : 'border-amber-500/45 bg-amber-500/12 text-amber-300',
                            )}
                          >
                            {row.enchants.missingCount}
                          </span>
                          {(row.enchants.lowCount ?? 0) > 0 && (
                            <span
                              title={`Düşük seviye enchant: ${(row.enchants.lowSlots || []).map((l) => `${l.label} (${l.enchantText})`).join(', ')}`}
                              className="rounded border border-amber-400/45 bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-bold text-amber-300"
                            >
                              {row.enchants.lowCount}🟡
                            </span>
                          )}
                        </div>
                      )}
                    </td>

                    {/* Missing / Overcap Summary — Option A: Equal-Width 2x2 Grid Boxes */}
                    <td className="px-3 py-2.5">
                      {row.status === 'UNSCANNED' ? (
                        <span className="text-[11px] text-muted-foreground/60">Tarama bekleniyor</span>
                      ) : (() => {
                          const summaryFlags = row.flags.filter((f) => f.code !== 'ENCHANT_MISSING')
                          if (summaryFlags.length === 0) {
                            return (
                              <span className="inline-flex items-center gap-1.5 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-300">
                                <CheckCircle2 className="size-3" /> Eksik Yok
                              </span>
                            )
                          }
                          const visible = summaryFlags.length > 4 ? summaryFlags.slice(0, 3) : summaryFlags
                          const hiddenCount = summaryFlags.length > 4 ? summaryFlags.length - 3 : 0
                          return (
                            <div className="grid w-[252px] grid-cols-2 gap-1.5">
                              {visible.map((fl) => {
                                const { label, value } = splitFlagForBox(fl)
                                return (
                                  <div
                                    key={`${fl.code}-${fl.label}`}
                                    title={fl.label}
                                    className={cn(
                                      'flex h-6 items-center justify-between gap-1 rounded-md border px-2 text-[11px] leading-none',
                                      flagBadgeClass(fl.severity),
                                    )}
                                  >
                                    <span className="truncate font-medium opacity-90">{label}</span>
                                    {value && (
                                      <span className="shrink-0 font-mono font-bold tabular-nums">
                                        {value}
                                      </span>
                                    )}
                                  </div>
                                )
                              })}
                              {hiddenCount > 0 && (
                                <div
                                  title={summaryFlags
                                    .slice(3)
                                    .map((f) => f.label)
                                    .join(', ')}
                                  className="flex h-6 items-center justify-between gap-1 rounded-md border border-border/70 bg-white/5 px-2 text-[11px] leading-none text-muted-foreground"
                                >
                                  <span>Diğer</span>
                                  <span className="font-mono font-bold">+{hiddenCount}</span>
                                </div>
                              )}
                            </div>
                          )
                        })()}
                    </td>

                    {/* Status Light Only (Compact) */}
                    <td className="px-2 py-3 text-center">
                      <span
                        role="img"
                        aria-label={stMeta.label}
                        title={stMeta.label}
                        className="inline-flex items-center justify-center"
                      >
                        <span className={cn('size-3 rounded-full ring-2 ring-white/10', stMeta.dot)} />
                      </span>
                    </td>
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
        )}
      </div>
    </Panel>
  )

  return (
    <div className="space-y-6">
      {/* Header + Officer Scan Trigger */}
      <SectionHeader
        eyebrow="WoW: Forever · Armory Stat & Ekipman Analizi"
        title="Raid Hazırlık Raporu"
        description="Tüm guild kadrosunun gerçek WoW: Forever Armory ekipmanları üzerinden hesaplanan Stat Puanı (EP), Hit/Expertise/Defense cap durumu ve eksik enchant takibi."
        action={
          <div className="flex flex-wrap items-center gap-2">
            <span
              title="1.000 tam puan bu fazda ulaşılabilecek teorik Full BiS tavanını temsil eder"
              className="rounded-lg border border-gold/40 bg-gold/10 px-3 py-1.5 text-[11px] font-semibold text-gold"
            >
              {config.rules.phaseLabel} Tavanı
            </span>
            <span className="rounded-lg border border-border/70 bg-[#071422] px-3 py-1.5 text-[11px] text-muted-foreground">
              Son Tarama:{' '}
              <strong className="text-foreground">{formatRelativeTime(data.lastFullScanAt)}</strong>
              {data.lastFullScanBy ? ` (${data.lastFullScanBy})` : ''}
            </span>
            <GhostButton
              onClick={() => {
                setCompareLeftUser(null)
                setCompareOpen(true)
              }}
              disabled={summary.scannedCount < 2}
              className="border-cyan-500/40 bg-cyan-500/10 text-xs text-cyan-200 hover:border-cyan-400/70 hover:bg-cyan-500/20"
              title="İki oyuncunun 17 ekipman slotunu, enchantlarını ve puanını yan yana kıyasla"
            >
              <ArrowLeftRight className="size-3.5" />
              Oyuncu Kıyasla
            </GhostButton>
            <GhostButton
              onClick={handleExportExcel}
              disabled={filteredRows.length === 0}
              className="border-emerald-500/40 bg-emerald-500/10 text-xs text-emerald-300 hover:border-emerald-400/70 hover:bg-emerald-500/20"
              title="Hit, Expertise, Defense, tüm statlar ve Katsayı Matrisi dahil detaylı Excel (.xlsx) raporu indir"
            >
              <FileSpreadsheet className="size-3.5" />
              Excel&apos;e Aktar ({filteredRows.length})
            </GhostButton>
            {isOfficer && (
              <GoldButton
                onClick={() => void handleScanAll()}
                disabled={scanningAll}
                className="text-xs"
              >
                <RefreshCw className={cn('size-3.5', scanningAll && 'animate-spin')} />
                {scanningAll ? 'Armory Taranıyor...' : "Armory'den Güncelle"}
              </GoldButton>
            )}
          </div>
        }
      />

      {/* Top KPI Summary Strip */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        <Panel className="p-4">
          <p className="text-[11px] font-semibold tracking-wider text-muted-foreground uppercase">
            Kadro & Tarama
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-foreground">
            {summary.scannedCount}{' '}
            <span className="text-sm font-normal text-muted-foreground">/ {summary.totalMembers}</span>
          </p>
          <p className="mt-1 text-[11px] text-cyan-300/90">
            Level 60: <strong>{summary.lv60Count}</strong> · Taranmayan: {summary.unscannedCount}
          </p>
        </Panel>

        <Panel className="border-emerald-500/30 bg-emerald-500/[0.04] p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-emerald-300 uppercase">
            <span className="size-2 rounded-full bg-emerald-400" /> Raid Hazır
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-emerald-300">{summary.readyCount}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            ≥ {config.rules.scoring.readyMinScore} puan · Lv{config.rules.minLevel}
          </p>
        </Panel>

        <Panel className="border-amber-500/30 bg-amber-500/[0.04] p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-amber-300 uppercase">
            <span className="size-2 rounded-full bg-amber-400" /> Eksik Var
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-amber-300">{summary.warningCount}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            {config.rules.scoring.warnMinScore}–{config.rules.scoring.readyMinScore - 1} puan aralığı
          </p>
        </Panel>

        <Panel className="border-rose-500/30 bg-rose-500/[0.04] p-4">
          <p className="flex items-center gap-1.5 text-[11px] font-semibold tracking-wider text-rose-300 uppercase">
            <span className="size-2 rounded-full bg-rose-500" /> Hazır Değil
          </p>
          <p className="mt-1 font-display text-2xl font-bold text-rose-300">{summary.notReadyCount}</p>
          <p className="mt-1 text-[11px] text-muted-foreground">
            &lt; {config.rules.scoring.warnMinScore} puan veya Lv &lt;{config.rules.minLevel}
          </p>
        </Panel>

        <Panel className="p-4">
          <p className="text-[11px] font-semibold tracking-wider text-gold uppercase">
            Rol Ort. Puan (/{config.rules.scoring.gearMaxPoints + config.rules.scoring.capMaxPoints + config.rules.scoring.enchantMaxPoints})
          </p>
          <div className="mt-1.5 grid grid-cols-2 gap-x-2 gap-y-1 text-[11px]">
            <span className="text-muted-foreground">
              Fiz. DPS: <strong className="text-amber-300">{summary.avgEpByRole.PHYSICAL_DPS}</strong>
            </span>
            <span className="text-muted-foreground">
              Caster: <strong className="text-purple-300">{summary.avgEpByRole.CASTER_DPS}</strong>
            </span>
            <span className="text-muted-foreground">
              Healer: <strong className="text-emerald-300">{summary.avgEpByRole.HEALER}</strong>
            </span>
            <span className="text-muted-foreground">
              Tank: <strong className="text-sky-300">{summary.avgEpByRole.TANK}</strong>
            </span>
          </div>
        </Panel>
      </div>

      {/* Main Sub-Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/70 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSubTab('report')}
            className={cn(
              'inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition',
              subTab === 'report'
                ? 'border-neon/60 bg-neon/15 text-foreground shadow-[0_0_14px_rgba(0,242,254,0.16)]'
                : 'border-border/70 bg-[#071422] text-muted-foreground hover:text-foreground',
            )}
          >
            <Activity className="size-3.5 text-neon" />
            Oyuncu Detay Raporu ({summary.totalMembers})
          </button>

          <button
            type="button"
            onClick={() => setSubTab('matrix')}
            className={cn(
              'inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition',
              subTab === 'matrix'
                ? 'border-gold/60 bg-gold/15 text-gold shadow-[0_0_14px_rgba(212,175,55,0.16)]'
                : 'border-border/70 bg-[#071422] text-muted-foreground hover:text-foreground',
            )}
          >
            <SlidersHorizontal className="size-3.5 text-gold" />
            Katsayı & Kural Matrisi
            <Badge
              className={cn(
                'ml-1 text-[10px]',
                isOfficer
                  ? 'border-gold/45 bg-gold/15 text-gold'
                  : 'border-slate-500/40 bg-slate-600/20 text-slate-300',
              )}
            >
              {isOfficer ? 'Officer Düzenler' : 'Salt-Okunur'}
            </Badge>
          </button>

          <button
            type="button"
            onClick={() => setSubTab('guide')}
            className={cn(
              'inline-flex cursor-pointer items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition',
              subTab === 'guide'
                ? 'border-cyan-400/60 bg-cyan-500/15 text-cyan-200'
                : 'border-border/70 bg-[#071422] text-muted-foreground hover:text-foreground',
            )}
          >
            <BookOpen className="size-3.5 text-cyan-300" />
            Sistem Nasıl Çalışır?
          </button>
        </div>

        {hasUnsavedChanges && isOfficer && (
          <Badge className="border-amber-400/60 bg-amber-500/20 text-amber-200 animate-pulse">
            Matriste kaydedilmemiş değişiklik var
          </Badge>
        )}
      </div>

      {/* =================================================================== */}
      {/* TAB 1: OYUNCU DETAY RAPORU                                          */}
      {/* =================================================================== */}
      {subTab === 'report' && (
        <div className="space-y-4">
          {/* Compact Collapsible System Explainer */}
          <Panel className="border-cyan-500/25 bg-cyan-500/[0.04] px-4 py-3">
            <button
              type="button"
              onClick={() => setShowQuickExplainer((v) => !v)}
              className="flex w-full cursor-pointer items-center justify-between gap-2 text-left"
            >
              <span className="flex items-center gap-2 text-xs font-semibold text-cyan-200">
                <HelpCircle className="size-4 shrink-0 text-cyan-300" />
                Bu tablo nasıl puanlanıyor? (EP, Cap/Overcap ve Enchant kuralları)
              </span>
              {showQuickExplainer ? (
                <ChevronUp className="size-4 text-cyan-300" />
              ) : (
                <ChevronDown className="size-4 text-cyan-300" />
              )}
            </button>
            {showQuickExplainer && (
              <div className="mt-3 grid gap-3 border-t border-cyan-500/20 pt-3 text-xs leading-relaxed text-muted-foreground md:grid-cols-3">
                <div>
                  <p className="font-semibold text-foreground">
                    1. Ekipman &amp; Stat Gücü ({config.rules.scoring.gearMaxPoints} Puan · {config.rules.phaseLabel})
                  </p>
                  <p className="mt-1">
                    <strong>1.000 tavanı</strong> bu fazın teorik Full BiS zirvesidir; böylece raidlerden parça
                    aldıkça puanın yükselmeye devam eder. <strong>Yeşil eşyalara renk cezası yoktur</strong> — statı
                    iyiyse Ham EP&apos;den tam puan alır.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    2. Kritik Cap &amp; Rol Dengesi ({config.rules.scoring.capMaxPoints} Puan)
                  </p>
                  <p className="mt-1">
                    Gerçek boss Hit, Expertise ve Defense cap tavanları (Healer&apos;da Mana Sustain &amp; ikincil
                    stat dengesi) ölçülür. Raid eşyalarıyla cap&apos;e yaklaştıkça puan otomatik artar.
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-foreground">
                    3. Kalıcı Enchant ({config.rules.scoring.enchantMaxPoints} Puan) &amp; Eşikler
                  </p>
                  <p className="mt-1">
                    {config.rules.requiredEnchantSlots.length} slot oransal puanlanır (2H/caster offhand otomatik
                    hariç). <strong className="text-emerald-300">≥{config.rules.scoring.readyMinScore}</strong> 🟢
                    Raid Hazır,{' '}
                    <strong className="text-amber-300">
                      {config.rules.scoring.warnMinScore}–{config.rules.scoring.readyMinScore - 1}
                    </strong>{' '}
                    🟡 Olabilir,{' '}
                    <strong className="text-rose-300">&lt;{config.rules.scoring.warnMinScore}</strong> 🔴 Dışarda.
                  </p>
                </div>
              </div>
            )}
          </Panel>

          {/* Empty Scan Prompt */}
          {summary.scannedCount === 0 && (
            <Panel className="border-gold/40 bg-gold/[0.06] p-6 text-center">
              <Sparkles className="mx-auto size-7 text-gold" />
              <h3 className="mt-2 font-display text-base font-bold text-foreground">
                Henüz Armory Ekipman Taraması Yapılmadı
              </h3>
              <p className="mx-auto mt-1 max-w-xl text-xs text-muted-foreground">
                {isOfficer
                  ? 'Yukarıdaki "Armory\'den Güncelle" butonuna basarak tüm TURX kadrosunun ekipman, EP puanı, cap ve enchant verilerini tek tıkla çekebilirsin.'
                  : 'GM veya Görevliler ilk Armory taramasını çalıştırdığında tüm guildin ekipman ve EP puanları burada görünecektir.'}
              </p>
              {isOfficer && (
                <GoldButton onClick={() => void handleScanAll()} disabled={scanningAll} className="mt-4">
                  <RefreshCw className={cn('size-3.5', scanningAll && 'animate-spin')} />
                  {scanningAll ? 'Armory Taranıyor...' : 'İlk Armory Taramasını Başlat'}
                </GoldButton>
              )}
            </Panel>
          )}

          {/* Filter & Search Bar */}
          <Panel className="p-4">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Oyuncu, karakter adı, sınıf veya spec ara..."
                  className={cn(inputClass, 'pl-9 text-xs')}
                />
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={classFilter}
                  onChange={(e) => setClassFilter(e.target.value as 'ALL' | WowClass)}
                  className={cn(inputClass, 'w-auto py-1.5 text-xs')}
                >
                  <option value="ALL">Tüm Sınıflar</option>
                  {(Object.keys(CLASS_COLORS) as WowClass[]).map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>

                <select
                  value={`${sortCol}:${sortDir}`}
                  onChange={(e) => {
                    const [col, dir] = e.target.value.split(':') as [SortCol, SortDir]
                    setSortCol(col)
                    setSortDir(dir)
                  }}
                  className={cn(inputClass, 'w-auto py-1.5 text-xs')}
                >
                  <option value="ep:desc">Sırala: EP (Yüksek → Düşük)</option>
                  <option value="ep:asc">Sırala: EP (Düşük → Yüksek)</option>
                  <option value="gear:desc">Sırala: iLvL (Yüksek → Düşük)</option>
                  <option value="enchants:desc">Sırala: En Çok Enchant Eksiği</option>
                  <option value="flags:desc">Sırala: En Çok Eksik Etiketi</option>
                  <option value="status:asc">Sırala: Önce Hazır Olmayanlar</option>
                  <option value="status:desc">Sırala: Önce Hazır Olanlar</option>
                  <option value="player:asc">Sırala: İsim (A → Z)</option>
                </select>

                <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border/70 bg-[#071422] px-3 py-1.5 text-xs text-muted-foreground hover:text-foreground">
                  <input
                    type="checkbox"
                    checked={onlyIssues}
                    onChange={(e) => setOnlyIssues(e.target.checked)}
                    className="accent-amber-400"
                  />
                  Sadece Eksikleri Olanlar
                </label>
              </div>
            </div>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-border/50 pt-3">
              {/* Role Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="mr-1 inline-flex items-center gap-1 text-[11px] text-muted-foreground">
                  <Filter className="size-3" /> Rol:
                </span>
                {(['ALL', 'TANK', 'HEALER', 'PHYSICAL_DPS', 'CASTER_DPS'] as const).map((rg) => (
                  <button
                    key={rg}
                    type="button"
                    onClick={() => setRoleFilter(rg)}
                    className={cn(
                      'cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold transition',
                      roleFilter === rg
                        ? 'border-neon/60 bg-neon/15 text-foreground'
                        : 'border-border/60 bg-[#071422] text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {rg === 'ALL' ? 'Tümü' : ROLE_GROUP_LABELS[rg]}
                  </button>
                ))}
              </div>

              {/* Table View Switcher (Özet | Enchant Matrisi | Hazırlık & Dirençler) */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    ['summary', 'Özet Tablo'],
                    ['enchants', 'Enchant Matrisi'],
                    ['readiness', 'Hazırlık & Dirençler'],
                  ] as const
                ).map(([vKey, vLabel]) => (
                  <button
                    key={vKey}
                    type="button"
                    onClick={() => setTableView(vKey)}
                    className={cn(
                      'cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold transition',
                      tableView === vKey
                        ? 'border-cyan-400/65 bg-cyan-500/20 text-cyan-200'
                        : 'border-border/60 bg-[#071422] text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {vLabel}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 border-t border-border/40 pt-2.5">
              {/* Status Filter Pills */}
              <div className="flex flex-wrap items-center gap-1.5">
                {(['ALL', 'READY', 'WARNING', 'NOT_READY', 'UNSCANNED'] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={cn(
                      'cursor-pointer rounded-md border px-2.5 py-1 text-[11px] font-semibold transition',
                      statusFilter === st
                        ? 'border-gold/60 bg-gold/15 text-gold'
                        : 'border-border/60 bg-[#071422] text-muted-foreground hover:text-foreground',
                    )}
                  >
                    {st === 'ALL' ? 'Tüm Durumlar' : STATUS_META[st].label}
                  </button>
                ))}
              </div>
            </div>
          </Panel>

          {/* 1. Level 60 Kadrosu (Sabit Üst Tablo) */}
          {renderReadinessTablePanel(
            lv60Rows,
            'Level 60 · Raid Kadrosu',
            'border-gold/45 bg-gold/15 text-gold',
            'Filtre kriterlerine uyan Level 60 oyuncu bulunamadı.',
            true,
          )}

          {/* 2. Level 60 Altı (Ayrı Alt Tablo) */}
          {sub60Rows.length > 0 &&
            renderReadinessTablePanel(
              sub60Rows,
              'Level 60 Altı · Gelişim / Leveling Kadrosu',
              'border-slate-500/45 bg-slate-600/20 text-slate-300',
              'Level 60 altı oyuncu yok.',
              false,
            )}
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 2: OFFICER KATSAYI & KURAL MATRİSİ                              */}
      {/* =================================================================== */}
      {subTab === 'matrix' && draftConfig && (
        <div className="space-y-4">
          {/* Permission Banner + Save Bar */}
          <Panel
            className={cn(
              'flex flex-col gap-3 p-4 md:flex-row md:items-center md:justify-between',
              isOfficer
                ? 'border-gold/40 bg-gold/[0.06]'
                : 'border-border/70 bg-[#071422]',
            )}
          >
            <div className="flex items-start gap-2.5">
              {isOfficer ? (
                <Wrench className="mt-0.5 size-4 shrink-0 text-gold" />
              ) : (
                <Lock className="mt-0.5 size-4 shrink-0 text-cyan-300" />
              )}
              <div>
                <p className="text-xs font-bold text-foreground">
                  {isOfficer
                    ? 'Officer Katsayı & Kural Matrisi (Canlı Düzenleme Açık)'
                    : 'Şeffaf Katsayı & Kural Matrisi (Salt-Okunur)'}
                </p>
                <p className="mt-0.5 text-[11px] text-muted-foreground">
                  {isOfficer
                    ? 'Herhangi bir hücreyi veya kuralı değiştirip kaydettiğinde tüm guildin EP puanları ve 🟢/🟡/🔴 durumları Armory tekrar taranmadan anında güncellenir.'
                    : 'Tüm guild üyelerinin EP puanları aşağıdaki açık katsayı ve kurallara göre adil şekilde hesaplanır. Değişiklik yetkisi GM ve Görevlilerdedir.'}
                </p>
              </div>
            </div>

            {isOfficer && (
              <div className="flex flex-wrap items-center gap-2">
                <GhostButton
                  onClick={() => void handleResetConfig()}
                  disabled={resettingConfig || savingConfig}
                  className="text-xs"
                >
                  <RotateCcw className="size-3.5" />
                  Varsayılanlara Dön
                </GhostButton>
                {hasUnsavedChanges && (
                  <GhostButton
                    onClick={() => setDraftConfig(structuredClone(data.config))}
                    disabled={savingConfig}
                    className="text-xs"
                  >
                    Geri Al
                  </GhostButton>
                )}
                <GoldButton
                  onClick={() => void handleSaveConfig()}
                  disabled={!hasUnsavedChanges || savingConfig}
                  className="text-xs"
                >
                  <Save className="size-3.5" />
                  {savingConfig ? 'Kaydediliyor...' : 'Kaydet & Yeniden Hesapla'}
                </GoldButton>
              </div>
            )}
          </Panel>

          {/* Optional Audit Note Input when Officer has edits */}
          {isOfficer && hasUnsavedChanges && (
            <Panel className="border-amber-500/40 bg-amber-500/[0.06] p-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                <span className="shrink-0 text-xs font-semibold text-amber-200">Değişiklik Notu:</span>
                <input
                  value={changeNote}
                  onChange={(e) => setChangeNote(e.target.value)}
                  placeholder="Örn: Phase 1 için Fury Hit Post-Cap ve zorunlu bileklik enchant güncellendi"
                  className={cn(inputClass, 'py-1.5 text-xs')}
                  maxLength={180}
                />
              </div>
            </Panel>
          )}

          {/* Matrix Sub-Tabs (4 Roles + Talent Bonuses + Rules) */}
          <div className="flex flex-wrap gap-1.5">
            {(
              [
                ['PHYSICAL_DPS', 'Fiziksel DPS (11)'],
                ['CASTER_DPS', 'Caster DPS (9)'],
                ['HEALER', 'Healer (5)'],
                ['TANK', 'Tank (3)'],
                ['TALENTS', `Talent Bonusları (${draftConfig.talentBonuses?.length ?? 0})`],
                ['RULES', 'Genel Raid Kuralları & Eşikler'],
              ] as const
            ).map(([tabKey, label]) => (
              <button
                key={tabKey}
                type="button"
                onClick={() => setMatrixTab(tabKey)}
                className={cn(
                  'cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition',
                  matrixTab === tabKey
                    ? 'border-gold/60 bg-gold/15 text-gold'
                    : 'border-border/70 bg-[#071422] text-muted-foreground hover:text-foreground',
                )}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Role Weight Table / Talent Bonuses / Rules */}
          {matrixTab === 'TALENTS' ? (
            <Panel className="overflow-hidden p-0">
              <div className="border-b border-border/60 bg-[#06101d] px-4 py-2.5 text-[11px] text-muted-foreground">
                <strong className="text-foreground">Talent Kaynaklı Gizli Hit &amp; Expertise Bonusları</strong> · Armory
                karakter ekranında görünmeyen pasif talentlar (ör. Druid <em>Nature&apos;s Reach</em>, Warlock{' '}
                <em>Suppression</em>, Mage/Paladin/Rogue <em>Precision</em>) aktif talent ağacından okunup Ekipman
                Hit/Exp değerine çift sayma olmadan eklenir. Hotfix gelirse buradan canlı güncelleyebilirsin.
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[780px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/70 bg-[#071422] text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                      <th className="px-3 py-2.5">Sınıf</th>
                      <th className="px-3 py-2.5">Talent</th>
                      <th className="px-3 py-2.5">Tür</th>
                      <th className="px-2 py-2.5 text-center">Rank Başı %</th>
                      <th className="px-2 py-2.5 text-center">Maks. Rank</th>
                      <th className="px-2 py-2.5 text-center">Maks. Bonus</th>
                      <th className="px-2 py-2.5 text-center">Aktif</th>
                      <th className="px-3 py-2.5">Not</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {(draftConfig.talentBonuses || []).map((tb, idx) => {
                      const kindLabel =
                        tb.kind === 'hit_all'
                          ? 'Genel Hit'
                          : tb.kind === 'hit_spell'
                            ? 'Spell Hit'
                            : tb.kind === 'hit_physical'
                              ? 'Fiziksel Hit'
                              : 'Expertise'
                      return (
                        <tr key={tb.id} className="bg-[#091626]/60 hover:bg-[#0d1f35]">
                          <td className="px-3 py-2 font-semibold whitespace-nowrap">
                            <span style={{ color: CLASS_COLORS[tb.wowClass] }}>{tb.wowClass}</span>
                          </td>
                          <td className="px-3 py-2 font-semibold text-foreground whitespace-nowrap">
                            {tb.talentName}
                            {tb.treeName && (
                              <span className="ml-1.5 text-[10px] font-normal text-muted-foreground">
                                ({tb.treeName})
                              </span>
                            )}
                          </td>
                          <td className="px-3 py-2">
                            <span className="rounded border border-cyan-500/35 bg-cyan-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-cyan-200">
                              {kindLabel}
                            </span>
                          </td>
                          <td className="px-2 py-1.5 text-center">
                            {isOfficer ? (
                              <input
                                type="number"
                                step={0.5}
                                min={0}
                                max={10}
                                value={tb.perRankPct}
                                onChange={(e) => {
                                  const v = Math.max(0, Number(e.target.value) || 0)
                                  setDraftConfig((prev) => {
                                    if (!prev) return prev
                                    const next = [...prev.talentBonuses]
                                    next[idx] = { ...next[idx], perRankPct: v }
                                    return { ...prev, talentBonuses: next }
                                  })
                                }}
                                className="w-16 rounded border border-border/70 bg-[#050d18] px-1.5 py-1 text-center font-mono text-[11px] text-foreground focus:border-gold focus:outline-none"
                              />
                            ) : (
                              <span className="font-mono text-[11px]">%{tb.perRankPct}</span>
                            )}
                          </td>
                          <td className="px-2 py-1.5 text-center">
                            {isOfficer ? (
                              <input
                                type="number"
                                step={1}
                                min={1}
                                max={10}
                                value={tb.maxRank}
                                onChange={(e) => {
                                  const v = Math.max(1, Math.round(Number(e.target.value) || 1))
                                  setDraftConfig((prev) => {
                                    if (!prev) return prev
                                    const next = [...prev.talentBonuses]
                                    next[idx] = { ...next[idx], maxRank: v }
                                    return { ...prev, talentBonuses: next }
                                  })
                                }}
                                className="w-14 rounded border border-border/70 bg-[#050d18] px-1.5 py-1 text-center font-mono text-[11px] text-foreground focus:border-gold focus:outline-none"
                              />
                            ) : (
                              <span className="font-mono text-[11px]">{tb.maxRank}</span>
                            )}
                          </td>
                          <td className="px-2 py-2 text-center font-mono text-[11px] font-bold text-emerald-300">
                            +%{Math.round(tb.perRankPct * tb.maxRank * 10) / 10}
                          </td>
                          <td className="px-2 py-2 text-center">
                            <input
                              type="checkbox"
                              disabled={!isOfficer}
                              checked={tb.enabled}
                              onChange={(e) => {
                                const checked = e.target.checked
                                setDraftConfig((prev) => {
                                  if (!prev) return prev
                                  const next = [...prev.talentBonuses]
                                  next[idx] = { ...next[idx], enabled: checked }
                                  return { ...prev, talentBonuses: next }
                                })
                              }}
                              className="accent-gold"
                            />
                          </td>
                          <td className="max-w-[260px] px-3 py-2 text-[11px] text-muted-foreground">{tb.note}</td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </Panel>
          ) : matrixTab !== 'RULES' ? (
            <Panel className="overflow-hidden p-0">
              <div className="border-b border-border/60 bg-[#06101d] px-4 py-2.5 text-[11px] text-muted-foreground">
                <strong className="text-foreground">{ROLE_GROUP_LABELS[matrixTab]}</strong> ·{' '}
                {matrixTab === 'PHYSICAL_DPS' && 'Baz Ölçek: 1 Attack Power (AP) = 1.00 · Rating katsayıları 1 rating puanı başınadır.'}
                {matrixTab === 'CASTER_DPS' && 'Baz Ölçek: 1 Spell Power (SP) = 1.00 · Okul bazlı hasar (Fire/Frost/Shadow) otomatik SP sayılır.'}
                {matrixTab === 'HEALER' && 'Baz Ölçek: 1 Healing Power = 1.00 · MP5 ve Spirit değerleri uzun raid savaşlarına göre dengelenmiştir.'}
                {matrixTab === 'TANK' && 'Baz Ölçek: 1 Stamina = 1.00 · Hayatta kalma (Def/Armor) ve Threat (Hit/Exp/SP) dengesi.'}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/70 bg-[#071422] text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                      <th className="sticky left-0 z-10 bg-[#071422] px-3 py-2.5">Sınıf & Spec</th>
                      {MATRIX_COLS_BY_ROLE[matrixTab].map((col) => (
                        <th key={col.key} className="px-2 py-2.5 text-center" title={col.label}>
                          {col.short}
                        </th>
                      ))}
                      <th className="px-3 py-2.5">Not</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/40">
                    {matrixSpecsForRole.map((specRow) => (
                      <tr key={specRow.key} className="bg-[#091626]/60 hover:bg-[#0d1f35]">
                        <td className="sticky left-0 z-10 bg-[#091626] px-3 py-2 font-semibold whitespace-nowrap">
                          <span style={{ color: CLASS_COLORS[specRow.wowClass] }}>{specRow.wowClass}</span>{' '}
                          <span className="text-foreground">{specRow.spec}</span>
                        </td>
                        {MATRIX_COLS_BY_ROLE[matrixTab].map((col) => {
                          const val = specRow[col.key]
                          const isEpCol = col.accent === 'ready' || col.accent === 'warn'
                          return (
                            <td key={col.key} className="px-1.5 py-1.5 text-center">
                              {isOfficer ? (
                                <input
                                  type="number"
                                  step={col.step ?? 0.05}
                                  min={0}
                                  value={val}
                                  onChange={(e) => updateWeightField(specRow.key, col.key, e.target.value)}
                                  className={cn(
                                    'rounded border bg-[#050d18] px-1.5 py-1 text-center font-mono text-[11px] focus:outline-none',
                                    col.accent === 'ready'
                                      ? 'w-[70px] border-emerald-500/45 font-bold text-emerald-300 focus:border-emerald-400'
                                      : col.accent === 'warn'
                                        ? 'w-[70px] border-amber-500/45 font-bold text-amber-300 focus:border-amber-400'
                                        : 'w-16 border-border/70 text-foreground focus:border-gold',
                                  )}
                                />
                              ) : (
                                <span
                                  className={cn(
                                    'font-mono text-[11px] tabular-nums',
                                    col.accent === 'ready'
                                      ? 'font-bold text-emerald-300'
                                      : col.accent === 'warn'
                                        ? 'font-bold text-amber-300'
                                        : val > 0
                                          ? 'text-foreground'
                                          : 'text-muted-foreground/40',
                                    isEpCol && 'px-1',
                                  )}
                                >
                                  {val}
                                  {col.suffix || ''}
                                </span>
                              )}
                            </td>
                          )
                        })}
                        <td className="max-w-[220px] px-3 py-2 text-[11px] text-muted-foreground">
                          {specRow.note}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Panel>
          ) : (
            /* General Raid Rules & Thresholds */
            <div className="space-y-4">
              {/* Active Raid Phase Preset & Bulk Ceiling Scaler */}
              <Panel className="space-y-3 border-cyan-500/35 bg-cyan-500/[0.04] p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <PanelTitle>Aktif Raid Fazı &amp; 1.000 Tavan Yönetimi</PanelTitle>
                  <Badge className="border-gold/45 bg-gold/15 text-[11px] text-gold">
                    {draftConfig.rules.phaseLabel}
                  </Badge>
                </div>
                <p className="text-xs text-muted-foreground">
                  <strong>1.000 tavanı</strong>, aktif fazda teorik olarak ulaşılabilecek Full BiS zirvesini temsil
                  eder. Yeni raid fazı açıldığında aşağıdan tek tıkla faz şablonunu uygulayabilir veya tüm spec BiS
                  tavanlarını yüzdelik ölçekleyebilirsin (uyguladıktan sonra <em>Kaydet &amp; Yeniden Hesapla</em>&apos;ya
                  bas).
                </p>

                <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                  {READINESS_PHASE_PRESETS.map((preset) => {
                    const active = draftConfig.rules.phaseId === preset.id
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        disabled={!isOfficer}
                        onClick={() => {
                          setDraftConfig((prev) => (prev ? applyPhasePresetToConfig(prev, preset.id) : prev))
                          toast({
                            title: `${preset.label} şablonu yüklendi`,
                            description: 'Tüm spec Faz BiS tavanları ve enchant slotları güncellendi (Kaydetmeyi unutma).',
                          })
                        }}
                        className={cn(
                          'rounded-lg border p-2.5 text-left transition',
                          isOfficer ? 'cursor-pointer' : 'cursor-default opacity-80',
                          active
                            ? 'border-gold/70 bg-gold/15 text-foreground shadow-[0_0_12px_rgba(212,175,55,0.15)]'
                            : 'border-border/60 bg-[#071422] text-muted-foreground hover:border-cyan-400/50 hover:text-foreground',
                        )}
                      >
                        <p className={cn('text-xs font-bold', active ? 'text-gold' : 'text-foreground')}>
                          {preset.shortLabel}
                        </p>
                        <p className="mt-0.5 text-[10px] leading-snug text-muted-foreground">{preset.description}</p>
                      </button>
                    )
                  })}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/50 pt-3">
                  <label className="flex flex-1 min-w-[220px] items-center gap-2 text-xs">
                    <span className="shrink-0 text-muted-foreground">Aktif Faz Etiketi:</span>
                    <input
                      type="text"
                      maxLength={60}
                      disabled={!isOfficer}
                      value={draftConfig.rules.phaseLabel}
                      onChange={(e) =>
                        setDraftConfig((p) =>
                          p ? { ...p, rules: { ...p.rules, phaseLabel: e.target.value } } : p,
                        )
                      }
                      className={cn(inputClass, 'py-1.5 text-xs')}
                    />
                  </label>
                  {isOfficer && (
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] text-muted-foreground">Toplu Tavan Ölçekle:</span>
                      {([-10, 10, 20] as const).map((pct) => (
                        <GhostButton
                          key={pct}
                          type="button"
                          onClick={() => {
                            setDraftConfig((prev) => (prev ? scaleAllSpecCeilings(prev, pct) : prev))
                            toast({
                              title: `Spec tavanları ${pct > 0 ? `+${pct}%` : `${pct}%`} ölçeklendi`,
                              description: 'Değişikliği canlıya almak için Kaydet butonuna bas.',
                            })
                          }}
                          className="px-2.5 py-1 font-mono text-[11px]"
                        >
                          {pct > 0 ? `+%${pct}` : `-%${Math.abs(pct)}`}
                        </GhostButton>
                      ))}
                    </div>
                  )}
                </div>
              </Panel>

              <div className="grid gap-4 lg:grid-cols-2">
              <div className="space-y-4">
                {/* 3-Pillar Scoring Weights & Universal 1.000 Thresholds */}
                <Panel className="space-y-4 border-gold/35 bg-gold/[0.03] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <PanelTitle>1.000 Puan Dağılımı &amp; Raid Giriş Eşikleri</PanelTitle>
                    {(() => {
                      const s = draftConfig.rules.scoring
                      const sum = s.gearMaxPoints + s.capMaxPoints + s.enchantMaxPoints
                      return (
                        <Badge
                          className={cn(
                            'font-mono text-[11px]',
                            sum === 1000
                              ? 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300'
                              : 'border-amber-500/45 bg-amber-500/15 text-amber-200',
                          )}
                        >
                          Toplam: {sum.toLocaleString('tr-TR')} Puan
                        </Badge>
                      )
                    })()}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Tüm sınıflar ve roller 3 sütundan oluşan ortak <strong>0–1.000</strong> Faz BiS ölçeğinde
                    değerlendirilir. Raid açılış dönemlerinde 🟢/🟡 giriş eşiklerini aşağıdan anlık esnetebilirsin
                    (ör. <code>500+</code>).
                  </p>

                  <div className="grid gap-3 sm:grid-cols-3">
                    <label className="space-y-1 text-xs">
                      <span className="font-semibold text-gold">1. Ekipman &amp; EP</span>
                      <input
                        type="number"
                        step={10}
                        min={100}
                        max={1000}
                        disabled={!isOfficer}
                        value={draftConfig.rules.scoring.gearMaxPoints}
                        onChange={(e) => {
                          const v = Math.max(0, Number(e.target.value) || 0)
                          setDraftConfig((p) =>
                            p
                              ? {
                                  ...p,
                                  rules: {
                                    ...p.rules,
                                    scoring: { ...p.rules.scoring, gearMaxPoints: v },
                                  },
                                }
                              : p,
                          )
                        }}
                        className={cn(inputClass, 'py-1.5 text-center font-mono text-xs font-bold')}
                      />
                    </label>

                    <label className="space-y-1 text-xs">
                      <span className="font-semibold text-cyan-300">2. Cap &amp; Rol</span>
                      <input
                        type="number"
                        step={10}
                        min={0}
                        max={500}
                        disabled={!isOfficer}
                        value={draftConfig.rules.scoring.capMaxPoints}
                        onChange={(e) => {
                          const v = Math.max(0, Number(e.target.value) || 0)
                          setDraftConfig((p) =>
                            p
                              ? {
                                  ...p,
                                  rules: {
                                    ...p.rules,
                                    scoring: { ...p.rules.scoring, capMaxPoints: v },
                                  },
                                }
                              : p,
                          )
                        }}
                        className={cn(inputClass, 'py-1.5 text-center font-mono text-xs font-bold')}
                      />
                    </label>

                    <label className="space-y-1 text-xs">
                      <span className="font-semibold text-purple-300">3. Enchant</span>
                      <input
                        type="number"
                        step={10}
                        min={0}
                        max={500}
                        disabled={!isOfficer}
                        value={draftConfig.rules.scoring.enchantMaxPoints}
                        onChange={(e) => {
                          const v = Math.max(0, Number(e.target.value) || 0)
                          setDraftConfig((p) =>
                            p
                              ? {
                                  ...p,
                                  rules: {
                                    ...p.rules,
                                    scoring: { ...p.rules.scoring, enchantMaxPoints: v },
                                  },
                                }
                              : p,
                          )
                        }}
                        className={cn(inputClass, 'py-1.5 text-center font-mono text-xs font-bold')}
                      />
                    </label>
                  </div>

                  <div className="grid gap-3 border-t border-border/50 pt-3 sm:grid-cols-2">
                    <label className="space-y-1 text-xs">
                      <span className="font-semibold text-emerald-300">🟢 Hazır Alt Sınırı (Puan)</span>
                      <input
                        type="number"
                        step={10}
                        min={100}
                        max={1000}
                        disabled={!isOfficer}
                        value={draftConfig.rules.scoring.readyMinScore}
                        onChange={(e) => {
                          const v = Math.max(0, Number(e.target.value) || 0)
                          setDraftConfig((p) =>
                            p
                              ? {
                                  ...p,
                                  rules: {
                                    ...p.rules,
                                    scoring: { ...p.rules.scoring, readyMinScore: v },
                                  },
                                }
                              : p,
                          )
                        }}
                        className="w-full rounded-lg border border-emerald-500/45 bg-[#050d18] px-3 py-1.5 text-center font-mono text-xs font-bold text-emerald-300 focus:border-emerald-400 focus:outline-none disabled:opacity-70"
                      />
                    </label>

                    <label className="space-y-1 text-xs">
                      <span className="font-semibold text-amber-300">🟡 Eksik Var Alt Sınırı (Puan)</span>
                      <input
                        type="number"
                        step={10}
                        min={50}
                        max={1000}
                        disabled={!isOfficer}
                        value={draftConfig.rules.scoring.warnMinScore}
                        onChange={(e) => {
                          const v = Math.max(0, Number(e.target.value) || 0)
                          setDraftConfig((p) =>
                            p
                              ? {
                                  ...p,
                                  rules: {
                                    ...p.rules,
                                    scoring: { ...p.rules.scoring, warnMinScore: v },
                                  },
                                }
                              : p,
                          )
                        }}
                        className="w-full rounded-lg border border-amber-500/45 bg-[#050d18] px-3 py-1.5 text-center font-mono text-xs font-bold text-amber-300 focus:border-amber-400 focus:outline-none disabled:opacity-70"
                      />
                    </label>
                  </div>
                </Panel>

                {/* Role EP Benchmarks (Bulk Apply Helper) */}
                <Panel className="space-y-4 p-5">
                  <PanelTitle>
                    Rol Bazlı Faz Full BiS Ham EP Tavanı ({draftConfig.rules.scoring.gearMaxPoints} Puan)
                  </PanelTitle>
                  <p className="text-xs text-muted-foreground">
                    Her sınıf/spec kendi Faz Full BiS ({draftConfig.rules.scoring.gearMaxPoints} tam puan) Ham EP
                    tavanına sahiptir (ör. Faz 1 Plate Warrior Tank <code>1950</code>, Deri Feral Tank{' '}
                    <code>1450</code>). Tek tek düzenlemek için ilgili rol sekmesindeki <strong>Faz BiS EP</strong>{' '}
                    sütununu, toplu uygulamak için aşağıyı kullanabilirsin.
                  </p>
                  <div className="space-y-2.5">
                    {(['PHYSICAL_DPS', 'CASTER_DPS', 'HEALER', 'TANK'] as ReadinessRoleGroup[]).map((rg) => {
                      const th = draftConfig.rules.roleThresholds[rg]
                      return (
                        <div
                          key={rg}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border/60 bg-[#071422] p-3"
                        >
                          <span className="text-xs font-bold text-foreground">{ROLE_GROUP_LABELS[rg]}</span>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <label className="flex items-center gap-1.5 text-[11px] text-emerald-300">
                              <span>Hedef EP:</span>
                              <input
                                type="number"
                                step={25}
                                disabled={!isOfficer}
                                value={th.readyMinEp}
                                onChange={(e) => {
                                  const v = Number(e.target.value) || 0
                                  setDraftConfig((prev) =>
                                    prev
                                      ? {
                                          ...prev,
                                          rules: {
                                            ...prev.rules,
                                            roleThresholds: {
                                              ...prev.rules.roleThresholds,
                                              [rg]: {
                                                readyMinEp: v,
                                                warnMinEp: Math.round(v * 0.7),
                                              },
                                            },
                                          },
                                        }
                                      : prev,
                                  )
                                }}
                                className="w-24 rounded border border-emerald-500/40 bg-[#050d18] px-2 py-1 text-center font-mono text-xs text-foreground disabled:opacity-70"
                              />
                            </label>
                            {isOfficer && (
                              <GhostButton
                                type="button"
                                onClick={() => {
                                  setDraftConfig((prev) => {
                                    if (!prev) return prev
                                    const nextWeights = { ...prev.weights }
                                    for (const [k, w] of Object.entries(nextWeights)) {
                                      if (w.roleGroup === rg) {
                                        nextWeights[k] = {
                                          ...w,
                                          readyMinEp: th.readyMinEp,
                                          warnMinEp: Math.round(th.readyMinEp * 0.7),
                                        }
                                      }
                                    }
                                    return { ...prev, weights: nextWeights }
                                  })
                                  toast({
                                    title: 'Role uygulandı',
                                    description: `${ROLE_GROUP_LABELS[rg]} altındaki tüm spec'lerin Ham EP hedefi ${th.readyMinEp} olarak güncellendi (Kaydetmeyi unutma).`,
                                  })
                                }}
                                className="px-2 py-1 text-[10px]"
                              >
                                Tüm Role Uygula
                              </GhostButton>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </Panel>
              </div>

              {/* Mandatory Enchants & Cap Tolerances */}
              <Panel className="space-y-4 p-5">
                <PanelTitle>Zorunlu Enchant Slotları &amp; Cap Toleransları</PanelTitle>

                <div>
                  <p className="mb-2 text-xs font-semibold text-foreground">
                    Zorunlu Kalıcı Enchant Slotları ({draftConfig.rules.requiredEnchantSlots.length} slot → her slot ~
                    {draftConfig.rules.requiredEnchantSlots.length > 0
                      ? Math.round(
                          draftConfig.rules.scoring.enchantMaxPoints / draftConfig.rules.requiredEnchantSlots.length,
                        )
                      : 0}{' '}
                    puan)
                  </p>
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {ENCHANTABLE_SLOTS.map((slot) => {
                      const checked = draftConfig.rules.requiredEnchantSlots.includes(slot.key)
                      return (
                        <label
                          key={slot.key}
                          className={cn(
                            'flex items-center gap-2 rounded-lg border px-2.5 py-2 text-xs transition',
                            isOfficer ? 'cursor-pointer' : 'cursor-default',
                            checked
                              ? 'border-gold/50 bg-gold/10 text-foreground'
                              : 'border-border/60 bg-[#071422] text-muted-foreground',
                          )}
                        >
                          <input
                            type="checkbox"
                            disabled={!isOfficer}
                            checked={checked}
                            onChange={() => toggleRequiredEnchant(slot.key)}
                            className="accent-gold"
                          />
                          <span className="truncate">{slot.label}</span>
                        </label>
                      )
                    })}
                  </div>
                </div>

                <div className="grid gap-3 border-t border-border/50 pt-3 sm:grid-cols-2">
                  <label className="space-y-1 text-xs">
                    <span className="text-muted-foreground">Minimum Karakter Seviyesi</span>
                    <input
                      type="number"
                      min={1}
                      max={60}
                      disabled={!isOfficer}
                      value={draftConfig.rules.minLevel}
                      onChange={(e) =>
                        setDraftConfig((p) =>
                          p ? { ...p, rules: { ...p.rules, minLevel: Number(e.target.value) || 60 } } : p,
                        )
                      }
                      className={cn(inputClass, 'py-1.5 font-mono text-xs')}
                    />
                  </label>

                  <label className="space-y-1 text-xs">
                    <span className="text-muted-foreground">Overcap Uyarı Fazlası (+%)</span>
                    <input
                      type="number"
                      step={0.5}
                      min={0.5}
                      max={10}
                      disabled={!isOfficer}
                      value={draftConfig.rules.overcapWarnTolerancePct}
                      onChange={(e) =>
                        setDraftConfig((p) =>
                          p
                            ? {
                                ...p,
                                rules: {
                                  ...p.rules,
                                  overcapWarnTolerancePct: Number(e.target.value) || 1.5,
                                },
                              }
                            : p,
                        )
                      }
                      className={cn(inputClass, 'py-1.5 font-mono text-xs')}
                    />
                  </label>

                  <label className="space-y-1 text-xs">
                    <span className="text-muted-foreground">Hit Eksik Toleransı (%)</span>
                    <input
                      type="number"
                      step={0.5}
                      min={0}
                      max={10}
                      disabled={!isOfficer}
                      value={draftConfig.rules.hitMissingTolerancePct}
                      onChange={(e) =>
                        setDraftConfig((p) =>
                          p
                            ? {
                                ...p,
                                rules: {
                                  ...p.rules,
                                  hitMissingTolerancePct: Number(e.target.value) || 0,
                                },
                              }
                            : p,
                        )
                      }
                      className={cn(inputClass, 'py-1.5 font-mono text-xs')}
                    />
                  </label>

                  <div className="space-y-1 text-xs">
                    <span className="text-muted-foreground">Boss Spell Hit Cap (%17 / %18)</span>
                    <div className="flex items-center gap-1.5">
                      {([17, 18] as const).map((capVal) => {
                        const active = (draftConfig.rules.spellHitCapPct ?? 17) === capVal
                        return (
                          <button
                            key={capVal}
                            type="button"
                            disabled={!isOfficer}
                            onClick={() => {
                              setDraftConfig((prev) => {
                                if (!prev) return prev
                                const nextWeights = { ...prev.weights }
                                for (const [k, w] of Object.entries(nextWeights)) {
                                  if (w.roleGroup === 'CASTER_DPS') {
                                    nextWeights[k] = { ...w, hitCapPct: capVal }
                                  }
                                }
                                return {
                                  ...prev,
                                  weights: nextWeights,
                                  rules: { ...prev.rules, spellHitCapPct: capVal },
                                }
                              })
                              toast({
                                title: `Spell Hit Cap %${capVal} olarak ayarlandı`,
                                description: 'Tüm Caster DPS spec tavanları güncellendi (Kaydetmeyi unutma).',
                              })
                            }}
                            className={cn(
                              'flex-1 rounded-lg border px-3 py-1.5 font-mono text-xs font-bold transition',
                              isOfficer ? 'cursor-pointer' : 'cursor-default opacity-75',
                              active
                                ? 'border-cyan-400/70 bg-cyan-500/20 text-cyan-200'
                                : 'border-border/70 bg-[#050d18] text-muted-foreground hover:text-foreground',
                            )}
                          >
                            %{capVal}
                          </button>
                        )
                      })}
                    </div>
                  </div>

                  <label className="space-y-1 text-xs">
                    <span className="text-muted-foreground">Expertise Eksik Toleransı (%)</span>
                    <input
                      type="number"
                      step={0.5}
                      min={0}
                      max={10}
                      disabled={!isOfficer}
                      value={draftConfig.rules.expMissingTolerancePct}
                      onChange={(e) =>
                        setDraftConfig((p) =>
                          p
                            ? {
                                ...p,
                                rules: {
                                  ...p.rules,
                                  expMissingTolerancePct: Number(e.target.value) || 0,
                                },
                              }
                            : p,
                        )
                      }
                      className={cn(inputClass, 'py-1.5 font-mono text-xs')}
                    />
                  </label>
                </div>

                <label className="flex items-center gap-2 pt-1 text-xs text-muted-foreground">
                  <input
                    type="checkbox"
                    disabled={!isOfficer}
                    checked={draftConfig.rules.warnOnUncommonSlots}
                    onChange={(e) =>
                      setDraftConfig((p) =>
                        p ? { ...p, rules: { ...p.rules, warnOnUncommonSlots: e.target.checked } } : p,
                      )
                    }
                    className="accent-gold"
                  />
                  <span>Yeşil eşyalar için bilgilendirici uyarı etiketi göster (puan cezası uygulamaz)</span>
                </label>
              </Panel>
              </div>
            </div>
          )}

          {/* Audit Log */}
          <Panel className="p-4">
            <div className="mb-2 flex items-center gap-2 text-xs font-bold text-foreground">
              <History className="size-3.5 text-gold" />
              Matris Değişiklik Kaydı (Audit Log)
            </div>
            {config.auditLog.length === 0 ? (
              <p className="text-xs text-muted-foreground">
                Henüz manuel değişiklik yapılmadı — WoW: Forever varsayılan katsayıları aktif.
              </p>
            ) : (
              <div className="space-y-1.5">
                {config.auditLog.slice(0, 8).map((entry, i) => (
                  <div
                    key={`${entry.at}-${i}`}
                    className="flex flex-wrap items-center justify-between gap-2 rounded-md border border-border/50 bg-[#071422] px-3 py-1.5 text-[11px]"
                  >
                    <span>
                      <strong className="text-gold">{entry.by}</strong>: {entry.summary}
                    </span>
                    <span className="font-mono text-[10px] text-muted-foreground">
                      {formatTrTimestamp(entry.at)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </Panel>
        </div>
      )}

      {/* =================================================================== */}
      {/* TAB 3: SİSTEM NASIL ÇALIŞIR?                                        */}
      {/* =================================================================== */}
      {subTab === 'guide' && (() => {
        const sc = config.rules.scoring
        const totalMax = sc.gearMaxPoints + sc.capMaxPoints + sc.enchantMaxPoints
        return (
          <div className="space-y-4">
            {/* Top Summary Callout */}
            <Panel className="border-gold/35 bg-gold/[0.05] p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-sm font-bold text-gold">
                  <Sparkles className="size-4" />
                  TURX Raid Hazırlık Puanı — Özet ({config.rules.phaseLabel})
                </div>
                <Badge className="border-gold/45 bg-gold/15 font-mono text-[11px] text-gold">
                  Tavan: {totalMax.toLocaleString('tr-TR')} = Faz Full BiS
                </Badge>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                Farklı sınıfların ve rollerin (ör. Plate Warrior Tank, Deri Druid Tank, Healer ve Caster) adil şekilde
                kıyaslanabilmesi için herkes aynı <strong>0 – {totalMax.toLocaleString('tr-TR')}</strong> puan
                ölçeğinde değerlendirilir. <strong>{totalMax.toLocaleString('tr-TR')} puan</strong>, aktif fazda (
                <strong>{config.rules.phaseLabel}</strong>) teorik olarak ulaşılabilecek kusursuz{' '}
                <strong>Full BiS + tam cap + eksiksiz enchant</strong> tavanını temsil eder — böylece kimse erken
                tavana takılmaz ve raidlerden yeni eşya aldıkça puanın sürekli yukarı tırmanır.
              </p>
            </Panel>

            <div className="grid gap-4 md:grid-cols-2">
              <Panel className="space-y-2.5 p-5">
                <div className="flex items-center gap-2 text-sm font-bold text-gold">
                  <Sparkles className="size-4" /> 1. Üç Sütunlu Puan Hesabı ({sc.gearMaxPoints} + {sc.capMaxPoints} + {sc.enchantMaxPoints} = {totalMax})
                </div>
                <div className="space-y-2 text-xs leading-relaxed">
                  <div className="rounded-lg border border-gold/30 bg-gold/[0.06] p-3">
                    <p className="font-bold text-gold">
                      1. Ekipman &amp; Stat Gücü — Maks. {sc.gearMaxPoints} Puan
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      17 slottaki eşya statları, aktif set bonusları ve fiziksel DPS silah DPS&apos;i{' '}
                      <em>Katsayı Matrisi</em> ağırlıklarıyla toplanır ve spec&apos;in{' '}
                      <strong>Faz Full BiS EP</strong> tavanına oranlanır:{' '}
                      <code className="font-mono text-foreground">
                        min(1, Ham EP ÷ Faz BiS EP) × {sc.gearMaxPoints}
                      </code>
                      .
                    </p>
                    <p className="mt-1 text-[11px] text-emerald-300/95">
                      ✓ <strong>Gerçek Forever Item Veritabanı + Adil Puanlama:</strong> Blizzard Armory&apos;de eksik
                      görünen silah SP/Healing ve gerçek <em>Item Level</em> değerleri kalıcı önbellekli{' '}
                      <strong>foreverchanges.pro</strong> veritabanından tamamlanır. 6 büyü okulu
                      (<em>Shadow/Fire/Frost/Arcane/Nature/Holy</em>), Fiziksel/Büyü Hit-Crit ayrımı ve Healer çift
                      sayma koruması aktiftir.
                    </p>
                    <p className="mt-1 text-[11px] text-cyan-200/90">
                      ✓ <strong>Yeşil eşyalara renk cezası yoktur.</strong> Üzerinde <em>Use / Proc</em> bulunan
                      eşyalar (Trinket, Ring, Silah, Kalkan, Relic) otomatik tespit edilip rolüne uygunsa gerçek{' '}
                      <code className="font-mono text-foreground">iLvL × Kalite</code> katsayısıyla puanlanır ve detayda{' '}
                      <strong>⚡ Efekt</strong> etiketiyle şeffafça gösterilir. Tarım/utility trinketleri (ör.{' '}
                      <em>Seal of the Dawn</em>) <strong>⚠️ Utility</strong> olarak işaretlenip şişme engellenir.
                    </p>
                  </div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/[0.05] p-3">
                    <p className="font-bold text-cyan-300">
                      2. Kritik Cap &amp; Rol Dengesi — Maks. {sc.capMaxPoints} Puan
                    </p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-4 text-muted-foreground">
                      <li>
                        <strong>Fiziksel DPS (Melee &amp; Ranged):</strong> Boss Hit Cap (%60 pay) + Crit / Haste /
                        Expertise İkincil Dengesi (%40 pay)
                      </li>
                      <li>
                        <strong>Caster DPS:</strong> Spell Hit Cap (%60 pay) + Mana / Crit / Haste / Int İkincil Dengesi
                        (%40 pay)
                      </li>
                      <li>
                        <strong>Tanklar:</strong> 440 Defense (%45 pay) + Hit Cap (%25 pay) + Mitigasyon / Stam / Avoid
                        / Block (%30 pay)
                      </li>
                      <li>
                        <strong>Healer&apos;lar:</strong> Faz BiS Mana Sustain &amp; ikincil stat dengesi (MP5, Spirit,
                        Int, Crit, Haste)
                      </li>
                    </ul>
                    <p className="mt-1.5 text-[11px] text-cyan-200/90">
                      ✓ <strong>Talent Kaynaklı Gizli Hit / Expertise:</strong> Armory karakter ekranında görünmeyen
                      pasif talentlar (ör. Druid <em>Nature&apos;s Reach +%4</em>, Warlock <em>Suppression +%5</em>,
                      Mage/Paladin/Rogue <em>Precision</em>) aktif talent ağacından okunur ve{' '}
                      <code className="font-mono text-foreground">Ekipman + Talent = Efektif Hit</code> şeklinde çift
                      sayma olmadan eklenir. Eksik Hit için tahmini DPS kaybı da detay panelinde gösterilir.
                    </p>
                  </div>

                  <div className="rounded-lg border border-purple-500/30 bg-purple-500/[0.05] p-3">
                    <p className="font-bold text-purple-300">
                      3. Kalıcı Enchant Bakımı — Maks. {sc.enchantMaxPoints} Puan
                    </p>
                    <p className="mt-1 text-muted-foreground">
                      Aktif <strong>{config.rules.requiredEnchantSlots.length} slot</strong> (Silah, Göğüs, Eldiven,
                      Pelerin, Bileklik, Bot, Kafa, Pantolon ve varsa İkincil El) oransal puanlanır. 2H silah veya
                      enchantlanamayan caster off-hand kullananlarda İkincil El otomatik hariç tutulur. Geçici yağ,
                      zehir ve Shaman silah imbue&apos;ları kalıcı enchant sayılmaz.
                    </p>
                  </div>
                </div>
              </Panel>

              <div className="space-y-4">
                <Panel className="space-y-2.5 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-emerald-300">
                    <CheckCircle2 className="size-4" /> 2. Canlı Durum Işıkları (🟢 / 🟡 / 🔴) &amp; Faz Güncellemesi
                  </div>
                  <p className="text-xs text-muted-foreground">
                    Durum ışıkları puanla birebir uyumludur; toplam puan ve Level {config.rules.minLevel} şartına göre
                    otomatik belirlenir:
                  </p>
                  <div className="space-y-2 text-xs">
                    <div className="rounded-lg border border-emerald-500/35 bg-emerald-500/10 p-2.5">
                      <strong className="text-emerald-300">
                        🟢 Raid Hazır (≥ {sc.readyMinScore} / {totalMax} Puan):
                      </strong>{' '}
                      Lv{config.rules.minLevel} ve ana raid kadrosu standardını karşılayan karakter.
                    </div>
                    <div className="rounded-lg border border-amber-500/35 bg-amber-500/10 p-2.5">
                      <strong className="text-amber-300">
                        🟡 Olabilir / Eksik Var ({sc.warnMinScore} – {sc.readyMinScore - 1} Puan):
                      </strong>{' '}
                      Lv{config.rules.minLevel}; birkaç enchant, cap veya ekipman takviyesiyle hızla yeşile çıkabilecek
                      karakter.
                    </div>
                    <div className="rounded-lg border border-rose-500/35 bg-rose-500/10 p-2.5">
                      <strong className="text-rose-300">
                        🔴 Hazır Değil (&lt; {sc.warnMinScore} Puan veya Lv &lt;{config.rules.minLevel}):
                      </strong>{' '}
                      Seviye {config.rules.minLevel} altı veya raid öncesi temel hazırlık eksiği bulunan karakter.
                    </div>
                  </div>
                  <p className="text-[11px] text-muted-foreground">
                    <strong>Esnek Officer Kontrolü:</strong> Yeni raid fazları açıldıkça Officer&apos;lar{' '}
                    <em>Katsayı &amp; Kural Matrisi</em> üzerinden Faz Tavanını (Faz 1 – Faz 4 veya özel % ölçek) ve
                    raid giriş eşiklerini tek tıkla güncelleyebilir.
                  </p>
                </Panel>

                <Panel className="space-y-2.5 p-5">
                  <div className="flex items-center gap-2 text-sm font-bold text-neon">
                    <Info className="size-4" /> 3. Armory Senkronizasyonu, Ratingler &amp; Raid İmza
                  </div>
                  <div className="rounded-lg border border-border/60 bg-[#071422] p-2.5 font-mono text-[11px] text-cyan-200">
                    <p>WoW: Forever Lv60 Dönüşümleri:</p>
                    <p className="mt-1 text-muted-foreground">
                      • Hit / Haste / Expertise:{' '}
                      <strong>{FOREVER_RATING_CONVERSIONS.hitRatingPerPercent} Rating = %1</strong> · Crit:{' '}
                      <strong>{FOREVER_RATING_CONVERSIONS.critRatingPerPercent} Rating = %1</strong>
                      <br />• Tank Defense: <strong>+140 Defense = 440 Uncrittable Cap</strong>
                    </p>
                  </div>
                  <ul className="list-disc space-y-1 pl-4 text-xs text-muted-foreground">
                    <li>
                      Tüm guild her gece otomatik taranır; yeni eşya aldığında veya enchant bastığında karakterinle{' '}
                      <strong>logout</strong> yapıp <strong>Profilim</strong> sayfanızdaki <em>Şimdi Tara</em>{' '}
                      butonuyla kendini anında güncelleyebilirsin.
                    </li>
                    <li>
                      <strong>Raid Kayıt</strong> sayfasındaki her oyuncu kartında puan + 🟢/🟡/🔴 rozeti, her raid
                      takımı başlığında ise adil kıyaslama için <strong>Ort. Puan</strong> görünür.
                    </li>
                    <li>
                      Oyuncu satırına tıklayıp <strong>Spec Önizleme</strong> ile mevcut ekipmanın Off-Spec puanını
                      anında simüle edebilirsin.
                    </li>
                  </ul>
                </Panel>
              </div>
            </div>
          </div>
        )
      })()}

      {/* =================================================================== */}
      {/* PLAYER DETAIL MODAL (17-Slot Gear, Stats, Caps, Spec Simulator)     */}
      {/* =================================================================== */}
      <Modal
        open={Boolean(displayedDetailRow)}
        onClose={() => {
          setSelectedUsername(null)
          setPreviewSpec(null)
        }}
        title={
          displayedDetailRow
            ? `${displayedDetailRow.characterName} — Raid Hazırlık Detayı`
            : 'Detay'
        }
        className="max-w-4xl"
      >
        {displayedDetailRow && (
          <div className="space-y-4 text-xs">
            {/* Top Player Banner */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-[#071422] p-3.5">
              <div className="flex items-center gap-3">
                <PlayerAvatar
                  avatarUrl={displayedDetailRow.avatarUrl}
                  wowClass={displayedDetailRow.wowClass}
                  roleGroup={displayedDetailRow.roleGroup}
                  characterName={displayedDetailRow.characterName}
                  sizeClass="size-12 rounded-xl"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span
                      className="font-display text-base font-bold"
                      style={{ color: CLASS_COLORS[displayedDetailRow.wowClass] }}
                    >
                      {displayedDetailRow.characterName}
                    </span>
                    <span
                      className={cn(
                        'inline-flex items-center gap-1 rounded-full border px-2 py-0.5 text-[10px] font-bold',
                        STATUS_META[displayedDetailRow.status].badge,
                      )}
                    >
                      <span className={cn('size-1.5 rounded-full', STATUS_META[displayedDetailRow.status].dot)} />
                      {STATUS_META[displayedDetailRow.status].label}
                    </span>
                  </div>
                  <p className="mt-0.5 text-muted-foreground">
                    Lv{displayedDetailRow.level ?? '?'} {displayedDetailRow.wowClass} · Hesaplanan Spec:{' '}
                    <strong className="text-foreground">{displayedDetailRow.spec}</strong>
                    {displayedDetailRow.armoryActiveSpec && (
                      <span>
                        {' '}
                        · Armory Aktif: <strong className="text-cyan-300">{displayedDetailRow.armoryActiveSpec}</strong>
                      </span>
                    )}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {/* Spec Simulator Selector */}
                <select
                  value={previewSpec || displayedDetailRow.spec}
                  onChange={(e) => setPreviewSpec(e.target.value)}
                  title="Mevcut ekipmanı farklı bir spec katsayısıyla önizle"
                  className={cn(inputClass, 'w-auto py-1 text-[11px]')}
                >
                  {CLASS_SPECS[displayedDetailRow.wowClass].map((sp) => (
                    <option key={sp.label} value={sp.label}>
                      Önizle: {sp.label}
                    </option>
                  ))}
                </select>

                <button
                  type="button"
                  onClick={() => {
                    const target = displayedDetailRow.username
                    setSelectedUsername(null)
                    setPreviewSpec(null)
                    setCompareLeftUser(target)
                    setCompareOpen(true)
                  }}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-cyan-500/40 bg-cyan-500/10 px-2.5 py-1.5 text-[11px] font-semibold text-cyan-200 transition hover:border-cyan-400/70 hover:bg-cyan-500/20"
                  title="Bu oyuncuyu başka bir lonca üyesiyle yan yana kıyasla"
                >
                  <ArrowLeftRight className="size-3" /> Kıyasla
                </button>

                <a
                  href={displayedDetailRow.armoryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-lg border border-border/70 bg-[#0a1a2c] px-2.5 py-1.5 text-[11px] font-semibold text-cyan-300 transition hover:border-cyan-400/50"
                >
                  Armory <ExternalLink className="size-3" />
                </a>

                {(isOfficer || displayedDetailRow.username.toLowerCase() === currentUsernameLower) && (
                  <GoldButton
                    onClick={() => void handleScanOne(displayedDetailRow.username)}
                    disabled={scanningOneUser === displayedDetailRow.username}
                    className="px-2.5 py-1.5 text-[11px]"
                  >
                    <RefreshCw
                      className={cn('size-3', scanningOneUser === displayedDetailRow.username && 'animate-spin')}
                    />
                    Şimdi Tara
                  </GoldButton>
                )}
              </div>
            </div>

            {/* Actionable Quick Tip */}
            {displayedDetailRow.quickTip && (
              <div className="flex items-start gap-2 rounded-lg border border-gold/35 bg-gold/10 px-3 py-2 text-xs text-gold">
                <Sparkles className="mt-0.5 size-3.5 shrink-0" />
                <span>
                  <strong>Öneri:</strong> {displayedDetailRow.quickTip}
                </span>
              </div>
            )}

            {/* Key Metrics Grid */}
            <div className="grid gap-2.5 sm:grid-cols-4">
              <div className="rounded-lg border border-border/60 bg-[#071422] p-3">
                <p className="text-[10px] text-muted-foreground uppercase">Hazırlık Puanı</p>
                <p
                  className={cn(
                    'mt-0.5 font-mono text-xl font-bold',
                    displayedDetailRow.normalizedEp >= config.rules.scoring.readyMinScore
                      ? 'text-emerald-300'
                      : displayedDetailRow.normalizedEp >= config.rules.scoring.warnMinScore
                        ? 'text-gold'
                        : 'text-rose-400',
                  )}
                >
                  {displayedDetailRow.normalizedEp.toLocaleString('tr-TR')}{' '}
                  <span className="text-xs font-normal text-muted-foreground">
                    / {(displayedDetailRow.scoreBreakdown?.totalMax ?? 1000).toLocaleString('tr-TR')}
                  </span>
                </p>
                <p className="text-[10px] text-muted-foreground">
                  Spec Ham EP: {displayedDetailRow.epScore.toLocaleString('tr-TR')} /{' '}
                  {displayedDetailRow.epReadyTarget.toLocaleString('tr-TR')}
                </p>
              </div>

              <div className="rounded-lg border border-border/60 bg-[#071422] p-3">
                <p className="text-[10px] text-muted-foreground uppercase">Hit Cap (Ekipman + Talent)</p>
                <p className={cn('mt-0.5 font-mono text-lg font-bold', capToneClass(displayedDetailRow.hit.status))}>
                  {displayedDetailRow.hit.status === 'na'
                    ? '—'
                    : `%${displayedDetailRow.hit.percent.toFixed(1)} / %${displayedDetailRow.hit.capPercent}`}
                </p>
                {displayedDetailRow.hit.status !== 'na' ? (
                  <div className="mt-0.5 space-y-0.5 text-[10px] text-muted-foreground">
                    <p>
                      {(displayedDetailRow.hit.talentPercent ?? 0) > 0 ? (
                        <>
                          Ekipman <strong className="text-foreground">%{displayedDetailRow.hit.gearPercent.toFixed(1)}</strong>{' '}
                          + Talent <strong className="text-cyan-300">+%{displayedDetailRow.hit.talentPercent.toFixed(1)}</strong>
                          {displayedDetailRow.hit.talentSources?.length > 0 && (
                            <span className="text-muted-foreground/80">
                              {' '}({displayedDetailRow.hit.talentSources.map((s) => `${s.name} ${s.rank}`).join(', ')})
                            </span>
                          )}
                        </>
                      ) : (
                        <>Rating: {displayedDetailRow.hit.rating}</>
                      )}
                    </p>
                    {(displayedDetailRow.hit.estimatedDpsLossPct ?? 0) > 0 && (
                      <p className="font-semibold text-rose-300/95">
                        ~%{displayedDetailRow.hit.estimatedDpsLossPct.toFixed(1)} tahmini DPS kaybı
                      </p>
                    )}
                  </div>
                ) : (
                  <p className="text-[10px] text-muted-foreground">Rating: {displayedDetailRow.hit.rating}</p>
                )}
              </div>

              <div className="rounded-lg border border-border/60 bg-[#071422] p-3">
                <p className="text-[10px] text-muted-foreground uppercase">Expertise / Def</p>
                <p className="mt-0.5 font-mono text-sm font-bold text-foreground">
                  {displayedDetailRow.expertise.status !== 'na'
                    ? `Exp %${displayedDetailRow.expertise.percent.toFixed(1)} / %${displayedDetailRow.expertise.capPercent}`
                    : displayedDetailRow.defense.status !== 'na'
                      ? `Def +${displayedDetailRow.defense.bonusSkill} / ${displayedDetailRow.defense.capSkill}`
                      : '—'}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {(displayedDetailRow.expertise.talentPercent ?? 0) > 0
                    ? `Exp: %${displayedDetailRow.expertise.gearPercent.toFixed(1)} Gear + %${displayedDetailRow.expertise.talentPercent.toFixed(1)} Talent`
                    : `Crit Rating: ${displayedDetailRow.totals.critRating} · Haste: ${displayedDetailRow.totals.hasteRating}`}
                </p>
              </div>

              <div className="rounded-lg border border-border/60 bg-[#071422] p-3">
                <p className="text-[10px] text-muted-foreground uppercase">Zorunlu Enchant</p>
                <p
                  className={cn(
                    'mt-0.5 font-mono text-lg font-bold',
                    displayedDetailRow.enchants.missingCount === 0 ? 'text-emerald-300' : 'text-amber-300',
                  )}
                >
                  {displayedDetailRow.enchants.presentCount} / {displayedDetailRow.enchants.requiredCount}
                </p>
                <p className="text-[10px] text-muted-foreground">
                  {displayedDetailRow.enchants.missingCount === 0
                    ? 'Tümü tamam'
                    : `${displayedDetailRow.enchants.missingCount} slot eksik`}
                </p>
              </div>
            </div>

            {/* 3-Pillar Score Breakdown Strip */}
            {displayedDetailRow.scoreBreakdown && displayedDetailRow.status !== 'UNSCANNED' && (() => {
              const sb = displayedDetailRow.scoreBreakdown
              const gearPct = Math.min(100, Math.round((sb.gearScore / Math.max(1, sb.gearMax)) * 100))
              const capPct = Math.min(100, Math.round((sb.capScore / Math.max(1, sb.capMax)) * 100))
              const enchPct = Math.min(100, Math.round((sb.enchantScore / Math.max(1, sb.enchantMax)) * 100))
              return (
                <div className="grid gap-2.5 sm:grid-cols-3">
                  <div className="rounded-lg border border-gold/30 bg-gold/[0.04] p-2.5">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-[10px] font-bold text-gold uppercase">1. Ekipman &amp; Stat</span>
                      <span className="font-mono text-xs font-bold text-foreground tabular-nums">
                        {sb.gearScore} <span className="text-[10px] font-normal text-muted-foreground">/ {sb.gearMax}</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${gearPct}%` }} />
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      Ham EP: {displayedDetailRow.epScore.toLocaleString('tr-TR')} / {displayedDetailRow.epReadyTarget.toLocaleString('tr-TR')}
                    </p>
                  </div>

                  <div className="rounded-lg border border-cyan-500/30 bg-cyan-500/[0.04] p-2.5">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-[10px] font-bold text-cyan-300 uppercase">2. Kritik Cap &amp; Rol</span>
                      <span className="font-mono text-xs font-bold text-foreground tabular-nums">
                        {sb.capScore} <span className="text-[10px] font-normal text-muted-foreground">/ {sb.capMax}</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-cyan-400 transition-all" style={{ width: `${capPct}%` }} />
                    </div>
                    <p className="mt-1 truncate text-[10px] text-muted-foreground" title={sb.capDetail}>
                      {sb.capDetail}
                    </p>
                  </div>

                  <div className="rounded-lg border border-purple-500/30 bg-purple-500/[0.04] p-2.5">
                    <div className="flex items-baseline justify-between gap-1">
                      <span className="text-[10px] font-bold text-purple-300 uppercase">3. Kalıcı Enchant</span>
                      <span className="font-mono text-xs font-bold text-foreground tabular-nums">
                        {sb.enchantScore} <span className="text-[10px] font-normal text-muted-foreground">/ {sb.enchantMax}</span>
                      </span>
                    </div>
                    <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-purple-400 transition-all" style={{ width: `${enchPct}%` }} />
                    </div>
                    <p className="mt-1 text-[10px] text-muted-foreground">
                      {displayedDetailRow.enchants.presentCount} / {displayedDetailRow.enchants.requiredCount} zorunlu slot
                    </p>
                  </div>
                </div>
              )
            })()}

            {/* Gear Stat Totals Pill Strip */}
            <div className="flex flex-wrap gap-1.5 rounded-lg border border-border/50 bg-[#06101d] p-2.5 text-[11px]">
              {[
                ['Str', displayedDetailRow.totals.str],
                ['Agi', displayedDetailRow.totals.agi],
                ['Int', displayedDetailRow.totals.int],
                ['Stam', displayedDetailRow.totals.stam],
                ['Spirit', displayedDetailRow.totals.spirit],
                ['AP', displayedDetailRow.totals.ap],
                ['SP', displayedDetailRow.totals.sp],
                ['Heal', displayedDetailRow.totals.heal],
                ['MP5', displayedDetailRow.totals.mp5],
                ['Hit', displayedDetailRow.totals.hitRating],
                ['Crit', displayedDetailRow.totals.critRating],
                ['Haste', displayedDetailRow.totals.hasteRating],
                ['Exp', displayedDetailRow.totals.expRating],
                ['Def', displayedDetailRow.totals.defRating],
                ['Avoid', displayedDetailRow.totals.avoidRating],
                ['Armor', displayedDetailRow.totals.armor],
              ]
                .filter(([, val]) => Number(val) > 0)
                .map(([label, val]) => (
                  <span
                    key={String(label)}
                    className="rounded border border-border/60 bg-[#0a1a2c] px-2 py-0.5 font-mono text-[10px]"
                  >
                    <span className="text-muted-foreground">{label}:</span>{' '}
                    <strong className="text-foreground">{val}</strong>
                  </span>
                ))}
            </div>

            {/* 17-Slot Equipment List */}
            {displayedDetailRow.slots.length > 0 && (
              <div className="grid gap-2 sm:grid-cols-2">
                {displayedDetailRow.slots.map((slot) => {
                  const q = slot.item ? QUALITY_STYLES[slot.item.quality] : null
                  return (
                    <div
                      key={slot.slot}
                      className={cn(
                        'flex items-center justify-between gap-2.5 rounded-lg border p-2.5',
                        slot.isEmptyViolation
                          ? 'border-rose-500/45 bg-rose-500/10'
                          : slot.enchantRequired && !slot.hasPermanentEnchant
                            ? 'border-amber-500/40 bg-amber-500/[0.06]'
                            : 'border-border/60 bg-[#071422]',
                      )}
                    >
                      <ReadinessItemTooltipTrigger slot={slot}>
                        {slot.item?.iconUrl ? (
                          slot.item.id > 0 ? (
                            <a
                              href={`https://foreverchanges.pro/item/${slot.item.id}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="shrink-0 transition-transform hover:scale-105"
                            >
                              <img
                                src={slot.item.iconUrl}
                                alt={slot.item.name}
                                style={{ borderColor: q?.border }}
                                className="size-9 rounded-md border-2 object-cover"
                                referrerPolicy="no-referrer"
                              />
                            </a>
                          ) : (
                            <img
                              src={slot.item.iconUrl}
                              alt={slot.item.name}
                              style={{ borderColor: q?.border }}
                              className="size-9 shrink-0 rounded-md border-2 object-cover"
                              referrerPolicy="no-referrer"
                            />
                          )
                        ) : (
                          <div className="flex size-9 shrink-0 items-center justify-center rounded-md border border-dashed border-border/60 bg-black/30 text-[10px] text-muted-foreground">
                            Boş
                          </div>
                        )}
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-[10px] font-semibold text-muted-foreground uppercase">
                              {slot.slotLabel}
                            </span>
                            {(slot.item?.itemLevel || slot.item?.reqLevel) && (
                              <span className="text-[10px] text-muted-foreground/70">
                                iLvL {slot.item.itemLevel ?? slot.item.reqLevel}
                              </span>
                            )}
                            {slot.effectBadge && (
                              <span
                                className={cn(
                                  'inline-flex items-center rounded border px-1.5 py-0.5 text-[9px] font-semibold leading-none',
                                  slot.isUtilityWarning
                                    ? 'border-amber-500/50 bg-amber-500/15 text-amber-300'
                                    : 'border-cyan-400/45 bg-cyan-500/15 text-cyan-200',
                                )}
                              >
                                {slot.effectBadge}
                              </span>
                            )}
                          </div>
                          {slot.item ? (
                            <p
                              className="truncate text-xs font-bold"
                              style={{ color: q?.text || '#fff' }}
                            >
                              {slot.item.name}
                            </p>
                          ) : (
                            <p className="text-xs font-semibold text-rose-300">Boş Slot!</p>
                          )}

                          {slot.item && (
                            <div className="mt-0.5 text-[10px]">
                              {slot.hasPermanentEnchant ? (
                                slot.enchantTier === 'low' ? (
                                  <span
                                    title="Düşük seviye enchant (%65 kredi) — Raid seviyesi enchant ile tam puan alınır"
                                    className="font-medium text-amber-300"
                                  >
                                    🟡 {slot.enchantText} (Düşük seviye)
                                  </span>
                                ) : (
                                  <span className="text-emerald-300">✓ {slot.enchantText}</span>
                                )
                              ) : slot.enchantRequired ? (
                                <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                                  <XCircle className="size-3" /> Zorunlu Enchant Eksik
                                </span>
                              ) : (
                                <span className="text-muted-foreground/50">Enchant opsiyonel</span>
                              )}
                            </div>
                          )}
                        </div>
                      </ReadinessItemTooltipTrigger>

                      <div className="shrink-0 text-right">
                        <span className="font-mono text-xs font-bold text-gold">
                          +{slot.epContribution}
                        </span>
                        <p className="text-[9px] text-muted-foreground">
                          {slot.effectBonusEp ? `EP (+${slot.effectBonusEp} efekt)` : 'EP'}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}

            <p className="text-right text-[10px] text-muted-foreground">
              Son Tarama: {formatTrTimestamp(displayedDetailRow.scannedAt)}
            </p>
          </div>
        )}
      </Modal>

      <ComparePlayersModal
        open={compareOpen}
        onClose={() => setCompareOpen(false)}
        rows={data.rows}
        initialLeftUsername={compareLeftUser}
      />
    </div>
  )
}
