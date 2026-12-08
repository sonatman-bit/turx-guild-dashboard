'use client'

import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  RefreshCw,
  Shield,
  Sparkles,
  XCircle,
} from 'lucide-react'
import { useCallback, useEffect, useState } from 'react'
import { authHeaders } from '@/lib/client-session'
import { CLASS_COLORS } from '@/lib/guild-data'
import type {
  EvaluatedReadinessRow,
  GearQualityType,
  ReadinessStatus,
  ScoringWeights,
} from '@/lib/raid-readiness'
import { cn } from '@/lib/utils'
import { useToast } from './toast'
import { Badge, GoldButton, Panel } from './ui'

type SelfReadinessPayload = {
  ok: boolean
  row: EvaluatedReadinessRow | null
  phaseLabel?: string
  scoring?: ScoringWeights
  minLevel?: number
  cooldownRemainingSec?: number
  isOfficer?: boolean
  found?: boolean
  message?: string
  error?: string
}

const STATUS_META: Record<ReadinessStatus, { label: string; dot: string; badge: string }> = {
  READY: {
    label: 'Raid Hazır',
    dot: 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]',
    badge: 'border-emerald-500/45 bg-emerald-500/15 text-emerald-300',
  },
  WARNING: {
    label: 'Olabilir / Eksik Var',
    dot: 'bg-amber-400 shadow-[0_0_8px_rgba(251,191,36,0.85)]',
    badge: 'border-amber-500/45 bg-amber-500/15 text-amber-200',
  },
  NOT_READY: {
    label: 'Hazır Değil',
    dot: 'bg-rose-500 shadow-[0_0_8px_rgba(244,63,94,0.85)]',
    badge: 'border-rose-500/45 bg-rose-500/15 text-rose-300',
  },
  UNSCANNED: {
    label: 'Henüz Taranmadı',
    dot: 'bg-slate-500',
    badge: 'border-slate-500/45 bg-slate-600/20 text-slate-300',
  },
}

const QUALITY_TEXT: Record<GearQualityType, string> = {
  LEGENDARY: '#ff8000',
  EPIC: '#c084fc',
  RARE: '#60a5fa',
  UNCOMMON: '#4ade80',
  COMMON: '#cbd5e1',
  POOR: '#94a3b8',
}

function formatRelative(iso: string | null | undefined): string {
  if (!iso) return 'Henüz taranmadı'
  const ts = new Date(iso).getTime()
  if (!Number.isFinite(ts)) return iso
  const diffMin = Math.floor((Date.now() - ts) / 60_000)
  if (diffMin < 1) return 'Az önce'
  if (diffMin < 60) return `${diffMin} dk önce`
  const diffHr = Math.floor(diffMin / 60)
  if (diffHr < 24) return `${diffHr} saat önce`
  return `${Math.floor(diffHr / 24)} gün önce`
}

function formatCountdown(sec: number): string {
  const m = Math.floor(sec / 60)
  const s = sec % 60
  return m > 0 ? `${m}:${String(s).padStart(2, '0')}` : `${s}sn`
}

export function ProfileReadinessCard() {
  const toast = useToast()
  const [loading, setLoading] = useState(true)
  const [scanning, setScanning] = useState(false)
  const [showSlots, setShowSlots] = useState(false)
  const [row, setRow] = useState<EvaluatedReadinessRow | null>(null)
  const [phaseLabel, setPhaseLabel] = useState('Faz 1 · MC / Onyxia')
  const [scoring, setScoring] = useState<ScoringWeights>({
    gearMaxPoints: 650,
    capMaxPoints: 200,
    enchantMaxPoints: 150,
    readyMinScore: 700,
    warnMinScore: 500,
  })
  const [cooldownSec, setCooldownSec] = useState(0)

  const loadSelf = useCallback(async () => {
    try {
      const res = await fetch('/api/raid-readiness?self=1', {
        credentials: 'same-origin',
        headers: authHeaders(),
        cache: 'no-store',
      })
      if (!res.ok) return
      const json = (await res.json()) as SelfReadinessPayload
      if (json.ok) {
        setRow(json.row)
        if (json.phaseLabel) setPhaseLabel(json.phaseLabel)
        if (json.scoring) setScoring(json.scoring)
        if (typeof json.cooldownRemainingSec === 'number') {
          setCooldownSec(json.cooldownRemainingSec)
        }
      }
    } catch {
      // silent
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    void loadSelf()
  }, [loadSelf])

  useEffect(() => {
    if (cooldownSec <= 0) return
    const timer = window.setInterval(() => {
      setCooldownSec((prev) => (prev > 1 ? prev - 1 : 0))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [cooldownSec])

  const handleScanSelf = async () => {
    setScanning(true)
    try {
      const res = await fetch('/api/raid-readiness', {
        method: 'POST',
        credentials: 'same-origin',
        headers: { 'Content-Type': 'application/json', ...authHeaders() },
        body: JSON.stringify({ action: 'scan_self' }),
      })
      const json = (await res.json().catch(() => ({}))) as SelfReadinessPayload
      if (typeof json.cooldownRemainingSec === 'number') {
        setCooldownSec(json.cooldownRemainingSec)
      }
      if (!res.ok || !json.ok) {
        toast({
          variant: 'error',
          title: res.status === 429 ? 'Kısa Bekleme Süresi' : 'Tarama Başarısız',
          description: json.error || 'Karakter Armory üzerinden güncellenemedi.',
        })
        return
      }
      if (json.row) setRow(json.row)
      if (json.phaseLabel) setPhaseLabel(json.phaseLabel)
      if (json.scoring) setScoring(json.scoring)
      toast({
        variant: json.found ? 'success' : 'error',
        title: json.found ? 'Raid Hazırlık Puanın Güncellendi' : 'Armory Yanıt Vermedi',
        description: json.message || '',
      })
    } catch {
      toast({
        variant: 'error',
        title: 'Bağlantı Hatası',
        description: 'Armory taraması tamamlanamadı.',
      })
    } finally {
      setScanning(false)
    }
  }

  if (loading || !row) return null

  const st = STATUS_META[row.status]
  const sb = row.scoreBreakdown
  const totalMax = sb?.totalMax || 1000
  const totalPct = Math.min(100, Math.round((row.normalizedEp / Math.max(1, totalMax)) * 100))
  const gearPct = Math.min(100, Math.round((sb.gearScore / Math.max(1, sb.gearMax)) * 100))
  const capPct = Math.min(100, Math.round((sb.capScore / Math.max(1, sb.capMax)) * 100))
  const enchPct = Math.min(100, Math.round((sb.enchantScore / Math.max(1, sb.enchantMax)) * 100))

  return (
    <Panel className="flex flex-col gap-4 border-cyan-500/35 bg-gradient-to-r from-[#071525] via-[#091b2f] to-[#071525] shadow-lg">
      {/* Header Row */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border/70 pb-3">
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-500/12 text-cyan-300">
            <Shield className="size-4" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-base font-bold text-foreground">
                Raid Hazırlık Durumum
              </h3>
              <Badge className="border-gold/40 bg-gold/10 text-[10px] text-gold">
                {phaseLabel}
              </Badge>
              <span
                className={cn(
                  'inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px] font-bold',
                  st.badge,
                )}
              >
                <span className={cn('size-1.5 rounded-full', st.dot)} />
                {st.label}
              </span>
            </div>
            <p className="mt-0.5 text-[11px] text-muted-foreground">
              <strong style={{ color: CLASS_COLORS[row.wowClass] }}>{row.characterName}</strong> · Lv
              {row.level ?? '?'} {row.spec} {row.wowClass} · Son Tarama:{' '}
              <strong className="text-foreground">{formatRelative(row.scannedAt)}</strong>
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={row.armoryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-lg border border-border/70 bg-[#071422] px-2.5 py-1.5 text-[11px] font-semibold text-cyan-300 transition hover:border-cyan-400/50"
          >
            Armory <ExternalLink className="size-3" />
          </a>
          <GoldButton
            type="button"
            onClick={() => void handleScanSelf()}
            disabled={scanning || cooldownSec > 0}
            className="px-3 py-1.5 text-xs"
            title="Yeni eşya veya enchant bastıysan oyundan çıkış (logout) yapıp buradan anında kendini tarayabilirsin"
          >
            <RefreshCw className={cn('size-3.5', scanning && 'animate-spin')} />
            {scanning
              ? 'Taranıyor...'
              : cooldownSec > 0
                ? `Bekle (${formatCountdown(cooldownSec)})`
                : 'Şimdi Tara'}
          </GoldButton>
        </div>
      </div>

      {/* Main Score + 3-Pillar Grid */}
      {row.status === 'UNSCANNED' ? (
        <div className="rounded-xl border border-dashed border-gold/40 bg-gold/[0.04] p-4 text-center text-xs text-muted-foreground">
          Main karakterin henüz Armory üzerinden taranmamış. Oyundan çıkış (<em>logout</em>) yaptıktan sonra yukarıdaki{' '}
          <strong className="text-gold">Şimdi Tara</strong> butonuna basarak anlık Raid Hazırlık puanını görebilirsin.
        </div>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {/* Total 0-1000 Score */}
            <div className="rounded-xl border border-gold/35 bg-[#06111e] p-3">
              <p className="text-[10px] font-bold tracking-wider text-muted-foreground uppercase">
                Toplam Puan
              </p>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span
                  className={cn(
                    'font-mono text-2xl font-extrabold tabular-nums',
                    row.normalizedEp >= scoring.readyMinScore
                      ? 'text-emerald-300'
                      : row.normalizedEp >= scoring.warnMinScore
                        ? 'text-gold'
                        : 'text-rose-400',
                  )}
                >
                  {row.normalizedEp.toLocaleString('tr-TR')}
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  / {totalMax.toLocaleString('tr-TR')}
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className={cn(
                    'h-full rounded-full transition-all',
                    row.normalizedEp >= scoring.readyMinScore
                      ? 'bg-emerald-400'
                      : row.normalizedEp >= scoring.warnMinScore
                        ? 'bg-amber-400'
                        : 'bg-rose-500',
                  )}
                  style={{ width: `${totalPct}%` }}
                />
              </div>
              <p className="mt-1.5 text-[10px] text-muted-foreground">
                🟢 ≥{scoring.readyMinScore} · 🟡 {scoring.warnMinScore}–{scoring.readyMinScore - 1}
              </p>
            </div>

            {/* Pillar 1: Gear EP */}
            <div className="rounded-xl border border-gold/25 bg-gold/[0.04] p-3">
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-[10px] font-bold text-gold uppercase">1. Ekipman &amp; EP</span>
                <span className="font-mono text-xs font-bold text-foreground tabular-nums">
                  {sb.gearScore} <span className="text-[10px] font-normal text-muted-foreground">/{sb.gearMax}</span>
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-gold transition-all" style={{ width: `${gearPct}%` }} />
              </div>
              <p className="mt-1.5 text-[10px] text-muted-foreground">
                Ham EP: <strong className="text-foreground">{row.epScore}</strong> / {row.epReadyTarget}
                {row.avgItemLevel || row.avgReqLevel ? ` · iLvL ${row.avgItemLevel ?? row.avgReqLevel}` : ''}
              </p>
            </div>

            {/* Pillar 2: Caps / Role */}
            <div className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.04] p-3">
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-[10px] font-bold text-cyan-300 uppercase">2. Cap &amp; Rol</span>
                <span className="font-mono text-xs font-bold text-foreground tabular-nums">
                  {sb.capScore} <span className="text-[10px] font-normal text-muted-foreground">/{sb.capMax}</span>
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-cyan-400 transition-all" style={{ width: `${capPct}%` }} />
              </div>
              <p className="mt-1.5 truncate text-[10px] text-muted-foreground" title={sb.capDetail}>
                {sb.capDetail}
              </p>
            </div>

            {/* Pillar 3: Enchants */}
            <div className="rounded-xl border border-purple-500/25 bg-purple-500/[0.04] p-3">
              <div className="flex items-baseline justify-between gap-1">
                <span className="text-[10px] font-bold text-purple-300 uppercase">3. Enchant</span>
                <span className="font-mono text-xs font-bold text-foreground tabular-nums">
                  {sb.enchantScore}{' '}
                  <span className="text-[10px] font-normal text-muted-foreground">/{sb.enchantMax}</span>
                </span>
              </div>
              <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full bg-purple-400 transition-all" style={{ width: `${enchPct}%` }} />
              </div>
              <p className="mt-1.5 truncate text-[10px] text-muted-foreground">
                {row.enchants.missingCount === 0 ? (
                  <span className="text-emerald-300">✓ {row.enchants.presentCount}/{row.enchants.requiredCount} tamam</span>
                ) : (
                  <span
                    className="text-amber-300"
                    title={row.enchants.missingSlots.map((m) => m.label).join(', ')}
                  >
                    Eksik ({row.enchants.missingCount}): {row.enchants.missingSlots.slice(0, 3).map((m) => m.label).join(', ')}
                    {row.enchants.missingSlots.length > 3 ? '…' : ''}
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Actionable Tip + Collapsible Gear Slot Toggle */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {row.quickTip ? (
              <div className="flex flex-1 min-w-[240px] items-center gap-2 rounded-lg border border-gold/30 bg-gold/[0.08] px-3 py-2 text-xs text-gold">
                <Sparkles className="size-3.5 shrink-0" />
                <span>
                  <strong>Öneri:</strong> {row.quickTip}
                </span>
              </div>
            ) : (
              <span />
            )}

            <button
              type="button"
              onClick={() => setShowSlots((v) => !v)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border/70 bg-[#071422] px-3 py-2 text-xs font-semibold text-muted-foreground transition hover:border-cyan-400/50 hover:text-foreground"
            >
              {showSlots ? <ChevronUp className="size-3.5" /> : <ChevronDown className="size-3.5" />}
              {showSlots ? 'Ekipman Slotlarını Gizle' : `Ekipman & Enchant Detayı (${row.slots.length} Slot)`}
            </button>
          </div>

          {showSlots && row.slots.length > 0 && (
            <div className="grid gap-2 border-t border-border/60 pt-3 sm:grid-cols-2 lg:grid-cols-3">
              {row.slots.map((slot) => (
                <div
                  key={slot.slot}
                  className={cn(
                    'flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 text-[11px]',
                    slot.isEmptyViolation
                      ? 'border-rose-500/45 bg-rose-500/10'
                      : slot.enchantRequired && !slot.hasPermanentEnchant
                        ? 'border-amber-500/40 bg-amber-500/[0.06]'
                        : 'border-border/60 bg-[#06101c]',
                  )}
                >
                  <div className="min-w-0">
                    <span className="text-[9.5px] font-semibold text-muted-foreground uppercase">
                      {slot.slotLabel}
                    </span>
                    {slot.item ? (
                      <p
                        className="truncate font-semibold"
                        style={{ color: QUALITY_TEXT[slot.item.quality] }}
                        title={slot.item.name}
                      >
                        {slot.item.name}
                      </p>
                    ) : (
                      <p className="font-semibold text-rose-300">Boş Slot</p>
                    )}
                    {slot.item && (
                      <div className="mt-0.5 text-[10px]">
                        {slot.hasPermanentEnchant ? (
                          <span className="inline-flex items-center gap-1 text-emerald-300">
                            <CheckCircle2 className="size-2.5 shrink-0" />
                            <span className="truncate">{slot.enchantText}</span>
                          </span>
                        ) : slot.enchantRequired ? (
                          <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
                            <XCircle className="size-2.5 shrink-0" /> Enchant Eksik
                          </span>
                        ) : (
                          <span className="text-muted-foreground/50">Opsiyonel</span>
                        )}
                      </div>
                    )}
                  </div>
                  <span className="shrink-0 font-mono text-[11px] font-bold text-gold tabular-nums">
                    +{slot.epContribution}
                  </span>
                </div>
              ))}
            </div>
          )}

          <p className="text-[10.5px] text-muted-foreground">
            Yeni eşya aldığında veya enchant bastığında karakterinle oyundan <strong>logout</strong> yaptıktan sonra{' '}
            <strong>Şimdi Tara</strong> butonuna basarak anında kendini güncelleyebilirsin (tüm guild ayrıca her gece
            otomatik taranır).
          </p>
        </>
      )}
    </Panel>
  )
}
