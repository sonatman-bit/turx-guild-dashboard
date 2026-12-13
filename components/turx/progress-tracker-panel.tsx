'use client'

import { Check, Minus, Plus, RefreshCw, ShieldCheck, Skull, Trophy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getBossPortrait } from '@/lib/boss-portraits'
import { authHeaders } from '@/lib/client-session'
import { defaultRaidProgressEntries, type GuildProgressTrackerState } from '@/lib/progress-tracker'
import { canAccessAdminPanel } from '@/lib/turx-identity'
import { cn } from '@/lib/utils'
import { useAuth } from './auth-provider'
import { useSiteCopy } from './site-copy-provider'
import { useToast } from './toast'
import { Badge, Panel, PanelTitle } from './ui'

export function ProgressTracker() {
  const { user } = useAuth()
  const { copy } = useSiteCopy()
  const toast = useToast()
  const isStaff = canAccessAdminPanel(user?.role)
  const [syncing, setSyncing] = useState(false)
  const [togglingKey, setTogglingKey] = useState<string | null>(null)
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({})
  const [progress, setProgress] = useState<GuildProgressTrackerState>({
    lastSyncedAt: '',
    source: 'live',
    scheduleLabel: 'Her Çarşamba 05:00 (TR)',
    raids: defaultRaidProgressEntries(),
    level60Count: 0,
    level60Target: 40,
    onyxiaAttunedCount: 0,
    onyxiaAttunedTarget: 40,
    totalArmoryMembers: 0,
    armoryDetectedOnyxiaCount: 0,
  })

  useEffect(() => {
    let cancelled = false
    fetch('/api/progress', { cache: 'no-store' })
      .then(async (res) => {
        if (!res.ok) return
        const json = (await res.json().catch(() => ({}))) as { progress?: GuildProgressTrackerState }
        if (!cancelled && json.progress) {
          setProgress(json.progress)
        }
      })
      .catch(() => undefined)
    return () => {
      cancelled = true
    }
  }, [])

  const handleManualSync = async () => {
    setSyncing(true)
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ action: 'sync' }),
      })
      const json = (await res.json().catch(() => ({}))) as { progress?: GuildProgressTrackerState; error?: string }
      if (!res.ok || !json.progress) {
        toast({ title: 'Senkronize Edilemedi', description: json.error || 'İşlem başarısız.' })
        return
      }
      setProgress(json.progress)
      toast({
        title: 'Progress Güncellendi',
        description: `WoW Armory'den ${json.progress.level60Count} Lv60 ve ${json.progress.onyxiaAttunedCount} Onyxia Attunement güncellendi.`,
      })
    } catch {
      toast({ title: 'Bağlantı Hatası', description: 'Senkronizasyon başarısız oldu.' })
    } finally {
      setSyncing(false)
    }
  }

  const handleAdjustKills = async (raidId: string, nextKilled: number) => {
    setSyncing(true)
    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ action: 'update_kills', raidId, killed: nextKilled }),
      })
      const json = (await res.json().catch(() => ({}))) as { progress?: GuildProgressTrackerState; error?: string }
      if (res.ok && json.progress) {
        setProgress(json.progress)
      } else {
        toast({
          variant: 'error',
          title: 'Güncellenemedi',
          description: json.error || 'Boss sayısı güncellenemedi.',
        })
      }
    } finally {
      setSyncing(false)
    }
  }

  const handleToggleBoss = async (raidId: string, bossName: string) => {
    const key = `${raidId}:${bossName}`
    if (togglingKey === key) return

    const prevSnapshot = progress
    const targetLower = bossName.trim().toLowerCase()

    setTogglingKey(key)
    setProgress((curr) => ({
      ...curr,
      raids: curr.raids.map((r) => {
        if (r.raidId !== raidId) return r
        const bossNames = Array.isArray(r.bossNames) ? r.bossNames : []
        const currentKilled = Array.isArray(r.killedBosses)
          ? r.killedBosses
          : bossNames.slice(0, Math.max(0, r.killed || 0))
        const currentSet = new Set(currentKilled.map((b) => b.trim().toLowerCase()))
        if (currentSet.has(targetLower)) {
          currentSet.delete(targetLower)
        } else {
          currentSet.add(targetLower)
        }
        const nextKilledBosses = bossNames.filter((b) => currentSet.has(b.trim().toLowerCase()))
        return {
          ...r,
          killed: nextKilledBosses.length,
          killedBosses: nextKilledBosses,
          manualOverride: true,
        }
      }),
    }))

    try {
      const res = await fetch('/api/progress', {
        method: 'POST',
        credentials: 'same-origin',
        cache: 'no-store',
        headers: authHeaders({ 'Content-Type': 'application/json' }),
        body: JSON.stringify({ action: 'toggle_boss', raidId, bossName }),
      })
      const json = (await res.json().catch(() => ({}))) as { progress?: GuildProgressTrackerState; error?: string }
      if (res.ok && json.progress) {
        setProgress(json.progress)
      } else {
        setProgress(prevSnapshot)
        toast({
          variant: 'error',
          title: 'Güncellenemedi',
          description: json.error || 'Boss durumu güncellenemedi.',
        })
      }
    } catch {
      setProgress(prevSnapshot)
      toast({
        variant: 'error',
        title: 'Bağlantı Hatası',
        description: 'Boss durumu sunucuya kaydedilemedi.',
      })
    } finally {
      setTogglingKey(null)
    }
  }

  const readiness = [
    {
      label: 'Level 60 Raider (WoW Armory)',
      value: progress.level60Count,
      total: progress.level60Target || 40,
    },
    {
      label: "Onyxia's Lair Attunement (Drakefire Amulet)",
      value: progress.onyxiaAttunedCount,
      total: progress.onyxiaAttunedTarget || 40,
    },
  ]

  return (
    <Panel className="flex h-full flex-col justify-between">
      <div>
        <PanelTitle
          icon={Trophy}
          action={
            isStaff ? (
              <button
                type="button"
                disabled={syncing}
                onClick={() => void handleManualSync()}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-neon/35 bg-neon/10 px-2 py-1 text-[10px] font-semibold text-neon transition hover:bg-neon/20 disabled:opacity-50"
                title="WoW Armory'den Lv60 ve Attunement verilerini şimdi güncelle"
              >
                <RefreshCw className={cn('size-3', syncing && 'animate-spin')} />
                Güncelle
              </button>
            ) : (
              <Badge className="border-neon/30 bg-neon/10 text-[10px] text-neon">Haftalık Oto-Sync</Badge>
            )
          }
        >
          {copy('overview.progress.title')}
        </PanelTitle>

        {isStaff && (
          <p className="mb-3 text-[11px] text-muted-foreground">
            Kesilen bossları işaretlemek için portreye veya durum alanına tıklayın.
          </p>
        )}

        <ul className="flex flex-col gap-3">
          {progress.raids.map((r) => {
            const bossNames = Array.isArray(r.bossNames) ? r.bossNames : []
            const effectiveKilled = Array.isArray(r.killedBosses)
              ? r.killedBosses
              : bossNames.slice(0, Math.max(0, r.killed || 0))
            const killedSet = new Set(effectiveKilled.map((b) => b.trim().toLowerCase()))
            const progressPct = r.bosses > 0 ? Math.min(100, Math.round((r.killed / r.bosses) * 100)) : 0
            const isCleared = r.bosses > 0 && r.killed >= r.bosses

            return (
              <li
                key={r.raidId}
                className="rounded-lg border border-border bg-[#071422] p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">{r.raidName}</span>
                      <Badge className="border-border/80 bg-card/60 px-1.5 py-0 text-[10px] text-muted-foreground">
                        {r.size}-Man
                      </Badge>
                      <span
                        className={cn(
                          'inline-flex items-center gap-1 text-[10px]',
                          r.attunementRequired ? 'text-amber-300' : 'text-emerald-400/80',
                        )}
                      >
                        <ShieldCheck className="size-3" />
                        {r.attunementLabel}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-1.5">
                    {isCleared && (
                      <Badge className="border-emerald-500/45 bg-emerald-500/15 px-1.5 py-0 text-[10px] font-bold text-emerald-300">
                        TEMİZLENDİ
                      </Badge>
                    )}
                    {isStaff && (
                      <button
                        type="button"
                        disabled={syncing || r.killed <= 0}
                        onClick={() => void handleAdjustKills(r.raidId, r.killed - 1)}
                        className="cursor-pointer rounded border border-border/70 p-0.5 text-muted-foreground hover:border-gold/50 hover:text-gold disabled:opacity-30"
                        title="Boss sayısını azalt"
                      >
                        <Minus className="size-3" />
                      </button>
                    )}
                    <span className="font-display text-sm font-bold text-gold tabular-nums">
                      {r.killed}/{r.bosses} <span className="text-xs text-muted-foreground">Boss</span>
                    </span>
                    {isStaff && (
                      <button
                        type="button"
                        disabled={syncing || r.killed >= r.bosses}
                        onClick={() => void handleAdjustKills(r.raidId, r.killed + 1)}
                        className="cursor-pointer rounded border border-border/70 p-0.5 text-muted-foreground hover:border-gold/50 hover:text-gold disabled:opacity-30"
                        title="Boss sayısını artır"
                      >
                        <Plus className="size-3" />
                      </button>
                    )}
                  </div>
                </div>

                {bossNames.length > 0 && (
                  <div className="mt-3 overflow-x-auto pb-1.5 pt-1">
                    <ol className="relative inline-flex min-w-full items-start gap-2.5">
                      {bossNames.length > 1 && (
                        <span
                          aria-hidden
                          className="pointer-events-none absolute top-7 right-9 left-9 h-0.5 overflow-hidden rounded-full bg-border/70"
                        >
                          <span
                            className="block h-full rounded-full bg-gradient-to-r from-neon via-gold to-emerald-400 transition-all duration-500"
                            style={{ width: `${progressPct}%` }}
                          />
                        </span>
                      )}

                      {bossNames.map((bossName) => {
                        const meta = getBossPortrait(bossName)
                        const isKilled = killedSet.has(bossName.trim().toLowerCase())
                        const key = `${r.raidId}:${bossName}`
                        const isToggling = togglingKey === key
                        const imgBroken = Boolean(failedImages[meta.slug]) || !meta.image
                        const tooltipText = [
                          bossName,
                          meta.subtitle,
                          isKilled ? 'Durum: Kesildi' : 'Durum: Aktif',
                          isStaff ? '(Değiştirmek için tıklayın)' : '',
                        ]
                          .filter(Boolean)
                          .join(' · ')

                        const nodeContent = (
                          <>
                            <span
                              className={cn(
                                'relative block size-14 overflow-hidden rounded-xl border-2 transition-all duration-300',
                                isKilled
                                  ? 'border-emerald-500/55 bg-black/50'
                                  : 'border-gold/70 bg-[#0b1b2d] shadow-[0_0_14px_rgba(212,175,55,0.22)]',
                                isStaff && !isKilled && 'group-hover:scale-105 group-hover:border-neon',
                                isStaff && isKilled && 'group-hover:scale-105 group-hover:border-emerald-400',
                              )}
                            >
                              {!imgBroken ? (
                                <img
                                  src={meta.image}
                                  alt={bossName}
                                  loading="lazy"
                                  onError={() =>
                                    setFailedImages((prev) => ({ ...prev, [meta.slug]: true }))
                                  }
                                  className={cn(
                                    'size-full object-cover transition-all duration-300',
                                    isKilled
                                      ? 'grayscale brightness-75 contrast-95 opacity-75'
                                      : 'grayscale-0',
                                  )}
                                />
                              ) : (
                                <span
                                  className={cn(
                                    'flex size-full items-center justify-center bg-[#0b1b2d]',
                                    isKilled ? 'text-muted-foreground/60' : 'text-gold/80',
                                  )}
                                >
                                  <Skull className="size-6" />
                                </span>
                              )}

                              {isKilled && (
                                <>
                                  <span
                                    aria-hidden
                                    className="pointer-events-none absolute inset-0 bg-slate-950/25"
                                  />
                                  <span className="absolute right-1 bottom-1 flex size-4 items-center justify-center rounded-full bg-emerald-500 text-slate-950 shadow-sm">
                                    <Check className="size-2.5 stroke-[3]" />
                                  </span>
                                </>
                              )}
                            </span>

                            <span
                              className={cn(
                                'mt-1.5 line-clamp-2 min-h-[26px] text-center text-[11px] leading-tight transition-colors',
                                isKilled
                                  ? 'text-muted-foreground line-through decoration-emerald-500/60'
                                  : 'font-medium text-foreground',
                              )}
                            >
                              {meta.shortName}
                            </span>

                            <span
                              className={cn(
                                'mt-1 inline-flex items-center gap-1 rounded-full border px-1.5 py-0.5 text-[9px] font-semibold transition-colors',
                                isKilled
                                  ? 'border-emerald-500/40 bg-emerald-500/15 text-emerald-300'
                                  : isStaff
                                    ? 'border-border/80 bg-[#0b1b2d] text-muted-foreground group-hover:border-neon/60 group-hover:text-neon'
                                    : 'border-gold/30 bg-gold/10 text-gold/90',
                              )}
                            >
                              {isKilled ? (
                                <>
                                  <Check className="size-2.5" />
                                  Kesildi
                                </>
                              ) : isStaff ? (
                                <>
                                  <span className="size-1.5 rounded-full bg-gold/80 group-hover:bg-neon" />
                                  İşaretle
                                </>
                              ) : (
                                <>
                                  <span className="size-1.5 rounded-full bg-gold" />
                                  Aktif
                                </>
                              )}
                            </span>
                          </>
                        )

                        return (
                          <li
                            key={bossName}
                            className="relative z-10 flex w-[76px] shrink-0 flex-col items-center"
                          >
                            {isStaff ? (
                              <button
                                type="button"
                                disabled={isToggling}
                                onClick={() => void handleToggleBoss(r.raidId, bossName)}
                                aria-pressed={isKilled}
                                title={tooltipText}
                                className="group flex w-full cursor-pointer flex-col items-center rounded-lg p-0.5 focus-visible:outline-2 focus-visible:outline-neon disabled:cursor-wait disabled:opacity-75"
                              >
                                {nodeContent}
                              </button>
                            ) : (
                              <div
                                title={tooltipText}
                                className="group flex w-full flex-col items-center p-0.5"
                              >
                                {nodeContent}
                              </div>
                            )}
                          </li>
                        )
                      })}
                    </ol>
                  </div>
                )}
              </li>
            )
          })}
        </ul>

        <p className="mt-5 mb-3 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Phase 1 Hazırlık &amp; Attunement
        </p>
        <ul className="flex flex-col gap-3">
          {readiness.map((r) => {
            const pct = Math.min(100, Math.round((r.value / Math.max(1, r.total)) * 100))
            return (
              <li key={r.label}>
                <div className="mb-1 flex justify-between text-xs">
                  <span className="text-silver">{r.label}</span>
                  <span className="font-mono font-semibold text-neon tabular-nums">
                    {r.value}/{r.total}
                  </span>
                </div>
                <div
                  className="h-1.5 rounded-full bg-muted"
                  role="progressbar"
                  aria-valuenow={pct}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={r.label}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-azure to-neon transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </li>
            )
          })}
        </ul>
      </div>

      <p className="mt-4 border-t border-border/50 pt-2.5 text-[11px] text-muted-foreground">
        Her <strong>Çarşamba 05:00 (TR)</strong> otomatik güncellenir
        {progress.lastSyncedAt ? (
          <>
            {' · '}Son kontrol:{' '}
            {new Date(progress.lastSyncedAt).toLocaleDateString('tr-TR', {
              day: '2-digit',
              month: 'short',
              hour: '2-digit',
              minute: '2-digit',
            })}
          </>
        ) : null}
      </p>
    </Panel>
  )
}
