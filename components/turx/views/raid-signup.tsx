'use client'

import {
  AlertTriangle,
  Archive,
  ArrowRightLeft,
  Bell,
  CalendarClock,
  CalendarPlus,
  Check,
  CheckCircle2,
  ChevronDown,
  Clock,
  Cross,
  ExternalLink,
  Layers,
  Lock,
  Pencil,
  Plus,
  RefreshCw,
  Search,
  Send,
  Shield,
  Sparkles,
  Swords,
  Target,
  Trash2,
  UserCheck,
  UserMinus,
  UserPlus,
  Users,
  XCircle,
} from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { ArmoryRankColorId } from '@/lib/armory-ranks'
import { authHeaders } from '@/lib/client-session'
import { CLASS_COLORS, type WowClass } from '@/lib/guild-data'
import type { CompactReadinessBadgeData } from '@/lib/raid-readiness'
import {
  calculateSignupPoints,
  defaultAllowBelow60ForRaid,
  deriveOutcomeFromFlags,
  eventAllowsBelow60,
  eventAwardsPoints,
  eventRequiresConfirm,
  formatCountdown,
  formatTrDateTime,
  formatTrShortDateTime,
  getRaidLockoutDisplayName,
  isCustomRaidEvent,
  isGuildMeetingEvent,
  isPhase1CatalogRaid,
  isPvpEvent,
  isRosterPublished,
  isSameRaidResetWeek,
  isSignupPublished,
  isSpecialGuildEvent,
  matchesCalendarFilter,
  PHASE1_RAID_UNLOCK_ISO,
  RAID_CATALOG,
  raidBasePoints,
  resolveAttendanceFlags,
  resolveRaidLockoutKey,
  ROSTER_COLOR_PRESETS,
  SPECIAL_EVENT_CATALOG,
  type AttendanceFlags,
  type AttendanceOutcome,
  type ConfirmStatus,
  type PointRules,
  type PrepChecklist,
  type RaidEvent,
  type RaidEventSignup,
  type RaidRoleType,
} from '@/lib/raid-loot-system'
import { useLiveNow, useRaidSystem } from '@/lib/use-raid-system'
import { cn } from '@/lib/utils'
import { roleForWowSpec } from '@/lib/wow-specs'
import { useAuth } from '../auth-provider'
import { RaidCalendarGrid, trDateKey } from '../raid-calendar-grid'
import { ReadinessEpPill } from '../readiness-ep-pill'
import { useSiteCopy } from '../site-copy-provider'
import { useToast } from '../toast'
import {
  Badge,
  Field,
  GhostButton,
  GoldButton,
  inputClass,
  Modal,
  Panel,
  PanelTitle,
  PointsPill,
  RankPill,
  SectionHeader,
} from '../ui'
import { WeeklyRaidTimeline } from '../weekly-raid-timeline'

type RankMeta = { label: string; color?: ArmoryRankColorId; armoryRankId?: number | null }
type OffSpecMeta = { offSpec: string; offRole: RaidRoleType }

type PugPreviewData = {
  slug: string
  characterName: string
  wowClass: WowClass
  spec: string
  role: RaidRoleType
  offSpec: string | null
  level: number
  guildName: string | null
  armoryUrl: string
  availableSpecs: string[]
  readinessBadge: CompactReadinessBadgeData
  offSpecReadinessBadge: CompactReadinessBadgeData | null
}

function resolveSignupReadinessBadge(
  s: RaidEventSignup,
  readinessBadges: Record<string, CompactReadinessBadgeData>,
  offSpecReadinessBadges: Record<string, CompactReadinessBadgeData>,
): CompactReadinessBadgeData | null {
  if (s.isPug) {
    return s.isOffSpec
      ? s.pugOffSpecReadinessBadge || s.pugReadinessBadge || null
      : s.pugReadinessBadge || null
  }
  const uKey = s.username.toLowerCase()
  return s.isOffSpec
    ? offSpecReadinessBadges[uKey] || readinessBadges[uKey] || null
    : readinessBadges[uKey] || null
}

function resolveSignupOffSpecInfo(
  s: RaidEventSignup,
  offSpecByUser: Map<string, OffSpecMeta>,
): OffSpecMeta | null {
  if (s.isPug) {
    return s.offSpec ? { offSpec: s.offSpec, offRole: roleForWowSpec(s.wowClass, s.offSpec) } : null
  }
  return offSpecByUser.get(s.username.toLowerCase()) || null
}

function PugBadge({ signup }: { signup: RaidEventSignup }) {
  const guildText = signup.pugGuildName ? `<${signup.pugGuildName}>` : 'Guildsız / Dış Misafir'
  return (
    <span className="inline-flex items-center gap-1">
      <span title={`Misafir (PUG) · ${guildText} · Devam puanlamasına dahil değil`}>
        <Badge className="border-fuchsia-400/50 bg-fuchsia-500/15 px-1.5 py-0 text-[10px] font-bold text-fuchsia-200">
          PUG
        </Badge>
      </span>
      {signup.pugArmoryUrl && (
        <a
          href={signup.pugArmoryUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={(e) => e.stopPropagation()}
          title="WoW Armory profilini aç"
          className="text-fuchsia-300/80 transition hover:text-fuchsia-200"
        >
          <ExternalLink className="size-3" />
        </a>
      )}
    </span>
  )
}

type SameWeekConflict = {
  eventId: string
  raidLabel: string
  dayLabel: string
  assignmentLabel: string
  severity: 'assigned' | 'bench' | 'pool'
}

const ROLE_META: Record<
  RaidRoleType,
  {
    label: string
    short: string
    icon: React.ComponentType<{ className?: string }>
    color: string
    chip: string
    headerBg: string
    border: string
  }
> = {
  TANK: {
    label: 'Tank',
    short: 'T',
    icon: Shield,
    color: 'text-sky-300',
    chip: 'border-sky-500/35 bg-sky-500/10 text-sky-300',
    headerBg: 'bg-sky-500/10',
    border: 'border-sky-500/30',
  },
  HEALER: {
    label: 'Healer',
    short: 'H',
    icon: Cross,
    color: 'text-emerald-300',
    chip: 'border-emerald-500/35 bg-emerald-500/10 text-emerald-300',
    headerBg: 'bg-emerald-500/10',
    border: 'border-emerald-500/30',
  },
  MELEE: {
    label: 'Melee DPS',
    short: 'M',
    icon: Swords,
    color: 'text-amber-300',
    chip: 'border-amber-500/35 bg-amber-500/10 text-amber-300',
    headerBg: 'bg-amber-500/10',
    border: 'border-amber-500/30',
  },
  RANGED: {
    label: 'Ranged DPS',
    short: 'R',
    icon: Target,
    color: 'text-purple-300',
    chip: 'border-purple-500/35 bg-purple-500/10 text-purple-300',
    headerBg: 'bg-purple-500/10',
    border: 'border-purple-500/30',
  },
}

const ROLE_ORDER: RaidRoleType[] = ['TANK', 'HEALER', 'MELEE', 'RANGED']

function formatShortDayTime(iso: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      timeZone: 'Europe/Istanbul',
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}

function formatTrDateKeyLong(dateKey: string): string {
  try {
    return new Intl.DateTimeFormat('tr-TR', {
      timeZone: 'Europe/Istanbul',
      day: 'numeric',
      month: 'long',
      weekday: 'long',
    }).format(new Date(`${dateKey}T12:00:00+03:00`))
  } catch {
    return dateKey
  }
}

/** Finds same-raid events within the same Wednesday 03:00 TR reset week where the player is already signed up / assigned */
function getSameWeekConflicts(
  currentEvent: RaidEvent,
  allEvents: RaidEvent[],
  username: string,
): SameWeekConflict[] {
  const curRaidKey = resolveRaidLockoutKey(currentEvent)
  if (!curRaidKey) return []

  const uLower = username.toLowerCase()
  const conflicts: SameWeekConflict[] = []

  for (const other of allEvents) {
    if (other.id === currentEvent.id) continue
    const otherRaidKey = resolveRaidLockoutKey(other)
    if (!otherRaidKey || otherRaidKey !== curRaidKey) continue
    if (!isSameRaidResetWeek(currentEvent.scheduledAt, other.scheduledAt)) continue

    const match = other.signups.find(
      (s) => s.username.toLowerCase() === uLower && s.confirmStatus !== 'DECLINED_EXCUSED',
    )
    if (!match) continue

    const raidLabel = getRaidLockoutDisplayName(other)
    const dayLabel = formatShortDayTime(other.scheduledAt)

    if (other.status === 'ARCHIVED') {
      const f = match.attendanceFlags
      const actuallyAttended = f
        ? Boolean(f.attended || f.late || f.missingPrep)
        : match.attendanceOutcome === 'ATTENDED' ||
          match.attendanceOutcome === 'LATE' ||
          match.attendanceOutcome === 'MISSING_PREP'
      if (!actuallyAttended) continue

      const rName = other.rosters.find((r) => r.id === match.assignment)?.name
      conflicts.push({
        eventId: other.id,
        raidLabel,
        dayLabel,
        assignmentLabel: rName ? `${rName} · Katıldı` : 'Katıldı',
        severity: 'assigned',
      })
      continue
    }

    if (match.assignment === 'BENCH') {
      conflicts.push({
        eventId: other.id,
        raidLabel,
        dayLabel,
        assignmentLabel: 'Bench',
        severity: 'bench',
      })
    } else if (match.assignment !== 'POOL') {
      const rName = other.rosters.find((r) => r.id === match.assignment)?.name || 'Roster'
      conflicts.push({
        eventId: other.id,
        raidLabel,
        dayLabel,
        assignmentLabel: rName,
        severity: 'assigned',
      })
    } else {
      conflicts.push({
        eventId: other.id,
        raidLabel,
        dayLabel,
        assignmentLabel: 'Havuzda',
        severity: 'pool',
      })
    }
  }

  return conflicts
}

/** Isolated 1-second timer so parent views and open modals never re-render every second */
function CountdownValue({
  targetIso,
  accentClass,
  className,
}: {
  targetIso: string
  accentClass: string
  className?: string
}) {
  const nowMs = useLiveNow(1000)
  const cd = formatCountdown(targetIso, nowMs)
  return (
    <span
      className={cn(
        'font-mono font-semibold tabular-nums',
        cd.expired ? 'text-rose-400' : cd.urgent ? 'text-amber-300' : accentClass,
        className,
      )}
    >
      {cd.label}
    </span>
  )
}

function shortRosterLabel(name: string, index: number): string {
  const trimmed = name.trim()
  if (trimmed.length <= 14) return trimmed
  if (trimmed.toLowerCase().includes('toplantı') || trimmed.toLowerCase().includes('tüm guild')) {
    return 'Katılımcılar'
  }
  return `Grup ${index + 1}`
}

const OUTCOME_OPTIONS: { value: AttendanceOutcome; label: string; tone: string }[] = [
  { value: 'ATTENDED', label: 'Katıldı', tone: 'text-emerald-300 border-emerald-500/40 bg-emerald-500/10' },
  { value: 'BENCH_READY', label: 'Bench Hazır', tone: 'text-cyan-300 border-cyan-500/40 bg-cyan-500/10' },
  { value: 'LATE', label: 'Geç Kaldı (-2p)', tone: 'text-amber-300 border-amber-500/40 bg-amber-500/10' },
  { value: 'MISSING_PREP', label: 'Eksik Hazırlık (-2p)', tone: 'text-orange-300 border-orange-500/40 bg-orange-500/10' },
  { value: 'EXCUSED', label: 'Mazeretli İptal (0p)', tone: 'text-slate-300 border-slate-500/40 bg-slate-500/10' },
  { value: 'BENCH_ABSENT', label: 'Bench (Hazır Değil)', tone: 'text-slate-400 border-slate-600/40 bg-slate-700/20' },
  { value: 'NO_SHOW', label: 'Gelmedi / No-Show (-6p)', tone: 'text-rose-300 border-rose-500/40 bg-rose-500/10' },
  { value: 'NONE', label: 'Puan Dışı', tone: 'text-muted-foreground border-border bg-transparent' },
]

function outcomeBadge(outcome: AttendanceOutcome, flags?: AttendanceFlags) {
  if (flags && flags.late && flags.missingPrep) {
    return (
      <span className="inline-flex flex-wrap items-center gap-1">
        <Badge className="border-amber-500/40 bg-amber-500/10 text-amber-300">Geç Kaldı (-2p)</Badge>
        <Badge className="border-orange-500/40 bg-orange-500/10 text-orange-300">Eksik Hazırlık (-2p)</Badge>
      </span>
    )
  }
  const found = OUTCOME_OPTIONS.find((o) => o.value === outcome) || OUTCOME_OPTIONS[OUTCOME_OPTIONS.length - 1]
  return <Badge className={found.tone}>{found.label}</Badge>
}

function ConfirmDot({
  status,
  published,
  forced,
  forcedBy,
}: {
  status: RaidEventSignup['confirmStatus']
  published: boolean
  forced?: boolean
  forcedBy?: string
}) {
  const forcedNote = forced ? ` · Yetkili (${forcedBy || 'Officer'}) ekledi` : ''
  if (status === 'CONFIRMED') {
    return (
      <span
        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-emerald-500/35 bg-emerald-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300"
        title={`Katılım onaylandı${forcedNote}`}
      >
        <Check className="size-2.5" /> Onaylı
      </span>
    )
  }
  if (status === 'DECLINED_EXCUSED') {
    return (
      <span
        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-rose-500/35 bg-rose-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-rose-300"
        title={`Mazeretli iptal${forcedNote}`}
      >
        İptal
      </span>
    )
  }
  if (published) {
    return (
      <span
        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-amber-500/35 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-amber-300"
        title={`Konfirmasyon bekliyor${forcedNote}`}
      >
        Bekliyor
      </span>
    )
  }
  if (forced) {
    return (
      <span
        className="inline-flex shrink-0 items-center gap-1 rounded-md border border-sky-400/40 bg-sky-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300"
        title={`Yetkili (${forcedBy || 'Officer'}) tarafından eklendi`}
      >
        Yetkili Ekledi
      </span>
    )
  }
  return <span className="shrink-0 text-[10px] text-muted-foreground/75">İmzalı</span>
}

/** Pulsing amber warning beacon indicating a player was included with their Off-Spec */
function OffSpecWarningLight({ title, size = 'sm' }: { title?: string; size?: 'sm' | 'md' }) {
  const dim = size === 'md' ? 'size-3' : 'size-2.5'
  return (
    <span
      className={cn('relative inline-flex shrink-0 items-center justify-center', dim)}
      title={title || 'Off-Spec ile raide dahil edildi'}
      aria-label={title || 'Off-Spec ile raide dahil edildi'}
    >
      <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-90" />
      <span className={cn('relative inline-flex rounded-full bg-amber-400 shadow-[0_0_10px_rgba(251,191,36,0.95)]', dim)} />
    </span>
  )
}

const ACTIVE_MAIN_SPEC_CHIP: Record<RaidRoleType, string> = {
  TANK: 'border-sky-400/55 bg-sky-500/15 text-sky-200 shadow-[0_0_10px_rgba(56,189,248,0.14)]',
  HEALER: 'border-emerald-400/55 bg-emerald-500/15 text-emerald-200 shadow-[0_0_10px_rgba(52,211,153,0.14)]',
  MELEE: 'border-amber-400/55 bg-amber-500/15 text-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.14)]',
  RANGED: 'border-purple-400/55 bg-purple-500/15 text-purple-200 shadow-[0_0_10px_rgba(192,132,252,0.14)]',
}

/** Row 2: Main Spec + Off-Spec selector/indicator with glowing warning light when Off-Spec is active */
function SignupSpecRow({
  signup,
  offSpecInfo,
  isOfficer,
  canEdit,
  busy,
  onToggleOffSpec,
  readinessBadge,
  canOpenReadinessPage,
  onOpenReadinessPlayer,
  trailing,
}: {
  signup: RaidEventSignup
  offSpecInfo?: OffSpecMeta | null
  isOfficer: boolean
  canEdit: boolean
  busy: boolean
  onToggleOffSpec?: (signup: RaidEventSignup) => void
  readinessBadge?: CompactReadinessBadgeData | null
  canOpenReadinessPage?: boolean
  onOpenReadinessPlayer?: (slug: string) => void
  trailing?: React.ReactNode
}) {
  const mainSpecLabel = signup.mainSpec || (!signup.isOffSpec ? signup.spec : null) || signup.spec
  const mainRoleKey = signup.mainRole || (!signup.isOffSpec ? signup.role : null) || signup.role
  const offSpecLabel =
    offSpecInfo?.offSpec || signup.offSpec || (signup.isOffSpec ? signup.spec : null)
  const offRoleKey = offSpecInfo?.offRole || (signup.isOffSpec ? signup.role : null)
  const hasDistinctOffSpec = Boolean(
    offSpecLabel && offSpecLabel.trim().toLowerCase() !== mainSpecLabel.trim().toLowerCase(),
  )
  const canToggleOs = Boolean(
    isOfficer && canEdit && onToggleOffSpec && (offSpecInfo || signup.isOffSpec || hasDistinctOffSpec),
  )

  const hasScannedEp = Boolean(readinessBadge && readinessBadge.status !== 'UNSCANNED')

  return (
    <div className="flex items-start justify-between gap-1.5 text-[11px]">
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        {/* Row A: Main Spec (equal full-width split capsule: spec flush-left, EP flush-right) */}
        {canToggleOs && signup.isOffSpec ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => onToggleOffSpec!(signup)}
            title={`Ana Spec'e geri döndür: ${mainSpecLabel} (${ROLE_META[mainRoleKey].label})`}
            className="inline-flex max-w-full cursor-pointer items-center gap-1 self-start rounded-md border border-border/35 bg-transparent px-1.5 py-0.5 text-[10px] font-normal text-muted-foreground/55 line-through transition hover:border-neon/50 hover:text-silver hover:no-underline disabled:cursor-default disabled:opacity-50"
          >
            <span className="truncate">
              {mainSpecLabel} · {ROLE_META[mainRoleKey].label.split(' ')[0]}
            </span>
          </button>
        ) : signup.isOffSpec ? (
          <span className="inline-flex max-w-full items-center gap-1 self-start rounded-md border border-border/35 bg-transparent px-1.5 py-0.5 text-[10px] font-normal text-muted-foreground/50 line-through">
            <span className="truncate">
              {mainSpecLabel} · {ROLE_META[mainRoleKey].label.split(' ')[0]}
            </span>
          </span>
        ) : (
          <div
            className={cn(
              'flex w-full items-stretch justify-between overflow-hidden rounded-md border transition',
              ACTIVE_MAIN_SPEC_CHIP[mainRoleKey],
            )}
          >
            <span className="flex min-w-0 flex-1 items-center justify-start px-2 py-0.5 text-[11px] font-bold">
              <span className="truncate">
                {hasScannedEp
                  ? mainSpecLabel
                  : `${mainSpecLabel} · ${ROLE_META[mainRoleKey].label.split(' ')[0]}`}
              </span>
            </span>
            {hasScannedEp && (
              <ReadinessEpPill
                variant="attached"
                badge={readinessBadge}
                signupSpec={signup.spec}
                canOpenReport={canOpenReadinessPage}
                onOpenReport={onOpenReadinessPlayer}
              />
            )}
          </div>
        )}

        {/* Row B: Off-Spec (equal full-width split capsule when active; clean subtle text when inactive) */}
        {hasDistinctOffSpec || signup.isOffSpec ? (
          signup.isOffSpec ? (
            <div className="flex w-full items-stretch justify-between overflow-hidden rounded-md border border-amber-400/85 bg-amber-500/20 text-amber-200 shadow-[0_0_14px_rgba(251,191,36,0.38)]">
              {canToggleOs ? (
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => onToggleOffSpec!(signup)}
                  title={`OFF-SPEC AKTİF (${signup.spec}) — Tıklayarak Ana Spec'e (${mainSpecLabel}) döndür`}
                  className="flex min-w-0 flex-1 cursor-pointer items-center justify-start gap-1.5 px-2 py-0.5 text-[11px] font-bold transition hover:bg-amber-500/20 disabled:cursor-default disabled:opacity-50"
                >
                  <OffSpecWarningLight title={`Off-Spec ile dahil edildi (${signup.spec})`} />
                  <span className="truncate">
                    {hasScannedEp
                      ? `OS: ${signup.spec}`
                      : `Off-Spec: ${signup.spec}${offRoleKey ? ` · ${ROLE_META[offRoleKey].label.split(' ')[0]}` : ''}`}
                  </span>
                </button>
              ) : (
                <span
                  title={`OFF-SPEC UYARISI: Bu raide Off-Spec (${signup.spec}) ile dahil edildi! (Ana Spec: ${mainSpecLabel})`}
                  className="flex min-w-0 flex-1 items-center justify-start gap-1.5 px-2 py-0.5 text-[11px] font-bold"
                >
                  <OffSpecWarningLight title={`Off-Spec ile dahil edildi (${signup.spec})`} />
                  <span className="truncate">
                    {hasScannedEp
                      ? `OS: ${signup.spec}`
                      : `Off-Spec: ${signup.spec}${offRoleKey ? ` · ${ROLE_META[offRoleKey].label.split(' ')[0]}` : ''}`}
                  </span>
                </span>
              )}
              {hasScannedEp && (
                <ReadinessEpPill
                  variant="attached"
                  badge={readinessBadge}
                  signupSpec={signup.spec}
                  canOpenReport={canOpenReadinessPage}
                  onOpenReport={onOpenReadinessPlayer}
                />
              )}
            </div>
          ) : canToggleOs ? (
            <button
              type="button"
              disabled={busy}
              onClick={() => onToggleOffSpec!(signup)}
              title={`Tıklayarak oyuncuyu Off-Spec (${offSpecLabel}) ile raide dahil et`}
              className="inline-flex max-w-full cursor-pointer items-center gap-1 self-start rounded px-0.5 text-[10px] font-normal text-muted-foreground/75 transition hover:text-amber-200 disabled:cursor-default disabled:opacity-50"
            >
              <span className="truncate">OS: {offSpecLabel}</span>
            </button>
          ) : (
            <span
              title={`Off-Spec: ${offSpecLabel}`}
              className="inline-flex max-w-full items-center self-start text-[10px] font-normal text-muted-foreground/70"
            >
              <span className="truncate">OS: {offSpecLabel}</span>
            </span>
          )
        ) : (
          <span
            aria-label="Off-Spec tanımlı değil"
            className="self-start text-[10px] font-normal text-muted-foreground/45 select-none"
          >
            OS: Yok
          </span>
        )}
      </div>
      {trailing}
    </div>
  )
}

/** Compact assignment control that NEVER stretches cards or truncates character names */
function CompactAssignControl({
  signup,
  event,
  busy,
  onAssign,
  onRemove,
  offSpecInfo,
  onToggleOffSpec,
}: {
  signup: RaidEventSignup
  event: RaidEvent
  busy: boolean
  onAssign: (signupId: string, assignment: string) => void
  onRemove?: (signup: RaidEventSignup) => void
  offSpecInfo?: OffSpecMeta | null
  onToggleOffSpec?: (signup: RaidEventSignup) => void
}) {
  const canToggleOs = Boolean(
    onToggleOffSpec && event.status !== 'ARCHIVED' && (offSpecInfo || signup.isOffSpec),
  )
  const offSpecBtn = canToggleOs ? (
    <button
      type="button"
      disabled={busy}
      onClick={() => onToggleOffSpec!(signup)}
      title={
        signup.isOffSpec
          ? `Off-Spec aktif (${signup.spec}) — Tek tıkla Ana Spec'e döndür${signup.mainSpec ? ` (${signup.mainSpec})` : ''}`
          : `Tek tıkla Off-Spec'e geçir: ${offSpecInfo!.offSpec} (${ROLE_META[offSpecInfo!.offRole].label})`
      }
      className={cn(
        'inline-flex cursor-pointer items-center gap-1 rounded border px-1 py-0.5 text-[10px] font-bold transition disabled:cursor-default disabled:opacity-50',
        signup.isOffSpec
          ? 'border-amber-400/80 bg-amber-500/20 text-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.35)] hover:bg-amber-500/30'
          : 'border-border/70 bg-[#081524] text-muted-foreground hover:border-amber-400/65 hover:bg-amber-500/10 hover:text-amber-200',
      )}
    >
      {signup.isOffSpec && <OffSpecWarningLight />}
      <span>{signup.isOffSpec ? 'OS ✓' : 'OS'}</span>
    </button>
  ) : null

  const removeBtn =
    onRemove && event.status !== 'ARCHIVED' ? (
      <button
        type="button"
        disabled={busy}
        onClick={() => onRemove(signup)}
        title={`${signup.characterName} imzasını etkinlikten kaldır`}
        className="cursor-pointer rounded border border-border/60 bg-[#081524] p-0.5 text-muted-foreground transition hover:border-rose-400/60 hover:bg-rose-500/10 hover:text-rose-300 disabled:cursor-default disabled:opacity-50"
      >
        <Trash2 className="size-3" />
      </button>
    ) : null

  if (event.rosters.length <= 2) {
    return (
      <div className="flex flex-wrap items-center gap-[3px]">
        {offSpecBtn}
        {event.rosters.map((r, idx) => {
          const active = signup.assignment === r.id
          return (
            <button
              key={r.id}
              type="button"
              disabled={busy || active}
              onClick={() => onAssign(signup.id, r.id)}
              title={`${r.name} grubuna taşı`}
              className={cn(
                'cursor-pointer rounded border px-1 py-0.5 text-[10px] font-semibold transition disabled:cursor-default',
                active
                  ? 'border-gold/55 bg-gold/20 text-gold'
                  : 'border-border/70 bg-[#081524] text-muted-foreground hover:border-neon/50 hover:text-neon',
              )}
            >
              {event.rosters.length === 1 ? 'Kadro' : `G${idx + 1}`}
            </button>
          )
        })}
        <button
          type="button"
          disabled={busy || signup.assignment === 'BENCH'}
          onClick={() => onAssign(signup.id, 'BENCH')}
          title="Yedek (Bench) listesine taşı"
          className={cn(
            'cursor-pointer rounded border px-1 py-0.5 text-[10px] font-semibold transition disabled:cursor-default',
            signup.assignment === 'BENCH'
              ? 'border-cyan-400/55 bg-cyan-500/20 text-cyan-200'
              : 'border-border/70 bg-[#081524] text-muted-foreground hover:border-cyan-400/50 hover:text-cyan-300',
          )}
        >
          Bench
        </button>
        {signup.assignment !== 'POOL' && (
          <button
            type="button"
            disabled={busy}
            onClick={() => onAssign(signup.id, 'POOL')}
            title="İmza havuzuna geri al"
            className="cursor-pointer rounded border border-border/60 bg-[#081524] px-1 py-0.5 text-[10px] text-muted-foreground hover:border-rose-400/50 hover:text-rose-300"
          >
            Havuz
          </button>
        )}
        {removeBtn}
      </div>
    )
  }

  return (
    <div className="flex flex-wrap items-center gap-1">
      {offSpecBtn}
      <div className="relative inline-flex shrink-0 items-center">
        <ArrowRightLeft className="pointer-events-none absolute left-2 size-3 text-muted-foreground/75" />
        <select
          disabled={busy}
          value={signup.assignment}
          onChange={(e) => onAssign(signup.id, e.target.value)}
          aria-label={`${signup.characterName} grup ataması`}
          className="w-[116px] cursor-pointer truncate rounded-md border border-border/80 bg-[#091829] py-1 pr-2 pl-6 text-[11px] font-medium text-silver transition hover:border-neon/50 focus:border-neon focus:outline-none"
        >
          <option value="POOL">Havuz</option>
          {event.rosters.map((r, idx) => (
            <option key={r.id} value={r.id}>
              {shortRosterLabel(r.name, idx)}
            </option>
          ))}
          <option value="BENCH">Bench</option>
        </select>
      </div>
      {removeBtn}
    </div>
  )
}

function toDateTimeLocal(ms: number) {
  const d = new Date(ms)
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

function defaultRaidScheduleMs(raidId = 'barrow') {
  const weekAhead = new Date(Date.now() + 7 * 86_400_000)
  weekAhead.setHours(21, 0, 0, 0)
  if (isPhase1CatalogRaid(raidId)) {
    const unlock = new Date(PHASE1_RAID_UNLOCK_ISO)
    unlock.setHours(21, 0, 0, 0)
    if (weekAhead.getTime() < unlock.getTime()) {
      return unlock.getTime()
    }
  }
  return weekAhead.getTime()
}

function EventTypeOptions() {
  const pvpItems = SPECIAL_EVENT_CATALOG.filter((r) => r.category === 'pvp')
  const customRaidItems = SPECIAL_EVENT_CATALOG.filter((r) => r.category === 'custom_raid')
  const guildItems = SPECIAL_EVENT_CATALOG.filter((r) => r.category === 'guild')
  return (
    <>
      <optgroup label="PvE Raidler (Phase 1)">
        {RAID_CATALOG.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name} ({r.size}-Man)
          </option>
        ))}
      </optgroup>
      <optgroup label="PvP Etkinlikleri">
        {pvpItems.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name} ({r.size}-Man)
          </option>
        ))}
      </optgroup>
      <optgroup label="Diğer Raidler (World Boss / Özel)">
        {customRaidItems.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name} ({r.size}-Man)
          </option>
        ))}
      </optgroup>
      <optgroup label="Guild Etkinlikleri">
        {guildItems.map((r) => (
          <option key={r.id} value={r.id}>
            {r.name} ({r.defaultAllowBelow60 ? 'Tüm Seviyeler' : `${r.size}-Man`})
          </option>
        ))}
      </optgroup>
    </>
  )
}

function EventOptionsFields({
  raidId,
  size,
  onChangeSize,
  allowBelow60,
  onChangeAllowBelow60,
  noPoints,
  onChangeNoPoints,
  noConfirm,
  onChangeNoConfirm,
}: {
  raidId: string
  size: 10 | 20 | 40
  onChangeSize: (size: 10 | 20 | 40) => void
  allowBelow60: boolean
  onChangeAllowBelow60: (allow: boolean) => void
  noPoints: boolean
  onChangeNoPoints: (val: boolean) => void
  noConfirm: boolean
  onChangeNoConfirm: (val: boolean) => void
}) {
  return (
    <div className="space-y-3 rounded-xl border border-border/70 bg-[#071422]/85 p-3">
      <div className="space-y-1.5">
        <span className="block text-[11px] font-semibold text-muted-foreground uppercase tracking-wide">
          Etkinlik Kuralları
        </span>
        <div className="grid gap-2 sm:grid-cols-2">
          <button
            type="button"
            onClick={() => onChangeNoPoints(!noPoints)}
            title="Kapatıldığında bu etkinlik Devam Takibine puan eklemez (0p)"
            className={cn(
              'flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition',
              !noPoints
                ? 'border-emerald-500/50 bg-emerald-500/15 text-emerald-200 hover:bg-emerald-500/20'
                : 'border-amber-400/50 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20',
            )}
          >
            <span>Puanlama</span>
            <span className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold bg-black/25">
              {!noPoints ? 'AÇIK' : 'KAPALI (0p)'}
            </span>
          </button>

          <button
            type="button"
            onClick={() => onChangeNoConfirm(!noConfirm)}
            title="Kapatıldığında oyuncuların konfirmasyon imzası vermesi gerekmez"
            className={cn(
              'flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition',
              !noConfirm
                ? 'border-cyan-500/50 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/20'
                : 'border-amber-400/50 bg-amber-500/10 text-amber-200 hover:bg-amber-500/20',
            )}
          >
            <span>Konfirmasyon</span>
            <span className="rounded px-1.5 py-0.5 font-mono text-[10px] font-bold bg-black/25">
              {!noConfirm ? 'AÇIK' : 'KAPALI'}
            </span>
          </button>
        </div>
      </div>

      {!isPhase1CatalogRaid(raidId) && (
        <div className="space-y-2.5 border-t border-border/50 pt-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-silver">Kadro Kapasitesi</span>
            <div className="inline-flex rounded-lg border border-border/80 bg-[#06101c] p-0.5 text-xs font-semibold">
              {([10, 20, 40] as const).map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => onChangeSize(sz)}
                  className={cn(
                    'cursor-pointer rounded-md px-2.5 py-1 transition',
                    size === sz
                      ? 'bg-gold/20 text-gold shadow-[inset_0_0_0_1px_rgba(212,175,55,0.45)]'
                      : 'text-muted-foreground hover:text-foreground',
                  )}
                >
                  {sz}-Man
                </button>
              ))}
            </div>
          </div>
          <label className="flex cursor-pointer items-center gap-2 text-xs text-silver">
            <input
              type="checkbox"
              checked={allowBelow60}
              onChange={(e) => onChangeAllowBelow60(e.target.checked)}
              className="size-3.5 accent-[#00f2fe]"
            />
            <span>Tüm seviyeler imza atabilsin (Lv60 altı dahil)</span>
          </label>
        </div>
      )}
    </div>
  )
}

function EventTypeHeaderBadges({ event }: { event: RaidEvent }) {
  const isMeeting = isGuildMeetingEvent(event.raidId)
  const isPvp = isPvpEvent(event.raidId)
  const isCustom = isCustomRaidEvent(event.raidId)
  const isSpecialGuild = isSpecialGuildEvent(event.raidId)
  const below60 = eventAllowsBelow60(event)
  return (
    <>
      {isPvp && (
        <Badge className="border-rose-400/45 bg-rose-500/15 text-rose-200">PvP</Badge>
      )}
      {isCustom && (
        <Badge className="border-cyan-400/45 bg-cyan-500/15 text-cyan-200">
          {event.raidId === 'world-boss' ? 'World Boss' : 'Özel Raid'}
        </Badge>
      )}
      {isSpecialGuild && !isMeeting && (
        <Badge className="border-purple-400/40 bg-purple-500/15 text-purple-200">
          Guild Etkinliği
        </Badge>
      )}
      <Badge
        className={
          isMeeting
            ? 'border-purple-400/40 bg-purple-500/15 text-purple-200'
            : 'border-gold/40 bg-gold/10 text-gold'
        }
      >
        {isMeeting ? 'Tüm Guild · Tüm Seviyeler' : `${event.size}-Man`}
      </Badge>
      {below60 && !isMeeting && (
        <Badge className="border-neon/35 bg-neon/10 text-neon">Tüm Seviyeler</Badge>
      )}
      {event.noPoints && (
        <Badge className="border-slate-400/45 bg-slate-500/15 text-slate-200">Puansız (0p)</Badge>
      )}
      {event.noConfirm && (
        <Badge className="border-sky-400/40 bg-sky-500/10 text-sky-200">Konfirmasyonsuz</Badge>
      )}
    </>
  )
}

export function RaidSignupView({
  onOpenReadinessPlayer,
}: {
  onOpenReadinessPlayer?: (slug: string) => void
} = {}) {
  const { user } = useAuth()
  const { copy } = useSiteCopy()
  const toast = useToast()
  const { data, loading, busy, error, refresh, postAction } = useRaidSystem()
  const [readinessBadges, setReadinessBadges] = useState<Record<string, CompactReadinessBadgeData>>({})
  const [offSpecReadinessBadges, setOffSpecReadinessBadges] = useState<Record<string, CompactReadinessBadgeData>>({})
  const [canOpenReadinessPage, setCanOpenReadinessPage] = useState(false)

  useEffect(() => {
    let active = true
    ;(async () => {
      try {
        const res = await fetch('/api/raid-readiness?summary=1', {
          credentials: 'same-origin',
          headers: authHeaders(),
          cache: 'no-store',
        })
        if (!res.ok) return
        const json = (await res.json()) as {
          ok?: boolean
          badges?: Record<string, CompactReadinessBadgeData>
          offSpecBadges?: Record<string, CompactReadinessBadgeData>
          canOpenReadinessPage?: boolean
        }
        if (active && json.ok) {
          setReadinessBadges(json.badges || {})
          setOffSpecReadinessBadges(json.offSpecBadges || {})
          setCanOpenReadinessPage(Boolean(json.canOpenReadinessPage))
        }
      } catch {
        // non-blocking enhancement
      }
    })()
    return () => {
      active = false
    }
  }, [user?.username])

  const [showCycle, setShowCycle] = useState(false)
  const [calendarFilter, setCalendarFilter] = useState<string>('all')
  const todayKey = useMemo(() => trDateKey(new Date()), [])
  const [selectedDateKey, setSelectedDateKey] = useState<string>(todayKey)
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null)
  const hasInitializedSelectionRef = useRef(false)
  const pendingSelectDateRef = useRef<string | null>(null)
  const [createOpen, setCreateOpen] = useState(false)
  const [editModalEvent, setEditModalEvent] = useState<RaidEvent | null>(null)
  const [confirmModalEvent, setConfirmModalEvent] = useState<RaidEvent | null>(null)
  const [declineModalEvent, setDeclineModalEvent] = useState<RaidEvent | null>(null)
  const [archiveModalEvent, setArchiveModalEvent] = useState<RaidEvent | null>(null)
  const [addMemberModalEvent, setAddMemberModalEvent] = useState<RaidEvent | null>(null)
  const [pugModalEvent, setPugModalEvent] = useState<RaidEvent | null>(null)
  const [pugFirstName, setPugFirstName] = useState('')
  const [pugLastName, setPugLastName] = useState('')
  const [pugSpecOverride, setPugSpecOverride] = useState('')
  const [pugPreview, setPugPreview] = useState<PugPreviewData | null>(null)
  const [pugBusy, setPugBusy] = useState(false)
  const [pugError, setPugError] = useState<string | null>(null)

  // Create Raid form state
  const [newRaidId, setNewRaidId] = useState('barrow')
  const [newRaidName, setNewRaidName] = useState('')
  const [newSize, setNewSize] = useState<10 | 20 | 40>(10)
  const [newAllowBelow60, setNewAllowBelow60] = useState(false)
  const [newNoPoints, setNewNoPoints] = useState(false)
  const [newNoConfirm, setNewNoConfirm] = useState(false)
  const [newScheduledAt, setNewScheduledAt] = useState(() => toDateTimeLocal(defaultRaidScheduleMs('barrow')))
  const [newSignupDeadline, setNewSignupDeadline] = useState(() =>
    toDateTimeLocal(defaultRaidScheduleMs('barrow') - 3 * 86_400_000),
  )
  const [newConfirmDeadline, setNewConfirmDeadline] = useState(() =>
    toDateTimeLocal(defaultRaidScheduleMs('barrow') - 1 * 86_400_000),
  )
  const [deadlinesAuto, setDeadlinesAuto] = useState(true)
  const [newNotes, setNewNotes] = useState('')

  // Edit Raid form state
  const [editRaidId, setEditRaidId] = useState('barrow')
  const [editRaidName, setEditRaidName] = useState('')
  const [editSize, setEditSize] = useState<10 | 20 | 40>(10)
  const [editAllowBelow60, setEditAllowBelow60] = useState(false)
  const [editNoPoints, setEditNoPoints] = useState(false)
  const [editNoConfirm, setEditNoConfirm] = useState(false)
  const [editScheduledAt, setEditScheduledAt] = useState('')
  const [editSignupDeadline, setEditSignupDeadline] = useState('')
  const [editConfirmDeadline, setEditConfirmDeadline] = useState('')
  const [editDeadlinesAuto, setEditDeadlinesAuto] = useState(false)
  const [editNotes, setEditNotes] = useState('')

  // Confirm / Decline / Archive / Manual Add states
  const [prepChecklist, setPrepChecklist] = useState<PrepChecklist>({
    onTime15m: true,
    fullConsumables: true,
    fullRepair: true,
    fullSpells: true,
    bossTactics: true,
  })
  const [declineReason, setDeclineReason] = useState('')
  const [openNextWeekOnArchive, setOpenNextWeekOnArchive] = useState(true)
  const [manualAddQuery, setManualAddQuery] = useState('')
  const [manualAddRole, setManualAddRole] = useState<'ALL' | RaidRoleType>('ALL')
  const [manualAddConfirmStatus, setManualAddConfirmStatus] = useState<'PENDING' | 'CONFIRMED'>('PENDING')
  const [manualAddNotify, setManualAddNotify] = useState(true)
  const [manualAddIncludeBelow60, setManualAddIncludeBelow60] = useState(false)
  const [manualAddOffSpecMap, setManualAddOffSpecMap] = useState<Record<string, boolean>>({})

  const rs = data?.raidSystem
  const isOfficer = Boolean(data?.isOfficer)
  const guildMembers = data?.guildMembers || []

  const pointsByUser = useMemo(() => {
    const map = new Map<string, number>()
    for (const row of data?.attendanceLeaderboard || []) {
      map.set(row.username.toLowerCase(), row.totalPoints)
    }
    return map
  }, [data?.attendanceLeaderboard])

  const rankByUser = useMemo(() => {
    const map = new Map<string, RankMeta>()
    for (const m of guildMembers) {
      map.set(m.username.toLowerCase(), {
        label: m.armoryRankLabel || m.guildRank,
        color: m.armoryRankColor,
        armoryRankId: m.armoryRankId,
      })
    }
    return map
  }, [guildMembers])

  const offSpecByUser = useMemo(() => {
    const map = new Map<string, OffSpecMeta>()
    for (const m of guildMembers) {
      if (m.offSpec && m.offRole) {
        map.set(m.username.toLowerCase(), {
          offSpec: m.offSpec,
          offRole: m.offRole,
        })
      }
    }
    return map
  }, [guildMembers])

  const myMain = useMemo(
    () => guildMembers.find((m) => m.username.toLowerCase() === (user?.username || '').toLowerCase()) || null,
    [guildMembers, user?.username],
  )

  const allEventsSorted = useMemo(
    () => [...(rs?.events || [])].sort((a, b) => a.scheduledAt.localeCompare(b.scheduledAt)),
    [rs?.events],
  )

  const activeEvents = useMemo(
    () => allEventsSorted.filter((e) => e.status !== 'ARCHIVED'),
    [allEventsSorted],
  )

  // Default selection: select today (and any raid scheduled today); never auto-jump to a future day's raid
  useEffect(() => {
    if (loading) return

    if (pendingSelectDateRef.current) {
      const pendingDate = pendingSelectDateRef.current
      const createdMatches = allEventsSorted.filter(
        (e) => trDateKey(e.scheduledAt) === pendingDate,
      )
      const chosen =
        createdMatches.find((e) => e.status !== 'ARCHIVED') ||
        createdMatches[createdMatches.length - 1] ||
        null
      if (chosen) {
        setSelectedDateKey(pendingDate)
        setSelectedEventId(chosen.id)
        pendingSelectDateRef.current = null
        hasInitializedSelectionRef.current = true
        return
      }
      pendingSelectDateRef.current = null
    }

    if (!hasInitializedSelectionRef.current) {
      hasInitializedSelectionRef.current = true
      const todaysEvents = allEventsSorted.filter((e) => trDateKey(e.scheduledAt) === todayKey)
      const initialToday =
        todaysEvents.find((e) => e.status !== 'ARCHIVED') || todaysEvents[0] || null
      setSelectedDateKey(todayKey)
      setSelectedEventId(initialToday ? initialToday.id : null)
      return
    }

    if (selectedEventId && !allEventsSorted.some((e) => e.id === selectedEventId)) {
      setSelectedEventId(null)
    }
  }, [loading, allEventsSorted, selectedEventId, todayKey])

  const selectedEvent = selectedEventId
    ? allEventsSorted.find((e) => e.id === selectedEventId) || null
    : null

  const nextUpcomingEvent = useMemo(() => {
    const now = Date.now()
    return activeEvents.find((e) => new Date(e.scheduledAt).getTime() >= now) || null
  }, [activeEvents])

  const handleSelectDate = (dateKey: string) => {
    setSelectedDateKey(dateKey)
    const dayMatches = allEventsSorted.filter(
      (e) =>
        trDateKey(e.scheduledAt) === dateKey &&
        matchesCalendarFilter(e, calendarFilter),
    )
    const chosen = dayMatches.find((e) => e.status !== 'ARCHIVED') || dayMatches[0] || null
    setSelectedEventId(chosen ? chosen.id : null)
  }

  const handleSelectEvent = (ev: RaidEvent) => {
    setSelectedDateKey(trDateKey(ev.scheduledAt))
    setSelectedEventId(ev.id)
  }

  const runAction = async (payload: Record<string, unknown>, successMsg: string) => {
    try {
      await postAction(payload)
      toast({ title: 'Başarılı', description: successMsg })
      return true
    } catch (err) {
      toast({
        variant: 'error',
        title: 'İşlem Başarısız',
        description: err instanceof Error ? err.message : 'Bir hata oluştu.',
      })
      return false
    }
  }

  const resolveCatalogEntry = (id: string) =>
    RAID_CATALOG.find((r) => r.id === id) ||
    SPECIAL_EVENT_CATALOG.find((r) => r.id === id)

  const openCreateModal = (preferredRaidId?: string, dateKey?: string) => {
    const rawPreferred =
      preferredRaidId && preferredRaidId !== 'all'
        ? preferredRaidId
        : calendarFilter !== 'all'
          ? calendarFilter
          : 'barrow'
    const targetId =
      rawPreferred === 'pvp'
        ? 'pvp-bg'
        : rawPreferred === 'other'
          ? 'custom-raid'
          : resolveCatalogEntry(rawPreferred)
            ? rawPreferred
            : 'barrow'
    const def = resolveCatalogEntry(targetId) || RAID_CATALOG[0]
    let schedMs = defaultRaidScheduleMs(targetId)
    if (dateKey) {
      const parsed = new Date(`${dateKey}T21:00:00+03:00`).getTime()
      if (Number.isFinite(parsed)) {
        schedMs = parsed
      }
    }
    setNewRaidId(targetId)
    setNewSize(def.size)
    setNewAllowBelow60(defaultAllowBelow60ForRaid(targetId))
    setNewNoPoints(false)
    setNewNoConfirm(false)
    setNewRaidName('')
    setNewScheduledAt(toDateTimeLocal(schedMs))
    setNewSignupDeadline(toDateTimeLocal(schedMs - 3 * 86_400_000))
    setNewConfirmDeadline(toDateTimeLocal(schedMs - 1 * 86_400_000))
    setDeadlinesAuto(true)
    setCreateOpen(true)
  }

  const openEditModal = (ev: RaidEvent) => {
    setEditModalEvent(ev)
    setEditRaidId(ev.raidId)
    setEditRaidName(ev.raidName)
    setEditSize(ev.size)
    setEditAllowBelow60(eventAllowsBelow60(ev))
    setEditNoPoints(Boolean(ev.noPoints))
    setEditNoConfirm(Boolean(ev.noConfirm))
    const schedMs = new Date(ev.scheduledAt).getTime()
    const signupMs = new Date(ev.signupDeadline).getTime()
    const confirmMs = new Date(ev.confirmDeadline).getTime()
    setEditScheduledAt(Number.isFinite(schedMs) ? toDateTimeLocal(schedMs) : '')
    setEditSignupDeadline(Number.isFinite(signupMs) ? toDateTimeLocal(signupMs) : '')
    setEditConfirmDeadline(Number.isFinite(confirmMs) ? toDateTimeLocal(confirmMs) : '')
    setEditDeadlinesAuto(false)
    setEditNotes(ev.notes || '')
  }

  const handleScheduledChange = (val: string) => {
    setNewScheduledAt(val)
    if (!deadlinesAuto) return
    const dt = new Date(val).getTime()
    if (Number.isFinite(dt)) {
      setNewSignupDeadline(toDateTimeLocal(dt - 3 * 86_400_000))
      setNewConfirmDeadline(toDateTimeLocal(dt - 1 * 86_400_000))
    }
  }

  const resetDeadlinesToAuto = () => {
    setDeadlinesAuto(true)
    const dt = new Date(newScheduledAt).getTime()
    if (Number.isFinite(dt)) {
      setNewSignupDeadline(toDateTimeLocal(dt - 3 * 86_400_000))
      setNewConfirmDeadline(toDateTimeLocal(dt - 1 * 86_400_000))
    }
  }

  const handleEditScheduledChange = (val: string) => {
    setEditScheduledAt(val)
    if (!editDeadlinesAuto) return
    const dt = new Date(val).getTime()
    if (Number.isFinite(dt)) {
      setEditSignupDeadline(toDateTimeLocal(dt - 3 * 86_400_000))
      setEditConfirmDeadline(toDateTimeLocal(dt - 1 * 86_400_000))
    }
  }

  const resetEditDeadlinesToAuto = () => {
    setEditDeadlinesAuto(true)
    const dt = new Date(editScheduledAt).getTime()
    if (Number.isFinite(dt)) {
      setEditSignupDeadline(toDateTimeLocal(dt - 3 * 86_400_000))
      setEditConfirmDeadline(toDateTimeLocal(dt - 1 * 86_400_000))
    }
  }

  const createDateValidationError = useMemo(() => {
    const schedMs = new Date(newScheduledAt).getTime()
    const signupMs = new Date(newSignupDeadline).getTime()
    const confirmMs = new Date(newConfirmDeadline).getTime()
    if (!Number.isFinite(schedMs) || !Number.isFinite(signupMs) || (!newNoConfirm && !Number.isFinite(confirmMs))) {
      return 'Lütfen geçerli tarih ve saat değerleri girin.'
    }
    if (isPhase1CatalogRaid(newRaidId) && schedMs < new Date(PHASE1_RAID_UNLOCK_ISO).getTime()) {
      return 'Gerçek raidler Phase 1 açılış tarihi olan 9 Aralık 2026 öncesine planlanamaz.'
    }
    if (newNoConfirm) {
      if (!(signupMs < schedMs)) {
        return 'İmza kapanışı etkinlik başlangıcından önce olmalıdır.'
      }
    } else if (!(signupMs < confirmMs && confirmMs < schedMs)) {
      return 'Tarih sırası geçersiz: İmza kapanışı < Konfirmasyon kapanışı < Etkinlik başlangıcı olmalıdır.'
    }
    return null
  }, [newRaidId, newScheduledAt, newSignupDeadline, newConfirmDeadline, newNoConfirm])

  const editValidationError = useMemo(() => {
    if (!editModalEvent) return null
    if (!editRaidName.trim()) {
      return 'Etkinlik / raid adı boş bırakılamaz.'
    }
    if (editModalEvent.status === 'ARCHIVED') return null
    const schedMs = new Date(editScheduledAt).getTime()
    const signupMs = new Date(editSignupDeadline).getTime()
    const confirmMs = new Date(editConfirmDeadline).getTime()
    if (!Number.isFinite(schedMs) || !Number.isFinite(signupMs) || (!editNoConfirm && !Number.isFinite(confirmMs))) {
      return 'Lütfen geçerli tarih ve saat değerleri girin.'
    }
    if (isPhase1CatalogRaid(editRaidId) && schedMs < new Date(PHASE1_RAID_UNLOCK_ISO).getTime()) {
      return 'Gerçek raidler Phase 1 açılış tarihi olan 9 Aralık 2026 öncesine planlanamaz.'
    }
    if (editNoConfirm) {
      if (!(signupMs < schedMs)) {
        return 'İmza kapanışı etkinlik başlangıcından önce olmalıdır.'
      }
    } else if (!(signupMs < confirmMs && confirmMs < schedMs)) {
      return 'Tarih sırası geçersiz: İmza kapanışı < Konfirmasyon kapanışı < Etkinlik başlangıcı olmalıdır.'
    }
    return null
  }, [editModalEvent, editRaidId, editRaidName, editScheduledAt, editSignupDeadline, editConfirmDeadline, editNoConfirm])

  const handleCreateEvent = async (e: React.FormEvent) => {
    e.preventDefault()
    if (createDateValidationError) {
      toast({ variant: 'error', title: 'Geçersiz Tarih', description: createDateValidationError })
      return
    }
    const def = resolveCatalogEntry(newRaidId) || RAID_CATALOG[0]
    if (def.id === 'custom-raid' && !newRaidName.trim()) {
      toast({
        variant: 'error',
        title: 'Başlık Gerekli',
        description: 'Özel raid için lütfen bir raid veya etkinlik adı girin.',
      })
      return
    }
    const finalName = newRaidName.trim() || def.name
    const finalSize = isPhase1CatalogRaid(def.id) ? def.size : newSize
    const finalAllowBelow60 = isPhase1CatalogRaid(def.id) ? false : newAllowBelow60
    const schedMs = new Date(newScheduledAt).getTime()
    const signupMs = new Date(newSignupDeadline).getTime()
    const safeConfirmIso = newNoConfirm
      ? new Date(Math.min(schedMs - 60_000, Math.max(signupMs + 60_000, schedMs - 60_000))).toISOString()
      : new Date(newConfirmDeadline).toISOString()
    const ok = await runAction(
      {
        action: 'create_event',
        raidId: def.id,
        raidName: finalName,
        size: finalSize,
        allowBelow60: finalAllowBelow60,
        noPoints: newNoPoints,
        noConfirm: newNoConfirm,
        scheduledAt: new Date(schedMs).toISOString(),
        signupDeadline: new Date(signupMs).toISOString(),
        confirmDeadline: safeConfirmIso,
        notes: newNotes,
      },
      `${finalName} (${isGuildMeetingEvent(def.id) ? 'Tüm Guild' : `${finalSize}-man`}) takvime eklendi.`,
    )
    if (ok) {
      pendingSelectDateRef.current = trDateKey(new Date(newScheduledAt))
      setCreateOpen(false)
      setNewRaidName('')
      setNewNotes('')
      setDeadlinesAuto(true)
    }
  }

  const handleUpdateEvent = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editModalEvent) return
    if (editValidationError) {
      toast({ variant: 'error', title: 'Geçersiz Bilgi', description: editValidationError })
      return
    }
    const def = resolveCatalogEntry(editRaidId)
    const payload: Record<string, unknown> = {
      action: 'update_event',
      eventId: editModalEvent.id,
      raidName: editRaidName.trim(),
      notes: editNotes,
    }
    if (editModalEvent.status !== 'ARCHIVED') {
      const schedMs = new Date(editScheduledAt).getTime()
      const signupMs = new Date(editSignupDeadline).getTime()
      const safeConfirmIso = editNoConfirm
        ? new Date(Math.min(schedMs - 60_000, Math.max(signupMs + 60_000, schedMs - 60_000))).toISOString()
        : new Date(editConfirmDeadline).toISOString()
      payload.raidId = editRaidId
      payload.size = isPhase1CatalogRaid(editRaidId)
        ? (def?.size ?? editModalEvent.size)
        : editSize
      payload.allowBelow60 = isPhase1CatalogRaid(editRaidId) ? false : editAllowBelow60
      payload.noPoints = editNoPoints
      payload.noConfirm = editNoConfirm
      payload.scheduledAt = new Date(schedMs).toISOString()
      payload.signupDeadline = new Date(signupMs).toISOString()
      payload.confirmDeadline = safeConfirmIso
    }
    const ok = await runAction(payload, `"${editRaidName.trim()}" bilgileri güncellendi.`)
    if (ok) {
      setEditModalEvent(null)
    }
  }

  const handleSignup = async (ev: RaidEvent) => {
    if (!user) {
      toast({ variant: 'info', title: 'Giriş Gerekli', description: 'İmza atmak için oturum açın.' })
      return
    }
    const char = myMain || {
      characterId: `${user.username}-main`,
      characterName: user.username,
      wowClass: 'Warrior' as WowClass,
      spec: 'DPS',
      role: 'MELEE' as RaidRoleType,
      level: 60,
    }
    await runAction(
      {
        action: 'signup',
        eventId: ev.id,
        character: {
          id: char.characterId,
          name: char.characterName,
          wowClass: char.wowClass,
          spec: char.spec,
          role: char.role,
          level: char.level,
        },
      },
      ev.noPoints
        ? `${ev.raidName} için imzanız kaydedildi.`
        : `${ev.raidName} için imzanız kaydedildi (+${rs?.settings.pointRules.signup ?? 1}p).`,
    )
  }

  const handleConfirmSubmit = async () => {
    if (!confirmModalEvent) return
    const allChecked =
      prepChecklist.onTime15m &&
      prepChecklist.fullConsumables &&
      prepChecklist.fullRepair &&
      prepChecklist.fullSpells &&
      Boolean(prepChecklist.bossTactics)
    if (!allChecked) {
      toast({
        variant: 'error',
        title: 'Hazırlık Onayı Eksik',
        description: 'Konfirmasyon için 5 raid hazırlık şartını onaylamanız gerekir.',
      })
      return
    }
    const confirmPts = rs?.settings.pointRules.confirm ?? 1
    const ok = await runAction(
      {
        action: 'confirm',
        eventId: confirmModalEvent.id,
        prepChecklist,
      },
      confirmModalEvent.noPoints
        ? 'Katılımınız teyit edildi. Raid saatinden 15 dk önce alanda görüşürüz!'
        : `Katılımınız teyit edildi (+${confirmPts} puan). Raid saatinden 15 dk önce alanda görüşürüz!`,
    )
    if (ok) setConfirmModalEvent(null)
  }

  const handleDeclineSubmit = async () => {
    if (!declineModalEvent) return
    const ok = await runAction(
      {
        action: 'decline_excused',
        eventId: declineModalEvent.id,
        reason: declineReason,
      },
      'Mazeretli iptal bildiriminiz kaydedildi.',
    )
    if (ok) {
      setDeclineModalEvent(null)
      setDeclineReason('')
    }
  }

  const handleFinalizeArchive = async () => {
    if (!archiveModalEvent) return
    const shouldOpenNext = !isSpecialGuildEvent(archiveModalEvent.raidId) && openNextWeekOnArchive
    const ok = await runAction(
      {
        action: 'finalize_and_archive',
        eventId: archiveModalEvent.id,
        openNextWeek: shouldOpenNext,
      },
      archiveModalEvent.noPoints
        ? shouldOpenNext
          ? 'Etkinlik arşivlendi ve gelecek haftanın etkinliği açıldı!'
          : 'Etkinlik arşivlendi!'
        : shouldOpenNext
          ? 'Raid arşivlendi, puanlar Devam Takibine işlendi ve gelecek haftanın raidi açıldı!'
          : 'Etkinlik arşivlendi ve puanlar Devam Takibine işlendi!',
    )
    if (ok) {
      setArchiveModalEvent(null)
    }
  }

  if (loading) {
    return (
      <Panel className="py-12 text-center text-sm text-muted-foreground">
        Raid kayıt takvimi yükleniyor...
      </Panel>
    )
  }

  if (error || !rs) {
    return (
      <Panel className="border-rose-500/30 py-10 text-center">
        <p className="text-sm text-rose-300">{error || 'Veriler alınamadı.'}</p>
      </Panel>
    )
  }

  const rules = rs.settings.pointRules

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow={copy('raid-signup.eyebrow')}
        title={copy('raid-signup.title')}
        description={copy('raid-signup.description')}
        action={
          <div className="flex flex-wrap items-center gap-2">
            <GhostButton
              type="button"
              onClick={() => setShowCycle((v) => !v)}
              className={cn(
                'px-3 py-1.5 text-xs',
                showCycle && 'border-neon/60 bg-neon/15 text-neon shadow-[0_0_16px_rgb(0_242_254/0.2)]',
              )}
            >
              <CalendarClock className="size-3.5" />
              {showCycle ? 'Döngüyü Gizle' : 'Haftalık Döngü'}
            </GhostButton>
            {isOfficer && (
              <GoldButton onClick={() => openCreateModal()}>
                <CalendarPlus className="size-4" />
                Yeni Raid Aç
              </GoldButton>
            )}
          </div>
        }
      />

      {showCycle && (
        <Panel className="border-neon/35 bg-gradient-to-br from-[#0c1f34] via-[#091829] to-[#071220] animate-in fade-in slide-in-from-top-2">
          <PanelTitle
            icon={CalendarClock}
            action={
              <Badge className="border-neon/35 bg-neon/10 font-mono text-[11px] text-neon">
                T-7 → T-3 → T-1 → T-0
              </Badge>
            }
          >
            {copy('raid-signup.cycle.title')}
          </PanelTitle>
          <WeeklyRaidTimeline rules={rules} />
        </Panel>
      )}

      {/* Monday-First 5-Week (-2/+2) & Monthly Calendar */}
      <RaidCalendarGrid
        events={allEventsSorted}
        selectedEventId={selectedEvent?.id || null}
        onSelectEvent={handleSelectEvent}
        selectedDateKey={selectedDateKey}
        onSelectDate={handleSelectDate}
        currentUsername={user?.username || null}
        isOfficer={isOfficer}
        onQuickCreateForDate={(dateKey) => openCreateModal(calendarFilter, dateKey)}
        raidTypeFilter={calendarFilter}
        onRaidTypeFilterChange={(rid) => setCalendarFilter(rid)}
      />

      {/* Selected Event Workspace (Active/Upcoming 4-Role Board OR Archived Score Breakdown) */}
      {!selectedEvent ? (
        <Panel className="border-dashed border-border/80 py-10 text-center">
          <CalendarClock className="mx-auto size-10 text-muted-foreground/60" />
          {allEventsSorted.length > 0 ? (
            <div className="mx-auto mt-3 max-w-lg space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-neon/35 bg-neon/10 px-3 py-1 text-xs font-semibold text-neon">
                <span>{formatTrDateKeyLong(selectedDateKey)}</span>
                {selectedDateKey === todayKey && (
                  <span className="rounded bg-gold/25 px-1.5 py-0.2 text-[10px] font-black text-gold uppercase">
                    Bugün
                  </span>
                )}
              </div>
              <p className="font-display text-lg font-bold text-foreground">
                {formatTrDateKeyLong(selectedDateKey)} için planlanan bir raid yok
              </p>
              <p className="text-sm text-muted-foreground">
                {calendarFilter !== 'all'
                  ? 'Seçili filtreye uygun bu gün için planlanmış bir etkinlik bulunmuyor. Takvimden başka bir günü seçebilir veya filtreyi temizleyebilirsiniz.'
                  : 'Takvim üzerinden raid bulunan başka bir günü seçebilir veya yaklaşan en yakın raide geçebilirsiniz.'}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
                {nextUpcomingEvent && (
                  <GhostButton
                    type="button"
                    onClick={() => handleSelectEvent(nextUpcomingEvent)}
                    className="border-emerald-400/45 bg-emerald-500/10 text-xs text-emerald-200 hover:bg-emerald-500/20"
                  >
                    En Yakın Raid: {nextUpcomingEvent.raidName} ({formatTrShortDateTime(nextUpcomingEvent.scheduledAt)})
                  </GhostButton>
                )}
                {isOfficer && selectedDateKey >= todayKey && (
                  <GoldButton
                    type="button"
                    onClick={() => openCreateModal(calendarFilter, selectedDateKey)}
                    className="text-xs"
                  >
                    <CalendarPlus className="size-3.5" />
                    Bu Güne Raid Aç
                  </GoldButton>
                )}
              </div>
            </div>
          ) : (
            <>
              <p className="mt-3 font-display text-lg font-bold text-foreground">
                {copy('raid-signup.empty.title')}
              </p>
              <p className="mt-1 text-sm text-muted-foreground">
                {isOfficer
                  ? 'Gelecek bir gün kutusunun sağ üstündeki + düğmesiyle veya yukarıdaki "Yeni Raid Aç" butonuyla takvime raid ekleyebilirsiniz.'
                  : copy('raid-signup.empty.member')}
              </p>
              {isOfficer && selectedDateKey >= todayKey && (
                <div className="mt-4 flex justify-center">
                  <GoldButton
                    type="button"
                    onClick={() => openCreateModal(calendarFilter, selectedDateKey)}
                    className="text-xs"
                  >
                    <CalendarPlus className="size-3.5" />
                    Bu Güne Raid Aç
                  </GoldButton>
                </div>
              )}
            </>
          )}
        </Panel>
      ) : selectedEvent.status === 'ARCHIVED' ? (
        <ArchivedEventPanel
          key={selectedEvent.id}
          event={selectedEvent}
          rules={rules}
          pointsByUser={pointsByUser}
          rankByUser={rankByUser}
          canEdit={Boolean(data?.isGm)}
          busy={busy}
          onEditEvent={() => openEditModal(selectedEvent)}
          onSaveArchivedScores={(updates) =>
            runAction(
              {
                action: 'update_archived_scores',
                eventId: selectedEvent.id,
                updates,
              },
              `${updates.length} oyuncunun arşiv puanlaması güncellendi ve Devam Takibine işlendi.`,
            )
          }
        />
      ) : (
        <EventWorkspace
          key={selectedEvent.id}
          event={selectedEvent}
          allEvents={rs.events}
          pointsByUser={pointsByUser}
          rankByUser={rankByUser}
          offSpecByUser={offSpecByUser}
          readinessBadges={readinessBadges}
          offSpecReadinessBadges={offSpecReadinessBadges}
          canOpenReadinessPage={canOpenReadinessPage}
          onOpenReadinessPlayer={onOpenReadinessPlayer}
          unsignedCount={(() => {
            const signedSet = new Set(selectedEvent.signups.map((s) => s.username.toLowerCase()))
            return guildMembers.filter((m) => !signedSet.has(m.username.toLowerCase())).length
          })()}
          isOfficer={isOfficer}
          busy={busy}
          currentUsername={user?.username || null}
          myMain={myMain}
          rules={rules}
          onSignup={() => void handleSignup(selectedEvent)}
          onRefreshArmoryLevel={() =>
            void runAction(
              { action: 'refresh_my_armory_level' },
              'WoW Armory seviyeniz güncellendi.',
            )
          }
          onWithdraw={() =>
            void runAction(
              { action: 'withdraw_signup', eventId: selectedEvent.id },
              'İmzanız geri çekildi.',
            )
          }
          onOpenConfirm={() => setConfirmModalEvent(selectedEvent)}
          onOpenDecline={() => setDeclineModalEvent(selectedEvent)}
          onAddRoster={() =>
            void runAction(
              { action: 'add_roster', eventId: selectedEvent.id },
              `Yeni grup (Grup ${selectedEvent.rosters.length + 1}) oluşturuldu.`,
            )
          }
          onUpdateRoster={(rosterId, updates) =>
            void runAction(
              { action: 'update_roster', eventId: selectedEvent.id, rosterId, ...updates },
              'Grup bilgileri güncellendi.',
            )
          }
          onRemoveRoster={(rosterId) =>
            void runAction(
              { action: 'remove_roster', eventId: selectedEvent.id, rosterId },
              'Grup silindi, oyuncular imza havuzuna döndürüldü.',
            )
          }
          onAssign={(signupId, assignment) =>
            void runAction(
              { action: 'assign_member', eventId: selectedEvent.id, signupId, assignment },
              'Oyuncu ataması güncellendi.',
            )
          }
          onRemoveSignup={(signup) => {
            if (!window.confirm(`${signup.characterName} imzasını bu etkinlikten kaldırmak istiyor musunuz?`)) return
            void runAction(
              { action: 'officer_remove_signup', eventId: selectedEvent.id, signupId: signup.id },
              `${signup.characterName} imzası etkinlikten kaldırıldı.`,
            )
          }}
          onToggleOffSpec={(signup) => {
            const os = offSpecByUser.get(signup.username.toLowerCase())
            const msg = signup.isOffSpec
              ? `${signup.characterName} tekrar Ana Spec'ine${signup.mainSpec ? ` (${signup.mainSpec})` : ''} döndürüldü.`
              : `${signup.characterName} bu raid için Off-Spec'ine${os ? ` (${os.offSpec})` : ''} geçirildi.`
            void runAction(
              { action: 'toggle_signup_offspec', eventId: selectedEvent.id, signupId: signup.id },
              msg,
            )
          }}
          onPublishRoster={(rosterId, rosterName, alreadyPublished) =>
            void runAction(
              { action: 'publish_rosters', eventId: selectedEvent.id, rosterId },
              alreadyPublished
                ? `"${rosterName}" güncellendi ve tekrar duyuruldu!`
                : `"${rosterName}" yayınlandı! Bu takımdaki oyuncular konfirmasyon verebilir.`,
            )
          }
          onSetOutcome={(signupId, flags) =>
            void runAction(
              {
                action: 'set_attendance_outcome',
                eventId: selectedEvent.id,
                signupId,
                flags,
                outcome: deriveOutcomeFromFlags(flags),
              },
              'Katılım durumu ve puan önizlemesi güncellendi.',
            )
          }
          onBatchSetOutcome={(updates, msg) =>
            void runAction(
              {
                action: 'set_attendance_outcome',
                eventId: selectedEvent.id,
                updates: updates.map((u) => ({
                  signupId: u.signupId,
                  flags: u.flags,
                  outcome: deriveOutcomeFromFlags(u.flags),
                })),
              },
              msg,
            )
          }
          onMarkRosterScored={(rosterId, scored) =>
            void runAction(
              { action: 'mark_roster_scored', eventId: selectedEvent.id, rosterId, scored },
              scored ? 'Grup puanlaması onaylandı.' : 'Grup puanlama onayı kaldırıldı.',
            )
          }
          onOpenArchive={() => setArchiveModalEvent(selectedEvent)}
          onOpenAddMember={() => {
            setManualAddQuery('')
            setManualAddRole('ALL')
            setManualAddConfirmStatus('PENDING')
            setManualAddNotify(true)
            setManualAddIncludeBelow60(eventAllowsBelow60(selectedEvent))
            setManualAddOffSpecMap({})
            setAddMemberModalEvent(selectedEvent)
          }}
          onOpenAddPug={() => {
            setPugFirstName('')
            setPugLastName('')
            setPugSpecOverride('')
            setPugPreview(null)
            setPugError(null)
            setPugModalEvent(selectedEvent)
          }}
          onEditEvent={() => openEditModal(selectedEvent)}
          onDeleteEvent={() => {
            const confirmed = window.confirm(
              `"${selectedEvent.raidName}" (${formatTrDateTime(selectedEvent.scheduledAt)}) etkinliğini silmek istediğinizden emin misiniz? Bu işlem geri alınamaz.`,
            )
            if (!confirmed) return
            void runAction(
              { action: 'delete_event', eventId: selectedEvent.id },
              'Raid etkinliği silindi.',
            )
          }}
        />
      )}

      {/* Create Event Modal */}
      <Modal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title="Yeni Raid Takvimi Aç"
        description="Gün ve saat belirleyerek tek imza havuzu açın. İmza sayısına göre birden fazla roster grubu oluşturabilirsiniz."
      >
        <form onSubmit={handleCreateEvent} className="space-y-4">
          <Field label="Raid / Etkinlik Türü">
            <select
              className={inputClass}
              value={newRaidId}
              onChange={(e) => {
                const nextId = e.target.value
                setNewRaidId(nextId)
                const nextDef = resolveCatalogEntry(nextId)
                if (nextDef) setNewSize(nextDef.size)
                setNewAllowBelow60(defaultAllowBelow60ForRaid(nextId))
              }}
            >
              <EventTypeOptions />
            </select>
          </Field>

          <EventOptionsFields
            raidId={newRaidId}
            size={newSize}
            onChangeSize={setNewSize}
            allowBelow60={newAllowBelow60}
            onChangeAllowBelow60={setNewAllowBelow60}
            noPoints={newNoPoints}
            onChangeNoPoints={setNewNoPoints}
            noConfirm={newNoConfirm}
            onChangeNoConfirm={setNewNoConfirm}
          />

          <Field
            label={
              newRaidId === 'custom-raid'
                ? 'Raid / Etkinlik Adı (Zorunlu)'
                : 'Özel Başlık / Raid Adı (Opsiyonel)'
            }
            hint={
              newRaidId === 'custom-raid'
                ? 'Özel raid veya etkinlik adını yazın.'
                : 'Boş bırakırsanız seçili etkinlik türü adı kullanılır.'
            }
          >
            <input
              type="text"
              required={newRaidId === 'custom-raid'}
              maxLength={90}
              className={inputClass}
              placeholder={
                newRaidId === 'custom-raid'
                  ? "Örn: Molten Core, Zul'Gurub, Azuregos, Arena Turnuvası..."
                  : isPvpEvent(newRaidId)
                    ? 'Örn: Arathi Basin Premade / Stormwind Baskını'
                    : 'Örn: Barrow Deeps · Grup 1 (Hızlı Run)'
              }
              value={newRaidName}
              onChange={(e) => setNewRaidName(e.target.value)}
            />
          </Field>

          <Field
            label="Raid Tarih ve Saati (TR · UTC+3)"
            hint={
              deadlinesAuto
                ? 'Otomatik mod: İmza kapanışı -3 gün, konfirmasyon kapanışı -1 gün olarak otomatik güncellenir.'
                : 'Manuel mod aktif: Kapanış tarihleri elle ayarlandı ve başlangıç değişince korunur.'
            }
          >
            <input
              type="datetime-local"
              required
              className={inputClass}
              value={newScheduledAt}
              onChange={(e) => handleScheduledChange(e.target.value)}
            />
          </Field>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-semibold text-silver">
                Son Tarihler ({deadlinesAuto ? 'Otomatik (-3g / -1g)' : 'Elle Ayarlandı'})
              </span>
              {!deadlinesAuto && (
                <button
                  type="button"
                  onClick={resetDeadlinesToAuto}
                  className="cursor-pointer font-semibold text-neon hover:underline"
                >
                  Otomatiğe Sıfırla (-3g / -1g)
                </button>
              )}
            </div>
            <div className={cn('grid gap-3', !newNoConfirm && 'sm:grid-cols-2')}>
              <Field label="İmza Kapanış (TR)">
                <input
                  type="datetime-local"
                  required
                  className={inputClass}
                  value={newSignupDeadline}
                  onChange={(e) => {
                    setDeadlinesAuto(false)
                    setNewSignupDeadline(e.target.value)
                  }}
                />
              </Field>
              {!newNoConfirm && (
                <Field label="Konfirmasyon Kapanış (TR)">
                  <input
                    type="datetime-local"
                    required
                    className={inputClass}
                    value={newConfirmDeadline}
                    onChange={(e) => {
                      setDeadlinesAuto(false)
                      setNewConfirmDeadline(e.target.value)
                    }}
                  />
                </Field>
              )}
            </div>
          </div>

          {createDateValidationError && (
            <div className="flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-rose-400" />
              <span>{createDateValidationError}</span>
            </div>
          )}

          <Field label="İçerik / Officer Notu (Opsiyonel)">
            <textarea
              rows={3}
              maxLength={600}
              className={cn(inputClass, 'min-h-[78px] resize-y py-2')}
              placeholder="Örn: Onyxia Cloak zorunlu, 20:45 summon hazır. Flask & Buff Food eksiksiz gelin."
              value={newNotes}
              onChange={(e) => setNewNotes(e.target.value)}
            />
          </Field>

          <div className="flex justify-end gap-2 pt-2">
            <GhostButton type="button" onClick={() => setCreateOpen(false)}>
              İptal
            </GhostButton>
            <GoldButton type="submit" disabled={busy || Boolean(createDateValidationError)}>
              <CalendarPlus className="size-4" />
              Takvimi Aç
            </GoldButton>
          </div>
        </form>
      </Modal>

      {/* Edit Event Modal */}
      <Modal
        open={Boolean(editModalEvent)}
        onClose={() => setEditModalEvent(null)}
        title="Raid / Etkinlik Bilgilerini Düzenle"
        description={
          editModalEvent?.status === 'ARCHIVED'
            ? 'Arşivlenmiş etkinlikte yalnızca başlık ve içerik notunu güncelleyebilirsiniz.'
            : 'Etkinliğin adını, türünü, tarih-saatini, son tarihlerini ve içerik açıklamasını güncelleyin.'
        }
      >
        <form onSubmit={handleUpdateEvent} className="space-y-4">
          <Field label="Etkinlik / Raid Adı">
            <input
              type="text"
              required
              maxLength={90}
              className={inputClass}
              placeholder="Raid veya etkinlik adını girin..."
              value={editRaidName}
              onChange={(e) => setEditRaidName(e.target.value)}
            />
          </Field>

          {editModalEvent?.status !== 'ARCHIVED' && (
            <>
              <Field label="Raid / Etkinlik Türü">
                <select
                  className={inputClass}
                  value={editRaidId}
                  onChange={(e) => {
                    const nextId = e.target.value
                    setEditRaidId(nextId)
                    const nextDef = resolveCatalogEntry(nextId)
                    if (nextDef) setEditSize(nextDef.size)
                    setEditAllowBelow60(defaultAllowBelow60ForRaid(nextId))
                  }}
                >
                  <EventTypeOptions />
                </select>
              </Field>

              <EventOptionsFields
                raidId={editRaidId}
                size={editSize}
                onChangeSize={setEditSize}
                allowBelow60={editAllowBelow60}
                onChangeAllowBelow60={setEditAllowBelow60}
                noPoints={editNoPoints}
                onChangeNoPoints={setEditNoPoints}
                noConfirm={editNoConfirm}
                onChangeNoConfirm={setEditNoConfirm}
              />

              <Field
                label="Raid Tarih ve Saati (TR · UTC+3)"
                hint={
                  editDeadlinesAuto
                    ? 'Otomatik mod: Başlangıç değiştiğinde imza (-3g) ve konfirmasyon (-1g) otomatik kaydırılır.'
                    : 'Mevcut son tarihler korunur; isterseniz alttan elle güncelleyebilir veya otomatiğe sıfırlayabilirsiniz.'
                }
              >
                <input
                  type="datetime-local"
                  required
                  className={inputClass}
                  value={editScheduledAt}
                  onChange={(e) => handleEditScheduledChange(e.target.value)}
                />
              </Field>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-semibold text-silver">
                    Son Tarihler ({editDeadlinesAuto ? 'Otomatik (-3g / -1g)' : 'Elle / Mevcut'})
                  </span>
                  <button
                    type="button"
                    onClick={resetEditDeadlinesToAuto}
                    className="cursor-pointer font-semibold text-neon hover:underline"
                  >
                    Otomatiğe Sıfırla (-3g / -1g)
                  </button>
                </div>
                <div className={cn('grid gap-3', !editNoConfirm && 'sm:grid-cols-2')}>
                  <Field label="İmza Kapanış (TR)">
                    <input
                      type="datetime-local"
                      required
                      className={inputClass}
                      value={editSignupDeadline}
                      onChange={(e) => {
                        setEditDeadlinesAuto(false)
                        setEditSignupDeadline(e.target.value)
                      }}
                    />
                  </Field>
                  {!editNoConfirm && (
                    <Field label="Konfirmasyon Kapanış (TR)">
                      <input
                        type="datetime-local"
                        required
                        className={inputClass}
                        value={editConfirmDeadline}
                        onChange={(e) => {
                          setEditDeadlinesAuto(false)
                          setEditConfirmDeadline(e.target.value)
                        }}
                      />
                    </Field>
                  )}
                </div>
              </div>
            </>
          )}

          {editValidationError && (
            <div className="flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
              <AlertTriangle className="mt-0.5 size-4 shrink-0 text-rose-400" />
              <span>{editValidationError}</span>
            </div>
          )}

          <Field label="İçerik / Açıklama / Officer Notu">
            <textarea
              rows={4}
              maxLength={600}
              className={cn(inputClass, 'min-h-[96px] resize-y py-2')}
              placeholder="Etkinlik detayları, gerekli consumable/attunement notları veya duyuru metni..."
              value={editNotes}
              onChange={(e) => setEditNotes(e.target.value)}
            />
          </Field>

          <div className="flex justify-end gap-2 pt-2">
            <GhostButton type="button" onClick={() => setEditModalEvent(null)}>
              İptal
            </GhostButton>
            <GoldButton type="submit" disabled={busy || Boolean(editValidationError)}>
              <Check className="size-4" />
              Değişiklikleri Kaydet
            </GoldButton>
          </div>
        </form>
      </Modal>

      {/* Confirm + Prep Checklist Modal */}
      <Modal
        open={Boolean(confirmModalEvent)}
        onClose={() => setConfirmModalEvent(null)}
        title="Katılım Konfirmasyonu & Hazırlık Kontrolü"
        description={
          confirmModalEvent
            ? `${confirmModalEvent.raidName} (${formatTrDateTime(confirmModalEvent.scheduledAt)}) için katılımınızı teyit edin (+${rules.confirm} puan).`
            : undefined
        }
      >
        <div className="space-y-3">
          {(() => {
            const myConfirmEntry = confirmModalEvent?.signups.find(
              (s) => user?.username && s.username.toLowerCase() === user.username.toLowerCase(),
            )
            if (!myConfirmEntry?.isOffSpec) return null
            return (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-400/80 bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-[#091626] p-3 text-xs text-amber-100 shadow-[0_0_20px_rgba(251,191,36,0.22)]">
                <OffSpecWarningLight size="md" title="Off-Spec ile raide dahil edildin!" />
                <div className="min-w-0">
                  <p className="font-bold tracking-wide text-amber-200 uppercase">
                    Off-Spec Uyarısı — {myConfirmEntry.spec} ({ROLE_META[myConfirmEntry.role].label})
                  </p>
                  <p className="mt-0.5 leading-relaxed text-amber-100/90">
                    Yetkililer bu raide <strong>Off-Spec</strong>&apos;in ile dahil edilmeni istedi
                    {myConfirmEntry.mainSpec ? ` (Ana Spec: ${myConfirmEntry.mainSpec})` : ''}. Hazırlıklarını ve
                    consumable&apos;larını <strong>{myConfirmEntry.spec}</strong> için yapmayı unutma!
                  </p>
                </div>
              </div>
            )
          })()}
          {(
            [
              ['onTime15m', 'Raid saatinden 15 dakika önce (20:45) raid alanında hazır olacağım.'],
              ['fullConsumables', 'Full Consumables (Flask, Elixir, Potions, Buff Food) eksiksiz getireceğim.'],
              ['fullRepair', 'Ekipmanım %100 Repair durumunda olacak.'],
              ['fullSpells', 'Tüm sınıf yeteneklerim (Full Class Spells Trained) güncel.'],
              ['bossTactics', 'Boss taktiklerini biliyorum.'],
            ] as const
          ).map(([key, label]) => (
            <label
              key={key}
              className="flex cursor-pointer items-start gap-3 rounded-lg border border-border/70 bg-[#071422] p-3 text-xs text-foreground hover:border-neon/40"
            >
              <input
                type="checkbox"
                checked={Boolean(prepChecklist[key])}
                onChange={(e) => setPrepChecklist((prev) => ({ ...prev, [key]: e.target.checked }))}
                className="mt-0.5 size-4 accent-[#00f2fe]"
              />
              <span>{label}</span>
            </label>
          ))}
          <div className="flex justify-end gap-2 pt-3">
            <GhostButton type="button" onClick={() => setConfirmModalEvent(null)}>
              Vazgeç
            </GhostButton>
            <GoldButton type="button" disabled={busy} onClick={() => void handleConfirmSubmit()}>
              <CheckCircle2 className="size-4" />
              Katılımımı Teyit Et (+{rules.confirm} puan)
            </GoldButton>
          </div>
        </div>
      </Modal>

      {/* Excused Decline Modal */}
      <Modal
        open={Boolean(declineModalEvent)}
        onClose={() => setDeclineModalEvent(null)}
        title="Mazeretli İptal Bildirimi"
        description="Konfirmasyon süresi bitmeden mazeret bildirirseniz ceza puanı (0p) uygulanmaz; yerinize yedek planlanır."
      >
        <div className="space-y-4">
          <Field label="Mazeret / Açıklama">
            <input
              type="text"
              className={inputClass}
              placeholder="Örn: İş/seyahat sebebiyle bu hafta katılamayacağım."
              value={declineReason}
              onChange={(e) => setDeclineReason(e.target.value)}
            />
          </Field>
          <div className="flex justify-end gap-2">
            <GhostButton type="button" onClick={() => setDeclineModalEvent(null)}>
              Vazgeç
            </GhostButton>
            <GoldButton type="button" disabled={busy} onClick={() => void handleDeclineSubmit()}>
              İptal Bildir
            </GoldButton>
          </div>
        </div>
      </Modal>

      {/* Finalize & Archive Modal */}
      <Modal
        open={Boolean(archiveModalEvent)}
        onClose={() => setArchiveModalEvent(null)}
        title={
          archiveModalEvent?.noPoints
            ? 'Etkinliği Tamamla & Arşivle'
            : 'Etkinliği Tamamla, Puanları İşle & Arşivle'
        }
        description={
          archiveModalEvent?.noPoints
            ? 'Onayladığınızda bu etkinlik arşive taşınır (puansız etkinlik — Devam Takibine puan eklenmez).'
            : 'Onayladığınızda bu etkinlik arşive taşınır, işaretlenen tüm katılımcı ve bench puanları Devam Takibine kalıcı olarak eklenir.'
        }
      >
        <div className="space-y-4">
          {archiveModalEvent && !isSpecialGuildEvent(archiveModalEvent.raidId) && (
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-gold/30 bg-gold/5 p-3 text-xs text-foreground">
              <input
                type="checkbox"
                checked={openNextWeekOnArchive}
                onChange={(e) => setOpenNextWeekOnArchive(e.target.checked)}
                className="mt-0.5 size-4 accent-[#d4af37]"
              />
              <span>
                <strong className="text-gold">Bir sonraki haftanın (+7 gün) raidini hemen aç</strong>
                <span className="mt-0.5 block text-muted-foreground">
                  Aynı raid, aynı saat ve yeni geri sayımlarla bir sonraki haftanın imza havuzu otomatik oluşturulur.
                </span>
              </span>
            </label>
          )}
          <div className="flex justify-end gap-2">
            <GhostButton type="button" onClick={() => setArchiveModalEvent(null)}>
              İptal
            </GhostButton>
            <GoldButton type="button" disabled={busy} onClick={() => void handleFinalizeArchive()}>
              <Archive className="size-4" />
              Arşivle ve Puanları Dağıt
            </GoldButton>
          </div>
        </div>
      </Modal>

      {/* Officer Force-Add Non-Signed-Up Members Modal */}
      {(() => {
        const liveAddEvent = addMemberModalEvent
          ? rs.events.find((e) => e.id === addMemberModalEvent.id) || addMemberModalEvent
          : null
        const isAddMeeting = liveAddEvent ? eventAllowsBelow60(liveAddEvent) : false
        const signedLowerSet = new Set((liveAddEvent?.signups || []).map((s) => s.username.toLowerCase()))
        const allUnsigned = liveAddEvent
          ? guildMembers.filter((m) => !signedLowerSet.has(m.username.toLowerCase()))
          : []
        const q = manualAddQuery.trim().toLowerCase()
        const filteredUnsigned = allUnsigned
          .filter((m) => {
            if (!isAddMeeting && !manualAddIncludeBelow60 && m.level < 60) return false
            if (manualAddRole !== 'ALL' && m.role !== manualAddRole && m.offRole !== manualAddRole) {
              return false
            }
            if (q) {
              const hay = `${m.characterName} ${m.username} ${m.wowClass} ${m.spec} ${m.offSpec || ''}`.toLowerCase()
              if (!hay.includes(q)) return false
            }
            return true
          })
          .sort((a, b) => {
            const pDiff = (pointsByUser.get(b.username.toLowerCase()) ?? 0) - (pointsByUser.get(a.username.toLowerCase()) ?? 0)
            if (pDiff !== 0) return pDiff
            return a.characterName.localeCompare(b.characterName, 'tr')
          })

        const handleForceAdd = async (
          member: (typeof guildMembers)[number],
          assignment: string,
        ) => {
          if (!liveAddEvent) return
          const useOffSpec = Boolean(manualAddOffSpecMap[member.username.toLowerCase()] && member.offSpec)
          const groupLabel =
            assignment === 'POOL'
              ? 'İmza Havuzu'
              : assignment === 'BENCH'
                ? 'Yedek (Bench)'
                : liveAddEvent.rosters.find((r) => r.id === assignment)?.name || 'Kadro'
          const ok = await runAction(
            {
              action: 'officer_add_signup',
              eventId: liveAddEvent.id,
              username: member.username,
              assignment,
              useOffSpec,
              confirmStatus: manualAddConfirmStatus,
              notifyMember: manualAddNotify,
            },
            `${member.characterName}${useOffSpec ? ` (Off-Spec: ${member.offSpec})` : ''} → ${groupLabel} eklendi (İmza puanı: 0p).`,
          )
          if (ok && typeof window !== 'undefined') {
            window.dispatchEvent(new CustomEvent('turx:messages-updated'))
          }
        }

        return (
          <Modal
            open={Boolean(liveAddEvent)}
            onClose={() => setAddMemberModalEvent(null)}
            title="İmza Atmayan Üyeleri Zorla Ekle"
            description={
              liveAddEvent
                ? `${liveAddEvent.raidName} (${formatTrShortDateTime(liveAddEvent.scheduledAt)}) — Henüz imza atmamış ${allUnsigned.length} üye. Tek tıkla doğrudan Havuz, Takım veya Bench'e ekleyebilirsin.`
                : undefined
            }
            className="max-w-3xl"
          >
            {liveAddEvent && (
              <div className="space-y-3.5">
                {/* Search + Role Filter Row */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative min-w-[200px] flex-1">
                    <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-muted-foreground" />
                    <input
                      type="text"
                      value={manualAddQuery}
                      onChange={(e) => setManualAddQuery(e.target.value)}
                      placeholder="Karakter, oyuncu, sınıf veya spec ara..."
                      className={cn(inputClass, 'h-9 py-1.5 pl-8 text-xs')}
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-1">
                    {(['ALL', ...ROLE_ORDER] as const).map((rk) => (
                      <button
                        key={rk}
                        type="button"
                        onClick={() => setManualAddRole(rk)}
                        className={cn(
                          'cursor-pointer rounded-md border px-2 py-1 text-[11px] font-semibold transition',
                          manualAddRole === rk
                            ? 'border-neon/60 bg-neon/15 text-neon'
                            : 'border-border/70 bg-[#071422] text-muted-foreground hover:text-foreground',
                        )}
                      >
                        {rk === 'ALL' ? 'Tümü' : ROLE_META[rk].label.split(' ')[0]}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Add Options Bar */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 rounded-xl border border-border/70 bg-[#071422]/90 px-3 py-2.5 text-[11px]">
                  <div className="flex items-center gap-1.5">
                    <span className="font-semibold text-muted-foreground">Durum:</span>
                    <button
                      type="button"
                      onClick={() => setManualAddConfirmStatus('PENDING')}
                      className={cn(
                        'cursor-pointer rounded border px-2 py-0.5 text-[10px] font-semibold transition',
                        manualAddConfirmStatus === 'PENDING'
                          ? 'border-amber-400/70 bg-amber-500/15 text-amber-200'
                          : 'border-border/60 text-muted-foreground hover:text-foreground',
                      )}
                    >
                      Konfirme Beklesin
                    </button>
                    <button
                      type="button"
                      onClick={() => setManualAddConfirmStatus('CONFIRMED')}
                      className={cn(
                        'cursor-pointer rounded border px-2 py-0.5 text-[10px] font-semibold transition',
                        manualAddConfirmStatus === 'CONFIRMED'
                          ? 'border-emerald-400/70 bg-emerald-500/15 text-emerald-200'
                          : 'border-border/60 text-muted-foreground hover:text-foreground',
                      )}
                    >
                      Doğrudan Onaylı
                    </button>
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-1.5 text-silver">
                    <input
                      type="checkbox"
                      checked={manualAddNotify}
                      onChange={(e) => setManualAddNotify(e.target.checked)}
                      className="size-3.5 accent-[#00f2fe]"
                    />
                    <Bell className="size-3 text-neon" />
                    <span>Bildirim gönder</span>
                  </label>

                  <span
                    className="inline-flex items-center gap-1 rounded-md border border-amber-500/35 bg-amber-500/10 px-2 py-0.5 text-[10px] font-semibold text-amber-200"
                    title="Bu ekrandan eklenen oyuncular imza atmadığı için imza puanı (+1p) almaz; yalnızca konfirme ve raid katılım puanı işlenir."
                  >
                    İmza Puanı: 0p (Otomatik Kapalı)
                  </span>

                  {!isAddMeeting && (
                    <label className="inline-flex cursor-pointer items-center gap-1.5 text-silver">
                      <input
                        type="checkbox"
                        checked={manualAddIncludeBelow60}
                        onChange={(e) => setManualAddIncludeBelow60(e.target.checked)}
                        className="size-3.5 accent-[#fbbf24]"
                      />
                      <span>Lv60 altını göster</span>
                    </label>
                  )}
                </div>

                {/* Scrollable Non-Signed-Up Member List */}
                <div className="max-h-[52vh] space-y-2 overflow-y-auto pr-1">
                  {filteredUnsigned.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-border/70 py-8 text-center text-xs text-muted-foreground">
                      {allUnsigned.length === 0
                        ? 'Tüm kayıtlı guild üyeleri bu etkinliğe zaten eklenmiş!'
                        : 'Filtreye uygun imza atmamış üye bulunamadı. (Lv60 altı üyeler için yukarıdaki seçeneği açabilirsin.)'}
                    </div>
                  ) : (
                    filteredUnsigned.map((m) => {
                      const rk = rankByUser.get(m.username.toLowerCase())
                      const pts = pointsByUser.get(m.username.toLowerCase()) ?? 0
                      const conflicts = getSameWeekConflicts(liveAddEvent, rs.events, m.username)
                      const osSelected = Boolean(manualAddOffSpecMap[m.username.toLowerCase()] && m.offSpec)
                      return (
                        <div
                          key={m.username}
                          className={cn(
                            'flex flex-col gap-2 rounded-lg border px-3 py-2.5 text-xs transition sm:flex-row sm:items-center sm:justify-between',
                            osSelected
                              ? 'border-amber-400/75 bg-amber-500/[0.08]'
                              : 'border-border/70 bg-[#071422]',
                          )}
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-1.5">
                              {osSelected && <OffSpecWarningLight title={`Off-Spec (${m.offSpec}) ile eklenecek`} />}
                              <span
                                className="truncate font-bold"
                                style={{ color: CLASS_COLORS[m.wowClass] || '#fff' }}
                              >
                                {m.characterName}
                              </span>
                              {rk && (
                                <RankPill label={rk.label} color={rk.color} armoryRankId={rk.armoryRankId} />
                              )}
                              <PointsPill points={pts} />
                              {m.level < 60 && (
                                <span className="rounded border border-amber-400/50 bg-amber-500/15 px-1.5 py-0.2 text-[10px] font-bold text-amber-300">
                                  Lv{m.level || '?'}
                                </span>
                              )}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <span
                                className={cn(
                                  'inline-flex items-center rounded-md border px-1.5 py-0.5 text-[10px]',
                                  osSelected
                                    ? 'border-border/35 text-muted-foreground/55 line-through'
                                    : cn('font-semibold', ACTIVE_MAIN_SPEC_CHIP[m.role]),
                                )}
                              >
                                {m.spec} · {ROLE_META[m.role].label.split(' ')[0]}
                              </span>
                              {m.offSpec && m.offRole && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setManualAddOffSpecMap((prev) => ({
                                      ...prev,
                                      [m.username.toLowerCase()]: !prev[m.username.toLowerCase()],
                                    }))
                                  }
                                  title={
                                    osSelected
                                      ? `Off-Spec (${m.offSpec}) seçili — Ana Spec'e dönmek için tıkla`
                                      : `Bu oyuncuyu Off-Spec (${m.offSpec}) olarak eklemek için tıkla`
                                  }
                                  className={cn(
                                    'inline-flex cursor-pointer items-center gap-1 rounded-md border px-1.5 py-0.5 text-[10px] transition',
                                    osSelected
                                      ? 'border-amber-400/80 bg-amber-500/20 font-bold text-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.3)]'
                                      : 'border-border/45 text-muted-foreground/75 hover:border-amber-400/65 hover:bg-amber-500/10 hover:text-amber-200',
                                  )}
                                >
                                  {osSelected && <OffSpecWarningLight />}
                                  <span>
                                    OS: {m.offSpec} · {ROLE_META[m.offRole].label.split(' ')[0]}
                                  </span>
                                </button>
                              )}
                              {conflicts.length > 0 && (
                                <span
                                  title="Çarşamba 03:00 TR reset haftası içinde aynı raidde başka kaydı var"
                                  className="inline-flex items-center gap-1 text-[10px] text-amber-300"
                                >
                                  <AlertTriangle className="size-3 shrink-0" />
                                  Aynı hafta ({conflicts[0].raidLabel}):{' '}
                                  {conflicts.map((c) => `${c.dayLabel} (${c.assignmentLabel})`).join(', ')}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* 1-Click Direct Add Buttons */}
                          <div className="flex shrink-0 flex-wrap items-center gap-1">
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void handleForceAdd(m, 'POOL')}
                              className="cursor-pointer rounded-md border border-neon/40 bg-neon/10 px-2 py-1 text-[10px] font-semibold text-neon transition hover:bg-neon/20 disabled:opacity-50"
                            >
                              + Havuz
                            </button>
                            {liveAddEvent.rosters.map((r, idx) => (
                              <button
                                key={r.id}
                                type="button"
                                disabled={busy}
                                onClick={() => void handleForceAdd(m, r.id)}
                                title={`${r.name} takımına ekle`}
                                className="cursor-pointer rounded-md border border-gold/45 bg-gold/15 px-2 py-1 text-[10px] font-bold text-gold transition hover:bg-gold/25 disabled:opacity-50"
                              >
                                + {liveAddEvent.rosters.length === 1 ? 'Kadro' : shortRosterLabel(r.name, idx)}
                              </button>
                            ))}
                            <button
                              type="button"
                              disabled={busy}
                              onClick={() => void handleForceAdd(m, 'BENCH')}
                              className="cursor-pointer rounded-md border border-cyan-400/45 bg-cyan-500/10 px-2 py-1 text-[10px] font-semibold text-cyan-200 transition hover:bg-cyan-500/20 disabled:opacity-50"
                            >
                              + Bench
                            </button>
                          </div>
                        </div>
                      )
                    })
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-border/60 pt-3">
                  <span className="text-[11px] text-muted-foreground">
                    Gösterilen: <strong className="text-silver">{filteredUnsigned.length}</strong> / {allUnsigned.length} imza atmayan üye
                  </span>
                  <GhostButton type="button" onClick={() => setAddMemberModalEvent(null)}>
                    Kapat
                  </GhostButton>
                </div>
              </div>
            )}
          </Modal>
        )
      })()}

      {/* Officer/GM One-Off PUG Lookup & Bench Add Modal */}
      {(() => {
        const livePugEvent = pugModalEvent
          ? rs.events.find((e) => e.id === pugModalEvent.id) || pugModalEvent
          : null

        const requestPug = async (opts: { previewOnly: boolean; specOverride?: string }) => {
          if (!livePugEvent) return
          let first = pugFirstName.trim()
          let last = pugLastName.trim()
          if (first && !last && /\s+/.test(first)) {
            const parts = first.split(/\s+/).filter(Boolean)
            if (parts.length >= 2) {
              first = parts[0]
              last = parts.slice(1).join(' ')
              setPugFirstName(first)
              setPugLastName(last)
            }
          }
          if (!first || !last) {
            setPugError('Lütfen karakterin İsim ve Soyisim bilgisini girin.')
            return
          }

          setPugBusy(true)
          setPugError(null)
          try {
            const res = await fetch('/api/raid-system', {
              method: 'POST',
              credentials: 'same-origin',
              headers: authHeaders({ 'Content-Type': 'application/json' }),
              body: JSON.stringify({
                action: 'officer_add_pug',
                eventId: livePugEvent.id,
                firstName: first,
                lastName: last,
                specOverride: (opts.specOverride ?? pugSpecOverride) || undefined,
                previewOnly: opts.previewOnly,
              }),
            })
            const json = (await res.json().catch(() => ({}))) as {
              ok?: boolean
              error?: string
              preview?: PugPreviewData
              pug?: PugPreviewData
            }
            if (!res.ok) {
              throw new Error(json.error || 'WoW Armory sorgusu başarısız oldu.')
            }
            if (opts.previewOnly && json.preview) {
              setPugPreview(json.preview)
              setPugSpecOverride(json.preview.spec)
              return
            }
            await refresh(true)
            const added = json.pug
            const epScore = added?.readinessBadge.normalizedEp ?? added?.readinessBadge.epScore
            toast({
              title: 'PUG Bench’e Eklendi',
              description: added
                ? `${added.characterName} (${added.spec}${typeof epScore === 'number' ? ` · ${epScore} Puan` : ''}) tek seferlik Bench'e eklendi.`
                : 'Misafir oyuncu Bench listesine eklendi.',
            })
            setPugModalEvent(null)
          } catch (err) {
            setPugError(err instanceof Error ? err.message : 'İşlem başarısız oldu.')
          } finally {
            setPugBusy(false)
          }
        }

        return (
          <Modal
            open={Boolean(livePugEvent)}
            onClose={() => {
              if (!pugBusy) setPugModalEvent(null)
            }}
            title="PUG Ekle — WoW Armory Tarama"
            description={
              livePugEvent
                ? `${livePugEvent.raidName} (${formatTrShortDateTime(livePugEvent.scheduledAt)}) — Yalnızca bu raid için geçici misafir oyuncu çeker, ekipmanını 0–1.000 sistemine göre puanlar ve Bench'e ekler. Devam puanına etkisi yoktur.`
                : undefined
            }
          >
            {livePugEvent && (
              <form
                onSubmit={(e) => {
                  e.preventDefault()
                  void requestPug({ previewOnly: false })
                }}
                className="space-y-4"
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  <Field label="Karakter İsim">
                    <input
                      type="text"
                      required
                      disabled={pugBusy}
                      value={pugFirstName}
                      onChange={(e) => {
                        setPugFirstName(e.target.value)
                        setPugError(null)
                      }}
                      placeholder="Örn: Thrall"
                      className={inputClass}
                    />
                  </Field>
                  <Field label="Karakter Soyisim">
                    <input
                      type="text"
                      required
                      disabled={pugBusy}
                      value={pugLastName}
                      onChange={(e) => {
                        setPugLastName(e.target.value)
                        setPugError(null)
                      }}
                      placeholder="Örn: Hellscream"
                      className={inputClass}
                    />
                  </Field>
                </div>

                {pugError && (
                  <div className="flex items-start gap-2 rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-200">
                    <AlertTriangle className="mt-0.5 size-4 shrink-0 text-rose-400" />
                    <span>{pugError}</span>
                  </div>
                )}

                {pugPreview && (
                  <div className="space-y-3 rounded-xl border border-fuchsia-400/40 bg-fuchsia-500/[0.06] p-3.5 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="text-sm font-bold"
                          style={{ color: CLASS_COLORS[pugPreview.wowClass] || '#fff' }}
                        >
                          {pugPreview.characterName}
                        </span>
                        <Badge className="border-fuchsia-400/50 bg-fuchsia-500/15 text-[10px] font-bold text-fuchsia-200">
                          PUG
                        </Badge>
                        <span className="text-[11px] text-silver">
                          Lv{pugPreview.level} {pugPreview.wowClass}
                        </span>
                        {pugPreview.guildName && (
                          <span className="text-[11px] text-muted-foreground">
                            &lt;{pugPreview.guildName}&gt;
                          </span>
                        )}
                      </div>
                      <a
                        href={pugPreview.armoryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-[11px] text-fuchsia-300 hover:underline"
                      >
                        Armory <ExternalLink className="size-3" />
                      </a>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="text-[11px] text-muted-foreground">Puanlanacak Spec:</span>
                        <select
                          disabled={pugBusy}
                          value={pugSpecOverride || pugPreview.spec}
                          onChange={(e) => {
                            const nextSpec = e.target.value
                            setPugSpecOverride(nextSpec)
                            void requestPug({ previewOnly: true, specOverride: nextSpec })
                          }}
                          className="rounded-md border border-border/80 bg-[#071422] px-2 py-1 text-xs font-semibold text-foreground focus:border-fuchsia-400 focus:outline-none"
                        >
                          {pugPreview.availableSpecs.map((sp) => (
                            <option key={sp} value={sp}>
                              {sp}
                            </option>
                          ))}
                        </select>
                      </div>
                      <ReadinessEpPill
                        badge={pugPreview.readinessBadge}
                        signupSpec={pugPreview.spec}
                      />
                    </div>

                    {pugPreview.readinessBadge.scoreBreakdown && (
                      <div className="grid grid-cols-3 gap-2 rounded-lg border border-border/50 bg-[#071422]/85 p-2 text-center font-mono text-[11px]">
                        <div>
                          <span className="block text-[10px] text-muted-foreground">Ekipman</span>
                          <strong className="text-gold">
                            {pugPreview.readinessBadge.scoreBreakdown.gearScore}/
                            {pugPreview.readinessBadge.scoreBreakdown.gearMax}
                          </strong>
                        </div>
                        <div className="border-x border-border/40">
                          <span className="block text-[10px] text-muted-foreground">Cap / Rol</span>
                          <strong className="text-cyan-300">
                            {pugPreview.readinessBadge.scoreBreakdown.capScore}/
                            {pugPreview.readinessBadge.scoreBreakdown.capMax}
                          </strong>
                        </div>
                        <div>
                          <span className="block text-[10px] text-muted-foreground">Enchant</span>
                          <strong className="text-purple-300">
                            {pugPreview.readinessBadge.scoreBreakdown.enchantScore}/
                            {pugPreview.readinessBadge.scoreBreakdown.enchantMax}
                          </strong>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div className="rounded-lg border border-border/60 bg-[#071422]/80 px-3 py-2 text-[11px] text-muted-foreground">
                  PUG oyuncular yalnızca bu raid kadro görünümünde yer alır;{' '}
                  <strong className="text-silver">Devam Takibi, Puanlama ve Guild Hazırlık</strong> listelerine eklenmez. İlk olarak{' '}
                  <strong className="text-cyan-300">Bench</strong> bölümüne eklenir ve oradan takımlara taşınabilir.
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-1">
                  <GhostButton
                    type="button"
                    disabled={pugBusy}
                    onClick={() => setPugModalEvent(null)}
                  >
                    İptal
                  </GhostButton>
                  <GhostButton
                    type="button"
                    disabled={pugBusy}
                    onClick={() => void requestPug({ previewOnly: true })}
                  >
                    <Search className="size-3.5" />
                    {pugBusy ? 'Taranıyor...' : 'Armory Önizle'}
                  </GhostButton>
                  <GoldButton type="submit" disabled={pugBusy}>
                    <Sparkles className="size-3.5" />
                    {pugBusy
                      ? 'Armory Taranıyor...'
                      : pugPreview
                        ? "Bench'e Ekle"
                        : "Armory'den Çek & Bench'e Ekle"}
                  </GoldButton>
                </div>
              </form>
            )}
          </Modal>
        )
      })()}
    </div>
  )
}

type ArchivedScoreDraft = {
  flags: AttendanceFlags
  confirmStatus: ConfirmStatus
  noSignupPoint: boolean
}

type ArchivedScoreUpdate = {
  signupId: string
  flags: AttendanceFlags
  outcome: AttendanceOutcome
  confirmStatus: ConfirmStatus
  noSignupPoint: boolean
}

function getSavedScoreDraft(s: RaidEventSignup): ArchivedScoreDraft {
  return {
    flags: resolveAttendanceFlags(s),
    confirmStatus: s.confirmStatus,
    noSignupPoint: Boolean(s.noSignupPoint),
  }
}

function isSameScoreDraft(a: ArchivedScoreDraft, b: ArchivedScoreDraft): boolean {
  return (
    a.confirmStatus === b.confirmStatus &&
    a.noSignupPoint === b.noSignupPoint &&
    Boolean(a.flags.attended) === Boolean(b.flags.attended) &&
    Boolean(a.flags.benchReady) === Boolean(b.flags.benchReady) &&
    Boolean(a.flags.late) === Boolean(b.flags.late) &&
    Boolean(a.flags.missingPrep) === Boolean(b.flags.missingPrep) &&
    Boolean(a.flags.excused) === Boolean(b.flags.excused) &&
    Boolean(a.flags.noShow) === Boolean(b.flags.noShow)
  )
}

function ArchivedEventPanel({
  event,
  rules,
  pointsByUser,
  rankByUser,
  canEdit = false,
  busy = false,
  onEditEvent,
  onSaveArchivedScores,
}: {
  event: RaidEvent
  rules: PointRules
  pointsByUser: Map<string, number>
  rankByUser: Map<string, RankMeta>
  canEdit?: boolean
  busy?: boolean
  onEditEvent?: () => void
  onSaveArchivedScores?: (updates: ArchivedScoreUpdate[]) => Promise<boolean>
}) {
  const [editingScores, setEditingScores] = useState(false)
  const [scoreDrafts, setScoreDrafts] = useState<Record<string, ArchivedScoreDraft>>({})

  const isMeeting = isGuildMeetingEvent(event.raidId)
  const baseRaidPts = raidBasePoints(event.size, rules)

  const archiveGroups: {
    id: string
    name: string
    color: string
    scoredBy?: string
    members: RaidEventSignup[]
  }[] = [
    ...event.rosters.map((r, rIdx) => ({
      id: r.id,
      name: r.name,
      color: r.color || ROSTER_COLOR_PRESETS[rIdx % ROSTER_COLOR_PRESETS.length].hex,
      scoredBy: r.scoredBy,
      members: event.signups.filter((s) => s.assignment === r.id),
    })),
  ]

  const archivedBench = event.signups.filter((s) => s.assignment === 'BENCH')
  if (archivedBench.length > 0) {
    archiveGroups.push({
      id: 'BENCH',
      name: 'Yedek / Bench',
      color: '#22d3ee',
      scoredBy: event.benchScoredBy,
      members: archivedBench,
    })
  }
  const knownIds = new Set([...event.rosters.map((r) => r.id), 'BENCH'])
  const archivedPool = event.signups.filter((s) => !knownIds.has(s.assignment))
  if (archivedPool.length > 0) {
    archiveGroups.push({
      id: 'POOL',
      name: 'Atanmamış Havuz / İptal',
      color: '#94a3b8',
      members: archivedPool,
    })
  }

  const startEditingScores = () => {
    const initial: Record<string, ArchivedScoreDraft> = {}
    for (const s of event.signups) {
      initial[s.id] = getSavedScoreDraft(s)
    }
    setScoreDrafts(initial)
    setEditingScores(true)
  }

  const cancelEditingScores = () => {
    setEditingScores(false)
    setScoreDrafts({})
  }

  const updateRowDraft = (
    s: RaidEventSignup,
    updater: (cur: ArchivedScoreDraft) => ArchivedScoreDraft,
  ) => {
    setScoreDrafts((prev) => {
      const cur = prev[s.id] || getSavedScoreDraft(s)
      return { ...prev, [s.id]: updater(cur) }
    })
  }

  const toggleRowFlag = (s: RaidEventSignup, key: keyof AttendanceFlags) => {
    updateRowDraft(s, (cur) => {
      const activeFlags = cur.flags
      const nextVal = !activeFlags[key]
      let next: AttendanceFlags = { ...activeFlags }
      if (key === 'attended') {
        next = nextVal ? { attended: true } : {}
      } else if (key === 'benchReady') {
        next = nextVal ? { benchReady: true } : {}
      } else if (key === 'late') {
        next = nextVal
          ? { attended: true, late: true, missingPrep: Boolean(activeFlags.missingPrep) }
          : {
              attended: Boolean(activeFlags.attended || activeFlags.missingPrep),
              missingPrep: Boolean(activeFlags.missingPrep),
            }
      } else if (key === 'missingPrep') {
        next = nextVal
          ? { attended: true, late: Boolean(activeFlags.late), missingPrep: true }
          : {
              attended: Boolean(activeFlags.attended || activeFlags.late),
              late: Boolean(activeFlags.late),
            }
      } else if (key === 'excused') {
        next = nextVal ? { excused: true } : {}
      } else if (key === 'noShow') {
        next = nextVal ? { noShow: true } : {}
      }
      return { ...cur, flags: next }
    })
  }

  const changedUpdates: ArchivedScoreUpdate[] = useMemo(() => {
    if (!editingScores) return []
    const list: ArchivedScoreUpdate[] = []
    for (const s of event.signups) {
      if (s.isPug) continue
      const saved = getSavedScoreDraft(s)
      const draft = scoreDrafts[s.id]
      if (!draft || isSameScoreDraft(saved, draft)) continue
      list.push({
        signupId: s.id,
        flags: draft.flags,
        outcome: deriveOutcomeFromFlags(draft.flags),
        confirmStatus: draft.confirmStatus,
        noSignupPoint: draft.noSignupPoint,
      })
    }
    return list
  }, [editingScores, event.signups, scoreDrafts])

  const handleSaveScores = async () => {
    if (!onSaveArchivedScores || changedUpdates.length === 0) return
    const ok = await onSaveArchivedScores(changedUpdates)
    if (ok) {
      setEditingScores(false)
      setScoreDrafts({})
    }
  }

  const primaryItems: {
    key: keyof AttendanceFlags
    label: string
    pts: string
    activeCls: string
  }[] = [
    {
      key: 'attended',
      label: 'Katıldı',
      pts: `+${baseRaidPts}p`,
      activeCls: 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200',
    },
    {
      key: 'benchReady',
      label: 'Yedek',
      pts: `+${rules.benchReadyPoints ?? 6}p`,
      activeCls: 'border-gold/60 bg-gold/15 text-gold',
    },
    {
      key: 'excused',
      label: 'Mazeret',
      pts: '0p',
      activeCls: 'border-slate-400/60 bg-slate-500/20 text-slate-200',
    },
    {
      key: 'noShow',
      label: 'No-Show',
      pts: `${rules.noShowPenalty}p`,
      activeCls: 'border-rose-500/60 bg-rose-500/15 text-rose-200',
    },
  ]

  const penaltyItems: {
    key: keyof AttendanceFlags
    label: string
    pts: string
    activeCls: string
    accentCls: string
  }[] = [
    {
      key: 'late',
      label: 'Geç',
      pts: `${rules.latePenalty}p`,
      activeCls: 'border-amber-500/60 bg-amber-500/15 text-amber-200',
      accentCls: 'accent-amber-400',
    },
    {
      key: 'missingPrep',
      label: 'Eksik',
      pts: `${rules.missingPrepPenalty}p`,
      activeCls: 'border-orange-500/60 bg-orange-500/15 text-orange-200',
      accentCls: 'accent-orange-400',
    },
  ]

  return (
    <Panel className="border-rose-500/35 bg-gradient-to-br from-rose-950/30 via-[#081524] to-[#071220]">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-rose-500/25 pb-3">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span className="size-2.5 rounded-full bg-rose-400/80" />
            <h2 className="font-display text-xl font-bold text-rose-200">{event.raidName}</h2>
            <EventTypeHeaderBadges event={event} />
            <Badge className="border-rose-500/40 bg-rose-500/15 text-rose-300">
              <Archive className="size-3" /> Arşivlendi
            </Badge>
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            Raid Tarihi: {formatTrDateTime(event.scheduledAt)} · Arşivleyen: {event.archivedBy || '—'}
            {event.scoreEditedBy && event.scoreEditedAt && (
              <>
                {' '}
                · Son Puan Düzeltme:{' '}
                <span className="text-gold">
                  {event.scoreEditedBy} ({formatTrDateTime(event.scoreEditedAt)})
                </span>
              </>
            )}
          </p>
          {event.notes && (
            <p className="mt-1 whitespace-pre-line text-xs text-amber-200/85">Not: {event.notes}</p>
          )}
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <div className="mr-1 text-xs text-muted-foreground">
            Toplam Kayıt: <strong className="text-foreground">{event.signups.length}</strong> · Grup Sayısı:{' '}
            <strong className="text-foreground">{event.rosters.length}</strong>
          </div>
          {canEdit && onSaveArchivedScores && !editingScores && !event.noPoints && (
            <GoldButton
              type="button"
              disabled={busy}
              onClick={startEditingScores}
              className="px-3 py-1.5 text-xs"
            >
              <Pencil className="size-3.5" />
              Puanlamayı Düzenle
            </GoldButton>
          )}
          {canEdit && onEditEvent && !editingScores && (
            <GhostButton type="button" disabled={busy} onClick={onEditEvent} className="px-3 py-1.5 text-xs">
              <Pencil className="size-3.5" />
              Başlık / Not
            </GhostButton>
          )}
        </div>
      </div>

      {canEdit && editingScores && (
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-gold/45 bg-gold/10 px-4 py-3">
          <div className="flex items-start gap-2.5 text-xs">
            <Shield className="mt-0.5 size-4 shrink-0 text-gold" />
            <div>
              <p className="font-semibold text-gold">
                GM Arşiv Puanlama Düzeltme Modu{' '}
                {changedUpdates.length > 0 && (
                  <span className="ml-1.5 rounded bg-gold/20 px-1.5 py-0.5 font-mono text-[11px] text-amber-200">
                    {changedUpdates.length} satır değişti
                  </span>
                )}
              </p>
              <p className="mt-0.5 text-[11px] text-silver/90">
                Katılım durumu, ceza, konfirme veya imza puanlarını güncelleyin. Aktif durum düğmesine tekrar tıklayarak oyuncuyu{' '}
                <strong className="text-foreground">Puan Dışı (0p)</strong> yapabilirsiniz. Kaydettiğinizde Devam Takibi anında güncellenir.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <GhostButton type="button" disabled={busy} onClick={cancelEditingScores} className="px-3 py-1.5 text-xs">
              <XCircle className="size-3.5" />
              Vazgeç
            </GhostButton>
            <GoldButton
              type="button"
              disabled={busy || changedUpdates.length === 0}
              onClick={() => void handleSaveScores()}
              className="px-3.5 py-1.5 text-xs"
            >
              <Check className="size-3.5" />
              {busy
                ? 'Kaydediliyor...'
                : changedUpdates.length > 0
                  ? `Değişiklikleri Kaydet (${changedUpdates.length})`
                  : 'Değişiklikleri Kaydet'}
            </GoldButton>
          </div>
        </div>
      )}

      <div className="mt-4 space-y-4">
        {archiveGroups.map((grp) => (
          <div
            key={grp.id}
            className="relative overflow-hidden rounded-xl border bg-[#071422]/85 p-3.5"
            style={{ borderColor: `${grp.color}45` }}
          >
            <div
              className="pointer-events-none absolute inset-x-0 top-0 h-0.5"
              style={{ backgroundColor: grp.color }}
            />
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2 border-b border-border/50 pb-2">
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 rounded-full"
                  style={{ backgroundColor: grp.color, boxShadow: `0 0 8px ${grp.color}` }}
                />
                <h4 className="font-display text-sm font-bold" style={{ color: grp.color }}>
                  {grp.name}
                </h4>
                <span className="text-[11px] text-muted-foreground">({grp.members.length} kişi)</span>
              </div>
              {grp.scoredBy && (
                <Badge className="border-emerald-500/30 bg-emerald-500/10 text-[10px] text-emerald-300">
                  ✓ Puanlayan: {grp.scoredBy}
                </Badge>
              )}
            </div>

            {grp.members.length === 0 ? (
              <p className="py-2 text-xs text-muted-foreground">Bu grupta kayıtlı oyuncu yok.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-border/50 text-muted-foreground uppercase">
                      <th className="py-1.5 pr-3">Karakter</th>
                      <th className="py-1.5 pr-3">{editingScores ? 'Konfirme / İmza' : 'Konfirme'}</th>
                      <th className="py-1.5 pr-3">{editingScores ? 'Katılım Durumu & Cezalar' : 'Sonuç'}</th>
                      <th className="py-1.5 pr-3 text-right">İmza/Konf.</th>
                      <th className="py-1.5 pr-3 text-right">Raid/Yedek</th>
                      <th className="py-1.5 pr-3 text-right">Ceza</th>
                      <th className="py-1.5 text-right">Net Puan</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/35">
                    {grp.members.map((s) => {
                      const savedDraft = getSavedScoreDraft(s)
                      const savedBd = s.pointsBreakdown || calculateSignupPoints(s, event.size, rules)
                      const rowDraft = editingScores ? scoreDrafts[s.id] || savedDraft : savedDraft
                      const isRowModified = editingScores && !isSameScoreDraft(savedDraft, rowDraft)
                      const effectiveSignup: RaidEventSignup = editingScores
                        ? {
                            ...s,
                            attendanceFlags: rowDraft.flags,
                            attendanceOutcome: deriveOutcomeFromFlags(rowDraft.flags),
                            confirmStatus: rowDraft.confirmStatus,
                            noSignupPoint: rowDraft.noSignupPoint,
                          }
                        : s
                      const bd = editingScores
                        ? calculateSignupPoints(effectiveSignup, event.size, rules)
                        : savedBd
                      const rk = rankByUser.get(s.username.toLowerCase())
                      const penaltiesDisabled =
                        busy ||
                        Boolean(
                          rowDraft.flags.excused ||
                            rowDraft.flags.noShow ||
                            rowDraft.flags.benchReady,
                        )
                      const isNoneSelected = deriveOutcomeFromFlags(rowDraft.flags) === 'NONE'

                      return (
                        <tr
                          key={s.id}
                          className={cn(
                            'transition hover:bg-white/[0.02]',
                            isRowModified && 'bg-gold/[0.07]',
                          )}
                        >
                          <td className="py-2 pr-3 font-semibold" style={{ color: CLASS_COLORS[s.wowClass] || '#fff' }}>
                            <span className="inline-flex flex-wrap items-center gap-1.5">
                              <span>{s.characterName}</span>
                              {s.isPug ? (
                                <PugBadge signup={s} />
                              ) : (
                                <>
                                  {rk && (
                                    <RankPill label={rk.label} color={rk.color} armoryRankId={rk.armoryRankId} />
                                  )}
                                  <PointsPill points={pointsByUser.get(s.username.toLowerCase()) ?? 0} />
                                  {isRowModified && (
                                    <span className="rounded border border-gold/45 bg-gold/15 px-1.5 py-0.5 text-[9px] font-bold tracking-wide text-gold uppercase">
                                      Değişti
                                    </span>
                                  )}
                                </>
                              )}
                            </span>
                            <span className="ml-1.5 text-[11px] font-normal text-muted-foreground">({s.spec})</span>
                          </td>
                          <td className="py-2 pr-3 text-muted-foreground">
                            {s.isPug ? (
                              <span className="text-[11px] text-fuchsia-300/90">Misafir (PUG)</span>
                            ) : editingScores ? (
                              <div className="flex flex-wrap items-center gap-1.5">
                                <select
                                  disabled={busy}
                                  value={
                                    rowDraft.confirmStatus === 'NO_CONFIRM'
                                      ? 'PENDING'
                                      : rowDraft.confirmStatus
                                  }
                                  onChange={(e) =>
                                    updateRowDraft(s, (cur) => ({
                                      ...cur,
                                      confirmStatus: e.target.value as ConfirmStatus,
                                    }))
                                  }
                                  className="rounded-md border border-border/70 bg-[#06111d] px-2 py-1 text-[11px] font-medium text-foreground focus:border-gold/60 focus:outline-none"
                                >
                                  <option value="CONFIRMED">Konfirme (+{rules.confirm}p)</option>
                                  <option value="PENDING">Konfirme Yok (0p)</option>
                                  <option value="DECLINED_EXCUSED">Mazeretli İptal</option>
                                </select>
                                <button
                                  type="button"
                                  disabled={busy}
                                  onClick={() =>
                                    updateRowDraft(s, (cur) => ({
                                      ...cur,
                                      noSignupPoint: !cur.noSignupPoint,
                                    }))
                                  }
                                  title="İmza puanını (+1p) aç veya kapat"
                                  className={cn(
                                    'cursor-pointer rounded-md border px-2 py-1 font-mono text-[10px] font-semibold transition',
                                    !rowDraft.noSignupPoint
                                      ? 'border-cyan-500/45 bg-cyan-500/15 text-cyan-200 hover:bg-cyan-500/25'
                                      : 'border-border/60 bg-[#06111d] text-muted-foreground hover:text-silver',
                                  )}
                                >
                                  {!rowDraft.noSignupPoint ? `İmza +${rules.signup}p` : 'İmza 0p'}
                                </button>
                              </div>
                            ) : (
                              <>
                                {s.confirmStatus === 'CONFIRMED'
                                  ? 'Konfirme'
                                  : s.confirmStatus === 'DECLINED_EXCUSED'
                                    ? 'Mazeretli İptal'
                                    : 'Konfirme Yok'}
                                {s.noSignupPoint && (
                                  <span
                                    className="ml-1.5 rounded border border-slate-500/40 bg-slate-500/10 px-1.5 py-0.5 font-mono text-[10px] text-slate-300"
                                    title="İmza atmadan eklendi — imza puanı 0p"
                                  >
                                    İmza 0p
                                  </span>
                                )}
                              </>
                            )}
                          </td>
                          <td className="py-2 pr-3">
                            {s.isPug ? (
                              <Badge className="border-fuchsia-500/35 bg-fuchsia-500/10 text-fuchsia-200">
                                Puan Dışı
                              </Badge>
                            ) : editingScores ? (
                              <div className="flex flex-wrap items-center gap-2">
                                <div className="inline-flex flex-wrap items-center gap-1">
                                  {primaryItems.map((item) => {
                                    const selected = Boolean(rowDraft.flags[item.key])
                                    return (
                                      <button
                                        key={item.key}
                                        type="button"
                                        disabled={busy}
                                        onClick={() => toggleRowFlag(s, item.key)}
                                        className={cn(
                                          'inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition select-none disabled:cursor-not-allowed disabled:opacity-45',
                                          selected
                                            ? item.activeCls
                                            : 'border-border/60 bg-[#071422]/80 text-muted-foreground hover:border-border hover:text-silver',
                                        )}
                                      >
                                        <span>{item.label}</span>
                                        <span className="font-mono text-[10px] opacity-80">{item.pts}</span>
                                      </button>
                                    )
                                  })}
                                </div>

                                <span className="hidden h-4 w-px bg-border/70 sm:inline-block" aria-hidden />

                                <div className="inline-flex flex-wrap items-center gap-1">
                                  {penaltyItems.map((item) => {
                                    const checked = Boolean(rowDraft.flags[item.key])
                                    return (
                                      <label
                                        key={item.key}
                                        className={cn(
                                          'inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition select-none',
                                          penaltiesDisabled && 'pointer-events-none opacity-40',
                                          checked
                                            ? item.activeCls
                                            : 'border-border/60 bg-[#071422]/80 text-muted-foreground hover:border-border hover:text-silver',
                                        )}
                                      >
                                        <input
                                          type="checkbox"
                                          disabled={penaltiesDisabled}
                                          checked={checked}
                                          onChange={() => toggleRowFlag(s, item.key)}
                                          className={cn('size-3 cursor-pointer', item.accentCls)}
                                        />
                                        <span>{item.label}</span>
                                        <span className="font-mono text-[10px] opacity-80">{item.pts}</span>
                                      </label>
                                    )
                                  })}
                                </div>

                                {isNoneSelected && (
                                  <span className="rounded border border-slate-500/40 bg-slate-500/10 px-1.5 py-0.5 text-[10px] font-semibold text-slate-300">
                                    Puan Dışı
                                  </span>
                                )}
                              </div>
                            ) : (
                              outcomeBadge(s.attendanceOutcome, s.attendanceFlags)
                            )}
                          </td>
                          <td className="py-2 pr-3 text-right font-mono text-cyan-300">+{bd.signup + bd.confirm}</td>
                          <td className="py-2 pr-3 text-right font-mono text-emerald-300">+{bd.raid}</td>
                          <td className="py-2 pr-3 text-right font-mono text-rose-400">
                            {bd.penalty < 0 ? bd.penalty : '0'}
                          </td>
                          <td className="py-2 text-right font-mono font-bold text-gold">
                            {isRowModified && savedBd.total !== bd.total && (
                              <span className="mr-1.5 text-[10px] font-normal text-muted-foreground line-through">
                                {savedBd.total > 0 ? `+${savedBd.total}` : savedBd.total}p
                              </span>
                            )}
                            <span>{bd.total > 0 ? `+${bd.total}` : bd.total}p</span>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ))}
      </div>

      {canEdit && editingScores && changedUpdates.length > 0 && (
        <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-gold/25 pt-3">
          <span className="mr-auto text-xs text-amber-200">
            <strong>{changedUpdates.length}</strong> oyuncunun puanında kaydedilmemiş değişiklik var.
          </span>
          <GhostButton type="button" disabled={busy} onClick={cancelEditingScores} className="px-3 py-1.5 text-xs">
            <XCircle className="size-3.5" />
            Vazgeç
          </GhostButton>
          <GoldButton
            type="button"
            disabled={busy}
            onClick={() => void handleSaveScores()}
            className="px-3.5 py-1.5 text-xs"
          >
            <Check className="size-3.5" />
            {busy ? 'Kaydediliyor...' : `Değişiklikleri Kaydet (${changedUpdates.length})`}
          </GoldButton>
        </div>
      )}
    </Panel>
  )
}

function EventWorkspace({
  event,
  allEvents,
  pointsByUser,
  rankByUser,
  offSpecByUser,
  readinessBadges,
  offSpecReadinessBadges,
  canOpenReadinessPage,
  onOpenReadinessPlayer,
  unsignedCount,
  isOfficer,
  busy,
  currentUsername,
  myMain,
  rules,
  onSignup,
  onRefreshArmoryLevel,
  onWithdraw,
  onOpenConfirm,
  onOpenDecline,
  onAddRoster,
  onUpdateRoster,
  onRemoveRoster,
  onAssign,
  onRemoveSignup,
  onToggleOffSpec,
  onPublishRoster,
  onSetOutcome,
  onBatchSetOutcome,
  onMarkRosterScored,
  onOpenArchive,
  onOpenAddMember,
  onOpenAddPug,
  onEditEvent,
  onDeleteEvent,
}: {
  event: RaidEvent
  allEvents: RaidEvent[]
  pointsByUser: Map<string, number>
  rankByUser: Map<string, RankMeta>
  offSpecByUser: Map<string, OffSpecMeta>
  readinessBadges: Record<string, CompactReadinessBadgeData>
  offSpecReadinessBadges: Record<string, CompactReadinessBadgeData>
  canOpenReadinessPage: boolean
  onOpenReadinessPlayer?: (slug: string) => void
  unsignedCount: number
  isOfficer: boolean
  busy: boolean
  currentUsername: string | null
  myMain: {
    username: string
    characterId: string
    characterName: string
    wowClass: WowClass
    spec: string
    role: RaidRoleType
    level: number
    guildRank: string
  } | null
  rules: PointRules
  onSignup: () => void
  onRefreshArmoryLevel: () => void
  onWithdraw: () => void
  onOpenConfirm: () => void
  onOpenDecline: () => void
  onAddRoster: () => void
  onUpdateRoster: (rosterId: string, updates: { name?: string; color?: string; description?: string }) => void
  onRemoveRoster: (rosterId: string) => void
  onAssign: (signupId: string, assignment: string) => void
  onRemoveSignup: (signup: RaidEventSignup) => void
  onToggleOffSpec: (signup: RaidEventSignup) => void
  onPublishRoster: (rosterId: string, rosterName: string, alreadyPublished: boolean) => void
  onSetOutcome: (signupId: string, flags: AttendanceFlags) => void
  onBatchSetOutcome: (updates: { signupId: string; flags: AttendanceFlags }[], successMsg: string) => void
  onMarkRosterScored: (rosterId: string, scored: boolean) => void
  onOpenArchive: () => void
  onOpenAddMember: () => void
  onOpenAddPug: () => void
  onEditEvent: () => void
  onDeleteEvent: () => void
}) {
  const [viewMode, setViewMode] = useState<'rosters' | 'postraid'>('rosters')
  const [rosterFilterId, setRosterFilterId] = useState<string>('all')
  const [editingRosterId, setEditingRosterId] = useState<string | null>(null)
  const [editRosterName, setEditRosterName] = useState('')
  const [editRosterColor, setEditRosterColor] = useState('#d4af37')
  const [editRosterDescription, setEditRosterDescription] = useState('')
  const [editFocusField, setEditFocusField] = useState<'name' | 'description'>('name')
  const [postraidGroupFilter, setPostraidGroupFilter] = useState<string>('all')
  const [collapsedPostraidGroups, setCollapsedPostraidGroups] = useState<Record<string, boolean>>({})

  const signupExpired = new Date(event.signupDeadline).getTime() <= Date.now()
  const confirmExpired = new Date(event.confirmDeadline).getTime() <= Date.now()
  const eventHasStarted = new Date(event.scheduledAt).getTime() <= Date.now()
  const isMeeting = isGuildMeetingEvent(event.raidId)
  const allowBelow60 = eventAllowsBelow60(event)
  const awardsPoints = eventAwardsPoints(event)
  const requiresConfirm = eventRequiresConfirm(event)

  const myEntry = event.signups.find(
    (s) => currentUsername && s.username.toLowerCase() === currentUsername.toLowerCase(),
  )
  const myEntryPublished = myEntry ? isSignupPublished(event, myEntry.assignment) : false
  const publishedRosterCount = event.rosters.filter((r) => isRosterPublished(event, r)).length
  const poolSignups = event.signups.filter((s) => s.assignment === 'POOL')
  const benchSignups = event.signups.filter((s) => s.assignment === 'BENCH')

  const myAssignmentLabel = !myEntry
    ? null
    : myEntry.assignment === 'POOL'
      ? 'İmza Havuzunda (Roster bekleniyor)'
      : myEntry.assignment === 'BENCH'
        ? awardsPoints
          ? `Yedek (Bench) — Hazır beklersen +${rules.benchReadyPoints ?? 6}p!`
          : 'Yedek (Bench)'
        : (() => {
            const rosterName = event.rosters.find((r) => r.id === myEntry.assignment)?.name || myEntry.assignment
            return myEntryPublished ? rosterName : `${rosterName} (Taslak — Yayın bekleniyor)`
          })()

  const baseRaidPts = raidBasePoints(event.size, rules)
  const visibleRosters =
    rosterFilterId === 'all' ? event.rosters : event.rosters.filter((r) => r.id === rosterFilterId)

  const myLevel = myMain?.level ?? 0
  const isBelowLevel60 = Boolean(!allowBelow60 && currentUsername && myLevel < 60)

  return (
    <div className="space-y-5">
      {/* Unified Selected Event Command Banner */}
      <Panel
        className={cn(
          'p-4 sm:p-5',
          eventHasStarted
            ? 'border-rose-500/40 bg-gradient-to-br from-rose-950/25 via-[#091829] to-[#071220]'
            : 'border-emerald-400/35 bg-gradient-to-br from-emerald-950/20 via-[#0b1f33] to-[#071220]',
        )}
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={cn(
                  'size-2.5 shrink-0 rounded-full',
                  eventHasStarted
                    ? 'bg-rose-400'
                    : 'bg-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.9)]',
                )}
              />
              <h2 className="font-display text-xl font-bold text-gold sm:text-2xl">{event.raidName}</h2>
              {isOfficer && (
                <button
                  type="button"
                  disabled={busy}
                  onClick={onEditEvent}
                  className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-gold/35 bg-gold/10 px-2 py-1 text-[11px] font-semibold text-gold transition hover:border-gold/60 hover:bg-gold/20 disabled:opacity-50"
                  title="Raid adını, tarihini veya içeriğini düzenle"
                >
                  <Pencil className="size-3" />
                  Düzenle
                </button>
              )}
              <EventTypeHeaderBadges event={event} />
              <Badge
                className={
                  eventHasStarted
                    ? 'border-rose-500/40 bg-rose-500/15 text-rose-300'
                    : publishedRosterCount > 0
                      ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                      : 'border-neon/40 bg-neon/10 text-neon'
                }
              >
                {eventHasStarted
                  ? awardsPoints
                    ? 'Süresi Geçti · Puanlama & Arşiv Bekliyor'
                    : 'Süresi Geçti · Arşiv Bekliyor'
                  : publishedRosterCount > 0
                    ? publishedRosterCount < event.rosters.length
                      ? `${publishedRosterCount}/${event.rosters.length} Takım Yayında`
                      : requiresConfirm
                        ? 'Roster Yayında — Konfirmasyon Açık'
                        : 'Roster Yayında'
                    : 'İmza Toplama Aşaması'}
              </Badge>
            </div>
            <p className="mt-1 text-sm text-silver">{formatTrDateTime(event.scheduledAt)}</p>
            {event.notes && (
              <p className="mt-1.5 whitespace-pre-line text-xs leading-relaxed text-amber-200/90">
                Not: {event.notes}
              </p>
            )}
          </div>

          {/* Countdowns */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="rounded-xl border border-neon/25 bg-[#071422] px-3.5 py-2 text-center">
              <p className="text-[10px] tracking-wider text-muted-foreground uppercase">
                <Clock className="mr-1 inline size-3 text-neon" />
                İmza Kapanış
              </p>
              <CountdownValue targetIso={event.signupDeadline} accentClass="text-neon" className="text-sm font-bold" />
              <p className="mt-0.5 text-[10px] text-muted-foreground">{formatTrShortDateTime(event.signupDeadline)}</p>
            </div>
            {requiresConfirm && (
              <div className="rounded-xl border border-gold/25 bg-[#071422] px-3.5 py-2 text-center">
                <p className="text-[10px] tracking-wider text-muted-foreground uppercase">Konfirme Kapanış</p>
                <CountdownValue targetIso={event.confirmDeadline} accentClass="text-gold" className="text-sm font-bold" />
                <p className="mt-0.5 text-[10px] text-muted-foreground">{formatTrShortDateTime(event.confirmDeadline)}</p>
              </div>
            )}
          </div>
        </div>

        {/* Player Status & CTA Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border/70 bg-[#071422]/85 px-4 py-3">
          <div className="text-xs">
            {myEntry ? (
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-muted-foreground">Durumun:</span>
                <span className="inline-flex items-center gap-1.5">
                  <strong style={{ color: CLASS_COLORS[myEntry.wowClass] }}>{myEntry.characterName}</strong>
                  {(() => {
                    const rk = rankByUser.get(myEntry.username.toLowerCase())
                    return rk ? (
                      <RankPill label={rk.label} color={rk.color} armoryRankId={rk.armoryRankId} />
                    ) : null
                  })()}
                  <PointsPill points={pointsByUser.get(myEntry.username.toLowerCase()) ?? 0} />
                </span>
                <Badge className="border-neon/30 bg-neon/10 text-neon">{myAssignmentLabel}</Badge>
                {requiresConfirm && myEntry.confirmStatus === 'CONFIRMED' && (
                  <Badge className="border-emerald-500/40 bg-emerald-500/15 text-emerald-300">
                    Konfirme Edildi{awardsPoints ? ` (+${rules.confirm}p)` : ''}
                  </Badge>
                )}
                {myEntry.confirmStatus === 'DECLINED_EXCUSED' && (
                  <Badge className="border-rose-500/40 bg-rose-500/15 text-rose-300">Mazeretli İptal</Badge>
                )}
                {myEntry.isOffSpec && (
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/85 bg-amber-500/20 px-2.5 py-0.5 text-[11px] font-bold text-amber-200 shadow-[0_0_16px_rgba(251,191,36,0.38)]"
                    title={`Yetkililer bu raide Off-Spec (${myEntry.spec}) ile katılmanı istedi`}
                  >
                    <OffSpecWarningLight title="Off-Spec ile raide dahil edildin!" />
                    OFF-SPEC: {myEntry.spec}
                  </span>
                )}
              </div>
            ) : isBelowLevel60 ? (
              <span className="flex items-center gap-1.5 text-amber-300">
                <Lock className="size-3.5 shrink-0" />
                <span>
                  {myLevel > 0 ? (
                    <>
                      WoW Armory verisine göre karakteriniz (<strong>{myMain?.characterName}</strong>) şu an{' '}
                      <strong>Level {myLevel}</strong>. Raidlere yalnızca <strong>Level 60</strong> karakterler imza atabilir.
                    </>
                  ) : (
                    <>
                      WoW Armory üzerinden karakterinizin <strong>Level 60</strong> olduğu doğrulandığında raidlere imza atabilirsiniz.
                    </>
                  )}
                </span>
              </span>
            ) : (
              <span className="text-muted-foreground">
                {isMeeting
                  ? 'Bu guild toplantısına henüz imza atmadınız. Tüm seviyeler imza atabilir!'
                  : allowBelow60
                    ? 'Bu etkinliğe henüz imza atmadınız. Tüm seviyeler imza atabilir.'
                    : 'Bu etkinliğe henüz imza atmadınız. Tek imza havuzuna kaydolun, Officerlar uygun gruba atasın.'}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!myEntry ? (
              isBelowLevel60 ? (
                <>
                  <GhostButton
                    type="button"
                    disabled={busy}
                    onClick={onRefreshArmoryLevel}
                    className="px-3 py-1.5 text-xs"
                    title="Yeni 60 olduysanız WoW Armory seviyenizi yeniden kontrol eder"
                  >
                    <RefreshCw className="size-3.5" />
                    Armory Yenile
                  </GhostButton>
                  <GoldButton disabled className="opacity-55">
                    <Lock className="size-4" />
                    Level 60 Gerekli{myLevel > 0 ? ` (Lv${myLevel})` : ''}
                  </GoldButton>
                </>
              ) : (
                <GoldButton disabled={busy || (signupExpired && !isOfficer)} onClick={onSignup}>
                  <UserCheck className="size-4" />
                  {isMeeting
                    ? 'Toplantıya İmza At'
                    : isPvpEvent(event.raidId) || isSpecialGuildEvent(event.raidId)
                      ? 'Etkinliğe İmza At'
                      : 'Raide İmza At'}
                  {awardsPoints ? ` (+${rules.signup}p)` : ''}
                </GoldButton>
              )
            ) : (
              <>
                {requiresConfirm && myEntryPublished && myEntry.confirmStatus !== 'CONFIRMED' && (
                  <GoldButton disabled={busy || (confirmExpired && !isOfficer)} onClick={onOpenConfirm}>
                    <CheckCircle2 className="size-4" />
                    Katılımı Konfirme Et{awardsPoints ? ` (+${rules.confirm}p)` : ''}
                  </GoldButton>
                )}
                {myEntry.confirmStatus !== 'DECLINED_EXCUSED' && (
                  <GhostButton
                    disabled={busy}
                    onClick={!myEntryPublished ? onWithdraw : onOpenDecline}
                    className="border-rose-500/30 text-rose-300 hover:bg-rose-500/10"
                  >
                    <XCircle className="size-4" />
                    {!myEntryPublished ? 'İmzayı Geri Çek' : awardsPoints ? 'Mazeretli İptal (0p)' : 'Mazeretli İptal'}
                  </GhostButton>
                )}
              </>
            )}
          </div>
        </div>

        {/* Dedicated Player Force-Added Alert Banner */}
        {myEntry?.forcedByOfficer && myEntry.confirmStatus === 'PENDING' && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-sky-400/70 bg-gradient-to-r from-sky-500/15 via-sky-500/8 to-[#071422] px-4 py-3 shadow-[0_0_20px_rgba(56,189,248,0.16)]">
            <Bell className="size-4 shrink-0 text-sky-300" />
            <div className="min-w-0 flex-1 text-xs">
              <p className="font-bold tracking-wide text-sky-200 uppercase">
                Yetkili Tarafından Eklendin ({myEntry.forcedBy || 'Yönetim'})
              </p>
              <p className="mt-0.5 leading-relaxed text-sky-100/85">
                İmza atmadığın bu etkinliğe <strong>{myAssignmentLabel}</strong> olarak eklendin.{' '}
                {requiresConfirm
                  ? 'Lütfen katılım durumunu yukarıdan konfirme et veya katılamayacaksan mazeret bildir.'
                  : 'Katılamayacaksan yukarıdan mazeret bildirebilirsin.'}
              </p>
            </div>
          </div>
        )}

        {/* Dedicated Player Off-Spec Alert Banner (Impossible to Miss) */}
        {myEntry?.isOffSpec && (
          <div className="mt-3 flex flex-wrap items-center gap-3 rounded-xl border border-amber-400/80 bg-gradient-to-r from-amber-500/20 via-amber-500/10 to-[#071422] px-4 py-3 shadow-[0_0_24px_rgba(251,191,36,0.22)]">
            <OffSpecWarningLight size="md" title="Off-Spec ile raide dahil edildin!" />
            <div className="min-w-0 flex-1 text-xs">
              <p className="font-bold tracking-wide text-amber-200 uppercase">
                Dikkat: Bu Raide Off-Spec ({myEntry.spec} · {ROLE_META[myEntry.role].label}) İle Dahil Edildin!
              </p>
              <p className="mt-0.5 leading-relaxed text-amber-100/85">
                Yetkililer raid kadrosunda seni <strong>{myEntry.spec}</strong> olarak görevlendirdi
                {myEntry.mainSpec ? ` (Ana Spec: ${myEntry.mainSpec})` : ''}. Talent, ekipman ve consumable
                hazırlıklarını bu spece göre yapmayı unutma.
              </p>
            </div>
          </div>
        )}

        {/* Sub-Toolbar: Roster Filter Pills + Officer Controls */}
        {(event.rosters.length > 1 || isOfficer) && (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/60 pt-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              {isOfficer && (
                <>
                  <button
                    type="button"
                    onClick={() => setViewMode('rosters')}
                    className={cn(
                      'cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition',
                      viewMode === 'rosters'
                        ? 'border-neon/50 bg-neon/15 text-neon'
                        : 'border-border text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <Layers className="mr-1.5 inline size-3.5" />
                    1. Roster Panosu ({event.rosters.length} Grup)
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewMode('postraid')}
                    className={cn(
                      'cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition',
                      viewMode === 'postraid'
                        ? 'border-gold/50 bg-gold/15 text-gold'
                        : 'border-border text-muted-foreground hover:text-foreground',
                    )}
                  >
                    <Archive className="mr-1.5 inline size-3.5" />
                    {awardsPoints ? '2. Raid Sonu Puanlama & Arşiv' : '2. Tamamla & Arşivle'}
                  </button>
                </>
              )}

              {viewMode === 'rosters' && event.rosters.length > 1 && (
                <div className="ml-1 flex flex-wrap items-center gap-1 border-l border-border/60 pl-2">
                  <button
                    type="button"
                    onClick={() => setRosterFilterId('all')}
                    className={cn(
                      'cursor-pointer rounded-md border px-2 py-1 text-[11px] font-semibold transition',
                      rosterFilterId === 'all'
                        ? 'border-gold/50 bg-gold/15 text-gold'
                        : 'border-border/70 text-muted-foreground hover:text-foreground',
                    )}
                  >
                    Tüm Gruplar
                  </button>
                  {event.rosters.map((r, idx) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => setRosterFilterId(r.id)}
                      className={cn(
                        'cursor-pointer rounded-md border px-2 py-1 text-[11px] font-semibold transition',
                        rosterFilterId === r.id
                          ? 'border-neon/50 bg-neon/15 text-neon'
                          : 'border-border/70 text-muted-foreground hover:text-foreground',
                      )}
                    >
                      {shortRosterLabel(r.name, idx)}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {isOfficer && (
              <div className="flex flex-wrap items-center gap-2">
                <GhostButton disabled={busy} onClick={onOpenAddMember} className="px-3 py-1.5 text-xs">
                  <UserPlus className="size-3.5" />
                  Üye Ekle
                </GhostButton>
                {event.status !== 'ARCHIVED' && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={onOpenAddPug}
                    title="Geçici misafir oyuncu (PuG) — WoW Armory'den çekip puanla ve Bench'e ekle"
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-fuchsia-400/50 bg-fuchsia-500/15 px-3 py-1.5 text-xs font-bold text-fuchsia-200 transition hover:bg-fuchsia-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Sparkles className="size-3.5" />
                    PUG
                  </button>
                )}
                <GhostButton disabled={busy} onClick={onAddRoster} className="px-3 py-1.5 text-xs">
                  <Plus className="size-3.5" />
                  Yeni Grup Ekle
                </GhostButton>
                <button
                  type="button"
                  disabled={busy}
                  onClick={onDeleteEvent}
                  className="cursor-pointer rounded-lg border border-rose-500/30 p-1.5 text-rose-400 transition hover:bg-rose-500/10"
                  title="Raid etkinliğini sil"
                >
                  <Trash2 className="size-4" />
                </button>
              </div>
            )}
          </div>
        )}
      </Panel>

      {/* Mode 1: Vertical Flow -> İmza Havuzu -> Raid Takımları -> Yedek (Bench) */}
      {viewMode === 'rosters' && (
        <div className="space-y-5">
          {/* 1. Full-Width Signup Pool (İmza Havuzu) */}
          <Panel className="border-neon/25 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-neon">
                <Users className="size-4" /> İmza Havuzu (Atama Bekleyen)
              </h3>
              <div className="flex flex-wrap items-center gap-2">
                {isOfficer && event.status !== 'ARCHIVED' && (
                  <GhostButton
                    type="button"
                    disabled={busy}
                    onClick={onOpenAddMember}
                    className="border-neon/40 bg-neon/10 px-2.5 py-1 text-xs text-neon hover:bg-neon/20"
                  >
                    <UserPlus className="size-3.5" />
                    İmza Atmayanları Ekle ({unsignedCount})
                  </GhostButton>
                )}
                <Badge className="border-neon/35 bg-neon/10 text-neon">{poolSignups.length}</Badge>
              </div>
            </div>
            {poolSignups.length === 0 ? (
              <p className="py-4 text-center text-xs text-muted-foreground">
                Havuzda bekleyen imza yok.
              </p>
            ) : (
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {poolSignups.map((s) => {
                  const rk = rankByUser.get(s.username.toLowerCase())
                  const pts = pointsByUser.get(s.username.toLowerCase()) ?? 0
                  const conflicts = s.isPug ? [] : getSameWeekConflicts(event, allEvents, s.username)
                  const osInfo = resolveSignupOffSpecInfo(s, offSpecByUser)
                  return (
                    <div
                      key={s.id}
                      className={cn(
                        'flex min-w-0 flex-col gap-2 rounded-lg border p-3 text-xs transition',
                        s.isOffSpec
                          ? 'border-amber-400/75 bg-gradient-to-br from-amber-500/[0.11] via-[#091626] to-[#071422] shadow-[0_0_18px_rgba(251,191,36,0.16)]'
                          : s.isPug
                            ? 'border-fuchsia-400/45 bg-fuchsia-500/[0.04]'
                            : conflicts.some((c) => c.severity === 'assigned')
                              ? 'border-amber-400/50 bg-amber-500/[0.04]'
                              : 'border-border/70 bg-[#071422]',
                      )}
                    >
                      {/* Row 1: Name + Rank + Points */}
                      <div className="flex min-w-0 items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-1.5">
                          {s.isOffSpec && (
                            <OffSpecWarningLight title={`Off-Spec ile dahil edildi (${s.spec})`} />
                          )}
                          <span
                            className="truncate font-bold"
                            style={{ color: CLASS_COLORS[s.wowClass] || '#fff' }}
                            title={s.characterName}
                          >
                            {s.characterName}
                          </span>
                          {s.level < 60 && (
                            <span className="shrink-0 text-[10px] font-semibold text-amber-300">
                              Lv{s.level}
                            </span>
                          )}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1">
                          {s.isPug ? (
                            <PugBadge signup={s} />
                          ) : (
                            <>
                              {rk && (
                                <RankPill label={rk.label} color={rk.color} armoryRankId={rk.armoryRankId} />
                              )}
                              <PointsPill points={pts} />
                            </>
                          )}
                        </span>
                      </div>

                      {/* Row 2: Main Spec & Off-Spec Selector / Warning Light + EP Pill */}
                      <SignupSpecRow
                        signup={s}
                        offSpecInfo={osInfo}
                        isOfficer={isOfficer}
                        canEdit={event.status !== 'ARCHIVED'}
                        busy={busy}
                        onToggleOffSpec={onToggleOffSpec}
                        readinessBadge={resolveSignupReadinessBadge(
                          s,
                          readinessBadges,
                          offSpecReadinessBadges,
                        )}
                        canOpenReadinessPage={!s.isPug && canOpenReadinessPage}
                        onOpenReadinessPlayer={onOpenReadinessPlayer}
                        trailing={
                          !isOfficer ? (
                            s.isPug ? (
                              <span className="text-[10px] font-semibold text-fuchsia-300/90">
                                Misafir · 0p
                              </span>
                            ) : !requiresConfirm ? (
                              <span className="text-[10px] font-semibold text-emerald-300/90">
                                {s.confirmStatus === 'DECLINED_EXCUSED' ? 'İptal' : 'İmzalı'}
                              </span>
                            ) : (
                              <ConfirmDot
                                status={s.confirmStatus}
                                published={isSignupPublished(event, s.assignment)}
                                forced={s.forcedByOfficer}
                                forcedBy={s.forcedBy}
                              />
                            )
                          ) : undefined
                        }
                      />

                      {conflicts.length > 0 && (
                        <div
                          title="Çarşamba 03:00 TR reset haftası içinde aynı raidde başka kaydı var"
                          className="flex items-start gap-1 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[10px] text-amber-200"
                        >
                          <AlertTriangle className="mt-0.5 size-3 shrink-0 text-amber-400" />
                          <span>
                            Aynı hafta ({conflicts[0].raidLabel}):{' '}
                            {conflicts.map((c) => `${c.dayLabel} (${c.assignmentLabel})`).join(', ')}
                          </span>
                        </div>
                      )}

                      {/* Row 3: OS · G1 · G2 · Bench · Delete */}
                      {isOfficer && (
                        <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-border/50 pt-2">
                          {s.isPug ? (
                            <span className="text-[10px] font-semibold text-fuchsia-300/90">
                              Misafir · 0p
                            </span>
                          ) : !requiresConfirm ? (
                            <span className="text-[10px] font-semibold text-emerald-300/90">
                              {s.confirmStatus === 'DECLINED_EXCUSED' ? 'İptal' : 'İmzalı'}
                            </span>
                          ) : (
                            <ConfirmDot
                              status={s.confirmStatus}
                              published={event.status === 'ROSTERS_PUBLISHED'}
                              forced={s.forcedByOfficer}
                              forcedBy={s.forcedBy}
                            />
                          )}
                          <CompactAssignControl
                            signup={s}
                            event={event}
                            busy={busy}
                            onAssign={onAssign}
                            onRemove={onRemoveSignup}
                            offSpecInfo={osInfo}
                            onToggleOffSpec={onToggleOffSpec}
                          />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </Panel>

          {/* 2. Raid Teams (Raid Takımları — 4-Role Columns) */}
          {visibleRosters.map((roster, rosterIndex) => {
            const members = event.signups.filter((s) => s.assignment === roster.id)
            const confirmedCount = members.filter((m) => m.confirmStatus === 'CONFIRMED').length
            const rosterPublished = isRosterPublished(event, roster)
            const rosterColor =
              roster.color || ROSTER_COLOR_PRESETS[rosterIndex % ROSTER_COLOR_PRESETS.length].hex
            const isEditingThis = editingRosterId === roster.id

            // Compute live average EP (and per-role breakdown for hover tooltip) for this raid team
            const teamEpStats = (() => {
              let sum = 0
              let count = 0
              let readyCount = 0
              const byRole: Record<RaidRoleType, { sum: number; count: number }> = {
                TANK: { sum: 0, count: 0 },
                HEALER: { sum: 0, count: 0 },
                MELEE: { sum: 0, count: 0 },
                RANGED: { sum: 0, count: 0 },
              }
              for (const m of members) {
                const b = resolveSignupReadinessBadge(m, readinessBadges, offSpecReadinessBadges)
                if (!b || b.status === 'UNSCANNED') continue
                const score = b.normalizedEp ?? b.epScore
                sum += score
                count += 1
                if (b.status === 'READY') readyCount += 1
                if (byRole[m.role]) {
                  byRole[m.role].sum += score
                  byRole[m.role].count += 1
                }
              }
              const roleParts = ROLE_ORDER.filter((rk) => byRole[rk].count > 0).map(
                (rk) =>
                  `${ROLE_META[rk].label.split(' ')[0]} Ort: ${Math.round(
                    byRole[rk].sum / byRole[rk].count,
                  ).toLocaleString('tr-TR')}`,
              )
              return {
                avgEp: count > 0 ? Math.round(sum / count) : 0,
                scannedCount: count,
                readyCount,
                tooltip:
                  count > 0
                    ? `Ortak 1.000 Bazlı Takım Hazırlık Ortalaması (Ekipman + Cap + Enchant · ${count}/${members.length} oyuncu tarandı · ${readyCount} Hazır)${
                        roleParts.length ? ` — ${roleParts.join(' · ')}` : ''
                      }`
                    : '',
              }
            })()

            const saveRosterEdit = () => {
              const trimmed = editRosterName.trim()
              if (!trimmed) return
              onUpdateRoster(roster.id, {
                name: trimmed,
                color: editRosterColor,
                description: editRosterDescription.trim(),
              })
              setEditingRosterId(null)
            }

            const startEditRoster = (focus: 'name' | 'description' = 'name') => {
              setEditingRosterId(roster.id)
              setEditRosterName(roster.name)
              setEditRosterColor(rosterColor)
              setEditRosterDescription(roster.description || '')
              setEditFocusField(focus)
            }

            return (
              <Panel
                key={roster.id}
                className="relative overflow-hidden p-4"
                style={{ borderColor: `${rosterColor}50` }}
              >
                <div
                  className="pointer-events-none absolute inset-x-0 top-0 h-1"
                  style={{ backgroundColor: rosterColor }}
                />

                {/* Roster Header + Inline Rename & Color Picker */}
                <div className="mb-3.5 border-b border-border/60 pb-3">
                  {isEditingThis && isOfficer ? (
                    <div className="space-y-2.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <input
                          type="text"
                          value={editRosterName}
                          maxLength={48}
                          autoFocus={editFocusField === 'name'}
                          placeholder="Grup adı..."
                          onChange={(e) => setEditRosterName(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault()
                              saveRosterEdit()
                            } else if (e.key === 'Escape') {
                              setEditingRosterId(null)
                            }
                          }}
                          className={cn(inputClass, 'h-8 min-w-[200px] flex-1 px-2.5 py-1 text-xs font-semibold')}
                        />
                        <button
                          type="button"
                          disabled={busy || !editRosterName.trim()}
                          onClick={saveRosterEdit}
                          className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-lg border border-emerald-500/40 bg-emerald-500/15 px-2.5 text-xs font-semibold text-emerald-300 hover:bg-emerald-500/25 disabled:opacity-50"
                        >
                          <Check className="size-3.5" />
                          Kaydet
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingRosterId(null)}
                          className="h-8 cursor-pointer rounded-lg border border-border px-2.5 text-xs text-muted-foreground hover:text-foreground"
                        >
                          İptal
                        </button>
                      </div>

                      <div>
                        <input
                          type="text"
                          value={editRosterDescription}
                          maxLength={240}
                          autoFocus={editFocusField === 'description'}
                          placeholder="Takım açıklaması / notu (örn: Raid Lead, Discord kanalı, toplanma saati...)"
                          onChange={(e) => setEditRosterDescription(e.target.value)}
                          onKeyDown={(e) => {
                            if (e.key === 'Enter') {
                              e.preventDefault()
                              saveRosterEdit()
                            } else if (e.key === 'Escape') {
                              setEditingRosterId(null)
                            }
                          }}
                          className={cn(inputClass, 'h-8 w-full px-2.5 py-1 text-xs')}
                        />
                      </div>

                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="mr-1 text-[10px] font-semibold tracking-wider text-muted-foreground uppercase">
                          Renk:
                        </span>
                        {ROSTER_COLOR_PRESETS.map((preset) => {
                          const selected = editRosterColor.toLowerCase() === preset.hex.toLowerCase()
                          return (
                            <button
                              key={preset.id}
                              type="button"
                              onClick={() => setEditRosterColor(preset.hex)}
                              title={preset.label}
                              className={cn(
                                'size-5 cursor-pointer rounded-full border-2 transition-transform hover:scale-110',
                                selected
                                  ? 'scale-110 border-white shadow-[0_0_8px_rgba(255,255,255,0.6)]'
                                  : 'border-black/40',
                              )}
                              style={{ backgroundColor: preset.hex }}
                            />
                          )
                        })}
                        <label
                          className="ml-1 inline-flex cursor-pointer items-center gap-1 rounded-md border border-border/80 bg-[#071422] px-1.5 py-0.5 text-[10px] text-silver hover:border-neon/50"
                          title="Özel renk seç"
                        >
                          <input
                            type="color"
                            value={editRosterColor}
                            onChange={(e) => setEditRosterColor(e.target.value)}
                            className="size-3.5 cursor-pointer border-0 bg-transparent p-0"
                          />
                          Özel
                        </label>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className="size-2.5 shrink-0 rounded-full"
                          style={{ backgroundColor: rosterColor, boxShadow: `0 0 8px ${rosterColor}` }}
                        />
                        <h3 className="font-display text-base font-bold" style={{ color: rosterColor }}>
                          {roster.name}
                        </h3>
                        <span className="rounded-md bg-white/5 px-2 py-0.5 font-mono text-xs text-silver">
                          {isMeeting ? `${members.length} katılımcı` : `${members.length}/${event.size}`}
                        </span>
                        {!isMeeting && teamEpStats.scannedCount > 0 && (
                          <span
                            title={teamEpStats.tooltip}
                            className="inline-flex items-center gap-1 rounded-md border border-gold/45 bg-gold/12 px-2 py-0.5 font-mono text-xs font-bold text-gold tabular-nums"
                          >
                            Ort. Puan: {teamEpStats.avgEp.toLocaleString('tr-TR')}
                          </span>
                        )}
                        {requiresConfirm && (
                          <span className="text-[11px] text-emerald-300">{confirmedCount} Konfirme</span>
                        )}
                        {rosterPublished ? (
                          <Badge className="inline-flex items-center gap-1.5 border-emerald-500/50 bg-emerald-500/15 text-[10px] font-bold text-emerald-300">
                            <span className="size-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]" />
                            {requiresConfirm ? 'Yayında · Konfirmasyon Açık' : 'Yayında'}
                          </Badge>
                        ) : (
                          <Badge className="inline-flex items-center gap-1.5 border-amber-400/60 bg-amber-500/15 text-[10px] font-bold tracking-wide text-amber-200 uppercase">
                            <span className="relative flex size-1.5 shrink-0">
                              <span className="absolute inline-flex size-full animate-ping rounded-full bg-amber-400 opacity-85" />
                              <span className="relative inline-flex size-1.5 rounded-full bg-amber-400" />
                            </span>
                            Taslak
                          </Badge>
                        )}
                        {isOfficer && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => startEditRoster('name')}
                            className="cursor-pointer rounded p-1 text-muted-foreground transition hover:bg-white/10 hover:text-foreground"
                            title="Grup adını, açıklamasını ve rengini düzenle"
                          >
                            <Pencil className="size-3.5" />
                          </button>
                        )}
                        {isOfficer && event.rosters.length > 1 && (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => onRemoveRoster(roster.id)}
                            className="cursor-pointer rounded p-1 text-muted-foreground transition hover:bg-rose-500/10 hover:text-rose-400"
                            title="Grubu sil"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        )}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 text-[11px]">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {ROLE_ORDER.map((rk) => {
                            const cnt = members.filter((m) => m.role === rk).length
                            return (
                              <span
                                key={rk}
                                className={cn('rounded border px-2 py-0.5 font-mono font-semibold', ROLE_META[rk].chip)}
                              >
                                {ROLE_META[rk].label.split(' ')[0]}: {cnt}
                              </span>
                            )
                          })}
                        </div>
                        {isOfficer && event.status !== 'ARCHIVED' && (
                          <GoldButton
                            type="button"
                            disabled={busy}
                            onClick={() => onPublishRoster(roster.id, roster.name, rosterPublished)}
                            className="px-2.5 py-1 text-xs"
                            title={
                              rosterPublished
                                ? `${roster.name} takımını güncelle ve tekrar duyur`
                                : `${roster.name} takımını yayınla ve konfirmasyona aç`
                            }
                          >
                            <Send className="size-3.5" />
                            {rosterPublished ? 'Güncelle & Duyur' : 'Takımı Yayınla'}
                          </GoldButton>
                        )}
                      </div>
                    </div>
                  )}

                  {/* Per-Team Description Line (Directly below the team title) */}
                  {!isEditingThis && (roster.description || (isOfficer && event.status !== 'ARCHIVED')) && (
                    <div className="mt-2">
                      {roster.description ? (
                        isOfficer && event.status !== 'ARCHIVED' ? (
                          <button
                            type="button"
                            disabled={busy}
                            onClick={() => startEditRoster('description')}
                            title="Takım açıklamasını düzenlemek için tıkla"
                            className="group flex w-full cursor-pointer items-start gap-1.5 rounded-md px-1 py-0.5 text-left text-xs leading-relaxed text-silver/90 transition hover:bg-white/5 hover:text-foreground disabled:cursor-default"
                          >
                            <span className="flex-1">{roster.description}</span>
                            <Pencil className="mt-0.5 size-3 shrink-0 opacity-0 transition group-hover:opacity-70" />
                          </button>
                        ) : (
                          <p className="text-xs leading-relaxed text-silver/90">{roster.description}</p>
                        )
                      ) : (
                        <button
                          type="button"
                          disabled={busy}
                          onClick={() => startEditRoster('description')}
                          className="inline-flex cursor-pointer items-center gap-1 rounded px-1 py-0.5 text-[11px] text-muted-foreground/55 transition hover:bg-white/5 hover:text-gold disabled:cursor-default"
                        >
                          <Plus className="size-3" />
                          <span>Takım açıklaması ekle...</span>
                        </button>
                      )}
                    </div>
                  )}
                </div>

                {/* Draft Notice Banner until the team is published live */}
                {!rosterPublished && event.status !== 'ARCHIVED' && (
                  <div className="mb-3.5 flex flex-wrap items-center gap-2.5 rounded-xl border border-amber-400/50 bg-gradient-to-r from-amber-500/15 via-amber-500/8 to-[#071422] px-3.5 py-2.5 text-xs">
                    <AlertTriangle className="size-4 shrink-0 text-amber-300" />
                    <p className="min-w-0 flex-1 leading-relaxed text-amber-100/90">
                      {isOfficer ? (
                        <>
                          <strong className="text-amber-200 uppercase">Taslak Kadro:</strong> Bu takım henüz canlıya
                          alınmadı ve kesinleşmedi. Kadro hazır olduğunda sağ üstteki{' '}
                          <strong className="text-gold">“Takımı Yayınla”</strong> butonuna bastığınızda kesin şeklini
                          alır ve bu takımdaki oyunculardan konfirmasyon beklenmeye başlanır.
                        </>
                      ) : (
                        <>
                          <strong className="text-amber-200 uppercase">Taslak Kadro (Kesinleşmedi):</strong> Bu takım
                          yetkililer tarafından hazırlanmaktadır ve değişiklik gösterebilir. Takım{' '}
                          <strong className="text-gold">canlıya alınıp yayınlandığında</strong> kesin şeklini alacak
                          ve sizden katılım konfirmasyonu istenecektir.
                        </>
                      )}
                    </p>
                  </div>
                )}

                {/* 4 Role Columns: Tank / Healer / Melee DPS / Ranged DPS */}
                <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
                  {ROLE_ORDER.map((roleKey) => {
                    const rm = ROLE_META[roleKey]
                    const RIcon = rm.icon
                    const list = members.filter((m) => m.role === roleKey)
                    return (
                      <div
                        key={roleKey}
                        className={cn('flex flex-col rounded-xl border bg-[#06111e]/90', rm.border)}
                      >
                        <div
                          className={cn(
                            'flex items-center justify-between rounded-t-xl px-3 py-2 text-xs font-bold',
                            rm.headerBg,
                            rm.color,
                          )}
                        >
                          <span className="flex items-center gap-1.5">
                            <RIcon className="size-3.5" />
                            {rm.label}
                          </span>
                          <span className="font-mono">{list.length}</span>
                        </div>
                        <div className="flex-1 space-y-2 p-2.5">
                          {list.length === 0 ? (
                            <p className="py-5 text-center text-[11px] text-muted-foreground/60">Boş</p>
                          ) : (
                            list.map((s) => {
                              const rk = rankByUser.get(s.username.toLowerCase())
                              const pts = pointsByUser.get(s.username.toLowerCase()) ?? 0
                              const conflicts = s.isPug ? [] : getSameWeekConflicts(event, allEvents, s.username)
                              const osInfo = resolveSignupOffSpecInfo(s, offSpecByUser)
                              return (
                                <div
                                  key={s.id}
                                  className={cn(
                                    'flex min-w-0 flex-col gap-2 rounded-lg border px-3 py-2.5 transition',
                                    s.isOffSpec
                                      ? 'border-amber-400/75 bg-gradient-to-br from-amber-500/[0.12] via-[#0b1b2d] to-[#0a1a2c] shadow-[0_0_16px_rgba(251,191,36,0.18)]'
                                      : s.isPug
                                        ? 'border-fuchsia-400/45 bg-fuchsia-500/[0.04]'
                                        : conflicts.some((c) => c.severity === 'assigned')
                                          ? 'border-amber-400/50 bg-amber-500/[0.05]'
                                          : 'border-border/65 bg-[#0a1a2c] hover:border-border',
                                  )}
                                >
                                  {/* Row 1: Name + Rank + Points */}
                                  <div className="flex min-w-0 items-center justify-between gap-2">
                                    <span className="flex min-w-0 items-center gap-1.5">
                                      {s.isOffSpec && (
                                        <OffSpecWarningLight title={`Off-Spec ile dahil edildi (${s.spec})`} />
                                      )}
                                      <span
                                        className="truncate text-xs font-bold"
                                        style={{ color: CLASS_COLORS[s.wowClass] || '#fff' }}
                                        title={s.characterName}
                                      >
                                        {s.characterName}
                                      </span>
                                      {s.level < 60 && (
                                        <span className="shrink-0 text-[10px] font-semibold text-amber-300">
                                          Lv{s.level}
                                        </span>
                                      )}
                                    </span>
                                    <span className="inline-flex shrink-0 items-center gap-1">
                                      {s.isPug ? (
                                        <PugBadge signup={s} />
                                      ) : (
                                        <>
                                          {rk && (
                                            <RankPill
                                              label={rk.label}
                                              color={rk.color}
                                              armoryRankId={rk.armoryRankId}
                                            />
                                          )}
                                          <PointsPill points={pts} />
                                        </>
                                      )}
                                    </span>
                                  </div>

                                  {/* Row 2: Main Spec & Off-Spec Selector / Warning Light + EP Pill */}
                                  <SignupSpecRow
                                    signup={s}
                                    offSpecInfo={osInfo}
                                    isOfficer={isOfficer}
                                    canEdit={event.status !== 'ARCHIVED'}
                                    busy={busy}
                                    onToggleOffSpec={onToggleOffSpec}
                                    readinessBadge={resolveSignupReadinessBadge(
                                      s,
                                      readinessBadges,
                                      offSpecReadinessBadges,
                                    )}
                                    canOpenReadinessPage={!s.isPug && canOpenReadinessPage}
                                    onOpenReadinessPlayer={onOpenReadinessPlayer}
                                    trailing={
                                      !isOfficer ? (
                                        s.isPug ? (
                                          <span className="text-[10px] font-semibold text-fuchsia-300/90">
                                            Misafir · 0p
                                          </span>
                                        ) : !requiresConfirm ? (
                                          <span className="text-[10px] font-semibold text-emerald-300/90">
                                            {s.confirmStatus === 'DECLINED_EXCUSED' ? 'İptal' : 'İmzalı'}
                                          </span>
                                        ) : (
                                          <ConfirmDot
                                            status={s.confirmStatus}
                                            published={rosterPublished}
                                            forced={s.forcedByOfficer}
                                            forcedBy={s.forcedBy}
                                          />
                                        )
                                      ) : undefined
                                    }
                                  />

                                  {s.confirmStatus === 'DECLINED_EXCUSED' && s.declineReason && (
                                    <p className="text-[10px] text-rose-300/90">
                                      Mazeret: {s.declineReason}
                                    </p>
                                  )}
                                  {conflicts.length > 0 && (
                                    <div
                                      title="Çarşamba 03:00 TR reset haftası içinde aynı raidde başka kaydı var"
                                      className="flex items-start gap-1 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[10px] text-amber-200"
                                    >
                                      <AlertTriangle className="mt-0.5 size-3 shrink-0 text-amber-400" />
                                      <span>
                                        Aynı hafta ({conflicts[0].raidLabel}):{' '}
                                        {conflicts
                                          .map((c) => `${c.dayLabel} (${c.assignmentLabel})`)
                                          .join(', ')}
                                      </span>
                                    </div>
                                  )}

                                  {/* Row 3: Officer Controls */}
                                  {isOfficer && (
                                    <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-border/40 pt-1.5">
                                      {s.isPug ? (
                                        <span className="text-[10px] font-semibold text-fuchsia-300/90">
                                          Misafir · 0p
                                        </span>
                                      ) : !requiresConfirm ? (
                                        <span className="text-[10px] font-semibold text-emerald-300/90">
                                          {s.confirmStatus === 'DECLINED_EXCUSED' ? 'İptal' : 'İmzalı'}
                                        </span>
                                      ) : (
                                        <ConfirmDot
                                          status={s.confirmStatus}
                                          published={rosterPublished}
                                          forced={s.forcedByOfficer}
                                          forcedBy={s.forcedBy}
                                        />
                                      )}
                                      <CompactAssignControl
                                        signup={s}
                                        event={event}
                                        busy={busy}
                                        onAssign={onAssign}
                                        onRemove={onRemoveSignup}
                                        offSpecInfo={osInfo}
                                        onToggleOffSpec={onToggleOffSpec}
                                      />
                                    </div>
                                  )}
                                </div>
                              )
                            })
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </Panel>
            )
          })}

          {/* 3. Full-Width Bench (Yedek) */}
          <Panel className="border-cyan-500/25 p-4">
            <div className="mb-3 flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 font-display text-sm font-bold text-cyan-300">
                <UserMinus className="size-4" /> Yedek / Bench
                {awardsPoints ? ` (Hazır = +${rules.benchReadyPoints ?? 6}p)` : ''}
              </h3>
              <div className="flex items-center gap-2">
                {isOfficer && event.status !== 'ARCHIVED' && (
                  <button
                    type="button"
                    disabled={busy}
                    onClick={onOpenAddPug}
                    title="Geçici misafir oyuncu (PuG) — WoW Armory'den çekip puanla ve Bench'e ekle"
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-fuchsia-400/50 bg-fuchsia-500/15 px-2.5 py-1 text-[11px] font-bold text-fuchsia-200 transition hover:bg-fuchsia-500/25 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    <Sparkles className="size-3" />
                    PUG
                  </button>
                )}
                <Badge className="border-cyan-500/35 bg-cyan-500/10 text-cyan-300">
                  {benchSignups.length}
                </Badge>
              </div>
            </div>
            {benchSignups.length === 0 ? (
              <p className="py-4 text-center text-xs text-muted-foreground">
                Henüz bench atanmadı.
              </p>
            ) : (
              <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                {benchSignups.map((s) => {
                  const rk = rankByUser.get(s.username.toLowerCase())
                  const pts = pointsByUser.get(s.username.toLowerCase()) ?? 0
                  const conflicts = s.isPug ? [] : getSameWeekConflicts(event, allEvents, s.username)
                  const osInfo = resolveSignupOffSpecInfo(s, offSpecByUser)
                  return (
                    <div
                      key={s.id}
                      className={cn(
                        'flex min-w-0 flex-col gap-2 rounded-lg border p-3 text-xs transition',
                        s.isOffSpec
                          ? 'border-amber-400/75 bg-gradient-to-br from-amber-500/[0.11] via-[#091626] to-[#071422] shadow-[0_0_18px_rgba(251,191,36,0.16)]'
                          : s.isPug
                            ? 'border-fuchsia-400/45 bg-fuchsia-500/[0.04]'
                            : conflicts.some((c) => c.severity === 'assigned')
                              ? 'border-amber-400/50 bg-amber-500/[0.04]'
                              : 'border-border/70 bg-[#071422]',
                      )}
                    >
                      {/* Row 1: Name + Rank + Points */}
                      <div className="flex min-w-0 items-center justify-between gap-2">
                        <span className="flex min-w-0 items-center gap-1.5">
                          {s.isOffSpec && (
                            <OffSpecWarningLight title={`Off-Spec ile dahil edildi (${s.spec})`} />
                          )}
                          <span
                            className="truncate font-bold"
                            style={{ color: CLASS_COLORS[s.wowClass] || '#fff' }}
                            title={s.characterName}
                          >
                            {s.characterName}
                          </span>
                          {s.level < 60 && (
                            <span className="shrink-0 text-[10px] font-semibold text-amber-300">
                              Lv{s.level}
                            </span>
                          )}
                        </span>
                        <span className="inline-flex shrink-0 items-center gap-1">
                          {s.isPug ? (
                            <PugBadge signup={s} />
                          ) : (
                            <>
                              {rk && (
                                <RankPill label={rk.label} color={rk.color} armoryRankId={rk.armoryRankId} />
                              )}
                              <PointsPill points={pts} />
                            </>
                          )}
                        </span>
                      </div>

                      {/* Row 2: Main Spec & Off-Spec Selector / Warning Light + EP Pill */}
                      <SignupSpecRow
                        signup={s}
                        offSpecInfo={osInfo}
                        isOfficer={isOfficer}
                        canEdit={event.status !== 'ARCHIVED'}
                        busy={busy}
                        onToggleOffSpec={onToggleOffSpec}
                        readinessBadge={resolveSignupReadinessBadge(
                          s,
                          readinessBadges,
                          offSpecReadinessBadges,
                        )}
                        canOpenReadinessPage={!s.isPug && canOpenReadinessPage}
                        onOpenReadinessPlayer={onOpenReadinessPlayer}
                        trailing={
                          !isOfficer ? (
                            s.isPug ? (
                              <span className="text-[10px] font-semibold text-fuchsia-300/90">
                                Misafir · 0p
                              </span>
                            ) : !requiresConfirm ? (
                              <span className="text-[10px] font-semibold text-emerald-300/90">
                                {s.confirmStatus === 'DECLINED_EXCUSED' ? 'İptal' : 'İmzalı'}
                              </span>
                            ) : (
                              <ConfirmDot
                                status={s.confirmStatus}
                                published={isSignupPublished(event, s.assignment)}
                                forced={s.forcedByOfficer}
                                forcedBy={s.forcedBy}
                              />
                            )
                          ) : undefined
                        }
                      />

                      {conflicts.length > 0 && (
                        <div
                          title="Çarşamba 03:00 TR reset haftası içinde aynı raidde başka kaydı var"
                          className="flex items-start gap-1 rounded border border-amber-500/30 bg-amber-500/10 px-2 py-1 text-[10px] text-amber-200"
                        >
                          <AlertTriangle className="mt-0.5 size-3 shrink-0 text-amber-400" />
                          <span>
                            Aynı hafta ({conflicts[0].raidLabel}):{' '}
                            {conflicts.map((c) => `${c.dayLabel} (${c.assignmentLabel})`).join(', ')}
                          </span>
                        </div>
                      )}

                      {/* Row 3: OS · G1 · G2 · Bench · Havuz · Delete */}
                      {isOfficer && (
                        <div className="flex flex-wrap items-center justify-between gap-1.5 border-t border-border/50 pt-2">
                          {s.isPug ? (
                            <span className="text-[10px] font-semibold text-fuchsia-300/90">
                              Misafir · 0p
                            </span>
                          ) : !requiresConfirm ? (
                            <span className="text-[10px] font-semibold text-emerald-300/90">
                              {s.confirmStatus === 'DECLINED_EXCUSED' ? 'İptal' : 'İmzalı'}
                            </span>
                          ) : (
                            <ConfirmDot
                              status={s.confirmStatus}
                              published={event.status === 'ROSTERS_PUBLISHED'}
                              forced={s.forcedByOfficer}
                              forcedBy={s.forcedBy}
                            />
                          )}
                          <CompactAssignControl
                            signup={s}
                            event={event}
                            busy={busy}
                            onAssign={onAssign}
                            onRemove={onRemoveSignup}
                            offSpecInfo={osInfo}
                            onToggleOffSpec={onToggleOffSpec}
                          />
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            )}
          </Panel>
        </div>
      )}

      {/* Mode 2: Post-Raid Attendance Processing & Archiving (Officer/GM) — Grouped by Roster */}
      {viewMode === 'postraid' && isOfficer && (() => {
        if (!awardsPoints) {
          return (
            <Panel className="border-gold/35">
              <PanelTitle
                icon={Archive}
                action={
                  <GoldButton
                    disabled={busy || !eventHasStarted}
                    onClick={onOpenArchive}
                    title={
                      !eventHasStarted
                        ? 'Etkinlik başlangıç saati gelmeden arşivleme yapılamaz.'
                        : 'Etkinliği arşivle'
                    }
                  >
                    <Archive className="size-4" />
                    Tamamla &amp; Arşivle
                  </GoldButton>
                }
              >
                Etkinlik Tamamlama &amp; Arşiv — {event.raidName}
              </PanelTitle>
              {!eventHasStarted && (
                <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                  <Lock className="mt-0.5 size-4 shrink-0 text-amber-300" />
                  <span>
                    <strong>Etkinlik henüz başlamadı ({formatTrDateTime(event.scheduledAt)}).</strong> Arşivleme işlemi etkinlik saati geldiğinde otomatik olarak açılır.
                  </span>
                </div>
              )}
              <div className="rounded-xl border border-slate-500/35 bg-slate-500/10 px-4 py-3 text-xs text-silver">
                Bu etkinlik <strong className="text-foreground">Puansız (0p)</strong> olarak açıldığı için Devam Takibine puan işlenmez ve grup puanlama onayı gerektirmez. Etkinlik tamamlandığında doğrudan{' '}
                <strong className="text-gold">&quot;Tamamla &amp; Arşivle&quot;</strong> düğmesini kullanabilirsiniz.
              </div>
            </Panel>
          )
        }

        const nonEmptyRosters = event.rosters.filter((r) =>
          event.signups.some((s) => s.assignment === r.id && !s.isPug),
        )
        const scoredRostersCount = nonEmptyRosters.filter((r) => Boolean(r.scoredBy)).length
        const benchRequired = benchSignups.some((s) => !s.isPug)
        const totalRequiredGroups = nonEmptyRosters.length + (benchRequired ? 1 : 0)
        const totalApprovedGroups = scoredRostersCount + (benchRequired && event.benchScoredBy ? 1 : 0)
        const allGroupsScored = totalRequiredGroups > 0 && totalApprovedGroups === totalRequiredGroups
        const canArchiveNow = eventHasStarted && allGroupsScored

        const postraidSections: {
          id: string
          kind: 'roster' | 'bench' | 'pool'
          name: string
          color: string
          scoredBy?: string
          members: RaidEventSignup[]
        }[] = [
          ...event.rosters.map((r, rIdx) => ({
            id: r.id,
            kind: 'roster' as const,
            name: r.name,
            color: r.color || ROSTER_COLOR_PRESETS[rIdx % ROSTER_COLOR_PRESETS.length].hex,
            scoredBy: r.scoredBy,
            members: event.signups.filter((s) => s.assignment === r.id),
          })),
          ...(benchSignups.length > 0
            ? [
                {
                  id: 'BENCH',
                  kind: 'bench' as const,
                  name: 'Yedek / Bench',
                  color: '#22d3ee',
                  scoredBy: event.benchScoredBy,
                  members: benchSignups,
                },
              ]
            : []),
          ...(poolSignups.length > 0
            ? [
                {
                  id: 'POOL',
                  kind: 'pool' as const,
                  name: 'Atanmamış Havuz / İptal',
                  color: '#94a3b8',
                  members: poolSignups,
                },
              ]
            : []),
        ]

        const visibleSections =
          postraidGroupFilter === 'all'
            ? postraidSections
            : postraidSections.filter((sec) => sec.id === postraidGroupFilter)

        return (
          <div className="space-y-4">
            <Panel className="border-gold/35">
              <PanelTitle
                icon={Archive}
                action={
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge
                      className={
                        allGroupsScored
                          ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                          : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                      }
                    >
                      Onaylanan Gruplar: {totalApprovedGroups} / {totalRequiredGroups}
                    </Badge>
                    <GoldButton
                      disabled={busy || !canArchiveNow}
                      onClick={onOpenArchive}
                      title={
                        !eventHasStarted
                          ? 'Etkinlik başlangıç saati gelmeden arşivleme yapılamaz.'
                          : !allGroupsScored
                            ? 'Arşivlemeden önce tüm dolu grupların puanlamasını onaylamalısınız.'
                            : 'Etkinliği arşivle ve puanları Devam Takibine işle'
                      }
                    >
                      <Archive className="size-4" />
                      Tamamla, Puanları İşle &amp; Arşivle
                    </GoldButton>
                  </div>
                }
              >
                Raid Sonu Katılım İşleme — {event.raidName}
              </PanelTitle>

              {!eventHasStarted && (
                <div className="mb-3 flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-200">
                  <Lock className="mt-0.5 size-4 shrink-0 text-amber-300" />
                  <span>
                    <strong>Etkinlik henüz başlamadı ({formatTrDateTime(event.scheduledAt)}).</strong> Puanlama, grup onayı ve arşivleme işlemleri etkinlik saati geldiğinde otomatik olarak açılır.
                  </span>
                </div>
              )}

              <p className="mb-3 text-xs text-muted-foreground">
                Her satır başlangıçta <strong className="text-silver">&quot;İncelenmedi&quot;</strong> olarak açılır. Etkinlik bitince officer kendi grubundaki oyuncuların fiilî durumunu işaretleyip{' '}
                <strong className="text-emerald-300">&quot;Grubu Onayla&quot;</strong> düğmesine basar. Tüm dolu gruplar onaylandığında arşivleme açılır.
              </p>

              {/* Quick Group Filter Bar */}
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setPostraidGroupFilter('all')}
                  className={cn(
                    'cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition',
                    postraidGroupFilter === 'all'
                      ? 'border-gold/60 bg-gold/15 text-gold'
                      : 'border-border bg-[#071422] text-muted-foreground hover:text-foreground',
                  )}
                >
                  Tüm Gruplar ({event.signups.length})
                </button>
                {postraidSections.map((sec) => {
                  const selected = postraidGroupFilter === sec.id
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      onClick={() => setPostraidGroupFilter(sec.id)}
                      className={cn(
                        'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition',
                        selected
                          ? 'bg-white/10 text-foreground'
                          : 'border-border bg-[#071422] text-muted-foreground hover:text-foreground',
                      )}
                      style={selected ? { borderColor: sec.color, color: sec.color } : undefined}
                    >
                      <span className="size-2 rounded-full" style={{ backgroundColor: sec.color }} />
                      <span>{sec.name}</span>
                      <span className="opacity-70">({sec.members.length})</span>
                      {sec.scoredBy && <CheckCircle2 className="size-3.5 text-emerald-400" />}
                    </button>
                  )
                })}
              </div>
            </Panel>

            {/* Separate Scoring Card Per Group */}
            {visibleSections.map((sec) => {
              const isCollapsed = Boolean(collapsedPostraidGroups[sec.id])
              const isScored = Boolean(sec.scoredBy)
              const guildMembersInSec = sec.members.filter((m) => !m.isPug)
              const unscoredInSec = guildMembersInSec.filter(
                (m) => m.attendanceOutcome === 'NONE' && m.confirmStatus !== 'DECLINED_EXCUSED',
              ).length

              return (
                <Panel
                  key={sec.id}
                  className="relative overflow-hidden"
                  style={{ borderColor: `${sec.color}55` }}
                >
                  <div
                    className="pointer-events-none absolute inset-x-0 top-0 h-1"
                    style={{ backgroundColor: sec.color }}
                  />
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/60 pb-3">
                    <button
                      type="button"
                      onClick={() =>
                        setCollapsedPostraidGroups((prev) => ({ ...prev, [sec.id]: !prev[sec.id] }))
                      }
                      aria-expanded={!isCollapsed}
                      className="group flex cursor-pointer items-center gap-2 text-left"
                    >
                      <span
                        className="size-2.5 shrink-0 rounded-full"
                        style={{ backgroundColor: sec.color, boxShadow: `0 0 8px ${sec.color}` }}
                      />
                      <h3 className="font-display text-base font-bold" style={{ color: sec.color }}>
                        {sec.name}
                      </h3>
                      <ChevronDown
                        className={cn(
                          'size-4 text-muted-foreground transition-transform duration-200 group-hover:text-foreground',
                          isCollapsed && '-rotate-90',
                        )}
                      />
                      <span className="text-xs text-muted-foreground">({sec.members.length} oyuncu)</span>
                      {isScored && (
                        <Badge className="border-emerald-500/40 bg-emerald-500/15 text-[11px] text-emerald-300">
                          <CheckCircle2 className="size-3" />
                          Onaylandı · {sec.scoredBy}
                        </Badge>
                      )}
                      {!isScored && unscoredInSec > 0 && sec.kind !== 'pool' && (
                        <Badge className="border-amber-500/35 bg-amber-500/10 text-[10px] text-amber-300">
                          {unscoredInSec} İncelenmedi
                        </Badge>
                      )}
                    </button>

                    <div className="flex flex-wrap items-center gap-2">
                      {sec.kind === 'roster' && guildMembersInSec.length > 0 && (
                        <GhostButton
                          type="button"
                          disabled={busy || !eventHasStarted}
                          onClick={() =>
                            onBatchSetOutcome(
                              guildMembersInSec.map((m) => ({
                                signupId: m.id,
                                flags:
                                  m.confirmStatus === 'DECLINED_EXCUSED'
                                    ? { excused: true }
                                    : { attended: true },
                              })),
                              `${sec.name} üyeleri "Katıldı (+${baseRaidPts}p)" olarak işaretlendi.`,
                            )
                          }
                          className="px-2.5 py-1.5 text-[11px]"
                        >
                          <Check className="size-3.5" />
                          Tümünü Katıldı (+{baseRaidPts}p)
                        </GhostButton>
                      )}
                      {sec.kind === 'bench' && guildMembersInSec.length > 0 && (
                        <GhostButton
                          type="button"
                          disabled={busy || !eventHasStarted}
                          onClick={() =>
                            onBatchSetOutcome(
                              guildMembersInSec.map((m) => ({
                                signupId: m.id,
                                flags:
                                  m.confirmStatus === 'DECLINED_EXCUSED'
                                    ? { excused: true }
                                    : { benchReady: true },
                              })),
                              `Bench üyeleri "Yedek (+${rules.benchReadyPoints ?? 6}p)" olarak işaretlendi.`,
                            )
                          }
                          className="px-2.5 py-1.5 text-[11px]"
                        >
                          <Check className="size-3.5" />
                          Tümünü Yedek (+{rules.benchReadyPoints ?? 6}p)
                        </GhostButton>
                      )}
                      {(sec.kind === 'roster' || sec.kind === 'bench') && guildMembersInSec.length > 0 && (
                        <button
                          type="button"
                          disabled={busy || !eventHasStarted || (!isScored && unscoredInSec > 0)}
                          onClick={() => onMarkRosterScored(sec.id, !isScored)}
                          title={
                            !eventHasStarted
                              ? 'Etkinlik başlamadan onaylanamaz'
                              : !isScored && unscoredInSec > 0
                                ? `Önce incelenmemiş ${unscoredInSec} oyuncunun durumunu işaretleyin`
                                : undefined
                          }
                          className={cn(
                            'inline-flex cursor-pointer items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-45',
                            isScored
                              ? 'border-emerald-500/50 bg-emerald-500/20 text-emerald-200 hover:bg-emerald-500/30'
                              : 'border-gold/50 bg-gold/15 text-gold hover:bg-gold/25',
                          )}
                        >
                          <CheckCircle2 className="size-3.5" />
                          {isScored ? 'Onayı Kaldır' : sec.kind === 'bench' ? 'Bench Onayla' : 'Grubu Onayla'}
                        </button>
                      )}
                    </div>
                  </div>

                  {!isCollapsed && (
                    <div className="mt-3">
                      {sec.members.length === 0 ? (
                        <p className="py-4 text-center text-xs text-muted-foreground">
                          Bu grupta atanmış oyuncu yok.
                        </p>
                      ) : (
                        <div className="overflow-x-auto">
                          <table className="w-full text-left text-xs">
                            <thead>
                              <tr className="border-b border-border/60 text-muted-foreground uppercase">
                                <th className="py-2 pr-3">Karakter</th>
                                <th className="py-2 pr-3">Konfirmasyon</th>
                                <th className="py-2 pr-3">Ana Durum (Tek Seçim) &amp; Cezalar</th>
                                <th className="py-2 text-right">Hesaplanan Puan</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-border/40">
                              {sec.members.map((s) => {
                                const defaultOutcome: AttendanceOutcome =
                                  s.attendanceOutcome !== 'NONE'
                                    ? s.attendanceOutcome
                                    : s.confirmStatus === 'DECLINED_EXCUSED'
                                      ? 'EXCUSED'
                                      : 'NONE'
                                const activeFlags: AttendanceFlags = s.attendanceFlags
                                  ? s.attendanceFlags
                                  : resolveAttendanceFlags({ attendanceOutcome: defaultOutcome })
                                const isUnscored = deriveOutcomeFromFlags(activeFlags) === 'NONE'
                                const previewBreakdown = calculateSignupPoints(
                                  {
                                    ...s,
                                    attendanceOutcome: deriveOutcomeFromFlags(activeFlags),
                                    attendanceFlags: activeFlags,
                                  },
                                  event.size,
                                  rules,
                                )

                                const toggleFlag = (key: keyof AttendanceFlags) => {
                                  if (!eventHasStarted) return
                                  const nextVal = !activeFlags[key]
                                  let next: AttendanceFlags = { ...activeFlags }
                                  if (key === 'attended') {
                                    next = nextVal ? { attended: true } : {}
                                  } else if (key === 'benchReady') {
                                    next = nextVal ? { benchReady: true } : {}
                                  } else if (key === 'late') {
                                    next = nextVal
                                      ? { attended: true, late: true, missingPrep: Boolean(activeFlags.missingPrep) }
                                      : {
                                          attended: Boolean(activeFlags.attended || activeFlags.missingPrep),
                                          missingPrep: Boolean(activeFlags.missingPrep),
                                        }
                                  } else if (key === 'missingPrep') {
                                    next = nextVal
                                      ? { attended: true, late: Boolean(activeFlags.late), missingPrep: true }
                                      : {
                                          attended: Boolean(activeFlags.attended || activeFlags.late),
                                          late: Boolean(activeFlags.late),
                                        }
                                  } else if (key === 'excused') {
                                    next = nextVal ? { excused: true } : {}
                                  } else if (key === 'noShow') {
                                    next = nextVal ? { noShow: true } : {}
                                  }
                                  onSetOutcome(s.id, next)
                                }

                                const primaryItems: {
                                  key: keyof AttendanceFlags
                                  label: string
                                  pts: string
                                  activeCls: string
                                }[] = [
                                  {
                                    key: 'attended',
                                    label: 'Katıldı',
                                    pts: `+${baseRaidPts}p`,
                                    activeCls: 'border-emerald-500/60 bg-emerald-500/15 text-emerald-200',
                                  },
                                  {
                                    key: 'benchReady',
                                    label: 'Yedek',
                                    pts: `+${rules.benchReadyPoints ?? 6}p`,
                                    activeCls: 'border-gold/60 bg-gold/15 text-gold',
                                  },
                                  {
                                    key: 'excused',
                                    label: 'Mazeret',
                                    pts: '0p',
                                    activeCls: 'border-slate-400/60 bg-slate-500/20 text-slate-200',
                                  },
                                  {
                                    key: 'noShow',
                                    label: 'No-Show',
                                    pts: `${rules.noShowPenalty}p`,
                                    activeCls: 'border-rose-500/60 bg-rose-500/15 text-rose-200',
                                  },
                                ]

                                const penaltyItems: {
                                  key: keyof AttendanceFlags
                                  label: string
                                  pts: string
                                  activeCls: string
                                  accentCls: string
                                }[] = [
                                  {
                                    key: 'late',
                                    label: 'Geç',
                                    pts: `${rules.latePenalty}p`,
                                    activeCls: 'border-amber-500/60 bg-amber-500/15 text-amber-200',
                                    accentCls: 'accent-amber-400',
                                  },
                                  {
                                    key: 'missingPrep',
                                    label: 'Eksik',
                                    pts: `${rules.missingPrepPenalty}p`,
                                    activeCls: 'border-orange-500/60 bg-orange-500/15 text-orange-200',
                                    accentCls: 'accent-orange-400',
                                  },
                                ]

                                const penaltiesDisabled =
                                  busy ||
                                  !eventHasStarted ||
                                  Boolean(activeFlags.excused || activeFlags.noShow || activeFlags.benchReady)

                                return (
                                  <tr key={s.id} className="hover:bg-white/[0.02]">
                                    <td
                                      className="py-2.5 pr-3 font-semibold"
                                      style={{ color: CLASS_COLORS[s.wowClass] || '#fff' }}
                                    >
                                      <span className="inline-flex flex-wrap items-center gap-1.5">
                                        <span>{s.characterName}</span>
                                        {s.isPug ? (
                                          <PugBadge signup={s} />
                                        ) : (
                                          <>
                                            {(() => {
                                              const rk = rankByUser.get(s.username.toLowerCase())
                                              return rk ? (
                                                <RankPill
                                                  label={rk.label}
                                                  color={rk.color}
                                                  armoryRankId={rk.armoryRankId}
                                                />
                                              ) : null
                                            })()}
                                            <PointsPill points={pointsByUser.get(s.username.toLowerCase()) ?? 0} />
                                          </>
                                        )}
                                      </span>
                                      <span className="ml-1.5 text-[11px] font-normal text-muted-foreground">
                                        ({s.spec})
                                      </span>
                                    </td>
                                    <td className="py-2.5 pr-3">
                                      {s.isPug ? (
                                        <Badge className="border-fuchsia-500/35 bg-fuchsia-500/10 text-fuchsia-200">
                                          Misafir (PUG)
                                        </Badge>
                                      ) : (
                                        <div className="flex flex-wrap items-center gap-1">
                                          <Badge
                                            className={
                                              s.confirmStatus === 'CONFIRMED'
                                                ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
                                                : s.confirmStatus === 'DECLINED_EXCUSED'
                                                  ? 'border-slate-500/40 bg-slate-500/10 text-slate-300'
                                                  : 'border-amber-500/40 bg-amber-500/10 text-amber-300'
                                            }
                                          >
                                            {s.confirmStatus === 'CONFIRMED'
                                              ? 'Onaylı'
                                              : s.confirmStatus === 'DECLINED_EXCUSED'
                                                ? 'Mazeretli İptal'
                                                : 'Onay Bekliyor'}
                                          </Badge>
                                          {s.noSignupPoint && (
                                            <span title="İmza atmadan yetkili tarafından eklendi — imza puanı (0p) verilmez">
                                              <Badge className="border-slate-500/40 bg-slate-500/10 text-slate-300">
                                                İmza 0p
                                              </Badge>
                                            </span>
                                          )}
                                        </div>
                                      )}
                                    </td>
                                    <td className="py-2.5 pr-3">
                                      {s.isPug ? (
                                        <span className="text-[11px] text-muted-foreground">
                                          Tek seferlik misafir — puanlamaya dahil edilmez
                                        </span>
                                      ) : (
                                        <div className="flex flex-wrap items-center gap-2">
                                        <div className="inline-flex flex-wrap items-center gap-1">
                                          {primaryItems.map((item) => {
                                            const selected = Boolean(activeFlags[item.key])
                                            return (
                                              <button
                                                key={item.key}
                                                type="button"
                                                disabled={busy || !eventHasStarted}
                                                onClick={() => toggleFlag(item.key)}
                                                className={cn(
                                                  'inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition select-none disabled:cursor-not-allowed disabled:opacity-45',
                                                  selected
                                                    ? item.activeCls
                                                    : 'border-border/60 bg-[#071422]/80 text-muted-foreground hover:border-border hover:text-silver',
                                                )}
                                              >
                                                <span>{item.label}</span>
                                                <span className="font-mono text-[10px] opacity-80">{item.pts}</span>
                                              </button>
                                            )
                                          })}
                                        </div>

                                        <span className="hidden h-4 w-px bg-border/70 sm:inline-block" aria-hidden />

                                        <div className="inline-flex flex-wrap items-center gap-1">
                                          {penaltyItems.map((item) => {
                                            const checked = Boolean(activeFlags[item.key])
                                            return (
                                              <label
                                                key={item.key}
                                                className={cn(
                                                  'inline-flex cursor-pointer items-center gap-1 rounded-md border px-2 py-1 text-[11px] font-semibold transition select-none',
                                                  penaltiesDisabled && 'pointer-events-none opacity-40',
                                                  checked
                                                    ? item.activeCls
                                                    : 'border-border/60 bg-[#071422]/80 text-muted-foreground hover:border-border hover:text-silver',
                                                )}
                                              >
                                                <input
                                                  type="checkbox"
                                                  disabled={penaltiesDisabled}
                                                  checked={checked}
                                                  onChange={() => toggleFlag(item.key)}
                                                  className={cn('size-3 cursor-pointer', item.accentCls)}
                                                />
                                                <span>{item.label}</span>
                                                <span className="font-mono text-[10px] opacity-80">{item.pts}</span>
                                              </label>
                                            )
                                          })}
                                        </div>
                                      </div>
                                      )}
                                    </td>
                                    <td className="py-2.5 text-right font-mono font-bold">
                                      {s.isPug ? (
                                        <span className="rounded border border-fuchsia-500/35 bg-fuchsia-500/10 px-2 py-0.5 font-sans text-[11px] font-semibold text-fuchsia-200">
                                          Puan Dışı (0p)
                                        </span>
                                      ) : isUnscored ? (
                                        <span className="rounded border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 font-sans text-[11px] font-semibold text-amber-300">
                                          İncelenmedi
                                        </span>
                                      ) : (
                                        <>
                                          <span
                                            className={
                                              previewBreakdown.total > 0
                                                ? 'text-emerald-300'
                                                : previewBreakdown.total < 0
                                                  ? 'text-rose-400'
                                                  : 'text-muted-foreground'
                                            }
                                          >
                                            {previewBreakdown.total > 0 ? `+${previewBreakdown.total}` : previewBreakdown.total}p
                                          </span>
                                          <span className="ml-1.5 text-[10px] font-normal text-muted-foreground">
                                            (İmza:{previewBreakdown.signup}, Onay:{previewBreakdown.confirm},{' '}
                                            {activeFlags.benchReady ? 'Yedek' : 'Raid'}:{previewBreakdown.raid}
                                            {previewBreakdown.penalty < 0 ? `, Ceza:${previewBreakdown.penalty}` : ''})
                                          </span>
                                        </>
                                      )}
                                    </td>
                                  </tr>
                                )
                              })}
                            </tbody>
                          </table>
                        </div>
                      )}
                    </div>
                  )}
                </Panel>
              )
            })}
          </div>
        )
      })()}
    </div>
  )
}
