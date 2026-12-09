'use client'

import { AlertTriangle, ArrowUpRight, CheckCircle2, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import type { CompactReadinessBadgeData, ReadinessStatus } from '@/lib/raid-readiness'
import { cn } from '@/lib/utils'

const STATUS_STYLE: Record<
  ReadinessStatus,
  { dot: string; pill: string; label: string; text: string }
> = {
  READY: {
    dot: 'bg-emerald-400 shadow-[0_0_7px_rgba(52,211,153,0.85)]',
    pill: 'border-emerald-500/45 bg-emerald-500/12 text-emerald-200 hover:border-emerald-400/75',
    label: 'Hazır',
    text: 'text-emerald-300',
  },
  WARNING: {
    dot: 'bg-amber-400 shadow-[0_0_7px_rgba(251,191,36,0.85)]',
    pill: 'border-amber-500/45 bg-amber-500/12 text-amber-200 hover:border-amber-400/75',
    label: 'Eksik Var',
    text: 'text-amber-300',
  },
  NOT_READY: {
    dot: 'bg-rose-500 shadow-[0_0_7px_rgba(244,63,94,0.85)]',
    pill: 'border-rose-500/45 bg-rose-500/12 text-rose-200 hover:border-rose-400/75',
    label: 'Hazır Değil',
    text: 'text-rose-300',
  },
  UNSCANNED: {
    dot: 'bg-slate-500',
    pill: 'border-slate-600/40 bg-slate-700/20 text-slate-400',
    label: 'Taranmadı',
    text: 'text-slate-400',
  },
}

/**
 * Compact EP score + readiness status pill rendered next to a player's spec inside Raid Signup boxes.
 * Hovering (or tapping) opens a viewport-aware portal tooltip with Hit/Exp, Enchant, and Spec-Mismatch details,
 * plus a direct link to open the player's full equipment report on the Raid Hazırlık page.
 */
export function ReadinessEpPill({
  badge,
  signupSpec,
  canOpenReport,
  onOpenReport,
  variant = 'pill',
}: {
  badge?: CompactReadinessBadgeData | null
  signupSpec: string
  canOpenReport?: boolean
  onOpenReport?: (slug: string) => void
  variant?: 'pill' | 'attached'
}) {
  const triggerRef = useRef<HTMLButtonElement>(null)
  const closeTimerRef = useRef<number | null>(null)
  const [open, setOpen] = useState(false)
  const [pos, setPos] = useState<{ top: number; left: number }>({ top: 0, left: 0 })

  const armorySpecClean = (badge?.armoryActiveSpec || '').trim().toLowerCase()
  const signupSpecClean = signupSpec.trim().toLowerCase()
  const specMismatch = Boolean(
    badge &&
      badge.status !== 'UNSCANNED' &&
      armorySpecClean &&
      signupSpecClean &&
      armorySpecClean !== signupSpecClean &&
      !(armorySpecClean.includes('feral') && signupSpecClean.includes('feral')),
  )

  const updatePosition = () => {
    const el = triggerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const tooltipWidth = 285
    const estimatedHeight = 230
    const pad = 12

    let left = rect.left
    if (left + tooltipWidth > window.innerWidth - pad) {
      left = Math.max(pad, window.innerWidth - tooltipWidth - pad)
    }

    let top = rect.bottom + 6
    if (top + estimatedHeight > window.innerHeight - pad && rect.top - estimatedHeight - 6 > pad) {
      top = Math.max(pad, rect.top - estimatedHeight - 6)
    }

    setPos({ top, left })
  }

  const scheduleClose = () => {
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = window.setTimeout(() => setOpen(false), 140)
  }

  const cancelClose = () => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current)
      closeTimerRef.current = null
    }
  }

  useEffect(() => {
    if (!open) return
    updatePosition()
    const onMove = () => updatePosition()
    window.addEventListener('scroll', onMove, true)
    window.addEventListener('resize', onMove)
    return () => {
      window.removeEventListener('scroll', onMove, true)
      window.removeEventListener('resize', onMove)
    }
  }, [open])

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current)
    }
  }, [])

  if (!badge || badge.status === 'UNSCANNED') {
    return null
  }

  const st = STATUS_STYLE[badge.status]

  const displayEp = badge.normalizedEp ?? badge.epScore
  const sb = badge.scoreBreakdown
  const totalMax = sb?.totalMax ?? 1000

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onMouseEnter={() => {
          cancelClose()
          updatePosition()
          setOpen(true)
        }}
        onMouseLeave={scheduleClose}
        onFocus={() => {
          cancelClose()
          updatePosition()
          setOpen(true)
        }}
        onBlur={scheduleClose}
        onClick={(e) => {
          e.stopPropagation()
          if (canOpenReport && onOpenReport) {
            onOpenReport(badge.slug)
          } else {
            updatePosition()
            setOpen((v) => !v)
          }
        }}
        className={cn(
          variant === 'attached'
            ? cn(
                'inline-flex min-w-[60px] shrink-0 cursor-pointer items-center justify-end gap-1.5 border-l border-white/15 bg-black/30 px-2 py-0.5 font-mono text-[11px] font-bold tabular-nums transition hover:bg-black/45 focus:outline-none',
                st.text,
              )
            : cn(
                'inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border px-1.5 py-0.5 font-mono text-[10px] font-bold tabular-nums transition focus:outline-none',
                st.pill,
              ),
        )}
        title={`Hazırlık Puanı: ${displayEp.toLocaleString('tr-TR')} / ${totalMax.toLocaleString('tr-TR')} (${st.label})${sb ? ` · EP ${sb.gearScore}/${sb.gearMax} · Cap ${sb.capScore}/${sb.capMax} · Ench ${sb.enchantScore}/${sb.enchantMax}` : ''}${specMismatch ? ` · Armory: ${badge.armoryActiveSpec}` : ''}`}
      >
        <span className={cn('size-1.5 shrink-0 rounded-full', st.dot)} />
        <span>
          {displayEp.toLocaleString('tr-TR')}
          {variant === 'pill' ? ' EP' : ''}
        </span>
        {specMismatch && <AlertTriangle className="size-2.5 shrink-0 text-amber-300" />}
      </button>

      {open &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="tooltip"
            style={{ top: pos.top, left: pos.left }}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
            className="fixed z-[130] w-[285px] max-w-[92vw] rounded-xl border border-gold/40 bg-[#081222]/98 p-3 text-[11px] leading-snug text-foreground shadow-[0_14px_45px_rgba(0,0,0,0.85),inset_0_0_0_1px_rgba(255,255,255,0.06)] backdrop-blur-md animate-in fade-in zoom-in-95 duration-100"
          >
            <div className="flex items-center justify-between gap-2 border-b border-border/60 pb-2">
              <div className="flex items-center gap-1.5">
                <Sparkles className="size-3.5 text-gold" />
                <span className="font-mono text-xs font-bold text-gold">
                  {displayEp.toLocaleString('tr-TR')} Puan
                </span>
                <span className="text-[10px] text-muted-foreground">
                  / {totalMax.toLocaleString('tr-TR')}
                </span>
              </div>
              <span className={cn('inline-flex items-center gap-1 text-[10px] font-bold', st.text)}>
                <span className={cn('size-1.5 rounded-full', st.dot)} />
                {st.label}
              </span>
            </div>

            {sb && (
              <div className="mt-2 grid grid-cols-3 gap-1 rounded-lg border border-border/50 bg-black/30 p-1.5 text-center font-mono text-[10px] tabular-nums">
                <div>
                  <span className="block text-[9px] text-muted-foreground">Ekipman</span>
                  <strong className="text-gold">
                    {sb.gearScore}/{sb.gearMax}
                  </strong>
                </div>
                <div className="border-x border-border/40">
                  <span className="block text-[9px] text-muted-foreground">Cap/Rol</span>
                  <strong className="text-cyan-300">
                    {sb.capScore}/{sb.capMax}
                  </strong>
                </div>
                <div>
                  <span className="block text-[9px] text-muted-foreground">Enchant</span>
                  <strong className="text-purple-300">
                    {sb.enchantScore}/{sb.enchantMax}
                  </strong>
                </div>
              </div>
            )}

            <div className="mt-2 space-y-1.5">
              {/* Raw EP Reference */}
              <div className="flex items-center justify-between text-[10px] text-muted-foreground">
                <span>Spec Ham EP:</span>
                <span className="font-mono">
                  {badge.epScore.toLocaleString('tr-TR')} / {badge.epReadyTarget.toLocaleString('tr-TR')}
                </span>
              </div>
              {/* Gear Quality & Avg Level */}
              <div className="flex items-center justify-between text-[11px]">
                <span className="text-muted-foreground">Ekipman:</span>
                <span className="font-mono font-semibold">
                  <span className="text-purple-300">{badge.epicCount}E</span>
                  {' · '}
                  <span className="text-sky-300">{badge.rareCount}R</span>
                  {badge.uncommonCount > 0 && (
                    <>
                      {' · '}
                      <span className="text-emerald-300">{badge.uncommonCount}G</span>
                    </>
                  )}
                  {badge.avgItemLevel
                    ? ` · iLvL ${badge.avgItemLevel}`
                    : badge.avgReqLevel
                      ? ` · iLvL ${badge.avgReqLevel}`
                      : ''}
                </span>
              </div>

              {/* Hit & Exp */}
              {badge.hitStatus !== 'na' && (
                <div className="space-y-0.5 text-[11px]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-muted-foreground">Hit Cap:</span>
                    <span
                      className={cn(
                        'font-mono font-semibold',
                        badge.hitStatus === 'ok'
                          ? 'text-emerald-300'
                          : badge.hitStatus === 'overcap'
                            ? 'text-amber-300'
                            : 'text-rose-300',
                      )}
                    >
                      %{badge.hitPercent.toFixed(1)} / %{badge.hitCapPercent}{' '}
                      {badge.hitStatus === 'ok'
                        ? '(Tamam)'
                        : badge.hitStatus === 'overcap'
                          ? '(Overcap)'
                          : '(Eksik)'}
                    </span>
                  </div>
                  {((badge.hitTalentPercent ?? 0) > 0 || (badge.hitDpsLossPct ?? 0) > 0) && (
                    <div className="flex items-center justify-end gap-1.5 font-mono text-[9.5px] text-muted-foreground">
                      {(badge.hitTalentPercent ?? 0) > 0 && (
                        <span className="text-cyan-300">
                          %{(badge.hitGearPercent ?? 0).toFixed(1)} Gear + %{badge.hitTalentPercent!.toFixed(1)} Talent
                        </span>
                      )}
                      {(badge.hitDpsLossPct ?? 0) > 0 && (
                        <span className="text-rose-300/90">~%{badge.hitDpsLossPct!.toFixed(1)} DPS kaybı</span>
                      )}
                    </div>
                  )}
                </div>
              )}

              {badge.expStatus !== 'na' && (
                <div className="flex items-center justify-between text-[11px]">
                  <span className="text-muted-foreground">Expertise:</span>
                  <span
                    className={cn(
                      'font-mono font-semibold',
                      badge.expStatus === 'ok'
                        ? 'text-emerald-300'
                        : badge.expStatus === 'overcap'
                          ? 'text-amber-300'
                          : 'text-rose-300',
                    )}
                  >
                    %{badge.expPercent.toFixed(1)} / %{badge.expCapPercent}
                  </span>
                </div>
              )}

              {/* Enchants */}
              <div className="flex items-start justify-between gap-2 text-[11px]">
                <span className="shrink-0 text-muted-foreground">Eksik Enchant:</span>
                {badge.missingEnchantCount === 0 ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-emerald-300">
                    <CheckCircle2 className="size-3" /> 0 (Tamam)
                  </span>
                ) : (
                  <span className="text-right font-semibold text-amber-300">
                    {badge.missingEnchantCount} ({badge.missingEnchantLabels.slice(0, 3).join(', ')}
                    {badge.missingEnchantLabels.length > 3 ? '…' : ''})
                  </span>
                )}
              </div>

              {/* Off-Spec / Armory Spec Mismatch Alert */}
              {specMismatch && (
                <div className="mt-1.5 flex items-start gap-1.5 rounded-md border border-amber-500/40 bg-amber-500/12 p-2 text-[10px] text-amber-200">
                  <AlertTriangle className="mt-0.5 size-3 shrink-0 text-amber-400" />
                  <span>
                    Armory aktif spec: <strong>{badge.armoryActiveSpec}</strong> — İmzada seçilen:{' '}
                    <strong>{signupSpec}</strong> (Ekipman farklı olabilir).
                  </span>
                </div>
              )}
            </div>

            {canOpenReport && onOpenReport && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation()
                  setOpen(false)
                  onOpenReport(badge.slug)
                }}
                className="mt-2.5 flex w-full cursor-pointer items-center justify-between rounded-md border border-neon/35 bg-neon/10 px-2.5 py-1.5 text-[11px] font-semibold text-neon transition hover:bg-neon/20"
              >
                <span>Detay Raporunu Aç</span>
                <ArrowUpRight className="size-3.5" />
              </button>
            )}
          </div>,
          document.body,
        )}
    </>
  )
}
