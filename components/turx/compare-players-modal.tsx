'use client'

import { ArrowLeftRight, CheckCircle2, Flame, Shield, Sparkles, XCircle } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { CLASS_COLORS } from '@/lib/guild-data'
import {
  COMBAT_SLOT_LABELS,
  ROLE_GROUP_LABELS,
  type CombatSlotKey,
  type EvaluatedReadinessRow,
  type EvaluatedSlotDetail,
  type GearQualityType,
} from '@/lib/raid-readiness'
import { cn } from '@/lib/utils'
import { ReadinessItemTooltipTrigger } from './readiness-item-tooltip'
import { GhostButton, Modal, inputClass } from './ui'

const QUALITY_COLORS: Record<GearQualityType, { text: string; border: string }> = {
  LEGENDARY: { text: '#ff8000', border: '#ff800088' },
  EPIC: { text: '#c084fc', border: '#a335ee88' },
  RARE: { text: '#60a5fa', border: '#0070dd88' },
  UNCOMMON: { text: '#4ade80', border: '#1eff0066' },
  COMMON: { text: '#cbd5e1', border: '#94a3b855' },
  POOR: { text: '#94a3b8', border: '#64748b55' },
}

const SLOT_ORDER = Object.keys(COMBAT_SLOT_LABELS) as CombatSlotKey[]

function EnchantChip({ slot }: { slot: EvaluatedSlotDetail | null }) {
  if (!slot?.item) return null
  if (slot.hasPermanentEnchant) {
    const isLow = slot.enchantTier === 'low'
    return (
      <span
        className={cn(
          'inline-flex max-w-full items-center gap-1 truncate text-[10px]',
          isLow ? 'text-amber-300' : 'text-emerald-300',
        )}
        title={slot.enchantText || undefined}
      >
        <span className={cn('size-1.5 shrink-0 rounded-full', isLow ? 'bg-amber-400' : 'bg-emerald-400')} />
        <span className="truncate">{slot.enchantText}</span>
      </span>
    )
  }
  if (slot.enchantRequired) {
    return (
      <span className="inline-flex items-center gap-1 text-[10px] font-semibold text-rose-300">
        <XCircle className="size-2.5 shrink-0" /> Enchant Eksik
      </span>
    )
  }
  return <span className="text-[10px] text-muted-foreground/45">Opsiyonel</span>
}

function CompareSlotCell({
  slot,
  isHigherEp,
}: {
  slot: EvaluatedSlotDetail | null
  isHigherEp: boolean
}) {
  if (!slot || !slot.item) {
    return (
      <div className="flex h-full items-center justify-between rounded-lg border border-dashed border-border/50 bg-[#06101d]/60 px-2.5 py-2 text-[11px] text-muted-foreground/60">
        <span>—</span>
        <span className="font-mono text-[10px]">0 EP</span>
      </div>
    )
  }
  const q = QUALITY_COLORS[slot.item.quality] || QUALITY_COLORS.COMMON
  return (
    <div
      className={cn(
        'flex items-center justify-between gap-2 rounded-lg border px-2.5 py-2 transition',
        slot.enchantRequired && !slot.hasPermanentEnchant
          ? 'border-amber-500/40 bg-amber-500/[0.05]'
          : isHigherEp
            ? 'border-emerald-500/35 bg-emerald-500/[0.04]'
            : 'border-border/60 bg-[#071422]',
      )}
    >
      <ReadinessItemTooltipTrigger slot={slot}>
        {slot.item.iconUrl ? (
          <img
            src={slot.item.iconUrl}
            alt={slot.item.name}
            style={{ borderColor: q.border }}
            className="size-8 shrink-0 rounded border object-cover"
            referrerPolicy="no-referrer"
          />
        ) : (
          <div className="size-8 shrink-0 rounded border border-border/60 bg-black/30" />
        )}
        <div className="min-w-0">
          <p className="truncate text-[11px] font-bold leading-tight" style={{ color: q.text }}>
            {slot.item.name}
          </p>
          <div className="mt-0.5 flex items-center gap-1.5">
            {(slot.item.itemLevel || slot.item.reqLevel) && (
              <span className="font-mono text-[9px] text-muted-foreground">
                iLvL {slot.item.itemLevel ?? slot.item.reqLevel}
              </span>
            )}
            <EnchantChip slot={slot} />
          </div>
        </div>
      </ReadinessItemTooltipTrigger>
      <span
        className={cn(
          'shrink-0 font-mono text-[11px] font-bold tabular-nums',
          isHigherEp ? 'text-emerald-300' : 'text-gold',
        )}
      >
        +{slot.epContribution}
      </span>
    </div>
  )
}

export function ComparePlayersModal({
  open,
  onClose,
  rows,
  initialLeftUsername,
}: {
  open: boolean
  onClose: () => void
  rows: EvaluatedReadinessRow[]
  initialLeftUsername?: string | null
}) {
  const scannedRows = useMemo(
    () =>
      rows
        .filter((r) => r.status !== 'UNSCANNED')
        .sort((a, b) => b.normalizedEp - a.normalizedEp || a.characterName.localeCompare(b.characterName, 'tr')),
    [rows],
  )

  const [leftUser, setLeftUser] = useState<string>('')
  const [rightUser, setRightUser] = useState<string>('')

  useEffect(() => {
    if (!open || scannedRows.length === 0) return
    const first =
      (initialLeftUsername &&
        scannedRows.find((r) => r.username.toLowerCase() === initialLeftUsername.toLowerCase())) ||
      scannedRows[0]
    const sameRolePeer = scannedRows.find(
      (r) =>
        r.username.toLowerCase() !== first.username.toLowerCase() &&
        (r.wowClass === first.wowClass || r.roleGroup === first.roleGroup),
    )
    const fallbackPeer = scannedRows.find((r) => r.username.toLowerCase() !== first.username.toLowerCase())
    setLeftUser(first.username)
    setRightUser((sameRolePeer || fallbackPeer || first).username)
  }, [open, initialLeftUsername, scannedRows])

  const leftRow = useMemo(
    () => scannedRows.find((r) => r.username.toLowerCase() === leftUser.toLowerCase()) || null,
    [scannedRows, leftUser],
  )
  const rightRow = useMemo(
    () => scannedRows.find((r) => r.username.toLowerCase() === rightUser.toLowerCase()) || null,
    [scannedRows, rightUser],
  )

  const leftSlots = useMemo(() => {
    const m = new Map<CombatSlotKey, EvaluatedSlotDetail>()
    for (const s of leftRow?.slots || []) m.set(s.slot, s)
    return m
  }, [leftRow])

  const rightSlots = useMemo(() => {
    const m = new Map<CombatSlotKey, EvaluatedSlotDetail>()
    for (const s of rightRow?.slots || []) m.set(s.slot, s)
    return m
  }, [rightRow])

  const statComparisons = useMemo(() => {
    if (!leftRow || !rightRow) return []
    const items: Array<{ label: string; a: number; b: number; suffix?: string }> = [
      { label: 'Hazırlık Puanı', a: leftRow.normalizedEp, b: rightRow.normalizedEp },
      { label: 'Ekipman (650)', a: leftRow.scoreBreakdown.gearScore, b: rightRow.scoreBreakdown.gearScore },
      { label: 'Cap & Rol (200)', a: leftRow.scoreBreakdown.capScore, b: rightRow.scoreBreakdown.capScore },
      { label: 'Enchant (150)', a: leftRow.scoreBreakdown.enchantScore, b: rightRow.scoreBreakdown.enchantScore },
      { label: 'Ort. iLvL', a: leftRow.avgItemLevel ?? 0, b: rightRow.avgItemLevel ?? 0 },
      { label: 'Hit %', a: leftRow.hit.percent, b: rightRow.hit.percent, suffix: '%' },
      { label: 'Crit Rating', a: leftRow.totals.critRating, b: rightRow.totals.critRating },
      { label: 'Haste Rating', a: leftRow.totals.hasteRating, b: rightRow.totals.hasteRating },
      { label: 'Spell Power', a: leftRow.totals.sp, b: rightRow.totals.sp },
      { label: 'Healing', a: leftRow.totals.heal, b: rightRow.totals.heal },
      { label: 'Attack Power', a: leftRow.totals.ap, b: rightRow.totals.ap },
      { label: 'Stamina', a: leftRow.totals.stam, b: rightRow.totals.stam },
      { label: 'Defense (+)', a: leftRow.defense.bonusSkill, b: rightRow.defense.bonusSkill },
      { label: 'Fire Res', a: leftRow.resistances?.fire ?? 0, b: rightRow.resistances?.fire ?? 0 },
    ]
    return items.filter((it, idx) => idx < 5 || it.a > 0 || it.b > 0)
  }, [leftRow, rightRow])

  return (
    <Modal open={open} onClose={onClose} title="Yan Yana Ekipman & Puan Kıyaslama" className="max-w-5xl">
      {scannedRows.length < 2 ? (
        <p className="py-6 text-center text-xs text-muted-foreground">
          Kıyaslama yapabilmek için en az 2 taranmış karakter gerekiyor.
        </p>
      ) : (
        <div className="space-y-4 text-xs">
          {/* Player Selectors */}
          <div className="grid items-center gap-2 sm:grid-cols-[1fr_auto_1fr]">
            <select
              value={leftUser}
              onChange={(e) => setLeftUser(e.target.value)}
              className={cn(inputClass, 'py-2 text-xs font-semibold')}
            >
              {scannedRows.map((r) => (
                <option key={`L-${r.username}`} value={r.username}>
                  {r.characterName} ({r.spec} {r.wowClass}) · {r.normalizedEp} puan
                </option>
              ))}
            </select>

            <GhostButton
              onClick={() => {
                setLeftUser(rightUser)
                setRightUser(leftUser)
              }}
              className="mx-auto px-2.5 py-2"
              title="Oyuncuları yer değiştir"
            >
              <ArrowLeftRight className="size-3.5" />
            </GhostButton>

            <select
              value={rightUser}
              onChange={(e) => setRightUser(e.target.value)}
              className={cn(inputClass, 'py-2 text-xs font-semibold')}
            >
              {scannedRows.map((r) => (
                <option key={`R-${r.username}`} value={r.username}>
                  {r.characterName} ({r.spec} {r.wowClass}) · {r.normalizedEp} puan
                </option>
              ))}
            </select>
          </div>

          {leftRow && rightRow && (
            <>
              {/* Score & Readiness Banner */}
              <div className="grid gap-3 sm:grid-cols-2">
                {[leftRow, rightRow].map((row, idx) => {
                  const other = idx === 0 ? rightRow : leftRow
                  const diff = row.normalizedEp - other.normalizedEp
                  return (
                    <div
                      key={row.username}
                      className="rounded-xl border border-border/70 bg-[#071422] p-3"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0">
                          <p
                            className="truncate font-display text-sm font-bold"
                            style={{ color: CLASS_COLORS[row.wowClass] }}
                          >
                            {row.characterName}
                          </p>
                          <p className="text-[11px] text-muted-foreground">
                            Lv{row.level ?? '?'} · {row.spec} ({ROLE_GROUP_LABELS[row.roleGroup]})
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="font-mono text-xl font-bold text-gold tabular-nums">
                            {row.normalizedEp}
                          </span>
                          {diff !== 0 && (
                            <span
                              className={cn(
                                'ml-1.5 rounded px-1.5 py-0.5 font-mono text-[10px] font-bold',
                                diff > 0
                                  ? 'bg-emerald-500/15 text-emerald-300'
                                  : 'bg-rose-500/15 text-rose-300',
                              )}
                            >
                              {diff > 0 ? `+${diff}` : diff}
                            </span>
                          )}
                        </div>
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[10px] text-muted-foreground">
                        <span className="rounded border border-border/60 bg-[#0a1a2c] px-2 py-0.5">
                          Enchant:{' '}
                          <strong className="text-emerald-300">{row.enchants.highCount}🟢</strong>
                          {row.enchants.lowCount > 0 && (
                            <strong className="ml-1 text-amber-300">{row.enchants.lowCount}🟡</strong>
                          )}
                          {row.enchants.missingCount > 0 && (
                            <strong className="ml-1 text-rose-300">{row.enchants.missingCount}🔴</strong>
                          )}
                        </span>
                        <span className="inline-flex items-center gap-1 rounded border border-border/60 bg-[#0a1a2c] px-2 py-0.5">
                          <Flame className="size-3 text-orange-400" /> FR:{' '}
                          <strong className="text-foreground">{row.resistances?.fire ?? 0}</strong>
                        </span>
                        <span className="inline-flex items-center gap-1 rounded border border-border/60 bg-[#0a1a2c] px-2 py-0.5">
                          {row.onyxiaAttuned ? (
                            <>
                              <CheckCircle2 className="size-3 text-emerald-400" />
                              <span className="text-emerald-300">Onyxia OK</span>
                            </>
                          ) : (
                            <>
                              <Shield className="size-3 text-slate-400" />
                              <span>Onyxia Yok</span>
                            </>
                          )}
                        </span>
                        {row.professions && row.professions.length > 0 && (
                          <span className="rounded border border-border/60 bg-[#0a1a2c] px-2 py-0.5">
                            {row.professions.map((p) => `${p.name} ${p.skill}`).join(' · ')}
                          </span>
                        )}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Compact Key Metrics Comparison Grid */}
              <div className="grid gap-1.5 rounded-xl border border-border/60 bg-[#06101d] p-3 sm:grid-cols-2 lg:grid-cols-3">
                {statComparisons.map((st) => {
                  const aWins = st.a > st.b
                  const bWins = st.b > st.a
                  return (
                    <div
                      key={st.label}
                      className="flex items-center justify-between gap-2 rounded-md border border-border/40 bg-[#091626] px-2.5 py-1.5 text-[11px]"
                    >
                      <span
                        className={cn(
                          'font-mono font-bold tabular-nums',
                          aWins ? 'text-emerald-300' : 'text-foreground/85',
                        )}
                      >
                        {st.a}
                        {st.suffix || ''}
                      </span>
                      <span className="text-[10px] text-muted-foreground">{st.label}</span>
                      <span
                        className={cn(
                          'font-mono font-bold tabular-nums',
                          bWins ? 'text-emerald-300' : 'text-foreground/85',
                        )}
                      >
                        {st.b}
                        {st.suffix || ''}
                      </span>
                    </div>
                  )
                })}
              </div>

              {/* 17-Slot Side-by-Side Gear Comparison */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-[11px] font-bold text-gold uppercase">
                  <Sparkles className="size-3.5" /> 17 Slot Ekipman Kıyaslaması (İkonlara gelince detay açılır)
                </div>
                <div className="space-y-1.5">
                  {SLOT_ORDER.map((slotKey) => {
                    const aSlot = leftSlots.get(slotKey) || null
                    const bSlot = rightSlots.get(slotKey) || null
                    if (!aSlot && !bSlot) return null
                    const aEp = aSlot?.epContribution ?? 0
                    const bEp = bSlot?.epContribution ?? 0
                    return (
                      <div
                        key={slotKey}
                        className="grid items-stretch gap-2 sm:grid-cols-[1fr_92px_1fr]"
                      >
                        <CompareSlotCell slot={aSlot} isHigherEp={aEp > bEp} />
                        <div className="flex items-center justify-center rounded-lg border border-border/40 bg-[#050d18] px-1.5 text-center text-[10px] font-semibold text-muted-foreground uppercase">
                          {COMBAT_SLOT_LABELS[slotKey]}
                        </div>
                        <CompareSlotCell slot={bSlot} isHigherEp={bEp > aEp} />
                      </div>
                    )
                  })}
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </Modal>
  )
}
